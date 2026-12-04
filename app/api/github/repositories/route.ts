import repositoryIndex from "@/data/github/repositories.json";
import dossierIndex from "@/data/github/repository-dossiers.json";
import { getRepositoryCategory } from "@/lib/github-categories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

type RepositoryRecord = {
  id: string; full_name: string; name: string; visibility: string; default_branch: string;
  size_kb: number; archived: boolean; url: string; description?: string | null;
  language?: string | null; topics?: string[]; audit_status?: string;
  source_archive_status?: string; inventory_status?: string; updated_at?: string | null;
  pushed_at?: string | null; stargazers_count?: number; forks_count?: number;
};
type DossierRecord = { name: string; summary?: string; stack?: string; files?: string[]; limits?: string };
const dossierByName = new Map((dossierIndex.dossiers as DossierRecord[]).map((dossier) => [dossier.name.toLowerCase(), dossier]));

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const q = (params.get("q") || "").trim().toLowerCase().slice(0, 120);
  const category = params.get("category") || "Semua";
  const sort = params.get("sort") || "name";
  const all = (repositoryIndex.repositories as RepositoryRecord[])
    .filter((repo) => repo.visibility === "public" && repo.inventory_status !== "historical")
    .map((repo) => {
      const dossier = dossierByName.get(repo.name.toLowerCase());
      const context = [dossier?.summary, dossier?.stack, ...(dossier?.files || [])].filter(Boolean).join(" ");
      return { ...repo, category: getRepositoryCategory(repo, context) };
    });
  const searchable = all.filter((repo) => {
    const dossier = dossierByName.get(repo.name.toLowerCase());
    const haystack = [repo.name, repo.full_name, repo.description, repo.language, repo.default_branch, repo.audit_status, repo.source_archive_status, ...(repo.topics || []), dossier?.summary, dossier?.stack, ...(dossier?.files || [])].filter(Boolean).join(" ").toLowerCase();
    return !q || haystack.includes(q);
  });
  const filtered = searchable.filter((repo) => category === "Semua" || repo.category === category);
  filtered.sort((a, b) => sort === "size" ? (b.size_kb || 0) - (a.size_kb || 0) : sort === "updated" ? String(b.pushed_at || b.updated_at || "").localeCompare(String(a.pushed_at || a.updated_at || "")) : sort === "stars" ? (b.stargazers_count || 0) - (a.stargazers_count || 0) : sort === "forks" ? (b.forks_count || 0) - (a.forks_count || 0) : a.name.localeCompare(b.name));
  const categories = Array.from(new Set(all.map((repo) => repo.category))).sort();
  const categoryCounts = Object.fromEntries(categories.map((name) => [name, searchable.filter((repo) => repo.category === name).length]));
  return Response.json({
    repositories: filtered, categories, categoryCounts, filteredTotal: filtered.length, matchedTotal: searchable.length, total: all.length,
    publicCount: all.length,
    privateExcluded: (repositoryIndex.repositories as RepositoryRecord[]).filter((repo) => repo.visibility === "private").length,
    generatedAt: repositoryIndex.generated_at,
  }, { headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=3600" } });
}
