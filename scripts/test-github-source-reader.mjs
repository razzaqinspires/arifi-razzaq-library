import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readGithubSourceSnapshot } from "../lib/github-source-reader.mjs";

const root = await mkdtemp(join(tmpdir(), "arifi-source-reader-"));
try {
  const directRepo = join(root, "direct-demo");
  const batchDir = join(root, "batches");
  await mkdir(join(directRepo, "src"), { recursive: true });
  await mkdir(batchDir, { recursive: true });

  const directText = "# Snapshot README\n\nDirect source works.\n";
  await writeFile(join(directRepo, "README.md"), directText);
  const batchText = "export const answer = 42;\n";
  const batchName = "2026-12-02-batch-01.json";
  await writeFile(join(batchDir, batchName), JSON.stringify({
    format: "arifi-razzaq-library-source-bundle-v1",
    entries: [{ repository: "razzaqinspires/bundled-demo", ref: "main", path: "src/main.js", source_blob_sha: "a".repeat(40), encoding: "utf-8", content: batchText }],
  }));

  const direct = await readGithubSourceSnapshot({
    archiveRoot: root, repoName: "direct-demo", fullName: "razzaqinspires/direct-demo",
    relativePath: "README.md", allowedPaths: ["README.md"],
  });
  assert.equal(direct.ok, true);
  if (direct.ok) {
    assert.equal(direct.content, directText);
    assert.equal(direct.sourceType, "direct");
    assert.equal(direct.lines, 3);
  }

  const bundled = await readGithubSourceSnapshot({
    archiveRoot: root, repoName: "bundled-demo", fullName: "razzaqinspires/bundled-demo",
    relativePath: "src/main.js", allowedPaths: ["src/main.js"], batchFiles: [batchName],
  });
  assert.equal(bundled.ok, true);
  if (bundled.ok) {
    assert.equal(bundled.content, batchText);
    assert.equal(bundled.sourceType, "batch");
    assert.equal(bundled.sourceBlobSha, "a".repeat(40));
  }

  const traversal = await readGithubSourceSnapshot({
    archiveRoot: root, repoName: "direct-demo", fullName: "razzaqinspires/direct-demo",
    relativePath: "../outside.txt", allowedPaths: ["../outside.txt"],
  });
  assert.equal(traversal.ok, false);

  const unlisted = await readGithubSourceSnapshot({
    archiveRoot: root, repoName: "direct-demo", fullName: "razzaqinspires/direct-demo",
    relativePath: "README.md", allowedPaths: [],
  });
  assert.equal(unlisted.ok, false);

  const unsupported = await readGithubSourceSnapshot({
    archiveRoot: root, repoName: "direct-demo", fullName: "razzaqinspires/direct-demo",
    relativePath: "image.png", allowedPaths: ["image.png"],
  });
  assert.equal(unsupported.ok, false);

  await writeFile(join(directRepo, "src", "large.js"), "x".repeat(64));
  const tooLarge = await readGithubSourceSnapshot({
    archiveRoot: root, repoName: "direct-demo", fullName: "razzaqinspires/direct-demo",
    relativePath: "src/large.js", allowedPaths: ["src/large.js"], maxBytes: 32,
  });
  assert.equal(tooLarge.ok, false);

  console.log("GitHub source reader tests passed: direct, batch, path allowlist, traversal, file type, and size boundary.");
} finally {
  await rm(root, { recursive: true, force: true });
}
