/* lyra-core.mjs
Advanced Lyra-LLM Engine (from conversation)
Preserves architecture, expanded: SQLite, validation, dedupe, RAG hooks, queue, embeddings, safety heuristics.
*/
import express from "express";
import bodyParser from "body-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import fetch from "node-fetch";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import Database from "better-sqlite3";
import PQueue from "p-queue";
import Bottleneck from "bottleneck";
import Ajv from "ajv";
import dotenv from "dotenv";
import zlib from "zlib-sync";
import crypto from "crypto";

dotenv.config();

const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "lyra-data");
const DB_FILE = path.join(DATA_DIR, "lyra.db");
const MODEL_ENDPOINT = process.env.MODEL_ENDPOINT || "https://api.openai.com/v1/chat/completions";
const EMBEDDING_ENDPOINT = process.env.EMBEDDING_ENDPOINT || null;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || null;
const AUTO_UPGRADE_THRESHOLD_BYTES = Number(process.env.AUTO_UPGRADE_THRESHOLD_BYTES || 1024 * 1024 * 1024);
const MAX_USER_HISTORY = Number(process.env.MAX_USER_HISTORY || 200);
const ENABLE_EMBEDDINGS = process.env.ENABLE_EMBEDDINGS === "true";

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new Database(DB_FILE);
db.pragma("journal_mode = WAL");

db.exec(`
CREATE TABLE IF NOT EXISTS conversations (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  message_hash TEXT,
  compressed INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS users (
  user_id TEXT PRIMARY KEY,
  created_at INTEGER NOT NULL,
  last_seen INTEGER
);

CREATE TABLE IF NOT EXISTS embeddings (
  id TEXT PRIMARY KEY,
  conv_id TEXT,
  user_id TEXT,
  vector BLOB,
  created_at INTEGER
);

CREATE TABLE IF NOT EXISTS metadata (
  key TEXT PRIMARY KEY,
  value TEXT
);
`);

const insertConversationStmt = db.prepare(`INSERT INTO conversations (id, user_id, role, content, created_at, message_hash, compressed) VALUES (@id,@user_id,@role,@content,@created_at,@message_hash,@compressed)`);
const getLastNForUserStmt = db.prepare(`SELECT id, role, content, created_at FROM conversations WHERE user_id = ? ORDER BY created_at DESC LIMIT ?`);
const insertUserStmt = db.prepare(`INSERT OR IGNORE INTO users (user_id, created_at, last_seen) VALUES (?, ?, ?)`);
const updateUserLastSeen = db.prepare(`UPDATE users SET last_seen = ? WHERE user_id = ?`);
const countDataBytesStmt = db.prepare(`SELECT SUM(LENGTH(content)) as total FROM conversations`);
const getTotalConversations = db.prepare(`SELECT COUNT(*) as c FROM conversations`);

const ajv = new Ajv({ allErrors: true, removeAdditional: true });
const askSchema = {
  type: "object",
  properties: {
    userId: { type: "string", minLength: 1 },
    message: { type: "string", minLength: 1, maxLength: 10000 },
    metadata: { type: "object", additionalProperties: true }
  },
  required: ["userId", "message"],
  additionalProperties: false
};
const validateAsk = ajv.compile(askSchema);

const app = express();
app.use(helmet());
app.use(bodyParser.json({ limit: "1mb" }));

const globalLimiter = rateLimit({
  windowMs: 1000 * 60,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: "Too many requests from this IP, slow down."
});
app.use(globalLimiter);

const userRequests = new Map();
function userRateAllow(userId) {
  const now = Date.now();
  const window = 60 * 1000;
  const maxPerWindow = 60;
  let arr = userRequests.get(userId) || [];
  arr = arr.filter(ts => ts > now - window);
  if (arr.length >= maxPerWindow) {
    userRequests.set(userId, arr);
    return false;
  }
  arr.push(now);
  userRequests.set(userId, arr);
  return true;
}

function hashMessage(s) {
  return crypto.createHash("sha256").update(s).digest("hex");
}

function maybeCompressContent(content) {
  const threshold = 1024 * 4;
  if (Buffer.byteLength(content, "utf8") > threshold) {
    const compressed = zlib.deflateSync(Buffer.from(content, "utf8"));
    return { buf: compressed, compressed: 1 };
  }
  return { buf: Buffer.from(content, "utf8"), compressed: 0 };
}

