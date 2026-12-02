#!/usr/bin/env node
/**
 * Repeatable GitHub repository inventory sync.
 * Usage:
 *   GH_TOKEN=... GITHUB_OWNER=razzaqinspires node scripts/sync-github-repositories.mjs
 *   GH_TOKEN=... GITHUB_OWNER=razzaqinspires node scripts/sync-github-repositories.mjs --with-readmes
 *
 * Private repositories remain metadata-only. Public README snapshots are optional
 * and skipped when the content resembles a credential or private key.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OWNER = process.env.GITHUB_OWNER || "razzaqinspires";
const TOKEN = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
const API = (process.env.GITHUB_API_URL || "https://api.github.com").replace(/\/$/, "");
const WITH_READMES = process.argv.includes("--with-readmes");
const NOW = new Date().toISOString();
const TODAY = NOW.slice(0, 10);

if (!TOKEN) {
  console.error("Missing GH_TOKEN or GITHUB_TOKEN. Set it in the shell; never commit it.");
  process.exit(1);
}

async function github(pathname) {
  const response = await fetch(new URL(pathname, API), {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: "Bearer " + TOKEN,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "arifi-razzaq-library-sync",
    },
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error("GitHub API " + response.status + " for " + pathname + ": " + body.slice(0, 300));
  }
  return response.json();
}

async function readJson(relativePath, fallback) {
  try {
    return JSON.parse(await readFile(path.join(ROOT, relativePath), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return fallback;
    throw error;
  }
}

async function writeJson(relativePath, value) {
  const target = path.join(ROOT, relativePath);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, JSON.stringify(value, null, 2) + "\n", "utf8");
}

function containsCredential(text) {
  const patterns = [
    /-----BEGIN (?:RSA |OPENSSH |EC |DSA |PGP )?PRIVATE KEY-----/,
    /\bgh[pousr]_[A-Za-z0-9]{20,}\b/,
    /\bgithub_pat_[A-Za-z0-9_]{20,}\b/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\b(?:password|passwd|api[_-]?key|secret|access[_-]?token)\s*[:=]\s*["']?[A-Za-z0-9/+=_.-]{24,}/i,
  ];
  return patterns.some((pattern) => pattern.test(text));
}

async function listOwnedRepositories() {
  const all = [];
  for (let page = 1; page <= 20; page += 1) {
    const batch = await github("/user/repos?visibility=all&affiliation=owner&per_page=100&page=" + page + "&sort=updated&direction=desc");
    if (!Array.isArray(batch)) throw new Error("Unexpected GitHub repository-list response.");
    all.push(...batch.filter((item) => item.owner?.login?.toLowerCase() === OWNER.toLowerCase()));
    if (batch.length < 100) break;
  }
  return all;
}

function mergeRepository(repo, previous) {
  return {
    ...(previous || {}),
    id: String(repo.id),
    full_name: repo.full_name,
    name: repo.name,
    visibility: repo.visibility || (repo.private ? "private" : "public"),
    default_branch: repo.default_branch || "main",
    size_kb: Number(repo.size || 0),
    archived: Boolean(repo.archived),
    url: repo.html_url,
    description: repo.description || null,
    language: repo.language || null,
    created_at: repo.created_at || null,
    updated_at: repo.updated_at || null,
    pushed_at: repo.pushed_at || null,
    stargazers_count: Number(repo.stargazers_count || 0),
    forks_count: Number(repo.forks_count || 0),
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    license: repo.license?.spdx_id || null,
    inventory_status: "active",
    last_seen_at: NOW,
    audit_status: previous?.audit_status || "metadata-only",
    source_archive_status: (repo.visibility || (repo.private ? "private" : "public")) === "private"
      ? "private-source-excluded"
      : (previous?.source_archive_status || "metadata-only"),
    source_archived_file_count: (repo.visibility || (repo.private ? "private" : "public")) === "private" ? 0 : (previous?.source_archived_file_count || 0),
    source_archived_paths: (repo.visibility || (repo.private ? "private" : "public")) === "private" ? [] : (previous?.source_archived_paths || []),
    source_archive_batches: (repo.visibility || (repo.private ? "private" : "public")) === "private" ? [] : (previous?.source_archive_batches || []),
    readme_snapshot_status: previous?.readme_snapshot_status || "not-fetched",
    readme_snapshot_path: previous?.readme_snapshot_path || null,
    source_snapshot_count: (repo.visibility || (repo.private ? "private" : "public")) === "private" ? 0 : (previous?.source_snapshot_count || 0),
  };
}

async function snapshotReadme(repo, record) {
  if (record.visibility !== "public") {
    record.readme_snapshot_status = "private-source-excluded";
    return;
  }
  try {
    const metadata = await github("/repos/" + repo.full_name + "/readme?ref=" + encodeURIComponent(repo.default_branch || "main"));
    if (metadata.encoding !== "base64" || !metadata.content) {
      record.readme_snapshot_status = "skipped-non-text";
      return;
    }
    const bytes = Buffer.from(metadata.content.replace(/\s/g, ""), "base64");
    if (bytes.length > 1500000) {
      record.readme_snapshot_status = "skipped-over-1.5mb";
      return;
    }
    const body = bytes.toString("utf8");
    if (body.includes("\u0000") || containsCredential(body)) {
      record.readme_snapshot_status = "skipped-sensitive";
      return;
    }
    const relative = path.posix.join("archive/github-source", repo.name, metadata.name || "README.md");
    const target = path.join(ROOT, relative);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, bytes);
    record.readme_snapshot_status = "archived";
    record.readme_snapshot_path = relative;
    record.readme_git_blob_sha = metadata.sha;
    record.readme_sha256 = createHash("sha256").update(bytes).digest("hex");
    record.source_archived_paths = Array.from(new Set([...(record.source_archived_paths || []), metadata.name || "README.md"]));
    record.source_archived_file_count = record.source_archived_paths.length;
    record.source_archive_status = "snapshotted";
    if (record.audit_status === "metadata-only") record.audit_status = "readme-reviewed";
  } catch (error) {
    if (String(error.message).includes(" 404 ")) {
      record.readme_snapshot_status = "not-present";
      return;
    }
    throw error;
  }
}

function renderCatalog(records, dossiers, coverage) {
  const dossierByName = new Map((dossiers || []).map((item) => [item.name, item]));
  const active = records.filter((item) => item.inventory_status === "active");
  const historical = records.filter((item) => item.inventory_status !== "active");
  const lines = [
    "# GitHub Repository Catalog", "",
    "**Generated:** " + NOW,
    "**Owner:** " + OWNER,
    "**Current repositories:** " + active.length,
    "**Historical records:** " + historical.length, "",
    "This catalogue is a work register based on authenticated GitHub metadata and reviewed project dossiers. It is not a blanket code, security, runtime, licensing, or deployment certification. Private repository source is never mirrored into this public archive.", "",
    "## Coverage", "",
    "- README reviewed: " + (coverage.readme_reviewed || 0),
    "- Source snapshots: " + (coverage.source_snapshotted || 0),
    "- Empty repositories: " + (coverage.empty_repositories || 0),
    "- Private source excluded: " + (coverage.private_source_excluded || 0), "",
  ];
  function addSection(title, items) {
    lines.push("## " + title, "");
    for (const record of items) {
      const dossier = dossierByName.get(record.name);
      lines.push("### " + record.name, "");
      lines.push("- Full name: " + record.full_name);
      lines.push("- Inventory: " + (record.inventory_status || "historical"));
      lines.push("- Visibility / branch: " + (record.visibility || "unknown") + " / " + (record.default_branch || "unknown"));
      lines.push("- Language / size: " + (record.language || "Not reported") + " / " + Number(record.size_kb || 0).toLocaleString("en-US") + " KB");
      lines.push("- Updated: " + (record.updated_at || "Not available"));
      lines.push("- Archive / audit: " + (record.source_archive_status || "metadata-only") + " / " + (record.audit_status || "metadata-only"), "");
      lines.push(dossier?.summary || record.description || "No verified project summary is available yet.");
      if (dossier?.stack) lines.push("", "**Stack:** " + dossier.stack);
      if (Array.isArray(dossier?.files) && dossier.files.length) lines.push("", "**Reviewed files:** " + dossier.files.join(", "));
      if (dossier?.limits) lines.push("", "**Verification limits:** " + dossier.limits);
      if (record.source_archived_paths?.length) lines.push("", "**Archived paths:** " + record.source_archived_paths.join(", "));
      if (record.visibility === "private") lines.push("", "**Privacy boundary:** metadata only; private source and README bodies are not mirrored.");
      lines.push("");
    }
  }
  addSection("Current repositories", active);
  if (historical.length) addSection("Historical repository records", historical);
  lines.push("## Refresh", "",
    "Run GH_TOKEN=... GITHUB_OWNER=" + OWNER + " node scripts/sync-github-repositories.mjs. Add --with-readmes to fetch README files for public repositories only. Review the generated diff before committing.", "");
  return lines.join("\n");
}

async function main() {
  const manifest = await readJson("data/github/repositories.json", { repositories: [], source_coverage: {} });
  const dossierIndex = await readJson("data/github/repository-dossiers.json", { dossiers: [], coverage: {} });
  const previous = new Map((manifest.repositories || []).map((item) => [item.full_name.toLowerCase(), item]));
  const upstream = await listOwnedRepositories();
  const active = upstream.map((repo) => mergeRepository(repo, previous.get(repo.full_name.toLowerCase())));
  const currentNames = new Set(active.map((item) => item.full_name.toLowerCase()));
  const historical = (manifest.repositories || [])
    .filter((item) => !currentNames.has(item.full_name.toLowerCase()))
    .map((item) => ({ ...item, inventory_status: "historical" }));
  const records = [...active, ...historical].sort((a, b) => {
    if (a.inventory_status !== b.inventory_status) return a.inventory_status === "active" ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  if (WITH_READMES) {
    let done = 0;
    for (const repo of upstream) {
      const record = records.find((item) => item.full_name.toLowerCase() === repo.full_name.toLowerCase());
      if (record) await snapshotReadme(repo, record);
      done += 1;
      if (done % 10 === 0) console.log("README fetch progress: " + done + "/" + upstream.length);
    }
  }

  const coverage = {
    ...(manifest.source_coverage || {}),
    total_repositories: active.length,
    current_inventory_count: active.length,
    historical_repository_count: historical.length,
    archive_repository_records: records.length,
    source_snapshotted: records.filter((item) => item.source_archive_status === "snapshotted").length,
    readme_reviewed: records.filter((item) => item.audit_status === "readme-reviewed").length,
    source_snapshotted_without_readme: records.filter((item) => item.source_archive_status === "snapshotted" && item.readme_snapshot_status !== "archived").length,
    empty_repositories: records.filter((item) => item.source_archive_status === "empty-repository").length,
    private_source_excluded: records.filter((item) => item.source_archive_status === "private-source-excluded").length,
    snapshot_policy: "Public repositories only: UTF-8 source snapshots with upstream Git blob SHA and local SHA-256. Private source, secrets, sessions, runtime state and binary assets excluded.",
  };

  manifest.generated_at = TODAY;
  manifest.owner = OWNER;
  manifest.repositories = records;
  manifest.total_repositories = active.length;
  manifest.source_coverage = coverage;
  dossierIndex.generated_at = TODAY;
  dossierIndex.coverage = {
    ...(dossierIndex.coverage || {}),
    current_repositories: active.length,
    historical_repository_records: historical.length,
    total_archive_records: records.length,
  };

  await writeJson("data/github/repositories.json", manifest);
  await writeJson("data/github/repository-dossiers.json", dossierIndex);
  await mkdir(path.join(ROOT, "docs"), { recursive: true });
  await writeFile(path.join(ROOT, "docs", "GITHUB_REPOSITORY_CATALOG.md"),
    renderCatalog(records, dossierIndex.dossiers, coverage), "utf8");

  console.log("GitHub inventory refreshed: " + active.length + " active, " + historical.length + " historical.");
  console.log("Markdown catalogue generated: docs/GITHUB_REPOSITORY_CATALOG.md");
  console.log("README fetching: " + (WITH_READMES ? "enabled for public repositories" : "disabled; add --with-readmes to enable"));
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
