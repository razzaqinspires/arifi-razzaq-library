import repositoryIndex from "@/data/github/repositories.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

type RepositoryRecord = {
  id: string;
  full_name: string;
  name: string;
  visibility: string;
  default_branch: string;
  size_kb: number;
  archived: boolean;
  url: string;
  description?: string | null;
  language?: string | null;
  topics?: string[];
  audit_status?: string;
  source_archive_status?: string;
  inventory_status?: string;
  updated_at?: string | null;
};

function categoryFor(repo: RepositoryRecord) {
  const text = [repo.name, repo.description, repo.language, ...(repo.topics || [])].join(" ").toLowerCase();
  if (/bot|whatsapp|telegram|discord|automation|baileys/.test(text)) return "Bot & Automation";
  if (/ai|llm|agent|model|neural|cognitive|machine learning|rag|nexora/.test(text)) return "AI & Eksperimen";
  if (/flutter|android|ios|mobile|app|application/.test(text)) return "Aplikasi & Tools";
  if (/game|rpg|unity|unreal|modding/.test(text)) return "Game & Interactive";
  if (/robot|iot|embedded|esp32|arduino|hardware/.test(text)) return "Embedded & Robotics";
  if (/website|web|next|react|frontend|backend|landing|site/.test(text)) return "Web Development";
  if (/video|media|animation|design|creative|content/.test(text)) return "Creative & Media";
  if (/tutorial|docs|documentation|guide|learning/.test(text)) return "Tutorial & Dokumentasi";
  if (/javascript|typescript|python|node|rust|go|java|php|ruby|\.js|\.ts/.test(text)) return "Software & Coding";
  return "Eksperimen & Lainnya";
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const q = (params.get("q") || "").trim().toLowerCase().slice(0, 120);
  const category = params.get("category") || "Semua";
  const sort = params.get("sort") || "name";
  const all = (repositoryIndex.repositories as RepositoryRecord[])
    .filter((repo) => repo.visibility === "public" && repo.inventory_status !== "historical")
    .map((repo) => ({ ...repo, category: categoryFor(repo) }));
  const filtered = all.filter((repo) => {
    const matchesCategory = category === "Semua" || repo.category === category;
    const haystack = [repo.name, repo.full_name, repo.description, repo.language, repo.default_branch, repo.audit_status, repo.source_archive_status, ...(repo.topics || [])].join(" ").toLowerCase();
    return matchesCategory && (!q || haystack.includes(q));
  });
  filtered.sort((a, b) => {
    if (sort === "size") return (b.size_kb || 0) - (a.size_kb || 0);
    if (sort === "updated") return String(b.updated_at || "").localeCompare(String(a.updated_at || ""));
    return a.name.localeCompare(b.name);
  });
  return Response.json({
    repositories: filtered,
    categories: Array.from(new Set(all.map((repo) => repo.category))).sort(),
    categoryCounts: Object.fromEntries(Array.from(new Set(all.map((repo) => repo.category))).map((name) => [name, all.filter((repo) => repo.category === name).length])),
    filteredTotal: filtered.length,
    total: all.length,
    publicCount: all.length,
    privateExcluded: (repositoryIndex.repositories as RepositoryRecord[]).filter((repo) => repo.visibility === "private").length,
    generatedAt: repositoryIndex.generated_at,
  }, { headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=3600" } });
}
