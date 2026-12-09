#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const gitDir = execFileSync("git", ["rev-parse", "--git-dir"], { cwd: root, encoding: "utf8" }).trim();
const hooksDir = path.resolve(root, gitDir, "hooks");
await mkdir(hooksDir, { recursive: true });
const templates = [
  ["pre-commit", path.join(root, "git/hooks/pre-commit")],
  ["post-commit", path.join(root, "git/hooks/post-commit")]
];
for (const [name, source] of templates) {
  const target = path.join(hooksDir, name);
  let existing = "";
  try { existing = await readFile(target, "utf8"); } catch {}
  if (existing && !existing.includes("ARIFI_RAZZAQ_LIBRARY_GIT_AUTONOMY")) {
    if (!process.argv.includes("--force")) throw new Error("Existing custom hook found at " + target + "; review it or rerun with --force.");
  }
  await writeFile(target, await readFile(source, "utf8"), { mode: 0o755 });
  console.log("Installed " + name + " hook.");
}
