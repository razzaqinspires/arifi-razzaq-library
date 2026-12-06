import Link from "next/link";
import type { ReactNode } from "react";
import repositoryIndex from "@/data/github/repositories.json";
import dossierIndex from "@/data/github/repository-dossiers.json";
import { getRepositoryCategory } from "@/lib/github-categories";
import { readGithubSourceSnapshot } from "@/lib/github-source-reader.mjs";
import { buildProjectIntelligence } from "@/lib/project-intelligence.mjs";
import { ProjectIntelligenceDashboard } from "@/components/project-intelligence-dashboard";

type RepositoryItem = {
  id: string; full_name: string; name: string; visibility: string; default_branch: string;
  size_kb: number; archived: boolean; url: string; description?: string | null;
  language?: string | null; topics?: string[]; license?: string | null;
  stargazers_count?: number; forks_count?: number; created_at?: string | null;
  updated_at?: string | null; pushed_at?: string | null; audit_status?: string;
  source_archive_status?: string; source_archived_file_count?: number;
  source_archived_paths?: string[]; source_archive_batches?: string[];
  source_snapshot_count?: number; readme_snapshot_status?: string;
  readme_snapshot_path?: string | null; inventory_status?: string;
  inventory_source?: string; last_seen_at?: string;
};
type SourceReference = { path: string; blob_sha?: string; archived?: boolean };
type DossierRecord = {
  name: string; summary?: string; stack?: string; files?: string[]; limits?: string;
  source_refs?: SourceReference[]; readme_present?: boolean; review_status?: string;
};
const repositories = repositoryIndex.repositories as unknown as RepositoryItem[];
const dossiers = dossierIndex.dossiers as unknown as DossierRecord[];

