import Link from "next/link";
import { LibraryBrowser } from "@/components/library-browser";
import { BusinessShowcase } from "@/components/business-showcase";

export default function HomePage() {
  return <main>
    <section className="hero-section library-hero"><div className="shell hero-content"><div className="hero-copy">
      <div className="eyebrow"><span className="status-dot"/> DIGITAL WORKSPACE & PROJECT ARCHIVE</div>
      <p className="hero-overline">ARIFI RAZZAQ <span>/</span> RAZZAQ VENTURES</p>
      <h1>Build with purpose.<br/><span>Document every step.</span></h1>
      <p className="hero-description">Pusat portofolio, produk digital, dokumentasi teknis, dan perjalanan pengembangan proyek Arifi Razzaq bersama Razzaq Ventures.</p>
      <div className="hero-actions"><Link href="/projects" className="button-primary">Jelajahi proyek <span>↗</span></Link><Link href="/services" className="button-secondary">Konsultasi layanan <span>↗</span></Link></div>
      <div className="hero-note"><span className="hero-note-mark">RV</span><span><strong>Digital solutions, products & innovation</strong><small>PROJECTS · PRODUCTS · DOCUMENTATION</small></span></div>
    </div><div className="hero-visual hero-library-image"><img src="/images/library-workspace.jpg" alt="Visual ruang kerja digital Arifi Razzaq Library"/></div></div><div className="hero-footer shell"><span>PROJECT ARCHIVE · OPEN TEMPLATES · TECHNICAL NOTES</span><span>RAZZAQ VENTURES <b>•</b> INDONESIA</span></div></section>
    <div className="shell"><div className="home-tabs"><Link href="/projects">Proyek & Portofolio</Link><Link href="/services">Layanan Profesional</Link><Link href="/library">File & Dokumentasi</Link><Link href="/journal">Rekam Jejak</Link><Link href="/community">Komunitas</Link><Link href="/templates">Template Terbuka</Link></div></div>
    <BusinessShowcase />
    <section className="library-home shell"><div className="section-heading"><div><span className="eyebrow">PUBLIC FILE ARCHIVE</span><h2>Library & dokumentasi terbuka.</h2><p>Source code, panduan, skrip, dan rilis yang memang disiapkan untuk dibagikan.</p></div><Link className="text-button" href="/library">Buka seluruh library ↗</Link></div><LibraryBrowser /></section>
    <section className="home-service-strip"><div className="shell home-service-inner"><div><span className="eyebrow">RAZZAQ VENTURES · DIGITAL SERVICES</span><h2>Butuh website atau solusi digital?</h2><p>Konsultasikan kebutuhan bisnis, ruang lingkup, dan target proyek sebelum penawaran dibuat.</p></div><Link href="/services" className="button-primary">Lihat layanan <span>↗</span></Link></div></section>
  </main>;
}
