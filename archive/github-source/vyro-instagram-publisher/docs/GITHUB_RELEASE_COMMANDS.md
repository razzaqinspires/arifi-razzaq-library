# GitHub Release Commands

This release is delivered as a ZIP. No remote repository has been modified by creating it.

## Recommended workflow

Extract the ZIP, clone the existing repository, copy the release files into the clone (the `cp` command below preserves `.github` and other dotfiles), inspect the staged diff, then commit and push:

```bash
unzip VYRO_INSTAGRAM_PUBLISHER_v1.3.0_SOURCE.zip

git clone https://github.com/razzaqinspires/vyro-instagram-publisher.git
cd vyro-instagram-publisher

cp -a ../vyro-instagram-publisher-v1.3.0/. .

git add .
git diff --cached --check
git status --short

git commit -m "feat: upgrade VYRO Instagram Publisher to v1.3.0"
git push origin main
```

Run the commands from a directory where the extracted release folder is a sibling of the clone. Do not copy an extracted `.git` directory over the clone. This release ZIP does not contain one.

## Guarded helper

The repository also includes:

```bash
bash scripts/git-upload.sh "feat: upgrade VYRO Instagram Publisher to v1.3.0"
```

It runs `git add .`, checks common secret file names, runs `git diff --cached --check`, displays staged changes, asks for confirmation, commits, and pushes the current branch to `origin`. If you decline, files remain staged and no commit or push occurs.

Before confirming, inspect `git status --short` and `git diff --cached`. Never push `.env`, access tokens, signed media URLs, private keys, audit logs, or user media.