function dateLabel(value?: string | null) {
  if (!value) return "Belum tercatat";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Belum tercatat" : new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}
function numberLabel(value?: number) { return typeof value === "number" ? value.toLocaleString("id-ID") : "Belum tercatat"; }
function archiveLabel(value?: string) {
  if (value === "snapshotted") return "Source snapshot tersedia";
  if (value === "empty-repository") return "Repository kosong";
  if (value === "private-source-excluded") return "Source private tidak disalin";
  return "Metadata repository";
}
function auditLabel(value?: string) {
  if (value === "readme-reviewed") return "README ditinjau";
  if (value === "source-reviewed-no-readme") return "Source ditinjau tanpa README";
  if (value === "source-inventory-only") return "Inventaris file";
  return "Metadata saja";
}
function cleanMarkdown(value?: string) { return (value || "").replace(/\*\*/g, "").replace(/\r\n/g, "\n").trim(); }
function DossierCard({ kicker, title, children, className = "" }: { kicker: string; title: string; children: ReactNode; className?: string }) {
  return <section className={`dossier-card ${className}`}><div className="dossier-card-heading"><span className="eyebrow">{kicker}</span><h2>{title}</h2></div>{children}</section>;
}
function Fact({ label, value, note }: { label: string; value: string; note?: string }) {
  return <div className="dossier-fact"><span>{label}</span><strong>{value}</strong>{note ? <small>{note}</small> : null}</div>;
}

export default async function NextArchivePage({ searchParams }: { searchParams: Promise<{ repo?: string; from?: string; category?: string; file?: string }> }) {
  const params = await searchParams;
  const selected = params.repo || "";
  const allPublic = repositories.filter((item) => item.visibility === "public" && item.inventory_status !== "historical");
  const selectedRepo = allPublic.find((item) => item.name.toLowerCase() === selected.toLowerCase());
  const dossier = selectedRepo ? dossiers.find((item) => item.name.toLowerCase() === selectedRepo.name.toLowerCase()) : undefined;
  const sourcePaths = selectedRepo?.source_archived_paths || [];
  const sourceRefs = dossier?.source_refs || [];
  const sourceRefByPath = new Map(sourceRefs.map((ref) => [ref.path, ref]));
  const dossierContext = [dossier?.summary, dossier?.stack, ...(dossier?.files || [])].filter(Boolean).join(" ");
  const category = selectedRepo ? getRepositoryCategory(selectedRepo, dossierContext) : "";
  const categoryPeers = selectedRepo
    ? allPublic.filter((item) => {
        const itemDossier = dossiers.find((entry) => entry.name.toLowerCase() === item.name.toLowerCase());
        const context = [itemDossier?.summary, itemDossier?.stack, ...(itemDossier?.files || [])].filter(Boolean).join(" ");
        return getRepositoryCategory(item, context) === category;
      }).sort((a, b) => a.name.localeCompare(b.name))
    : [];
  const currentIndex = selectedRepo ? categoryPeers.findIndex((item) => item.name === selectedRepo.name) : -1;
  const previousRepo = currentIndex > 0 ? categoryPeers[currentIndex - 1] : undefined;
  const nextRepo = currentIndex >= 0 && currentIndex < categoryPeers.length - 1 ? categoryPeers[currentIndex + 1] : undefined;
  const backHref = params.category ? `/library?category=${encodeURIComponent(params.category)}` : "/library";
  const dashboardRepositories = allPublic.map((item) => {
    const itemDossier = dossiers.find((entry) => entry.name.toLowerCase() === item.name.toLowerCase());
    const context = [itemDossier?.summary, itemDossier?.stack, ...(itemDossier?.files || [])].filter(Boolean).join(" ");
    return {
      name: item.name,
      fullName: item.full_name,
      description: item.description || "",
      category: getRepositoryCategory(item, context),
      language: item.language || null,
      branch: item.default_branch,
      archived: item.archived,
      auditStatus: item.audit_status || itemDossier?.review_status || null,
      archiveStatus: item.source_archive_status || null,
      archivedFileCount: item.source_archived_file_count ?? item.source_archived_paths?.length ?? 0,
      snapshotCount: item.source_snapshot_count || 0,
      updatedAt: item.updated_at || null,
      pushedAt: item.pushed_at || null,
      stars: item.stargazers_count || 0,
      forks: item.forks_count || 0,
      license: item.license || null,
      topics: item.topics || [],
      stack: itemDossier?.stack || "",
      summary: cleanMarkdown(itemDossier?.summary) || item.description || "",
      hasDossier: Boolean(itemDossier),
    };
  });
  const projectIntelligence = buildProjectIntelligence(dashboardRepositories, repositoryIndex.generated_at);

  if (!selected) {
    return (
      <main className="inner-page dossier-page intelligence-page">
        <div className="shell intelligence-shell">
          <div className="intelligence-page-top">
            <div><span className="eyebrow">ENGINEERING ARCHIVE · /NEXT</span><p>Project intelligence workspace</p></div>
            <Link href="/library" className="button-secondary">Katalog repository ↗</Link>
          </div>
          <ProjectIntelligenceDashboard data={projectIntelligence} repositories={dashboardRepositories} />
        </div>
      </main>
    );
  }

  if (!selectedRepo) {
    return <main className="inner-page dossier-page"><div className="shell dossier-shell">
      <div className="dossier-empty-state"><span className="eyebrow">ARIFI RAZZAQ / NEXT · ENGINEERING ARCHIVE</span><h1>Repository tidak ditemukan.</h1><p>Repository ini tidak tersedia pada katalog publik atau tidak ada dalam inventaris aktif.</p><Link href="/library" className="button-primary">Kembali ke Library <span>↗</span></Link></div>
    </div></main>;
  }

  const reviewedFiles = dossier?.files || [];
  const archivedFiles = sourcePaths.length ? sourcePaths : sourceRefs.filter((ref) => ref.archived).map((ref) => ref.path);
  const requestedFile = params.file || "";
  const sourcePreview = requestedFile
    ? await readGithubSourceSnapshot({
        repoName: selectedRepo.name,
        fullName: selectedRepo.full_name,
        relativePath: requestedFile,
        allowedPaths: archivedFiles,
        batchFiles: selectedRepo.source_archive_batches || [],
      })
    : null;
  const readmeFile = archivedFiles.find((file) => ["readme.md", "readme.txt"].includes(file.toLowerCase()) || file.toLowerCase().startsWith("readme."));
  const dossierFileHref = (file: string) => `/next?repo=${encodeURIComponent(selectedRepo.name)}&file=${encodeURIComponent(file)}${params.category ? `&category=${encodeURIComponent(params.category)}` : ""}`;
  const dossierBaseHref = `/next?repo=${encodeURIComponent(selectedRepo.name)}${params.category ? `&category=${encodeURIComponent(params.category)}` : ""}`;
  const stack = dossier?.stack && !dossier.stack.toLowerCase().startsWith("belum ditetapkan") ? dossier.stack : selectedRepo.language || "Belum teridentifikasi dari source yang ditinjau";
  const summary = cleanMarkdown(dossier?.summary) || selectedRepo.description || "Belum ada ringkasan proyek yang terverifikasi pada dossier. Informasi yang tersedia dibatasi pada metadata inventaris GitHub.";

  return (
    <main className="inner-page dossier-page">
      <div className="shell dossier-shell">
        <nav className="dossier-breadcrumb" aria-label="Breadcrumb">
          <Link href={backHref}>← Kembali ke Library</Link><span>ENGINEERING ARCHIVE</span><span>/</span><span>{category}</span>
        </nav>
        <header className="dossier-hero">
          <div className="dossier-hero-top"><span className="dossier-kicker">REPOSITORY DOSSIER · ARIFI RAZZAQ LIBRARY</span><span className={`dossier-status ${selectedRepo.archived ? "is-muted" : "is-active"}`}><i/> {selectedRepo.archived ? "Archived" : "Inventaris aktif"}</span></div>
          <span className="dossier-category">{category}</span>
          <h1>{selectedRepo.name}</h1>
          <p className="dossier-full-name">{selectedRepo.full_name}</p>
          <p className="dossier-summary">{summary}</p>
          <div className="dossier-hero-tags"><span>{selectedRepo.visibility.toUpperCase()}</span><span>BRANCH · {selectedRepo.default_branch}</span><span>{archiveLabel(selectedRepo.source_archive_status)}</span></div>
        </header>

        <section className="dossier-metrics" aria-label="Ringkasan repository">
          <Fact label="Ukuran repository" value={`${numberLabel(selectedRepo.size_kb)} KB`} note="Ukuran repository pada metadata GitHub"/>
          <Fact label="File tersimpan" value={numberLabel(selectedRepo.source_archived_file_count ?? archivedFiles.length)} note="Jumlah path source di arsip Library"/>
          <Fact label="Source snapshot" value={numberLabel(selectedRepo.source_snapshot_count)} note="Snapshot bundle yang tercatat"/>
          <Fact label="Bahasa utama" value={selectedRepo.language || "Tidak terdeteksi"} note="Metadata bahasa GitHub"/>
        
        </section>

        {sourcePreview ? (
          <section className="dossier-source-viewer" aria-label="Pembaca source snapshot">
            <div className="dossier-source-viewer-head">
              <div>
                <span className="eyebrow">SOURCE SNAPSHOT READER</span>
                <h2>{requestedFile}</h2>
                {sourcePreview.ok ? <p>{sourcePreview.sourceType === "batch" ? "Dibaca dari bundle arsip" : "Dibaca dari snapshot file"} · {numberLabel(sourcePreview.lines)} baris · {numberLabel(sourcePreview.bytes)} byte</p> : <p>{sourcePreview.message}</p>}
              </div>
              <Link href={dossierBaseHref} scroll={false} className="dossier-source-close">Tutup pembaca ×</Link>
            </div>
            {sourcePreview.ok ? (
              <>
                {sourcePreview.sourceBlobSha ? <div className="dossier-source-sha">UPSTREAM GIT BLOB SHA · <code>{sourcePreview.sourceBlobSha}</code></div> : null}
                <pre className="dossier-source-code" tabIndex={0} aria-label={`Isi file ${requestedFile}`}><code>{sourcePreview.content}</code></pre>
              </>
            ) : null}
          </section>
        ) : null}
        
        <div className="dossier-content-grid">
          <div className="dossier-main-column">
            <DossierCard kicker="PROJECT OVERVIEW" title="Ringkasan dossier">
              <p className="dossier-body-copy">{summary}</p>
              {dossier?.stack ? <div className="dossier-stack-panel"><span>STACK / TEKNOLOGI DARI DOKUMEN</span><p>{stack}</p></div> : <p className="dossier-muted-note">Stack terperinci belum tersedia pada dossier ini. Informasi teknologi tidak disimpulkan hanya dari nama repository.</p>}
            </DossierCard>
            <DossierCard kicker="SOURCE ARCHIVE" title="File yang disimpan di Library">
              <div className="dossier-file-summary"><strong>{archivedFiles.length}</strong><span>path source tersimpan pada snapshot repository ini</span></div>
              {readmeFile ? <div className="dossier-source-shortcut"><span>Mulai dari dokumentasi proyek</span><Link href={dossierFileHref(readmeFile)} scroll={false}>Baca README snapshot ↗</Link></div> : null}
              {archivedFiles.length ? <div className="dossier-file-list">{archivedFiles.map((file) => {
                const ref = sourceRefByPath.get(file);
                return <article className={`dossier-file-item${requestedFile === file ? " is-selected" : ""}`} key={file}><span className="dossier-file-icon" aria-hidden="true">FILE</span><div className="dossier-file-copy"><strong>{file.split("/").pop()}</strong><span>{file}</span>{ref?.blob_sha ? <code>Git blob SHA · {ref.blob_sha}</code> : null}<Link className="dossier-file-open" href={dossierFileHref(file)} scroll={false} aria-current={requestedFile === file ? "page" : undefined}>{requestedFile === file ? "Sedang dibuka ✓" : "Baca source di sini ↗"}</Link></div><span className="dossier-file-state">SNAPSHOT</span></article>;
              })}</div> : <p className="dossier-muted-note">Belum ada file source yang tercatat sebagai snapshot. Repository ini hanya ditampilkan berdasarkan metadata yang tersedia.</p>}
              {reviewedFiles.length ? <div className="dossier-reviewed-list"><span>FILE YANG DITINJAU DALAM DOSSIER</span><p>{reviewedFiles.join(" · ")}</p></div> : null}
            </DossierCard>
            <DossierCard kicker="VERIFICATION & SCOPE" title="Status peninjauan dan batas audit">
              <div className="dossier-review-grid"><Fact label="Status peninjauan" value={auditLabel(selectedRepo.audit_status || dossier?.review_status)}/><Fact label="README snapshot" value={selectedRepo.readme_snapshot_status === "archived" ? "Tersimpan" : selectedRepo.readme_snapshot_status || "Tidak tercatat"}/><Fact label="Status source" value={archiveLabel(selectedRepo.source_archive_status)}/><Fact label="Status inventaris" value={selectedRepo.inventory_status === "active" ? "Aktif" : selectedRepo.inventory_status || "Tidak tercatat"}/></div>
              <p className="dossier-limit-copy">{dossier?.limits || "Belum ada catatan audit teknis yang cukup. Metadata repository tidak dapat digunakan sebagai bukti bahwa source telah diuji atau berjalan di production."}</p>
              <div className="dossier-caveat"><strong>Batas verifikasi</strong><span>Snapshot dan peninjauan README bukan pengganti pengujian runtime, audit keamanan, pemeriksaan lisensi, atau verifikasi deployment.</span></div>
            </DossierCard>
          </div>
          <aside className="dossier-side-column">
            <DossierCard kicker="REPOSITORY PROFILE" title="Identitas & metadata">
              <div className="dossier-facts-list"><Fact label="Repository ID" value={selectedRepo.id}/><Fact label="Default branch" value={selectedRepo.default_branch}/><Fact label="Visibility" value={selectedRepo.visibility}/><Fact label="Lisensi" value={selectedRepo.license || "Tidak tercatat"}/><Fact label="Dibuat" value={dateLabel(selectedRepo.created_at)}/><Fact label="Diperbarui" value={dateLabel(selectedRepo.updated_at)}/><Fact label="Push terakhir" value={dateLabel(selectedRepo.pushed_at)}/><Fact label="GitHub stars" value={numberLabel(selectedRepo.stargazers_count)}/><Fact label="Forks" value={numberLabel(selectedRepo.forks_count)}/></div>
            </DossierCard>
            <DossierCard kicker="TAGS & CLASSIFICATION" title="Kategori dan topik">
              <div className="dossier-topic-list"><span className="dossier-topic dossier-topic-primary">{category}</span>{(selectedRepo.topics || []).length ? selectedRepo.topics?.map((topic) => <span className="dossier-topic" key={topic}>{topic}</span>) : <p className="dossier-muted-note">Repository belum memiliki GitHub topics yang tercatat.</p>}</div>
              <div className="dossier-category-note"><strong>Dasar klasifikasi</strong><span>Kategori dihitung dari nama, deskripsi, bahasa, topics, serta ringkasan dossier yang tersedia.</span></div>
            </DossierCard>
            <DossierCard kicker="ARCHIVE PROVENANCE" title="Asal dan sinkronisasi">
              <div className="dossier-facts-list"><Fact label="Sumber inventaris" value={selectedRepo.inventory_source || "GitHub connected account"}/><Fact label="Terakhir disinkronkan" value={dateLabel(selectedRepo.last_seen_at)}/><Fact label="Batch arsip" value={numberLabel(selectedRepo.source_archive_batches?.length || 0)}/><Fact label="Audit record" value={dossier?.review_status || selectedRepo.audit_status || "Metadata only"}/></div>
              <p className="dossier-provenance-note">Path snapshot, status source, dan referensi Git blob dicatat di manifest dan provenance Library. Repository asli tetap menjadi sumber upstream; arsip ini adalah salinan dokumentasi/source yang memang tercatat.</p>
            </DossierCard>
          </aside>
        </div>

        <nav className="dossier-navigation" aria-label="Navigasi dossier">
          <Link href={backHref} className="dossier-back-link"><span>←</span><span><small>KEMBALI KE</small><strong>Library Repository</strong></span></Link>
          <div className="dossier-neighbor-links">
            {previousRepo ? <Link href={`/next?repo=${encodeURIComponent(previousRepo.name)}&from=library&category=${encodeURIComponent(category)}`} className="dossier-neighbor dossier-previous"><small>SEBELUMNYA · {category.toUpperCase()}</small><strong>← {previousRepo.name}</strong></Link> : <span className="dossier-neighbor is-disabled"><small>SEBELUMNYA</small><strong>Awal kategori</strong></span>}
            {nextRepo ? <Link href={`/next?repo=${encodeURIComponent(nextRepo.name)}&from=library&category=${encodeURIComponent(category)}`} className="dossier-neighbor dossier-next"><small>BERIKUTNYA · {category.toUpperCase()}</small><strong>{nextRepo.name} →</strong></Link> : <span className="dossier-neighbor is-disabled"><small>BERIKUTNYA</small><strong>Akhir kategori</strong></span>}
          </div>
          <span className="dossier-position">{currentIndex + 1} / {categoryPeers.length} dalam kategori</span>
        </nav>
      </div>
    </main>
  );
}
