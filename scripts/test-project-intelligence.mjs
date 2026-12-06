import assert from "node:assert/strict";
import { buildProjectIntelligence } from "../lib/project-intelligence.mjs";

const repos = [
  { name: "alpha", category: "Web", auditStatus: "readme-reviewed", archiveStatus: "snapshotted", archivedFileCount: 3, hasDossier: true, stack: "Next.js; React; TypeScript", pushedAt: "2026-12-04T00:00:00Z", updatedAt: null },
  { name: "beta", category: "AI", auditStatus: "source-reviewed-no-readme", archiveStatus: "snapshotted", archivedFileCount: 5, hasDossier: true, stack: "Python; PyTorch", pushedAt: "2026-12-05T00:00:00Z", updatedAt: null },
  { name: "gamma", category: "Web", auditStatus: "source-inventory-only", archiveStatus: "empty-repository", archivedFileCount: 0, hasDossier: false, stack: "", pushedAt: null, updatedAt: "2026-12-03T00:00:00Z" },
  { name: "delta", category: "Tools", auditStatus: null, archiveStatus: null, archivedFileCount: 2, hasDossier: false, stack: "Node.js", pushedAt: null, updatedAt: null },
  { name: "epsilon", category: "Tools", auditStatus: "empty-or-no-files", archiveStatus: "empty-repository", archivedFileCount: 0, hasDossier: false, stack: "", pushedAt: null, updatedAt: null },
];

const result = buildProjectIntelligence(repos, "2026-12-04");
assert.equal(result.metrics.repositories, 5);
assert.equal(result.metrics.sourceSnapshots, 2);
assert.equal(result.metrics.archivedFiles, 10);
assert.equal(result.metrics.reviewed, 2);
assert.equal(result.metrics.dossierRecords, 2);
assert.deepEqual(result.categories, [{name:"Web",count:2},{name:"AI",count:1},{name:"Tools",count:1}]);
assert.deepEqual(result.evidence.map(x=>x.count), [1,1,1,1,1]);
assert.deepEqual(result.archives.map(x=>x.count), [2,2,1]);
assert.equal(result.technologies.find(x=>x.label==="Next.js").count, 1);
assert.equal(result.recent[0].name, "beta");
assert.equal(result.recent[1].name, "alpha");
assert.equal(result.recent[2].name, "gamma");
console.log("Project intelligence summary tests passed.");
