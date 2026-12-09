#!/usr/bin/env node
import { execFileSync } from "node:child_process";

const forbidden = [
  /^\.env(?:\.|$)(?!example$)/i,
  /(^|\/)(\.private|private-vault|secret-vault|credentials|secrets|sessions?)(\/|$)/i,
  /(^|\/)data\/(operations|runtime|private|secrets|auth|journal|replica|archives)(\/|$)/i,
  /\.(pem|key|p12|pfx|sqlite|db|log|jsonl|bak)$/i
];
const allowedSensitivePaths = new Set(["git/history/events.jsonl"]);
const strongSecrets = [
  /-----BEGIN (?:RSA |OPENSSH |EC |DSA )?PRIVATE KEY-----/,
  /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bAIza[0-9A-Za-z_-]{25,}\b/,
  /\bsk-[A-Za-z0-9_-]{24,}\b/
];
function git(args) {
  return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}
const paths = git(["diff", "--cached", "--name-only", "--diff-filter=ACMR"]).split("\n").filter(Boolean);
const failures = [];
for (const file of paths) {
  if (!allowedSensitivePaths.has(file) && forbidden.some((pattern) => pattern.test(file))) failures.push({ file, reason: "private/runtime path is blocked from staging" });
  let content = "";
  try { content = execFileSync("git", ["show", ":" + file], { encoding: "utf8", maxBuffer: 8 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] }); }
  catch { continue; }
  if (strongSecrets.some((pattern) => pattern.test(content))) failures.push({ file, reason: "high-confidence credential pattern detected; matched value is intentionally not printed" });
}
if (failures.length) {
  console.error("Git policy check blocked this commit:");
  for (const item of failures) console.error("- " + item.file + ": " + item.reason);
  process.exitCode = 1;
} else {
  console.log("Git policy check passed for " + paths.length + " staged path(s).");
}
