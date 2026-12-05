"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Repository = { name: string; full_name: string; description?: string | null; category: string; language?: string | null };
type Post = { title: string; slug: string; excerpt: string; kind: string; category: string; createdAt: string };
type Release = { title: string; slug: string; shortDescription: string; category: string; version: string };

type SearchData = { repositories: Repository[]; posts: Post[]; releases: Release[] };

const empty: SearchData = { repositories: [], posts: [], releases: [] };

export function UnifiedSearch({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [data, setData] = useState<SearchData>(empty);
  const [loading, setLoading] = useState(Boolean(initialQuery.trim()));
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    const term = query.trim();
    if (!term) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setErrors([]);
      const endpoints = [
        { key: "repositories", url: `/api/github/repositories?q=${encodeURIComponent(term)}` },
        { key: "posts", url: `/api/posts?q=${encodeURIComponent(term)}` },
        { key: "releases", url: `/api/releases?q=${encodeURIComponent(term)}` },
      ] as const;
      const results = await Promise.all(endpoints.map(async (endpoint) => {
        try {
          const response = await fetch(endpoint.url, { signal: controller.signal, cache: "no-store" });
          const payload = await response.json();
          if (!response.ok) throw new Error(payload.error || "Sumber tidak tersedia");
          return { key: endpoint.key, payload, error: "" };
        } catch (error) {
          if (error instanceof Error && error.name === "AbortError") return { key: endpoint.key, payload: {}, error: "" };
          return { key: endpoint.key, payload: {}, error: error instanceof Error ? error.message : "Gagal memuat sumber" };
        }
      }));
      if (controller.signal.aborted) return;
      const next: SearchData = {
        repositories: results.find((item) => item.key === "repositories")?.payload.repositories || [],
        posts: results.find((item) => item.key === "posts")?.payload.posts || [],
        releases: results.find((item) => item.key === "releases")?.payload.releases || [],
      };
      setData(next);
      setErrors(results.filter((item) => item.error).map((item) => item.key));
      setLoading(false);
    }, 240);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [query]);

  const hasQuery = Boolean(query.trim());
  const visibleData = hasQuery ? data : empty;
  const visibleLoading = hasQuery && loading;
  const visibleErrors = hasQuery ? errors : [];
  const total = visibleData.repositories.length + visibleData.posts.length + visibleData.releases.length;

  return <section className="unified-search" aria-label="Pencarian seluruh konten publik">
    <label className="search-box unified-search-input"><span className="search-icon" aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari repository, jurnal, template, rilis, atau teknologi..." aria-label="Cari seluruh konten publik" autoComplete="off"/>{query && <button type="button" onClick={() => setQuery("")} aria-label="Hapus pencarian">×</button>}</label>
    {!query.trim() ? <div className="unified-search-intro"><span className="eyebrow">ONE SEARCH · PUBLIC KNOWLEDGE</span><h2>Temukan karya dan dokumentasi.</h2><p>Pencarian menggabungkan repository publik, jurnal dan post yang telah dipublikasikan, serta rilis Library.</p><div className="unified-search-sources"><span>REPOSITORY</span><span>JURNAL & KOMUNITAS</span><span>RELEASE LIBRARY</span></div></div> : <>
      <div className="unified-search-summary" aria-live="polite"><span>{visibleLoading ? "Mencari di seluruh sumber..." : `${total} hasil ditemukan untuk “${query.trim()}”`}</span><span>PUBLIC CONTENT ONLY</span></div>
      {visibleErrors.length > 0 && <p className="unified-search-warning">Sebagian sumber belum dapat dimuat: {visibleErrors.join(", ")}. Hasil dari sumber lain tetap ditampilkan.</p>}
      {visibleLoading ? <div className="unified-search-loading"><i/><i/><i/></div> : total === 0 ? <div className="empty-library"><span className="empty-symbol">AR<span>.</span></span><h3>Belum ada hasil yang cocok.</h3><p>Coba kata kunci lain atau gunakan nama repository, topik, bahasa, dan versi.</p></div> : <>
        {visibleData.repositories.length > 0 && <section className="unified-result-group"><div className="unified-group-heading"><div><span className="eyebrow">GITHUB ARCHIVE</span><h3>Repository</h3></div><span>{visibleData.repositories.length} hasil</span></div><div className="unified-result-list">{visibleData.repositories.map((item) => <Link key={item.full_name} href={`/next?repo=${encodeURIComponent(item.name)}&from=search`} className="unified-result-card"><span className="unified-result-type">{item.category} · {item.language || "Repository"}</span><strong>{item.name}</strong><p>{item.description || item.full_name}</p><span className="unified-result-open">Buka dossier ↗</span></Link>)}</div></section>}
        {visibleData.posts.length > 0 && <section className="unified-result-group"><div className="unified-group-heading"><div><span className="eyebrow">JOURNAL & COMMUNITY</span><h3>Jurnal dan komunitas</h3></div><span>{visibleData.posts.length} hasil</span></div><div className="unified-result-list">{visibleData.posts.map((item) => <Link key={item.slug} href={`/posts/${item.slug}`} className="unified-result-card"><span className="unified-result-type">{item.kind} · {item.category}</span><strong>{item.title}</strong><p>{item.excerpt}</p><span className="unified-result-open">Baca publikasi ↗</span></Link>)}</div></section>}
        {visibleData.releases.length > 0 && <section className="unified-result-group"><div className="unified-group-heading"><div><span className="eyebrow">DOWNLOADABLE RELEASES</span><h3>Rilis Library</h3></div><span>{visibleData.releases.length} hasil</span></div><div className="unified-result-list">{visibleData.releases.map((item) => <Link key={item.slug} href={`/library/${item.slug}`} className="unified-result-card"><span className="unified-result-type">{item.category} · v{item.version}</span><strong>{item.title}</strong><p>{item.shortDescription}</p><span className="unified-result-open">Lihat rilis ↗</span></Link>)}</div></section>}
      </>}
    </>}
  </section>;
}
