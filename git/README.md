# Git Autonomy & Repository Governance

Git Autonomy is the Library's cross-repository observer and governance ledger. It discovers repositories owned by razzaqinspires, inventories public root files, indexes all-state Issues and Pull Requests (open and closed) for public repositories only, audits tracked path names for possible private runtime material, and appends a deduplicated JSONL event history.

## Capabilities

- Repository discovery and metadata reconciliation across paginated owned repositories.
- Public root inventory and change-triggered recursive Git tree path review.
- Open issue and pull-request snapshots across repositories, including baseline, opened, updated and closed/removed events.
- Append-only history at git/history/events.jsonl.
- Machine-readable status at data/github/git-autonomy-report.json and issue index at data/github/issues-index.json.
- One automatically maintained governance issue in this Library repository, when the workflow has issue-write permission.

## Safety boundary

This engine is deliberately read-only against every child repository. It does not commit code, change settings, create branches, close child issues, merge pull requests, publish releases, delete repositories, or rewrite Git history. It only writes this Library's inventory, evidence files, journal and one summary issue. Private repositories contribute metadata only; their source, README bodies and issue details are never copied into this public Library.

A suspicious path is a review indicator, not proof of a leaked credential. It records path names only and never copies the contents of a potentially sensitive file. Any confirmed credential exposure requires revocation and a separate history review.

## Required GitHub secret

Add repository secret GH_AUTONOMY_TOKEN in Settings → Secrets and variables → Actions.

Use a fine-grained personal access token with resource owner razzaqinspires, repository access to all repositories, and read-only permissions:
- Metadata: Read
- Contents: Read
- Issues: Read
- Pull requests: Read

The workflow's built-in GITHUB_TOKEN is separately limited to this Library repository and is used for its inventory commits and the single governance summary issue. It does not write to child repositories.

## Run locally

```bash
GH_AUTONOMY_TOKEN=... GITHUB_OWNER=razzaqinspires node scripts/git-autonomy.mjs --dry-run
GH_AUTONOMY_TOKEN=... GITHUB_OWNER=razzaqinspires node scripts/git-autonomy.mjs
```

Never put tokens in tracked files, shell history, command arguments, or issue bodies. Prefer environment injection from a secure secret manager.

## Local Git hooks

npm run git:hooks:install installs a local pre-commit policy hook and a post-commit metadata journal hook into .git/hooks. The hooks are local to each clone; they are not stored inside the Git object database or automatically installed for other contributors. The post-commit journal is written beneath .git/arifi-razzaq-library-history.jsonl and is local-only. The authoritative shared history is the tracked append-only journal updated by the scheduled workflow.

## Automation cadence and manual run

The GitHub Actions workflow runs every six hours and supports manual dispatch. It serializes concurrent scans, updates the inventory, records events, and commits only when tracked outputs change. If the read-only secret is missing, the workflow fails closed rather than treating a partial repository listing as the complete owner inventory.

## Explicit non-goals

- No automatic code edits or pushes to child repositories.
- No automatic issue closure or pull-request merge.
- No assumption that README presence means code is complete.
- No claim that path-name scanning is a full secret scanner.
- No claim that repository metadata is a dependency, vulnerability, runtime or deployment audit.
