"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Repository = {
  name: string;
  fullName: string;
  description: string;
  category: string;
  language: string | null;
  branch: string;
  archived: boolean;
  auditStatus: string | null;
  archiveStatus: string | null;
  archivedFileCount: number;
  snapshotCount: number;
  updatedAt: string | null;
  pushedAt: string | null;
  stars: number;
  forks: number;
  license: string | null;
  topics: string[];
  stack: string;
  summary: string;
  hasDossier: boolean;
};
type Intelligence = {
  generatedAt: string | null;
  metrics: { repositories: number; sourceSnapshots: number; archivedFiles: number; reviewed: number; dossierRecords: number };
  categories: { name: string; count: number }[];
  evidence: { status: string; count: number }[];
  archives: { status: string; count: number }[];
  technologies: { label: string; count: number }[];
  recent: Repository[];
};

const evidenceLabels: Record<string, string> = {
  "readme-reviewed": "README ditinjau",
  "source-reviewed-no-readme": "Source ditinjau",
  "source-inventory-only": "Inventaris source",
  "empty-or-no-files": "Repository kosong",
  "metadata-only": "Metadata saja",
};
const archiveLabels: Record<string, string> = {
  snapshotted: "Snapshot tersedia",
  "empty-repository": "Repository kosong",
  "not-recorded": "Belum tercatat",
};
const number = (value: number) => value.toLocaleString("id-ID");
const date = (value: string | null) => {
  if (!value) return "Tanggal tidak tercatat";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "Tanggal tidak tercatat" : new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(parsed);
};
const evidenceKey = (value: string | null) => value && Object.hasOwn(evidenceLabels, value) ? value : "metadata-only";

