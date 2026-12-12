#!/usr/bin/env node
/**
 * Git Autonomy: cross-repository observer and append-only governance ledger.
 * Child repositories are read-only. All writes are confined to this Library.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OWNER = process.env.GITHUB_OWNER || "razzaqinspires";
const LIBRARY = process.env.GITHUB_REPOSITORY || OWNER + "/arifi-razzaq-library";
const API = (process.env.GITHUB_API_URL || "https://api.github.com").replace(/\/$/, "");
const TOKEN = process.env.GH_AUTONOMY_TOKEN || process.env.GH_TOKEN;
const WRITE_TOKEN = process.env.GIT_AUTONOMY_WRITE_TOKEN || process.env.GITHUB_TOKEN;
const DRY_RUN = process.argv.includes("--dry-run");
const CONCURRENCY = Math.max(1, Math.min(12, Number(process.env.GIT_AUTONOMY_CONCURRENCY || 6)));

export function normalizeRepository(repo) {
  const owner = repo.owner?.login || repo.full_name?.split("/")[0] || "";
  const name = repo.name || repo.full_name?.split("/")[1] || "";
  return {
    id: String(repo.id), full_name: repo.full_name || owner + "/" + name, name, owner,
    visibility: repo.visibility || (repo.private ? "private" : "public"),
    private: Boolean(repo.private || repo.visibility === "private"), archived: Boolean(repo.archived),
    default_branch: repo.default_branch || "main", description: repo.description || null,
    language: repo.language || null, license: repo.license?.spdx_id || null,
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    created_at: repo.created_at || null, updated_at: repo.updated_at || null, pushed_at: repo.pushed_at || null,
    stargazers_count: Number(repo.stargazers_count || 0), forks_count: Number(repo.forks_count || 0),
    html_url: repo.html_url || "https://github.com/" + (repo.full_name || owner + "/" + name),
    size_kb: Number.isFinite(Number(repo.size)) ? Number(repo.size) : null
  };
}

export function isSensitivePath(filePath) {
  const lower = String(filePath || "").replaceAll("\\", "/").toLowerCase();
  if (lower === "git/history/events.jsonl") return false;
  if (/(^|\/)\.env\.example$/.test(lower) || /\.example\.(json|ya?ml|toml)$/.test(lower)) return false;
  return /(^|\/)\.env($|\.)/.test(lower)
    || /(^|\/)(secrets?|credentials?|private-vault|sessions?|session-store)(\/|$)/.test(lower)
    || /(^|\/)data\/(operations|runtime|private|secrets|auth|journal|replica|archives)(\/|$)/.test(lower)
    || /(^|\/)config\/runtime\.json$/.test(lower)
    || /(^|\/)[^/]*(auth|session|recovery|credential|token|cookie|traffic|incident)[^/]*\.(json|jsonl|log|bak|db|sqlite)$/i.test(lower)
    || /\.(pem|key|p12|pfx|sqlite|db|log|jsonl|bak)$/i.test(lower);
}

export function summarizeIssues(issues = []) {
  const open = issues.filter((item) => item.state === "open");
  return {
    open_issues: open.filter((item) => !item.pull_request).length,
    open_pull_requests: open.filter((item) => Boolean(item.pull_request)).length
  };
}

export function metadataFingerprint(repo) {
  const fields = ["visibility", "archived", "default_branch", "description", "language", "license", "topics", "pushed_at"];
  return createHash("sha256").update(JSON.stringify(fields.map((key) => [key, repo[key] ?? null]))).digest("hex");
}

export function buildIssueEvents(previous = {}, current = [], baseline = false, repository = "") {
  const events = [], next = {};
  for (const issue of current) {
    const key = String(issue.number);
    const normalized = {
      number: issue.number, id: issue.id, title: issue.title, state: issue.state,
      updated_at: issue.updated_at, html_url: issue.html_url,
      is_pull_request: Boolean(issue.pull_request), merged_at: issue.pull_request?.merged_at || null
    };
    next[key] = normalized;
    const old = previous[key], kind = normalized.is_pull_request ? "pull_request" : "issue";
    if (!old) events.push({ type: baseline ? kind + ".baseline_observed" : kind + ".created", repository, number: issue.number, title: issue.title, state: issue.state, url: issue.html_url, at: issue.created_at || issue.updated_at });
    else if (old.state !== normalized.state) {
      const transition = normalized.state === "closed" ? (normalized.is_pull_request && normalized.merged_at ? "pull_request.merged" : kind + ".closed") : kind + ".reopened";
      events.push({ type: transition, repository, number: issue.number, title: issue.title, url: issue.html_url, previous_state: old.state, state: normalized.state, at: new Date().toISOString() });
    } else if (old.updated_at !== normalized.updated_at || old.merged_at !== normalized.merged_at) {
      events.push({ type: kind + ".updated", repository, number: issue.number, title: issue.title, url: issue.html_url, previous_updated_at: old.updated_at, updated_at: normalized.updated_at, at: new Date().toISOString() });
    }
  }
  if (!baseline) for (const [key, old] of Object.entries(previous)) {
    if (!next[key]) events.push({ type: old.is_pull_request ? "pull_request.closed_or_removed" : "issue.closed_or_removed", repository, number: Number(key), title: old.title, url: old.html_url, at: new Date().toISOString() });
  }
  return { events, next };
}

export async function mapLimit(items, limit, worker) {
  const output = new Array(items.length);
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const index = cursor++;
      if (index >= items.length) return;
      output[index] = await worker(items[index], index);
    }
  }));
  return output;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function api(route, options = {}, token = TOKEN) {
  if (!token) throw new Error("GitHub token is not configured.");
  const url = route.startsWith("http") ? route : API + route;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, {
      ...options,
      headers: {
        Accept: "application/vnd.github+json", Authorization: "Bearer " + token,
        "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "arifi-razzaq-library-git-autonomy",
        ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers
      }
    });
    if (response.ok) return response.status === 204 ? null : response.json();
    const body = await response.text();
    if ((response.status === 403 || response.status === 429 || response.status >= 500) && attempt < 4) {
      const retry = Number(response.headers.get("retry-after") || 0);
      await sleep(Math.max(retry * 1000, 1000 * (attempt + 1)));
      continue;
    }
    const error = new Error("GitHub API " + response.status + " " + url + ": " + body.slice(0, 240));
    error.status = response.status;
    throw error;
  }
  throw new Error("GitHub API retry budget exhausted.");
}

async function listPages(route, key = null) {
  const result = [];
  for (let page = 1; page <= 50; page += 1) {
    const data = await api(route + (route.includes("?") ? "&" : "?") + "per_page=100&page=" + page);
    const batch = Array.isArray(data) ? data : Array.isArray(data?.[key]) ? data[key] : [];
    result.push(...batch);
    if (batch.length < 100) break;
  }
  return result;
}

async function discoverRepositories() {
  const all = await listPages("/user/repos?visibility=all&affiliation=owner&sort=updated&direction=desc");
  return all.filter((repo) => (repo.owner?.login || "").toLowerCase() === OWNER.toLowerCase()).map(normalizeRepository);
}

async function readJson(relative, fallback) {
  try { return JSON.parse(await readFile(path.join(ROOT, relative), "utf8")); }
  catch (error) { if (error.code === "ENOENT") return fallback; throw error; }
}

async function atomicJson(relative, value) {
  const target = path.join(ROOT, relative);
  await mkdir(path.dirname(target), { recursive: true });
  const temporary = target + ".tmp";
  await writeFile(temporary, JSON.stringify(value, null, 2) + "\n", "utf8");
  await rename(temporary, target);
}

async function readRoot(repo) {
  if (repo.private) return { status: "private-metadata-only", files: [], directories: [] };
  try {
    const entries = await api("/repos/" + repo.full_name + "/contents/");
    const files = Array.isArray(entries) ? entries.filter((x) => x.type === "file").map((x) => x.name).sort() : [];
    const directories = Array.isArray(entries) ? entries.filter((x) => x.type === "dir").map((x) => x.name).sort() : [];
    return {
      status: "read", files, directories,
      has_readme: files.some((x) => /^readme(?:\.|$)/i.test(x)),
      has_license: files.some((x) => /^license(?:\.|$)/i.test(x)),
      has_workflows: directories.includes(".github"),
      has_package_manifest: files.some((x) => /^(package\.json|Cargo\.toml|pyproject\.toml|go\.mod|pubspec\.yaml)$/i.test(x)),
      has_tests: directories.some((x) => /^(test|tests|__tests__)$/i.test(x))
    };
  } catch (error) {
    if (error.status === 404) return { status: "empty-or-no-root", files: [], directories: [] };
    return { status: "unavailable", error: error.message, files: [], directories: [] };
  }
}

async function readRepositoryIssues(repo) {
  if (repo.private) return [];
  try { return await listPages("/repos/" + repo.full_name + "/issues?state=all&sort=updated&direction=desc"); }
  catch (error) { if (error.status === 404 || error.status === 410) return []; throw error; }
}

async function readRepositorySignals(repo) {
  if (repo.private) return {
    status: "private-metadata-only", branch_count: null, branches: [],
    branches_truncated: false, latest_release: null, release_status: "private-metadata-only"
  };
  try {
    const [branches, release] = await Promise.all([
      listPages("/repos/" + repo.full_name + "/branches"),
      api("/repos/" + repo.full_name + "/releases/latest").catch((error) => {
        if (error.status === 404) return null;
        throw error;
      })
    ]);
    return {
      status: "scanned",
      branch_count: branches.length,
      branches: branches.slice(0, 50).map((item) => item.name),
      branches_truncated: branches.length > 50,
      latest_release: release ? {
        tag_name: release.tag_name, name: release.name || release.tag_name,
        published_at: release.published_at, html_url: release.html_url,
        prerelease: Boolean(release.prerelease), draft: Boolean(release.draft)
      } : null,
      release_status: release ? "found" : "no-release"
    };
  } catch (error) {
    return { status: "unavailable", branch_count: null, branches: [], branches_truncated: false, latest_release: null, release_status: "unavailable", error: error.message };
  }
}

async function auditTree(repo) {
  if (repo.private) return { status: "private-source-not-scanned", risky_paths: [] };
  try {
    const tree = await api("/repos/" + repo.full_name + "/git/trees/" + encodeURIComponent(repo.default_branch) + "?recursive=1");
    const risky = (tree.tree || []).filter((entry) => entry.type === "blob" && isSensitivePath(entry.path)).map((entry) => entry.path).slice(0, 100);
    return { status: tree.truncated ? "truncated" : "scanned", truncated: Boolean(tree.truncated), risky_paths: risky };
  } catch (error) { return { status: "unavailable", error: error.message, risky_paths: [] }; }
}

function repoFindings(repo, root, treeAudit) {
  const findings = [];
  const add = (severity, code, message, paths = []) => findings.push({ severity, code, repository: repo.full_name, message, paths });
  if (root.status === "read") {
    if (!root.has_readme) add("medium", "missing-readme", "Root README is not present.");
    if (!root.has_license) add("low", "missing-license", "Root license file was not detected.");
    if (!root.has_workflows) add("low", "missing-workflows", "No root .github directory was detected.");
    if (!root.has_tests) add("low", "missing-test-directory", "No conventional root test directory was detected; this does not prove tests are absent.");
  }
  if (treeAudit.risky_paths?.length) add("high", "sensitive-path-review", "Tracked paths resemble runtime state, credentials, logs, backups, or session data. Path names are indicators only; inspect contents and Git history before deciding whether a secret was exposed.", treeAudit.risky_paths);
  if (treeAudit.status === "truncated") add("medium", "tree-scan-truncated", "Git tree was truncated; path audit is incomplete.");
  return findings;
}

function appendEvents(existing, events) {
  const lines = existing.split("\n").filter(Boolean);
  const known = new Set(lines.map((line) => { try { return JSON.parse(line).event_id; } catch { return null; } }).filter(Boolean));
  const additions = [];
  for (const event of events) {
    const identity = { ...event };
    delete identity.at;
    const payload = { ...event, event_id: createHash("sha256").update(JSON.stringify(identity)).digest("hex") };
    if (!known.has(payload.event_id)) additions.push(JSON.stringify(payload));
  }
  return additions.length ? lines.concat(additions).join("\n") + "\n" : (existing.endsWith("\n") || !existing ? existing : existing + "\n");
}

function renderIssueBody(report) {
  const marker = "<!-- arl-git-autonomy:repository-governance -->";
  const findings = report.findings.slice(0, 80).map((item) =>
    "- **" + item.severity.toUpperCase() + "** " + item.repository + " — " + item.message +
    (item.paths?.length ? "\n  - Paths: " + item.paths.join(", ") : "")).join("\n");
  const newRepos = report.new_repositories.map((item) => "- " + item.name + " — " + item.url).join("\n");
  return marker + "\n# Repository Governance Snapshot\n\nLast scan: " + report.generated_at +
    "\n\n## Coverage\n- Repositories: **" + report.repository_count + "** (" + report.public_repository_count +
    " public, " + report.private_repository_count + " private)\n- Open issues: **" + report.open_issue_count +
    "**\n- Open pull requests: **" + report.open_pull_request_count + "**\n- Findings: **" + report.findings.length +
    "**\n\n## Newly discovered repositories\n" + (newRepos || "No new repositories in this scan.") +
    "\n\n## Findings\n" + (findings || "No current findings from configured checks.") +
    "\n\n## Automation boundaries\n- Child repositories are scanned read-only.\n- No child source is modified, no issue is auto-closed, and no pull request is auto-merged.\n- A path finding is a review signal, not proof that a credential was exposed.\n- Full code, dependency, runtime, and deployment verification remains a separate audit.\n";
}

async function syncSummaryIssue(report) {
  if (process.env.GIT_AUTONOMY_SYNC_ISSUE !== "true" || !WRITE_TOKEN) return { status: "disabled" };
  const marker = "<!-- arl-git-autonomy:repository-governance -->";
  const [owner, name] = LIBRARY.split("/");
  const issues = await api("/repos/" + owner + "/" + name + "/issues?state=open&per_page=100", {}, WRITE_TOKEN);
  const existing = (issues || []).find((item) => !item.pull_request && String(item.body || "").includes(marker));
  const body = renderIssueBody(report);
  if (DRY_RUN) return { status: existing ? "would-update" : "would-create" };
  if (existing) {
    await api("/repos/" + owner + "/" + name + "/issues/" + existing.number, { method: "PATCH", body: JSON.stringify({ title: "Git Autonomy — Repository Governance", body }) }, WRITE_TOKEN);
    return { status: "updated", number: existing.number };
  }
  const created = await api("/repos/" + owner + "/" + name + "/issues", { method: "POST", body: JSON.stringify({ title: "Git Autonomy — Repository Governance", body }) }, WRITE_TOKEN);
  return { status: "created", number: created.number };
}


async function updateShaManifest(relativePaths) {
  const manifestPath = path.join(ROOT, "archive/manifests/SHA256SUMS.txt");
  await mkdir(path.dirname(manifestPath), { recursive: true });
  const existing = await readFile(manifestPath, "utf8");
  let lines = existing.split("\n").filter(Boolean).filter((line) => line.slice(66) !== "AGENTS.md");
  for (const relative of relativePaths) {
    const bytes = await readFile(path.join(ROOT, relative));
    const digest = createHash("sha256").update(bytes).digest("hex");
    lines = lines.filter((line) => line.slice(66) !== relative);
    lines.push(digest + "  " + relative);
  }
  lines = [...new Map(lines.map((line) => [line.slice(66), line])).values()].sort((a, b) => a.slice(66).localeCompare(b.slice(66)));
  const temporary = manifestPath + ".tmp";
  await writeFile(temporary, lines.join("\n") + "\n", "utf8");
  await rename(temporary, manifestPath);
}

async function main() {
  if (!TOKEN) throw new Error("GH_AUTONOMY_TOKEN is required.");
  const [manifest, dossier, oldState] = await Promise.all([
    readJson("data/github/repositories.json", { repositories: [], source_coverage: {} }),
    readJson("data/github/repository-dossiers.json", { dossiers: [], coverage: {} }),
    readJson("git/state/repository-state.json", { initialized: false, repositories: {}, issues: {} })
  ]);
  const repositories = await discoverRepositories();
  const previousByName = new Map((manifest.repositories || []).map((item) => [item.full_name.toLowerCase(), item]));
  const oldRepoState = oldState.repositories || {};
  const rootResults = await mapLimit(repositories, CONCURRENCY, async (repo) => ({ repo, root: await readRoot(repo) }));
  const signalResults = await mapLimit(repositories, CONCURRENCY, async (repo) => ({ repo, signals: await readRepositorySignals(repo) }));
  const issueResults = await mapLimit(repositories, CONCURRENCY, async (repo) => ({ repo, issues: await readRepositoryIssues(repo) }));
  const issueMap = {}, issueEvents = [], issueIndex = [];
  let openIssueCount = 0, openPullRequestCount = 0;
  for (const result of issueResults) {
    const key = result.repo.full_name.toLowerCase(), previous = oldState.issues?.[key] || {};
    const parsed = buildIssueEvents(previous, result.issues, !oldState.initialized, result.repo.full_name);
    issueMap[key] = parsed.next; issueEvents.push(...parsed.events);
    const counts = summarizeIssues(result.issues);
    openIssueCount += counts.open_issues; openPullRequestCount += counts.open_pull_requests;
    issueIndex.push({
      repository: result.repo.full_name, url: result.repo.html_url,
      open_issues: counts.open_issues, open_pull_requests: counts.open_pull_requests,
      issues: result.issues.map((item) => ({
        number: item.number, title: item.title, state: item.state, updated_at: item.updated_at,
        created_at: item.created_at, html_url: item.html_url, author: item.user?.login || null,
        labels: (item.labels || []).map((label) => typeof label === "string" ? label : label.name),
        is_pull_request: Boolean(item.pull_request), draft: Boolean(item.draft), merged_at: item.pull_request?.merged_at || null
      }))
    });
  }
  const rootByName = new Map(rootResults.map((x) => [x.repo.full_name.toLowerCase(), x.root]));
  const signalsByName = new Map(signalResults.map((x) => [x.repo.full_name.toLowerCase(), x.signals]));
  const treeResults = await mapLimit(repositories, CONCURRENCY, async (repo) => {
    const previous = oldRepoState[repo.full_name.toLowerCase()];
    if (!previous || (repo.pushed_at && previous.pushed_at !== repo.pushed_at)) return { repo, audit: await auditTree(repo) };
    return { repo, audit: previous.tree_audit || { status: "unchanged-since-last-scan", risky_paths: [] } };
  });
  const treeByName = new Map(treeResults.map((x) => [x.repo.full_name.toLowerCase(), x.audit]));
  const events = [], findings = [], nextRepoState = [], activeRecords = [];
  const dossiers = new Map((dossier.dossiers || []).map((item) => [item.name.toLowerCase(), item]));
  for (const repo of repositories) {
    const key = repo.full_name.toLowerCase(), previous = oldRepoState[key];
    const root = rootByName.get(key) || { status: "unavailable", files: [], directories: [] };
    const treeAudit = treeByName.get(key) || { status: "not-scanned", risky_paths: [] };
    const signals = signalsByName.get(key) || { status: "not-scanned", branch_count: null, branches: [], latest_release: null, release_status: "not-scanned" };
    const fingerprint = metadataFingerprint(repo);
    if (!previous) events.push({ type: "repository.discovered", repository: repo.full_name, repository_id: repo.id, visibility: repo.visibility, at: new Date().toISOString() });
    else if (previous.metadata_fingerprint && previous.metadata_fingerprint !== fingerprint) events.push({ type: "repository.metadata_changed", repository: repo.full_name, previous_fingerprint: previous.metadata_fingerprint, metadata_fingerprint: fingerprint, pushed_at: repo.pushed_at, at: new Date().toISOString() });
    findings.push(...repoFindings(repo, root, treeAudit));
    nextRepoState.push([key, {
      id: repo.id, full_name: repo.full_name, name: repo.name, visibility: repo.visibility,
      default_branch: repo.default_branch, updated_at: repo.updated_at, pushed_at: repo.pushed_at,
      metadata_fingerprint: fingerprint, root_inventory: root, tree_audit: treeAudit, repository_signals: signals, last_seen_at: new Date().toISOString()
    }]);
    const prior = previousByName.get(key) || {};
    const issueCounts = summarizeIssues(issueResults.find((x) => x.repo.full_name.toLowerCase() === key)?.issues || []);
    const record = {
      ...prior, id: repo.id, full_name: repo.full_name, name: repo.name, visibility: repo.visibility,
      default_branch: repo.default_branch, archived: repo.archived, url: repo.html_url,
      description: repo.description, language: repo.language, license: repo.license, topics: repo.topics,
      created_at: repo.created_at, updated_at: repo.updated_at, pushed_at: repo.pushed_at,
      stargazers_count: repo.stargazers_count, forks_count: repo.forks_count, size_kb: repo.size_kb,
      inventory_status: "active", inventory_source: "Git Autonomy authenticated repository scan",
      last_seen_at: new Date().toISOString().slice(0, 10), root_inventory: root,
      tree_audit_status: treeAudit.status, security_path_review_count: treeAudit.risky_paths?.length || 0,
      branch_release_scan_status: signals.status, branch_count: signals.branch_count, branches: signals.branches,
      branches_truncated: signals.branches_truncated, latest_release: signals.latest_release, release_status: signals.release_status,
      open_issue_count: issueCounts.open_issues, open_pull_request_count: issueCounts.open_pull_requests
    };
    if (repo.private) {
      record.source_archive_status = "private-source-excluded";
      record.source_archived_paths = []; record.source_archived_file_count = 0;
      record.readme_snapshot_status = "private-source-excluded";
    }
    activeRecords.push(record);
    if (!dossiers.has(repo.name.toLowerCase())) dossiers.set(repo.name.toLowerCase(), {
      name: repo.name, summary: repo.description || "Repository discovered by Git Autonomy; project summary awaits README review.",
      stack: repo.language || "Not reported", files: root.files || [],
      limits: "Metadata and root inventory only. Source, dependencies, security, runtime and deployment are not verified.",
      readme_present: Boolean(root.has_readme), review_status: "metadata-only"
    });
  }
  for (const old of manifest.repositories || []) if (!nextRepoState.some(([key]) => key === old.full_name.toLowerCase())) {
    activeRecords.push({ ...old, inventory_status: "historical" });
  }
  const allRecords = activeRecords.sort((a, b) => (a.inventory_status === "active" ? 0 : 1) - (b.inventory_status === "active" ? 0 : 1) || a.name.localeCompare(b.name));
  const newRepositories = events.filter((event) => event.type === "repository.discovered").map((event) => {
    const record = allRecords.find((item) => item.full_name === event.repository);
    return { name: record?.name || event.repository.split("/")[1], url: record?.url || "https://github.com/" + event.repository, id: event.repository_id };
  });
  const eventBatch = [...events, ...issueEvents];
  const previousCounts = oldState.last_counts || {};
  if (oldState.initialized && (previousCounts.open_issues !== openIssueCount || previousCounts.open_pull_requests !== openPullRequestCount)) {
    eventBatch.push({ type: "issue_tracker.counts_changed", previous: previousCounts, current: { open_issues: openIssueCount, open_pull_requests: openPullRequestCount }, at: new Date().toISOString() });
  }
  const report = {
    schema_version: 2, intelligence_version: "2.0",
    generated_at: new Date().toISOString(), owner: OWNER, repository_count: repositories.length,
    public_repository_count: repositories.filter((r) => !r.private).length,
    private_repository_count: repositories.filter((r) => r.private).length,
    historical_repository_count: allRecords.filter((r) => r.inventory_status !== "active").length,
    open_issue_count: openIssueCount, open_pull_request_count: openPullRequestCount,
    private_issue_monitoring: "excluded from the public index to protect private repository issue metadata",
    issue_history_mode: "all-states (open and closed issues/pull requests) for public repositories",
    new_repositories: newRepositories, findings,
    findings_by_severity: {
      high: findings.filter((x) => x.severity === "high").length,
      medium: findings.filter((x) => x.severity === "medium").length,
      low: findings.filter((x) => x.severity === "low").length
    },
    tree_scans: treeResults.reduce((acc, item) => { acc[item.audit.status] = (acc[item.audit.status] || 0) + 1; return acc; }, {}),
    branch_release_scans: signalResults.reduce((acc, item) => { acc[item.signals.status] = (acc[item.signals.status] || 0) + 1; return acc; }, {}),
    latest_release_coverage: signalResults.filter((item) => item.signals.latest_release).length,
    history_events_added: eventBatch.length,
    automation_policy: "Public child repositories are scanned read-only. Private repositories contribute metadata only; private issue details are not exported. Library inventory and its single governance issue may be updated. No child issue is closed, no PR is merged, and no source is pushed to child repositories."
  };
  const nextManifest = {
    ...manifest, generated_at: new Date().toISOString().slice(0, 10), owner: OWNER,
    source: "Git Autonomy authenticated GitHub repository scan", total_repositories: repositories.length,
    repositories: allRecords, coverage_note: "Live authenticated inventory. Historical entries are retained. Private source is metadata-only. README and selected source snapshots are separately provenance-tracked.",
    source_coverage: { ...(manifest.source_coverage || {}), total_repositories: repositories.length, current_inventory_count: repositories.length, historical_repository_count: report.historical_repository_count, git_autonomy_last_scan: report.generated_at, git_autonomy_issue_count: openIssueCount, git_autonomy_pull_request_count: openPullRequestCount, branch_inventory: "public repositories; up to 50 branch names per repository", latest_release_inventory: "public repositories; latest published GitHub release" },
    dossier_count: dossiers.size
  };
  const nextDossier = { ...dossier, generated_at: new Date().toISOString().slice(0, 10), dossiers: [...dossiers.values()].sort((a, b) => a.name.localeCompare(b.name)), coverage: { ...(dossier.coverage || {}), current_repositories: repositories.length, total_dossiers: dossiers.size, last_git_autonomy_scan: report.generated_at } };
  const nextState = { schema_version: 2, initialized: true, generated_at: report.generated_at, repositories: Object.fromEntries(nextRepoState), issues: issueMap, last_counts: { open_issues: openIssueCount, open_pull_requests: openPullRequestCount } };
  const issuesIndex = { schema_version: 2, generated_at: report.generated_at, repository_count: repositories.length, open_issue_count: openIssueCount, open_pull_request_count: openPullRequestCount, repositories: issueIndex };
  if (!DRY_RUN) {
    await atomicJson("data/github/repositories.json", nextManifest);
    await atomicJson("data/github/repository-dossiers.json", nextDossier);
    await atomicJson("data/github/issues-index.json", issuesIndex);
    await atomicJson("data/github/git-autonomy-report.json", report);
    await atomicJson("git/state/repository-state.json", nextState);
    const historyPath = path.join(ROOT, "git/history/events.jsonl");
    await mkdir(path.dirname(historyPath), { recursive: true });
    const history = await readFile(historyPath, "utf8").catch((error) => error.code === "ENOENT" ? "" : Promise.reject(error));
    const updated = appendEvents(history, eventBatch);
    if (updated !== history) await writeFile(historyPath, updated, "utf8");
    await updateShaManifest(["README.md", "package.json", "package-lock.json", "docs/governance/AGENTS.md", "docs/GIT_AUTONOMY_OPERATIONS.md", "docs/QA_AND_CHANGELOG.md", "docs/RELEASE-NOTES-v0.24.0.md", "scripts/git-autonomy.mjs", "scripts/test-project-registry.mjs", "scripts/smoke-test.mjs", "scripts/check-visual-assets.mjs", ".github/workflows/git-autonomy.yml", ".github/workflows/quality-checks.yml", "app/projects/page.tsx", "app/projects/[slug]/page.tsx", "app/assets/page.tsx", "app/hub/page.tsx", "app/api/health/route.ts", "app/globals.css", "components/site-header.tsx", "components/project-intelligence-dashboard.tsx", "data/project-registry.json", "data/asset-registry.json", "public/images/covers/lumora-4k.svg", "public/images/covers/whiskay-rpg-4k.svg", "public/images/covers/aisyah-nexora-4k.svg", "public/images/covers/vyro-media-4k.svg", "public/images/covers/razzaq-ventures-4k.svg", "data/github/repositories.json", "data/github/repository-dossiers.json", "data/github/issues-index.json", "data/github/git-autonomy-report.json", "git/state/repository-state.json", "git/history/events.jsonl"]);
  }
  const issueSync = await syncSummaryIssue(report);
  console.log(JSON.stringify({ ...report, issue_sync: issueSync }, null, 2));
}

if (!TOKEN && process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  console.error("Missing GH_AUTONOMY_TOKEN. Configure read-only access to all owned repositories.");
  process.exitCode = 1;
} else if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => { console.error(error.stack || error.message); process.exitCode = 1; });
}