const inMemoryVectors = [];
function storeEmbedding(id, conv_id, user_id, vector) {
  inMemoryVectors.push({ id, conv_id, user_id, vector, created_at: Date.now() });
  const stmt = db.prepare(`INSERT OR REPLACE INTO embeddings (id, conv_id, user_id, vector, created_at) VALUES (?, ?, ?, ?, ?)`);
  stmt.run(id, conv_id, user_id, Buffer.from(JSON.stringify(vector)), Date.now());
}
function querySimilarVectors(queryVector, topK = 5) {
  const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const norm = a => Math.sqrt(a.reduce((s, v) => s + v * v, 0));
  const qn = norm(queryVector);
  const scored = inMemoryVectors.map(it => {
    const v = it.vector;
    const score = qn === 0 || norm(v) === 0 ? 0 : dot(queryVector, v) / (qn * norm(v));
    return { ...it, score };
  }).sort((a,b)=>b.score-a.score).slice(0, topK);
  return scored;
}

async function getEmbedding(text) {
  if (EMBEDDING_ENDPOINT && OPENAI_API_KEY) {
    const resp = await fetch("https://api.openai.com/v1/embeddings", {
      method: "POST",
      headers: { "Authorization": `Bearer ${OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ input: text, model: "text-embedding-3-small" })
    });
    const j = await resp.json();
    if (j && j.data && j.data[0] && j.data[0].embedding) return j.data[0].embedding;
  }
  const hash = crypto.createHash("md5").update(text).digest();
  const vec = Array.from(hash).slice(0,32).map(v=> (v/255));
  return vec;
}

async function callModel(prompt, options = {}) {
  if (!OPENAI_API_KEY && !process.env.USE_LOCAL_MODEL) {
    return { text: `(No model configured) echo: ${prompt.slice(0,400)}` };
  }
  if (OPENAI_API_KEY) {
    const body = {
      model: options.model || "gpt-4o-mini",
      messages: [{ role: "system", content: options.system || "You are Lyra-LLM" }, { role: "user", content: prompt }],
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 512
    };
    const resp = await fetch(MODEL_ENDPOINT, {
      method: "POST",
      headers: { "Authorization": `Bearer ${OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const j = await resp.json();
    const text = j?.choices?.[0]?.message?.content ?? j?.choices?.[0]?.text ?? JSON.stringify(j);
    return { text, raw: j };
  }
  return { text: "(local-model-not-implemented) " + prompt.slice(0,400) };
}

function quickEvaluateResponse(response, userMessage) {
  const score = {
    helpfulness: Math.min(1, Math.max(0, response.length / Math.max(20, userMessage.length))),
    toxicity: /(?:\bshit\b|\bfuck\b|\bass\b)/i.test(response) ? 1 : 0,
    repetition: /(.)\1{20,}/.test(response) ? 1 : 0
  };
  score.overall = Math.max(0, score.helpfulness - 0.5 * (score.toxicity + score.repetition));
  return score;
}

const queue = new PQueue({ concurrency: 6 });
const limiter = new Bottleneck({ maxConcurrent: 4, minTime: 100 });

function getUserHistory(userId, n = 10) {
  const rows = getLastNForUserStmt.all(userId, n);
  return rows.reverse().map(r => ({ role: r.role, content: r.content, ts: r.created_at }));
}

function saveConversation(userId, role, content) {
  const id = uuidv4();
  const messageHash = hashMessage(content);
  const recent = getUserHistory(userId, 5).map(r=>hashMessage(r.content));
  if (recent.includes(messageHash)) {
    return { skipped: true, reason: "duplicate" };
  }
  const { buf, compressed } = maybeCompressContent(content);
  const createdAt = Date.now();
  insertConversationStmt.run({ id, user_id: userId, role, content: buf.toString("base64"), created_at: createdAt, message_hash: messageHash, compressed });
  return { id, compressed };
}

async function buildPromptForUser(userId, userMessage) {
  let promptParts = [];
  promptParts.push("You are Lyra, an evolving, reflective assistant that learns from experience. Be helpful, safe, and concise unless user tone asks otherwise.");
  const history = getUserHistory(userId, Math.min(MAX_USER_HISTORY, 20));
  if (history.length) {
    promptParts.push("Recent conversation history:");
    for (const h of history) {
      promptParts.push(`${h.role === "user" ? "User" : "Lyra"}: ${Buffer.from(h.content, "base64").toString("utf8")}`);
    }
  }
  if (ENABLE_EMBEDDINGS) {
    try {
      const qvec = await getEmbedding(userMessage);
      const sims = querySimilarVectors(qvec, 5);
      if (sims && sims.length) {
        promptParts.push("Relevant past notes:");
        sims.forEach((s, idx) => {
          const conv = db.prepare("SELECT content, compressed FROM conversations WHERE id = ?").get(s.conv_id);
          if (conv) {
            const txt = conv.compressed ? zlib.inflateSync(Buffer.from(conv.content, "base64")).toString("utf8") : Buffer.from(conv.content, "base64").toString("utf8");
            promptParts.push(`- (${(s.score||0).toFixed(3)}) ${txt}`);
          }
        });
      }
    } catch (err) {
      console.error("Embedding retrieval error:", err);
    }
  }
  promptParts.push(`User message: ${userMessage}`);
  promptParts.push("Before answering, reflect briefly: What is the user's intent? Which memories are relevant? Answer in 1-2 sentences, then produce the reply.");
  return promptParts.join("\n\n");
}

app.post("/ask", async (req, res) => {
  try {
    const valid = validateAsk(req.body);
    if (!valid) return res.status(400).json({ error: "invalid_payload", details: validateAsk.errors });

    const { userId, message, metadata } = req.body;

    if (!userRateAllow(userId)) return res.status(429).json({ error: "user_rate_limited" });

    insertUserStmt.run(userId, Date.now(), Date.now());
    updateUserLastSeen.run(Date.now(), userId);

    const lower = message.toLowerCase();
    if (lower.includes("self harm") || lower.includes("kill myself") || /(?:\bkill\b.*\bme\b)/i.test(lower)) {
      return res.status(200).json({ reply: "If you are in immediate danger or thinking about harming yourself, please contact local emergency services or a crisis line. I am not able to help in emergencies." });
    }

    const r = saveConversation(userId, "user", message);
    if (r.skipped) {
      console.log("dup message skipped for user:", userId);
    }

    const prompt = await buildPromptForUser(userId, message);

    const modelResult = await queue.add(() => limiter.schedule(() => callModel(prompt, { maxTokens: 512 })));

    const evalScore = quickEvaluateResponse(modelResult.text, message);

    const respSave = saveConversation(userId, "assistant", modelResult.text);

    if (ENABLE_EMBEDDINGS) {
      queue.add(async () => {
        try {
          const embUser = await getEmbedding(message);
          storeEmbedding(uuidv4(), r.id || null, userId, embUser);
          const embResp = await getEmbedding(modelResult.text);
          storeEmbedding(uuidv4(), respSave.id || null, userId, embResp);
        } catch (err) {
          console.error("embedding store err:", err);
        }
      });
    }

    res.json({
      reply: modelResult.text,
      diagnostics: {
        evaluation: evalScore,
        queued: true,
        memory_count: getTotalConversations.get().c
      }
    });

  } catch (err) {
    console.error("ask error:", err);
    res.status(500).json({ error: "server_error", message: String(err) });
  }
});

app.get("/health", (req, res) => {
  const totalBytes = countDataBytesStmt.get().total || 0;
  res.json({ status: "ok", uptime: process.uptime(), data_bytes: totalBytes, total_conversations: getTotalConversations.get().c });
});

app.get("/metrics", (req, res) => {
  const totalBytes = countDataBytesStmt.get().total || 0;
  res.json({
    uptime: process.uptime(),
    total_users: db.prepare("SELECT COUNT(*) as c FROM users").get().c,
    total_conversations: getTotalConversations.get().c,
    data_bytes: totalBytes,
    queued_jobs: queue.size
  });
});

app.post("/admin/export", async (req, res) => {
  const token = req.headers["x-admin-token"];
  if (!token || token !== process.env.ADMIN_TOKEN) return res.status(403).send("forbidden");
  const outPath = path.join(DATA_DIR, `export_${Date.now()}.jsonl.gz`);
  const rows = db.prepare("SELECT user_id, content, created_at, compressed FROM conversations ORDER BY created_at ASC").all();
  const gz = zlib.deflateSync(Buffer.from(rows.map(r => {
    const txt = r.compressed ? zlib.inflateSync(Buffer.from(r.content, "base64")).toString("utf8") : Buffer.from(r.content, "base64").toString("utf8");
    return JSON.stringify({ user_id: r.user_id, content: txt, created_at: r.created_at });
  }).join("\n"), "utf8"));
  fs.writeFileSync(outPath, gz);
  res.json({ status: "ok", exported: outPath, count: rows.length });
});

app.listen(PORT, () => {
  console.log(`Lyra-LLM Engine (advanced) listening on http://localhost:${PORT}`);
});
