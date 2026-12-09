import test from "node:test";
import assert from "node:assert/strict";
import { buildIssueEvents, isSensitivePath, mapLimit, metadataFingerprint, normalizeRepository, summarizeIssues } from "./git-autonomy.mjs";

test("normalizes repository metadata without exposing source", () => {
  const result = normalizeRepository({ id: 12, name: "demo", full_name: "razzaqinspires/demo", private: true, owner: { login: "razzaqinspires" } });
  assert.equal(result.full_name, "razzaqinspires/demo");
  assert.equal(result.visibility, "private");
  assert.equal(result.private, true);
});

test("detects risky tracked paths but exempts documented templates", () => {
  assert.equal(isSensitivePath(".env"), true);
  assert.equal(isSensitivePath(".env.example"), false);
  assert.equal(isSensitivePath("data/operations/whatsapp-traffic.jsonl"), true);
  assert.equal(isSensitivePath("data/runtime/session.json"), true);
  assert.equal(isSensitivePath("src/index.js"), false);
  assert.equal(isSensitivePath("git/history/events.jsonl"), false);
});

test("separates open issues from pull requests", () => {
  assert.deepEqual(summarizeIssues([{ number: 1, state: "open" }, { number: 2, state: "open", pull_request: { url: "x" } }, { number: 3, state: "closed" }]), { open_issues: 1, open_pull_requests: 1 });
});

test("issue baseline is observed without being misclassified as newly opened", () => {
  const result = buildIssueEvents({}, [{ number: 4, title: "Existing", state: "open", updated_at: "2026-12-01", html_url: "https://example.test/4" }], true, "owner/repo");
  assert.equal(result.events[0].type, "issue.baseline_observed");
  assert.equal(Object.keys(result.next).length, 1);
});

test("new and removed issues become distinct history events", () => {
  const before = { "4": { number: 4, title: "Existing", state: "open", updated_at: "2026-12-01", html_url: "https://example.test/4", is_pull_request: false } };
  const result = buildIssueEvents(before, [
    { number: 4, title: "Existing", state: "closed", updated_at: "2026-12-04", html_url: "https://example.test/4" },
    { number: 5, title: "New", state: "open", updated_at: "2026-12-03", html_url: "https://example.test/5" }
  ], false, "owner/repo");
  assert.deepEqual(result.events.map((x) => x.type).sort(), ["issue.closed", "issue.created"]);
});

test("metadata fingerprint changes only when governed fields change", () => {
  const base = { visibility: "public", archived: false, default_branch: "main", description: "x", language: "JS", topics: [], pushed_at: "2026-12-01" };
  assert.equal(metadataFingerprint(base), metadataFingerprint({ ...base }));
  assert.notEqual(metadataFingerprint(base), metadataFingerprint({ ...base, pushed_at: "2026-12-02" }));
});

test("mapLimit preserves item ordering", async () => {
  assert.deepEqual(await mapLimit([1, 2, 3, 4], 2, async (n) => n * 2), [2, 4, 6, 8]);
});

test("records issue reopen and pull request merge transitions", () => {
  const previous = {
    "8": { number: 8, title: "Issue", state: "closed", updated_at: "2026-12-01", html_url: "https://example.test/8", is_pull_request: false },
    "9": { number: 9, title: "PR", state: "open", updated_at: "2026-12-01", html_url: "https://example.test/9", is_pull_request: true, merged_at: null }
  };
  const current = [
    { number: 8, title: "Issue", state: "open", updated_at: "2026-12-02", html_url: "https://example.test/8" },
    { number: 9, title: "PR", state: "closed", updated_at: "2026-12-03", html_url: "https://example.test/9", pull_request: { merged_at: "2026-12-03" } }
  ];
  const result = buildIssueEvents(previous, current, false, "owner/repo");
  assert.deepEqual(result.events.map((x) => x.type).sort(), ["issue.reopened", "pull_request.merged"]);
});
