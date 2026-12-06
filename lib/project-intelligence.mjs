export function buildProjectIntelligence(repositories, generatedAt) {
  const categories = new Map();
  const evidence = {
    "readme-reviewed": 0,
    "source-reviewed-no-readme": 0,
    "source-inventory-only": 0,
    "empty-or-no-files": 0,
    "metadata-only": 0,
  };
  const archives = {
    snapshotted: 0,
    "empty-repository": 0,
    "not-recorded": 0,
  };
  const technologies = new Map();
  let archivedFiles = 0;
  let dossierRecords = 0;

  for (const repo of repositories) {
    categories.set(repo.category, (categories.get(repo.category) || 0) + 1);
    const status = repo.auditStatus;
    if (Object.hasOwn(evidence, status)) evidence[status] += 1;
    else evidence["metadata-only"] += 1;

    if (Object.hasOwn(archives, repo.archiveStatus)) archives[repo.archiveStatus] += 1;
    else archives["not-recorded"] += 1;

    archivedFiles += Number.isFinite(repo.archivedFileCount) ? repo.archivedFileCount : 0;
    if (repo.hasDossier) dossierRecords += 1;

    for (const token of (repo.stack || "").split(/[;·,]/)) {
      const label = token.trim().replace(/\s+/g, " ");
      if (!label || /^belum\b/i.test(label)) continue;
      const key = label.toLowerCase();
      const current = technologies.get(key);
      technologies.set(key, { label: current?.label || label, count: (current?.count || 0) + 1 });
    }
  }

  const sortByDate = (a, b) => {
    const aDate = Date.parse(a.pushedAt || a.updatedAt || "") || 0;
    const bDate = Date.parse(b.pushedAt || b.updatedAt || "") || 0;
    return bDate - aDate || a.name.localeCompare(b.name);
  };

  return {
    generatedAt: generatedAt || null,
    metrics: {
      repositories: repositories.length,
      sourceSnapshots: archives.snapshotted,
      archivedFiles,
      reviewed: evidence["readme-reviewed"] + evidence["source-reviewed-no-readme"],
      dossierRecords,
    },
    categories: [...categories.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)),
    evidence: Object.entries(evidence).map(([status, count]) => ({ status, count })),
    archives: Object.entries(archives).map(([status, count]) => ({ status, count })),
    technologies: [...technologies.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)).slice(0, 12),
    recent: [...repositories].sort(sortByDate).slice(0, 6),
  };
}
