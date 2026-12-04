import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return <header className="site-header"><div className="shell nav-wrap">
    <Link href="/" className="brand" aria-label="Arifi Razzaq Library beranda">
      <img className="brand-mark" src="/brand/arifi-razzaq-monogram.svg" alt="" width="40" height="40" />
      <span className="brand-copy"><strong>ARIFI RAZZAQ LIBRARY</strong><small>BY RAZZAQ VENTURES</small></span>
    </Link>
    <nav className="main-nav" aria-label="Navigasi utama"><Link href="/projects">Proyek</Link><Link href="/services">Layanan</Link><Link href="/library">Library</Link><Link href="/journal">Rekam Jejak</Link><Link href="/community">Komunitas</Link><Link href="/templates">Template</Link><Link href="/infrastructure">Sistem</Link></nav>
    <div className="nav-account"><ThemeToggle/><Link className="nav-admin" href="/login">Masuk</Link><Link className="nav-admin" href="/register">Daftar <span>↗</span></Link></div>
  </div></header>;
}