export function ProjectIntelligenceDashboard({ data, repositories }: { data: Intelligence; repositories: Repository[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua kategori");
  const [evidence, setEvidence] = useState("Semua status");
  const [sort, setSort] = useState("recent");
  const [visibleLimit, setVisibleLimit] = useState(18);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return repositories.filter((repo) => {
      const searchText = [repo.name, repo.fullName, repo.description, repo.category, repo.language || "", repo.stack, repo.summary, ...repo.topics].join(" ").toLowerCase();
      return (!normalized || searchText.includes(normalized))
        && (category === "Semua kategori" || repo.category === category)
        && (evidence === "Semua status" || evidenceKey(repo.auditStatus) === evidence);
    }).sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "files") return b.archivedFileCount - a.archivedFileCount || a.name.localeCompare(b.name);
      const aDate = Date.parse(a.pushedAt || a.updatedAt || "") || 0;
      const bDate = Date.parse(b.pushedAt || b.updatedAt || "") || 0;
      return bDate - aDate || a.name.localeCompare(b.name);
    });
  }, [repositories, query, category, evidence, sort]);

  const reset = () => {
    setVisibleLimit(18);
    setQuery("");
    setCategory("Semua kategori");
    setEvidence("Semua status");
    setSort("recent");
  };

  return (
    <div className="intelligence-dashboard">
      <header className="intelligence-hero">
        <div className="intelligence-hero-copy">
          <span className="intelligence-eyebrow">ARIFI RAZZAQ / NEXT · REPOSITORY INTELLIGENCE V2</span>
          <h1>Project intelligence<span>.</span></h1>
          <p>Peta engineering dari metadata GitHub, inventaris branch, latest release, dossier, snapshot source, dan bukti provenance. Dataset tetap menampilkan tanggal scan terakhir.</p>
          <div className="intelligence-hero-meta">
            <span><i className="intelligence-live-dot" /> DATASET SNAPSHOT</span>
            <span>SUMBER INVENTARIS · {date(data.generatedAt)}</span>
          </div>
        </div>
        <div className="intelligence-hero-mark" aria-hidden="true">
          <div className="intelligence-orbit intelligence-orbit-a" />
          <div className="intelligence-orbit intelligence-orbit-b" />
          <div className="intelligence-mark-core"><strong>AR</strong><small>ENGINEERING<br/>ARCHIVE</small></div>
          <span className="intelligence-coordinate intelligence-coordinate-top">REPOSITORY INDEX<br/>PROVENANCE LAYER</span>
          <span className="intelligence-coordinate intelligence-coordinate-bottom">RV / 026 · SYSTEM MAP</span>
        </div>
      </header>

      <section className="intelligence-metrics" aria-label="Ringkasan portofolio">
        <article className="intelligence-metric"><span>REPOSITORY PUBLIK AKTIF</span><strong>{number(data.metrics.repositories)}</strong><small>Repository aktif yang tercatat</small></article>
        <article className="intelligence-metric"><span>ARSIP SOURCE</span><strong>{number(data.metrics.sourceSnapshots)}</strong><small>Repository dengan snapshot</small></article>
        <article className="intelligence-metric"><span>FILE SOURCE</span><strong>{number(data.metrics.archivedFiles)}</strong><small>Path file yang terdaftar dalam arsip</small></article>
        <article className="intelligence-metric"><span>DOSSIER TERCATAT</span><strong>{number(data.metrics.dossierRecords)}</strong><small>Repository dengan dossier proyek</small></article>
        <article className="intelligence-metric"><span>BUKTI DITINJAU</span><strong>{number(data.metrics.reviewed)}</strong><small>README atau source telah ditinjau</small></article>
      </section>

      <div className="intelligence-overview-grid">
        <section className="intelligence-panel intelligence-evidence-panel">
          <div className="intelligence-panel-heading"><div><span className="intelligence-eyebrow">EVIDENCE COVERAGE</span><h2>Kedalaman bukti arsip</h2></div><span className="intelligence-panel-index">01 / 03</span></div>
          <div className="intelligence-evidence-list">
            {data.evidence.map((item) => {
              const percent = data.metrics.repositories ? Math.round(item.count / data.metrics.repositories * 100) : 0;
              return <div className="intelligence-evidence-row" key={item.status}>
                <div><span>{evidenceLabels[item.status] || item.status}</span><strong>{number(item.count)} <small>{percent}%</small></strong></div>
                <div className="intelligence-bar"><i style={{ width: percent + "%" }} /></div>
              </div>;
            })}
          </div>
          <div className="intelligence-archive-coverage"><span>STATUS ARSIP</span><div>{data.archives.map((item) => <small key={item.status}><b>{number(item.count)}</b> {archiveLabels[item.status] || item.status}</small>)}</div></div>
          <p className="intelligence-panel-note">Status menunjukkan bukti dokumentasi/source yang tercatat, bukan hasil audit runtime, keamanan, lisensi, atau deployment.</p>
        </section>

        <section className="intelligence-panel intelligence-technology-panel">
          <div className="intelligence-panel-heading"><div><span className="intelligence-eyebrow">TECHNOLOGY INDEX</span><h2>Stack dari dossier</h2></div><span className="intelligence-panel-index">02 / 03</span></div>
          {data.technologies.length ? <div className="intelligence-tech-list">{data.technologies.slice(0, 10).map((item) => <span className="intelligence-tech-chip" key={item.label}><b>{item.label}</b><small>{item.count} proyek</small></span>)}</div> : <p className="intelligence-panel-note">Belum ada stack terverifikasi pada dossier.</p>}
          <p className="intelligence-panel-note">Indeks ini diambil dari catatan stack dossier. Ini bukan hasil pemindaian dependency manifest secara otomatis.</p>
        </section>
      </div>

      <section className="intelligence-directory">
        <div className="intelligence-directory-heading">
          <div><span className="intelligence-eyebrow">REPOSITORY INTELLIGENCE INDEX</span><h2>Jelajahi proyek</h2><p>Cari berdasarkan repository, kategori, teknologi, topik, dan ringkasan dossier.</p></div>
          <div className="intelligence-directory-count"><strong>{number(filtered.length)}</strong><span>HASIL TERFILTER</span></div>
        </div>
        <div className="intelligence-filters">
          <label className="intelligence-search"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => { setQuery(event.target.value); setVisibleLimit(18); }} placeholder="Cari repository, stack, atau topik..." aria-label="Cari proyek" /></label>
          <label><span>Kategori</span><select value={category} onChange={(event) => { setCategory(event.target.value); setVisibleLimit(18); }}><option>Semua kategori</option>{data.categories.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
          <label><span>Bukti</span><select value={evidence} onChange={(event) => { setEvidence(event.target.value); setVisibleLimit(18); }}><option>Semua status</option>{Object.entries(evidenceLabels).map(([key, label]) => <option value={key} key={key}>{label}</option>)}</select></label>
          <label><span>Urutkan</span><select value={sort} onChange={(event) => { setSort(event.target.value); setVisibleLimit(18); }}><option value="recent">Aktivitas terbaru</option><option value="name">Nama A–Z</option><option value="files">Jumlah file arsip</option></select></label>
          <button type="button" className="intelligence-reset" onClick={reset}>Reset filter ↺</button>
        </div>
        <div className="intelligence-results-line" aria-live="polite"><span>Menampilkan {number(Math.min(visibleLimit, filtered.length))} dari {number(filtered.length)} hasil · {number(repositories.length)} repository publik</span><span>FILTER LOKAL · TANPA REQUEST API</span></div>
        {filtered.length ? <div className="intelligence-repository-list">
          {filtered.slice(0, visibleLimit).map((repo) => <article className="intelligence-repository-card" key={repo.fullName}>
            <div className="intelligence-repository-main">
              <div className="intelligence-repository-meta"><span>{repo.category}</span><span className={"intelligence-status intelligence-status-" + evidenceKey(repo.auditStatus)}>{evidenceLabels[evidenceKey(repo.auditStatus)]}</span></div>
              <h3>{repo.name}</h3>
              <p>{repo.summary || repo.description || "Belum ada ringkasan dossier."}</p>
              <div className="intelligence-repository-tags">{repo.language ? <span>{repo.language}</span> : <span>Language metadata unavailable</span>}{repo.license ? <span>{repo.license}</span> : null}<span>Branch · {repo.branch}</span>{repo.archived ? <span>Archived</span> : null}{repo.topics.slice(0, 4).map((topic) => <span key={topic}>{topic}</span>)}</div>
              {repo.stack ? <small className="intelligence-stack-line">{repo.stack}</small> : null}
            </div>
            <div className="intelligence-repository-side">
              <div><strong>{number(repo.archivedFileCount)}</strong><span>FILE ARSIP</span></div>
              <div><strong>{number(repo.snapshotCount)}</strong><span>SNAPSHOT</span></div>
              <div><strong>{number(repo.stars)}</strong><span>STARS</span></div>
              <div><strong>{number(repo.forks)}</strong><span>FORKS</span></div>
              <small>Push terakhir · {date(repo.pushedAt || repo.updatedAt)}</small>
              <Link href={"/next?repo=" + encodeURIComponent(repo.name)}>Buka dossier <span>↗</span></Link>
            </div>
          </article>)}
        </div> : <div className="intelligence-empty"><strong>Tidak ada repository yang cocok.</strong><p>Ubah kata kunci atau reset filter untuk menampilkan seluruh inventaris publik.</p><button type="button" onClick={reset}>Reset filter</button></div>}
        {filtered.length > visibleLimit ? <button type="button" className="intelligence-load-more" onClick={() => setVisibleLimit(value => value + 18)}>Muat 18 repository berikutnya <span>↓</span></button> : null}
      </section>

      <section className="intelligence-bottom-grid">
        <div className="intelligence-panel">
          <div className="intelligence-panel-heading"><div><span className="intelligence-eyebrow">CATEGORY DISTRIBUTION</span><h2>Bidang pengembangan</h2></div><span className="intelligence-panel-index">03 / 03</span></div>
          <div className="intelligence-category-list">
            {data.categories.slice(0, 8).map((item) => <Link href={"/library?category=" + encodeURIComponent(item.name)} key={item.name}><span>{item.name}</span><strong>{number(item.count)}</strong></Link>)}
          </div>
          <Link className="intelligence-panel-link" href="/library">Buka katalog Library ↗</Link>
        </div>
        <div className="intelligence-panel">
          <div className="intelligence-panel-heading"><div><span className="intelligence-eyebrow">RECENT REPOSITORY ACTIVITY</span><h2>Aktivitas tercatat</h2></div><span className="intelligence-panel-index">INDEX</span></div>
          <div className="intelligence-recent-list">
            {data.recent.map((repo) => <Link href={"/next?repo=" + encodeURIComponent(repo.name)} key={repo.fullName}><span><strong>{repo.name}</strong><small>{repo.category}</small></span><time>{date(repo.pushedAt || repo.updatedAt)}</time></Link>)}
          </div>
          <p className="intelligence-panel-note">Urutan berdasarkan timestamp push/update pada dataset inventaris, bukan event stream real-time.</p>
        </div>
      </section>
      <footer className="intelligence-footnote">DATA BOUNDARY · Inventaris terakhir dihasilkan {date(data.generatedAt)}. Status bukti dan arsip hanya mengikuti catatan yang tersedia pada Library.</footer>
    </div>
  );
}
