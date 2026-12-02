/* lyra-upgrader.mjs
Auto-upgrader / orchestrator (from conversation) */
import fs from "fs";
import path from "path";
import fetch from "node-fetch";
import dotenv from "dotenv";
import Database from "better-sqlite3";
import zlib from "zlib-sync";

dotenv.config();

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "lyra-data");
const DB_FILE = path.join(DATA_DIR, "lyra.db");
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "changeme";
const CHECK_INTERVAL_MS = Number(process.env.UPGRADE_CHECK_INTERVAL_MS || 1000 * 60 * 30);
const SIZE_LIMIT = Number(process.env.AUTO_UPGRADE_THRESHOLD_BYTES || 1024 * 1024 * 1024);
const TRAINING_WEBHOOK = process.env.TRAINING_WEBHOOK || null;
const MODEL_PULL_URL = process.env.MODEL_PULL_URL || null;
const db = new Database(DB_FILE);

function computeDatasetSizeBytes() {
  const rows = db.prepare("SELECT content, compressed FROM conversations").all();
  let total = 0;
  for (const r of rows) {
    if (r.compressed) {
      try {
        const un = zlib.inflateSync(Buffer.from(r.content, "base64")).toString("utf8");
        total += Buffer.byteLength(un, "utf8");
      } catch (e) {
        total += Buffer.byteLength(r.content, "base64");
      }
    } else {
      total += Buffer.byteLength(Buffer.from(r.content, "base64").toString("utf8"), "utf8");
    }
  }
  return total;
}

function buildCuratedDataset(minCount = 1000) {
  const rows = db.prepare("SELECT user_id, content, created_at, compressed FROM conversations ORDER BY created_at ASC").all();
  const out = [];
  for (const r of rows) {
    try {
      const txt = r.compressed ? zlib.inflateSync(Buffer.from(r.content, "base64")).toString("utf8") : Buffer.from(r.content, "base64").toString("utf8");
      if (txt.length < 8) continue;
      if (/(\\d{4}[-\\/]\\d{2}[-\\/]\\d{2})/.test(txt) && txt.length < 30) continue;
      out.push({ user_id: r.user_id, text: txt, timestamp: r.created_at });
    } catch (e) {
      continue;
    }
  }
  if (out.length < Math.max(minCount, 100)) return null;
  const filePath = path.join(DATA_DIR, `curated_${Date.now()}.jsonl.gz`);
  const body = out.map(x => JSON.stringify(x)).join("\n");
  const gz = zlib.deflateSync(Buffer.from(body, "utf8"));
  fs.writeFileSync(filePath, gz);
  return filePath;
}

async function uploadDataset(filePath) {
  if (!TRAINING_WEBHOOK) {
    console.warn("TRAINING_WEBHOOK not configured; skipping upload.");
    return { status: "dry-run", file: filePath };
  }
  const stat = fs.statSync(filePath);
  const stream = fs.readFileSync(filePath);
  const resp = await fetch(TRAINING_WEBHOOK, {
    method: "POST",
    headers: {
      "x-admin-token": ADMIN_TOKEN,
      "content-type": "application/gzip"
    },
    body: stream
  });
  const j = await resp.json();
  return j;
}

async function triggerTraining(workSpec) {
  if (!TRAINING_WEBHOOK) return { status: "no-hook" };
  const resp = await fetch(`${TRAINING_WEBHOOK}/start`, {
    method: "POST",
    headers: { "x-admin-token": ADMIN_TOKEN, "content-type": "application/json" },
    body: JSON.stringify(workSpec)
  });
  const j = await resp.json();
  if (!j.jobId) throw new Error("training start failed: " + JSON.stringify(j));
  const jobId = j.jobId;
  for (let i=0;i<60;i++) {
    await new Promise(r=>setTimeout(r, 1000 * 30));
    const st = await fetch(`${TRAINING_WEBHOOK}/status/${jobId}`, { headers: { "x-admin-token": ADMIN_TOKEN }});
    const sj = await st.json();
    if (sj.status === "completed") return { status: "completed", result: sj };
    if (sj.status === "failed") return { status: "failed", result: sj };
    console.log("training job", jobId, "status:", sj.status);
  }
  return { status: "timeout" };
}

async function pullModelArtifact(artifactInfo) {
  if (!MODEL_PULL_URL) return { status: "no-model-url" };
  const resp = await fetch(MODEL_PULL_URL, { headers: { "x-admin-token": ADMIN_TOKEN } });
  if (!resp.ok) throw new Error("pull model failed");
  const buf = await resp.arrayBuffer();
  const outFile = path.join(DATA_DIR, `model_${Date.now()}.tar.gz`);
  fs.writeFileSync(outFile, Buffer.from(buf));
  return { status: "downloaded", file: outFile };
}

async function rotateModelOnCore(newModelMeta) {
  const coreUrl = process.env.CORE_ADMIN_URL || "http://localhost:3000/admin/rotate";
  try {
    const resp = await fetch(coreUrl, {
      method: "POST",
      headers: { "x-admin-token": ADMIN_TOKEN, "content-type": "application/json" },
      body: JSON.stringify({ model: newModelMeta })
    });
    return await resp.json();
  } catch (e) {
    return { error: String(e) };
  }
}

async function mainCheck() {
  try {
    const totalBytes = computeDatasetSizeBytes();
    console.log(`[upgrader] dataset size bytes: ${totalBytes}`);
    if (totalBytes >= SIZE_LIMIT) {
      console.log("[upgrader] threshold reached. Building curated dataset...");
      const filePath = buildCuratedDataset();
      if (!filePath) {
        console.log("[upgrader] not enough usable records after curation. abort.");
        return;
      }
      console.log("[upgrader] curated dataset:", filePath);
      const uploadRes = await uploadDataset(filePath);
      console.log("[upgrader] upload result:", uploadRes);
      const trainingSpec = { dataset: uploadRes.file || filePath, target: process.env.TARGET_MODEL || "lyra-orion-e1", notes: "auto-triggered" };
      const triggerRes = await triggerTraining(trainingSpec);
      console.log("[upgrader] triggerRes:", triggerRes);
      if (triggerRes.status === "completed") {
        const pulled = await pullModelArtifact(triggerRes.result.artifact || {});
        console.log("[upgrader] pulled:", pulled);
        const rotated = await rotateModelOnCore({ source: pulled.file || null, meta: triggerRes.result });
        console.log("[upgrader] rotate result:", rotated);
      } else {
        console.warn("[upgrader] training didn't complete successfully:", triggerRes);
      }
    } else {
      console.log(`[upgrader] below threshold (${SIZE_LIMIT}). waiting...`);
    }
  } catch (e) {
    console.error("[upgrader] error mainCheck:", e);
  }
}

console.log("[upgrader] starting auto-upgrader...");
setInterval(mainCheck, CHECK_INTERVAL_MS);
mainCheck().catch(e => console.error(e));
