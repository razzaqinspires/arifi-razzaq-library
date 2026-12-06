import { lstat, readFile, realpath, stat } from "node:fs/promises";
import { basename, extname, resolve, sep } from "node:path";

const MAX_PREVIEW_BYTES = 350 * 1024;
const MAX_BATCH_BYTES = 2 * 1024 * 1024;
const SAFE_BATCH_NAME = /^\d{4}-\d{2}-\d{2}-batch-\d+\.json$/;
const SAFE_REPOSITORY_NAME = /^[A-Za-z0-9._-]+$/;
const ALLOWED_EXTENSIONS = new Set([
  ".md", ".mdx", ".markdown", ".txt", ".json", ".js", ".mjs", ".cjs",
  ".ts", ".tsx", ".jsx", ".py", ".sh", ".bash", ".yml", ".yaml", ".toml",
  ".ini", ".cfg", ".conf", ".css", ".scss", ".html", ".htm", ".sql", ".rs",
  ".go", ".java", ".kt", ".dart", ".swift", ".c", ".h", ".cc", ".cpp",
  ".hpp", ".php", ".rb", ".vue", ".svelte", ".xml", ".prisma", ".graphql",
  ".gql", ".properties", ".gradle", ".lock",
]);
const ALLOWED_BASENAMES = new Set([
  ".gitignore", ".dockerignore", ".env.example", "dockerfile", "makefile",
  "license", "license.md", "notice", "procfile", "cmakelists.txt",
  "requirements.txt", "gemfile", "rakefile", "brewfile",
]);

function isSafeRelativePath(value) {
  if (typeof value !== "string" || !value || value.startsWith("/") || value.includes("\\") || value.includes("\0")) return false;
  return value.split("/").every((segment) => segment && segment !== "." && segment !== "..");
}

function isTextSource(value) {
  const name = basename(value).toLowerCase();
  return ALLOWED_BASENAMES.has(name) || ALLOWED_EXTENSIONS.has(extname(name));
}

function isWithin(parent, target) {
  return target.startsWith(parent.endsWith(sep) ? parent : parent + sep);
}

function success(content, sourceType, sourceBlobSha) {
  return {
    ok: true,
    content,
    sourceType,
    sourceBlobSha: /^[a-f0-9]{40}$/i.test(sourceBlobSha || "") ? sourceBlobSha : null,
    bytes: Buffer.byteLength(content, "utf8"),
    lines: content.length ? content.split(/\r?\n/).length - (/\r?\n$/.test(content) ? 1 : 0) : 0,
  };
}

function failure(message) {
  return { ok: false, message };
}

export async function readGithubSourceSnapshot({
  archiveRoot = resolve(process.cwd(), "archive/github-source"),
  repoName,
  fullName,
  relativePath,
  allowedPaths = [],
  batchFiles = [],
  maxBytes = MAX_PREVIEW_BYTES,
}) {
  if (!SAFE_REPOSITORY_NAME.test(repoName || "") || !/^[-A-Za-z0-9_.]+\/[-A-Za-z0-9_.]+$/.test(fullName || "")) {
    return failure("Identitas repository tidak valid untuk pembacaan snapshot.");
  }
  if (!isSafeRelativePath(relativePath) || !allowedPaths.includes(relativePath)) {
    return failure("Path ini tidak tercatat sebagai file source snapshot pada manifest repository.");
  }
  if (!isTextSource(relativePath)) {
    return failure("Pratinjau inline hanya tersedia untuk format source teks yang didukung.");
  }

  const archiveBase = resolve(archiveRoot);
  const repoBase = resolve(archiveBase, repoName);
  if (!isWithin(archiveBase, repoBase)) return failure("Lokasi snapshot tidak valid.");

  const directPath = resolve(repoBase, ...relativePath.split("/"));
  if (!isWithin(repoBase, directPath)) return failure("Path source keluar dari direktori arsip repository.");

  try {
    const resolvedRepoBase = await realpath(repoBase);
    const resolvedDirectPath = await realpath(directPath);
    if (!isWithin(resolvedRepoBase, resolvedDirectPath)) return failure("Path snapshot mengarah keluar dari direktori arsip repository.");
    const info = await lstat(resolvedDirectPath);
    if (!info.isFile()) return failure("Path snapshot bukan file reguler.");
    if (info.size > maxBytes) return failure("File melebihi batas pratinjau " + Math.round(maxBytes / 1024) + " KB. Snapshot tetap tersimpan; buka melalui paket arsip.");
    return success(await readFile(resolvedDirectPath, "utf8"), "direct", null);
  } catch (error) {
    if (!error || error.code !== "ENOENT") return failure("Snapshot langsung tidak dapat dibaca.");
  }

  const batchBase = resolve(archiveBase, "batches");
  for (const batchName of batchFiles) {
    if (!SAFE_BATCH_NAME.test(batchName)) continue;
    const batchPath = resolve(batchBase, batchName);
    if (!isWithin(batchBase, batchPath)) continue;
    try {
      const resolvedBatchBase = await realpath(batchBase);
      const resolvedBatchPath = await realpath(batchPath);
      if (!isWithin(resolvedBatchBase, resolvedBatchPath)) continue;
      const info = await lstat(resolvedBatchPath);
      if (!info.isFile() || info.size > MAX_BATCH_BYTES) continue;
      const bundle = JSON.parse(await readFile(resolvedBatchPath, "utf8"));
      if (bundle.format !== "arifi-razzaq-library-source-bundle-v1" || !Array.isArray(bundle.entries)) continue;
      const entry = bundle.entries.find((item) => item && item.repository === fullName && item.path === relativePath && item.encoding === "utf-8" && typeof item.content === "string");
      if (!entry) continue;
      if (Buffer.byteLength(entry.content, "utf8") > maxBytes) return failure("File melebihi batas pratinjau " + Math.round(maxBytes / 1024) + " KB. Snapshot batch tetap dipertahankan.");
      return success(entry.content, "batch", entry.source_blob_sha);
    } catch {
      continue;
    }
  }

  return failure("File tercatat pada inventaris, tetapi salinan langsung atau entry bundle yang cocok belum ditemukan. Status ini tidak mengubah arsip sumber.");
}
