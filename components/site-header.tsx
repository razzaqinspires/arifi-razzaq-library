"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { href: "/projects", label: "Proyek", description: "Portofolio, project register, dan produk digital" },
  { href: "/services", label: "Layanan", description: "Website, AI, otomasi, dan konsultasi" },
  { href: "/library", label: "Library", description: "Repository, file, source, dan dokumentasi" },
  { href: "/journal", label: "Rekam Jejak", description: "Jurnal kerja dan catatan pengembangan" },
  { href: "/community", label: "Komunitas", description: "Diskusi, post, dan kontribusi anggota" },
  { href: "/templates", label: "Template", description: "Starter template website terbuka" },
  { href: "/infrastructure", label: "Sistem", description: "Infrastruktur dan sistem internal" },
];

const quickLinks = [
  { href: "/hub", label: "Digital Hub", description: "Pusat navigasi proyek, engineering, dokumentasi, layanan, dan komunitas" },
  { href: "/git", label: "Git Autonomy", description: "Pemantauan repositori, Issues, Pull Requests, histori Git dan tata kelola" },
  { href: "/assets", label: "Asset Registry", description: "Artwork, cover vector 4K, brand marks, dan provenance aset" },
  { href: "/search", label: "Pencarian terpadu", description: "Cari repository, jurnal, komunitas, dan rilis publik" },
  ...navItems,
  { href: "/roadmap", label: "Roadmap", description: "Arah pengembangan dan status kemampuan platform" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  const filteredLinks = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("id-ID");
    if (!normalized) return quickLinks.slice(0, 6);
    return quickLinks.filter((item) =>
      (item.label + " " + item.description + " " + item.href).toLocaleLowerCase("id-ID").includes(normalized)
    ).slice(0, 7);
  }, [query]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMobileOpen(false);
        setSearchOpen((open) => !open);
      } else if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        setMobileOpen(false);
        setSearchOpen(true);
      } else if (event.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    searchInputRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [searchOpen]);

  const openSearch = () => {
    setMobileOpen(false);
    setSearchOpen(true);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    window.requestAnimationFrame(() => searchButtonRef.current?.focus());
  };

  const runLibrarySearch = () => {
    const value = query.trim();
    router.push(value ? "/search?q=" + encodeURIComponent(value) : "/search");
    setSearchOpen(false);
    setQuery("");
  };

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runLibrarySearch();
  };

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <Link href="/" className="brand" aria-label="Arifi Razzaq Library beranda" onClick={() => setMobileOpen(false)}>
          <img className="brand-mark" src="/brand/arifi-razzaq-monogram.svg" alt="" width="40" height="40" />
          <span className="brand-copy"><strong>ARIFI RAZZAQ LIBRARY</strong><small>BY RAZZAQ VENTURES</small></span>
        </Link>

        <nav className="main-nav" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <button ref={searchButtonRef} className="nav-search-trigger" type="button" onClick={openSearch} aria-label="Buka pencarian dan navigasi cepat" title="Pencarian cepat · Ctrl/⌘ K">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4.2 4.2"/></svg>
            <span>Cari</span><kbd>⌘ K</kbd>
          </button>
          <div className="nav-account">
            <ThemeToggle />
            <Link className="nav-admin" href="/login">Masuk</Link>
            <Link className="nav-admin" href="/register">Daftar <span>↗</span></Link>
          </div>
          <button className="mobile-nav-trigger" type="button" onClick={() => setMobileOpen((open) => !open)} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}>
            {mobileOpen ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-nav-panel" id="mobile-navigation">
          <div className="mobile-nav-heading"><span>JELAJAHI WORKSPACE</span><small>ARIFI RAZZAQ LIBRARY</small></div>
          <nav aria-label="Navigasi mobile">
            {navItems.map((item, index) => (
              <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} aria-current={isActive(item.href) ? "page" : undefined}>
                <span className="mobile-nav-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="mobile-nav-label"><strong>{item.label}</strong><small>{item.description}</small></span>
                <span className="mobile-nav-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
          <div className="mobile-nav-footer">
            <Link href="/login" onClick={() => setMobileOpen(false)}>Masuk</Link>
            <Link href="/register" onClick={() => setMobileOpen(false)}>Buat akun ↗</Link>
            <Link href="/roadmap" onClick={() => setMobileOpen(false)}>Roadmap</Link>
          </div>
        </div>
      )}

      {searchOpen && (
        <div className="command-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeSearch(); }}>
          <section className="command-dialog" role="dialog" aria-modal="true" aria-labelledby="command-title">
            <div className="command-dialog-heading">
              <div><span className="eyebrow">ARIFI RAZZAQ LIBRARY</span><h2 id="command-title">Apa yang ingin dicari?</h2></div>
              <button className="command-close" type="button" onClick={closeSearch} aria-label="Tutup pencarian">Esc</button>
            </div>
            <form className="command-search-form" onSubmit={submitSearch}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4.2 4.2"/></svg>
              <input ref={searchInputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari halaman, repository, atau teknologi..." aria-label="Kata kunci pencarian" autoComplete="off" autoFocus />
              {query && <button type="button" onClick={() => setQuery("")} aria-label="Hapus kata kunci">×</button>}
              <kbd>ENTER</kbd>
            </form>
            <div className="command-results" aria-live="polite">
              <p className="command-group-label">{query.trim() ? "HALAMAN YANG SESUAI" : "JELAJAHI WORKSPACE"}</p>
              {filteredLinks.length > 0 ? filteredLinks.map((item, index) => (
                <Link className="command-route" href={item.href} key={item.href} onClick={closeSearch}>
                  <span className="command-route-number">{String(index + 1).padStart(2, "0")}</span>
                  <span><strong>{item.label}</strong><small>{item.description}</small></span>
                  <span className="command-route-arrow" aria-hidden="true">↗</span>
                </Link>
              )) : <p className="command-empty">Tidak ada halaman yang cocok. Coba istilah lain atau lanjutkan ke pencarian Library.</p>}
              {query.trim() && (
                <button className="command-library-search" type="button" onClick={runLibrarySearch}>
                  <span className="command-library-icon">⌕</span>
                  <span><strong>Cari “{query.trim()}” di seluruh konten</strong><small>Repository, jurnal, komunitas, dan rilis publik</small></span>
                  <span className="command-route-arrow" aria-hidden="true">↗</span>
                </button>
              )}
            </div>
            <div className="command-dialog-footer"><span><kbd>Ctrl</kbd> + <kbd>K</kbd> untuk membuka kapan saja</span><span>ESC untuk menutup</span></div>
          </section>
        </div>
      )}
    </header>
  );
}
