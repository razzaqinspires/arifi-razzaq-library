# Git Autonomy Operations

## Purpose and boundaries

Git Autonomy observes repositories owned by `razzaqinspires`. It records repository metadata, public root-file inventories, selected tracked-path risk indicators, and public Issues/Pull Requests. It writes inventory and governance records only to `arifi-razzaq-library`.

Child repositories are strictly read-only. The automation must not push source, create branches, change settings, close issues, merge pull requests, publish releases, delete repositories, or rewrite child Git history. Private repositories contribute metadata only. Private source, README bodies, and issue details must never enter public Library records.

A path-name alert is a triage signal, not proof of credential exposure. Never copy suspected secret contents into an issue, report, or public archive.

## Required secret

Configure `GH_AUTONOMY_TOKEN` in repository Settings → Secrets and variables → Actions.

Use a fine-grained token with resource owner `razzaqinspires`, access to all repositories needed for the owner inventory, and read-only permissions:
- Metadata: Read
- Contents: Read
- Issues: Read
- Pull requests: Read

Do not place the token in a tracked file, shell history, workflow output, issue body, or command-line argument. Rotate it if exposure is suspected.

The workflow's built-in `GITHUB_TOKEN` is separate. It is scoped to this Library repository and receives write permissions only in the inventory job so it can update generated Library state and its single governance summary issue.

## Run and verify

1. Confirm the secret exists without printing its value.
2. Open Actions → **Git Autonomy — repository governance**.
3. Select **Run workflow** on the default branch.
4. Confirm the job completes successfully and inspect `data/github/git-autonomy-report.json`.
5. Check repository counts, public/private boundaries, tree-scan status, issue counts, and event totals.
6. Review findings as the repository owner. Do not delete files or rotate sessions based solely on a path-name alert.
7. Confirm `/git` reflects the new report after deployment.

The scheduled workflow runs every six hours. A missing read token must fail closed; it must never publish a partial inventory as complete.

## Findings triage

For a high-severity path finding:
1. Inspect the exact path and its Git history in the named child repository without copying sensitive contents into the Library.
2. If a real credential or session is present, revoke or rotate it at the issuing provider.
3. Review repository history and backups; deleting the current file alone does not invalidate leaked credentials.
4. Record only remediation status and safe metadata in the Library governance issue.

For `ocha-lidya-bot`, previously observed operational JSON/JSONL/backup path names remain a review priority. The earlier scan did not establish that secrets were present. Verify the current repository and revoke affected sessions only if exposure is confirmed.

## Data integrity and archive layout

- Generated repository and issue state: `data/github/`
- Append-only event history: `git/history/events.jsonl`
- Repository scan state: `git/state/`
- SHA-256 manifest: `archive/manifests/SHA256SUMS.txt`
- Agent and contributor instructions: `docs/governance/AGENTS.md`

When changing the set of generated files, update both the manifest writer and workflow staging paths in the same change.

## Verification limits

This automation is not a complete secret scanner, dependency vulnerability scanner, license audit, source-code review, runtime test, or deployment test. README and metadata review must never be presented as proof that a repository is production-ready.
