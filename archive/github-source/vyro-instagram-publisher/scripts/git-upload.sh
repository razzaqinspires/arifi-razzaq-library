#!/usr/bin/env bash
set -Eeuo pipefail

MESSAGE="${1:-feat: upgrade VYRO Instagram Publisher to v1.3.0}"

if ! git rev-parse --show-toplevel >/dev/null 2>&1; then
  echo "Error: run this inside the existing Git repository clone." >&2
  exit 1
fi

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
BRANCH="$(git branch --show-current)"
if [[ -z "$BRANCH" ]]; then
  echo "Error: detached HEAD. Checkout the target branch first." >&2
  exit 1
fi
if ! git remote get-url origin >/dev/null 2>&1; then
  echo "Error: remote 'origin' is not configured." >&2
  exit 1
fi

echo "[1/5] Stage changes"
git add .

if git diff --cached --quiet; then
  echo "No staged changes; nothing to commit."
  exit 0
fi

echo "[2/5] Check staged file paths for common secret files"
if git diff --cached --name-only | grep -E '(^|/)\.env($|\.)|(^|/)(id_rsa|id_ed25519|credentials\.json|secrets?\.json)$|\.(pem|p12|pfx|key)$' | grep -vE '(^|/)\.env\.example$'; then
  echo "Error: possible secret file staged. Unstage it and inspect before continuing." >&2
  exit 1
fi

echo "[3/5] Validate staged diff"
git diff --cached --check

echo "[4/5] Review commit contents"
git status --short
echo
echo "Repository : $ROOT"
echo "Branch     : $BRANCH"
echo "Commit msg : $MESSAGE"
read -r -p "Continue with commit and push? [y/N] " CONFIRM
if [[ "$CONFIRM" != "y" && "$CONFIRM" != "Y" ]]; then
  echo "Cancelled. Changes remain staged; no commit or push was made."
  exit 0
fi

git commit -m "$MESSAGE"
echo "[5/5] Push origin/$BRANCH"
git push origin "$BRANCH"
echo "Upload completed. Verify the resulting commit on GitHub."
