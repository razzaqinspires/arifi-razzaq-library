import Link from "next/link";
import Image from "next/image";

const venturesUrl = "https://razzaq-ventures-platform.vercel.app/";
const lumoraUrl = "https://shopee.co.id/Kado-Unik-Berkesan-%E2%80%93-LUMORA-Aromatherapy-Candle-Lilin-Soy-Wax-Handmade-85g-i.1003147266.56615863881?extraParams=%7B%22display_model_id%22%3A356355495087%2C%22model_selection_logic%22%3A3%7D";
const heruUrl = "https://heru-bali-tour-website.vercel.app/";

const services = [
  { number: "01", icon: "web", title: "Website Development", description: "Company profile, landing page, katalog, dan website bisnis yang responsif.", detail: "Lihat portofolio", href: heruUrl, external: true },
  { number: "02", icon: "ai", title: "AI & Automation", description: "Integrasi AI, bot WhatsApp, API, dan otomasi alur kerja.", detail: "Detail layanan", href: "/services#ai-automation", external: false },
  { number: "03", icon: "product", title: "Digital Product & Commerce", description: "Produk digital, template, script, aset, dan solusi e-commerce.", detail: "Detail layanan", href: "/services#digital-product", external: false },
  { number: "04", icon: "support", title: "Maintenance & Support", description: "Konsultasi teknis, maintenance, optimasi, dan pengembangan lanjutan.", detail: "Konsultasi", href: "/services#consulting-support", external: false }
] as const;

function ServiceIcon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "web") return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M7 8l3 3-3 3m5 0h4"/></svg>;
  if (name === "ai") return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="5" y="6" width="14" height="13" rx="3"/><path d="M12 3v3M9 11h.01M15 11h.01M9 15h6M2 10h3m14 0h3M8 19v2m8-2v2"/></svg>;
  if (name === "product") return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 13H3a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h3v-7H4Zm16 0h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-3v-7h2Z"/><path d="M17 19a5 5 0 0 1-5 3h-1"/></svg>;
}

export default function HomePage() {
  return <main className="home-compact">
    <section className="compact-hero shell">
      <div className="compact-hero-copy">
        <span className="eyebrow compact-kicker"><i/> DIGITAL WORKSPACE · RAZZAQ VENTURES</span>
        <p className="compact-overline">PROJECTS · SERVICES · PRODUCTS</p>
        <h1>Arifi Razzaq <span>Library.</span></h1>
        <p className="compact-intro">Pusat karya, layanan digital, produk, dan dokumentasi teknis dalam satu ruang yang terorganisasi.</p>
        <div className="compact-hero-actions"><Link href="/library" className="button-primary">Jelajahi Library <span>↗</span></Link><Link href="/services" className="button-secondary">Lihat layanan <span>→</span></Link></div>
        <div className="compact-proof"><span><b>103+</b> repository publik</span><i/><span>Proyek & dokumentasi</span><i/><span>Razzaq Ventures</span></div>
      </div>
      <div className="compact-product">
        <div className="compact-product-glow"/>
        <Image className="compact-product-image" src="/images/lumora/lumora-lavender-cutout.webp" alt="Lumóra Aromatherapy Candle Lavender dari Razzaq Ventures" width={230} height={243} sizes="(max-width: 640px) 230px, 300px" priority/>
        <div className="compact-product-caption"><div><span className="eyebrow">PRODUCT BRAND · RAZZAQ VENTURES</span><strong>LUMÓRA</strong><small>Aromatherapy Candle — Lavender · Soy Wax · 85 g</small></div><a href={lumoraUrl} target="_blank" rel="noopener noreferrer" aria-label="Lihat Lumóra di Shopee">↗</a></div>
      </div>
    </section>
    <section className="home-services shell" aria-labelledby="home-services-title">
      <header className="home-section-heading"><div><span className="eyebrow">LAYANAN YANG TERSEDIA</span><h2 id="home-services-title">Solusi digital, dengan tujuan yang jelas.</h2></div><Link href="/services">Seluruh layanan <span>↗</span></Link></header>
      <div className="home-service-grid">
        {services.map((service) => {
          const card = <><span className="home-service-icon"><ServiceIcon name={service.icon}/></span><span className="home-service-number">{service.number}</span><h3>{service.title}</h3><p>{service.description}</p><span className="home-service-link">{service.detail} <b>↗</b></span></>;
          return service.external ? <a className="home-service-card" key={service.number} href={service.href} target="_blank" rel="noopener noreferrer">{card}</a> : <Link className="home-service-card" key={service.number} href={service.href}>{card}</Link>;
        })}
      </div>
    </section>
    <section className="home-quick-access shell" aria-label="Akses utama">
      <Link href="/projects"><span>01</span><strong>Proyek</strong><small>Portofolio & produk</small><b>↗</b></Link>
      <Link href="/library"><span>02</span><strong>Library</strong><small>Repository & source</small><b>↗</b></Link>
      <Link href="/journal"><span>03</span><strong>Dokumentasi</strong><small>Jurnal & catatan teknis</small><b>↗</b></Link>
      <Link href="/community"><span>04</span><strong>Komunitas</strong><small>Diskusi & kolaborasi</small><b>↗</b></Link>
    </section>
    <section className="home-member-cta shell">
      <div><span className="eyebrow">MEMBER WORKSPACE</span><h2>Gabung ke ruang kerja.</h2><p>Buat akun untuk mengelola profil, berinteraksi di komunitas, dan mengikuti pembaruan Library.</p></div>
      <div className="home-member-actions"><Link href="/register" className="button-primary">Buat akun <span>↗</span></Link><Link href="/login" className="button-secondary">Masuk akun</Link></div>
    </section>
    <footer className="home-brand-footer shell"><a href={venturesUrl} target="_blank" rel="noopener noreferrer"><Image src="/brand/razzaq-ventures-symbol.svg" alt="" width={30} height={30}/><span>RAZZAQ VENTURES <small>Official website ↗</small></span></a><span>ARIFI RAZZAQ LIBRARY · INDONESIA</span></footer>
  </main>;
}
