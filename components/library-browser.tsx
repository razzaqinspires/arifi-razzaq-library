"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Repository = {
  id: string;
  full_name: string;
  name: string;
  description?: string | null;
  language?: string | null;
  visibility: string;
  default_branch: string;
  size_kb: number;
  archived: boolean;
  category: string;
  audit_status?: string;
  source_archive_status?: string;
  updated_at?: string | null;
};

export function LibraryBrowser({ initialCategory = "Semua" }: { initialCategory?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("name");
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [matchedTotal, setMatchedTotal] = useState(0);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => { setCategory(initialCategory); }, [initialCategory]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams({ sort });
        if (query.trim()) params.set("q", query.trim());
        if (category !== "Semua") params.set("category", category);
        const response = await fetch(`/api/github/repositories?${params.toString()}`, { signal: controller.signal, cache: "no-store" });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Inventaris repository gagal dimuat.");
        setRepositories(data.repositories || []);
        setCategories(data.categories || []);
        setTotal(data.total || 0);
        setMatchedTotal(data.matchedTotal ?? data.total ?? 0);
        setCategoryCounts(data.categoryCounts || {});
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, query ? 220 : 0);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [query, category, sort]);

  const reset = () => { setQuery(""); setCategory("Semua"); setSort("name"); };
  const auditLabel = (repo: Repository) => {
    if (repo.source_archive_status === "snapshotted") return "Source tersimpan";
    if (repo.source_archive_status === "empty-repository") return "Repository kosong";
    if (repo.audit_status === "readme-reviewed") return "README ditinjau";
    return "Metadata repository";
  };

  return (
    <section className="library-section" id="library">
      <div className="section-heading">
        <div><span className="eyebrow">GITHUB REPOSITORY ARCHIVE</span><h2>Jelajahi library<span className="accent-dot">.</span></h2><p>Inventaris repository GitHub publik milik Razzaq Ventures dan Arifi Razzaq. Cari berdasarkan nama, bahasa, kategori, atau status arsip.</p></div>
        <div className="library-count"><strong>{loading ? "—" : (query.trim() ? matchedTotal : (category === "Semua" ? total : (categoryCounts[category] || 0))).toString().padStart(3, "0")}</strong><span>{query.trim() ? "HASIL PENCARIAN" : category === "Semua" ? "REPOSITORY PUBLIK" : category.toUpperCase()}</span></div>
      </div>
      <div className="library-controls">
        <label className="search-box"><span className="search-icon">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari nama, bahasa, teknologi, file, atau ringkasan dossier..." aria-label="Cari repository" /></label>
        <label className="sort-control"><span>Urutkan</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Urutkan repository"><option value="name">Nama A–Z</option><option value="updated">Aktivitas terbaru</option><option value="stars">Stars terbanyak</option><option value="forks">Fork terbanyak</option><option value="size">Ukuran repository terbesar</option></select></label>
      </div>
      <div className="category-row" aria-label="Filter kategori">
        {["Semua", ...categories].map((item) => <button key={item} onClick={() => setCategory(item)} className={`category-chip ${category === item ? "active" : ""}`} type="button" aria-pressed={category === item}>{item} <small>{item === "Semua" ? total : (categoryCounts[item] || 0)}</small></button>)}
      </div>
      <div className="library-result-line"><span>{loading ? "Memuat inventaris GitHub..." : `${repositories.length} repository ditemukan${query.trim() ? ` untuk “${query.trim()}”` : ` dalam kategori ${category}`}`}</span><span>INVENTARIS SINKRON · GITHUB</span></div>
      {error ? <div className="state-panel error-panel"><strong>Inventaris belum tersedia</strong><p>{error}</p></div> : loading ? (
        <div className="release-grid">{[1,2,3].map((n)=><div className="release-skeleton" key={n}><div/><i/><i/></div>)}</div>
      ) : repositories.length === 0 ? (
        <div className="empty-library"><span className="empty-symbol">AR<span>.</span></span><h3>{query || category !== "Semua" ? "Tidak ada repository yang cocok." : "Inventaris belum tersedia."}</h3><p>{query || category !== "Semua" ? "Ubah kata kunci atau pilih kategori lain." : "Belum ada repository publik pada inventaris."}</p><button type="button" className="text-button" onClick={reset}>Hapus filter ↗</button></div>
      ) : (
        <div className="project-detail-list">
          {repositories.map((repo) => <article className="project-detail-card" key={repo.full_name}>
            <div className="project-detail-copy">
              <div className="project-card-meta"><span className="project-type">{repo.category} · {repo.language || "Bahasa belum terdeteksi"}</span><span className="project-status">{auditLabel(repo)}</span></div>
              <h3>{repo.name}</h3>
              <p>{repo.description || repo.full_name} · {repo.default_branch} · {Number(repo.size_kb || 0).toLocaleString("id-ID")} KB{repo.archived ? " · Archived" : ""}</p>
              <Link className="project-link" href={`/next?repo=${encodeURIComponent(repo.name)}&from=library&category=${encodeURIComponent(category)}`}>Buka dossier dan source archive <span>→</span></Link>
            </div>
          </article>)}
        </div>
      )}
      <p className="library-privacy-note">Repository private tidak ditampilkan pada katalog publik. Metadata inventaris bukan berarti seluruh source sudah diarsipkan atau diaudit; status setiap repository ditampilkan secara terpisah.</p>
    </section>
  );
}
