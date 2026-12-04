import Link from "next/link";
import { LibraryBrowser } from "@/components/library-browser";
import { BusinessShowcase } from "@/components/business-showcase";
import { WorkspaceIcon } from "@/components/workspace-icon";

const workspaceLinks = [
  { number: "01", icon: "projects" as const, title: "Project portfolio", description: "Lihat produk, eksperimen, dan sistem yang sedang dikembangkan.", href: "/projects", label: "Jelajahi proyek" },
  { number: "02", icon: "archive" as const, title: "Engineering archive", description: "Telusuri repository, source snapshot, dan dossier teknis internal.", href: "/next", label: "Buka engineering archive" },
  { number: "03", icon: "library" as const, title: "Knowledge library", description: "Akses dokumentasi, panduan, script, dan rilis yang siap dibagikan.", href: "/library", label: "Telusuri library" },
  { number: "04", icon: "journal" as const, title: "Work journal", description: "Ikuti catatan proses, keputusan teknis, dan perkembangan proyek.", href: "/journal", label: "Baca jurnal" },
];

export default function HomePage() {
  return <main>
    <section className="hero-section library-hero"><div className="shell hero-content"><div className="hero-copy">
      <div className="eyebrow"><span className="status-dot"/> DIGITAL WORKSPACE & PROJECT ARCHIVE</div>
      <p className="hero-overline">ARIFI RAZZAQ <span>/</span> RAZZAQ VENTURES</p>
      <h1>Build with purpose.<br/><span>Document every step.</span></h1>
      <p className="hero-description">Pusat portofolio, produk digital, dokumentasi teknis, dan perjalanan pengembangan proyek Arifi Razzaq bersama Razzaq Ventures.</p>
      <div className="hero-actions"><Link href="/projects" className="button-primary">Jelajahi proyek <span>↗</span></Link><Link href="/services" className="button-secondary">Konsultasi layanan <span>↗</span></Link></div>
      <div className="hero-note"><span className="hero-note-mark"><img src="/brand/razzaq-ventures-symbol.svg" alt="Razzaq Ventures" width="54" height="54"/></span><span><strong>Digital solutions, products & innovation</strong><small>PROJECTS · PRODUCTS · DOCUMENTATION</small></span></div>
    </div><div className="hero-visual hero-library-image"><img src="/images/library-workspace.jpg" alt="Visual ruang kerja digital Arifi Razzaq Library"/></div></div><div className="hero-footer shell"><span>PROJECT ARCHIVE · OPEN TEMPLATES · TECHNICAL NOTES</span><span>RAZZAQ VENTURES <b>•</b> INDONESIA</span></div></section>
    <div className="shell"><div className="home-tabs"><Link href="/projects">Proyek & Portofolio</Link><Link href="/services">Layanan Profesional</Link><Link href="/library">File & Dokumentasi</Link><Link href="/journal">Rekam Jejak</Link><Link href="/community">Komunitas</Link><Link href="/templates">Template Terbuka</Link></div></div>
    <section className="workspace-hub shell" aria-labelledby="workspace-heading">
      <div className="workspace-heading"><div><span className="eyebrow">WORKSPACE NAVIGATOR · 2026</span><h2 id="workspace-heading">Satu ruang untuk seluruh alur kerja.</h2><p>Masuk langsung ke area kerja berdasarkan hal yang ingin ditelusuri.</p></div><Link className="workspace-index-link" href="/roadmap">Lihat pengembangan platform ↗</Link></div>
      <div className="workspace-grid">{workspaceLinks.map((item)=><article className="workspace-card" key={item.number}><div className="workspace-card-top"><span className="workspace-icon"><WorkspaceIcon name={item.icon}/></span><span className="workspace-number">{item.number}</span></div><h3>{item.title}</h3><p>{item.description}</p><Link href={item.href}>{item.label} <span>→</span></Link></article>)}</div>
    </section>
    <BusinessShowcase />
    <section className="library-home shell"><div className="section-heading"><div><span className="eyebrow">PUBLIC FILE ARCHIVE</span><h2>Library & dokumentasi terbuka.</h2><p>Source code, panduan, skrip, dan rilis yang memang disiapkan untuk dibagikan.</p></div><Link className="text-button" href="/library">Buka seluruh library ↗</Link></div><LibraryBrowser /></section>
    <section className="home-service-strip"><div className="shell home-service-inner"><div><span className="eyebrow">RAZZAQ VENTURES · DIGITAL SERVICES</span><h2>Butuh website atau solusi digital?</h2><p>Konsultasikan kebutuhan bisnis, ruang lingkup, dan target proyek sebelum penawaran dibuat.</p></div><Link href="/services" className="button-primary">Lihat layanan <span>↗</span></Link></div></section>
  </main>;
}
