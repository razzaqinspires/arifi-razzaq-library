import Link from "next/link";

const services = [
  { number: "01", category: "WEB DEVELOPMENT", title: "Website & company profile", description: "Website bisnis, company profile, landing page, katalog layanan, dan pengalaman digital responsif.", href: "/services#website-development" },
  { number: "02", category: "TOUR & COMMERCE", title: "Tour, travel & rental", description: "Katalog armada, paket perjalanan, halaman destinasi, dan alur permintaan pemesanan.", href: "/services#tour-travel" },
  { number: "03", category: "CUSTOM SOFTWARE", title: "Aplikasi & sistem digital", description: "Aplikasi web atau mobile, dashboard operasional, API, dan sistem sesuai kebutuhan.", href: "/services#custom-applications" },
  { number: "04", category: "AI & AUTOMATION", title: "AI, bot & otomasi", description: "Asisten AI, integrasi WhatsApp, workflow automation, notifikasi, dan integrasi layanan.", href: "/services#ai-automation" },
  { number: "05", category: "DIGITAL PRODUCT", title: "Produk & identitas digital", description: "Strategi produk, landing page, identitas brand, aset digital, dan kebutuhan commerce.", href: "/services#digital-product" },
  { number: "06", category: "ONGOING SUPPORT", title: "Maintenance & pengembangan", description: "Perawatan website, perbaikan, optimasi, dokumentasi, dan pengembangan bertahap.", href: "/services#consulting-support" },
];

function Arrow() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M6 4h10v10" /></svg>;
}

export default function HomePage() {
  return (
    <main className="service-first-home">
      <section className="home-account-band">
        <div className="shell home-account-inner">
          <div className="home-account-copy">
            <span className="home-status-dot" />
            <span>AREA ANGGOTA</span>
            <p>Masuk atau daftar untuk mengakses fitur anggota dan ruang komunitas.</p>
          </div>
          <div className="home-account-actions">
            <Link href="/register" className="home-account-primary">Buat akun <Arrow /></Link>
            <Link href="/login" className="home-account-secondary">Masuk</Link>
          </div>
        </div>
      </section>

      <section className="home-service-hero">
        <div className="shell home-service-hero-inner">
          <div className="home-service-eyebrow"><span>RAZZAQ VENTURES</span><i /> DIGITAL SERVICES & TECHNOLOGY</div>
          <h1>Solusi digital<br /><em>untuk kebutuhan nyata.</em></h1>
          <p className="home-service-lede">Kami merancang dan membangun website, software, otomasi, serta produk digital. Pilih layanan untuk melihat ruang lingkup dan cara kerja.</p>
          <div className="home-service-hero-links">
            <Link href="/services" className="home-service-primary">Jelajahi seluruh layanan <Arrow /></Link>
            <Link href="/projects" className="home-service-archive-link">Lihat arsip proyek <span>↗</span></Link>
          </div>
          <div className="home-service-signature"><span>DESIGN · ENGINEERING · AUTOMATION</span><span>MEDAN, INDONESIA</span></div>
        </div>
      </section>

      <section className="home-services-section" aria-labelledby="home-services-title">
        <div className="shell">
          <div className="home-services-heading">
            <div><span className="home-section-kicker">LAYANAN YANG TERSEDIA</span><h2 id="home-services-title">Apa yang bisa<br /><em>kami kerjakan.</em></h2></div>
            <p>Setiap layanan memiliki halaman detail tersendiri. Ruang lingkup, estimasi, dan deliverables ditentukan melalui konsultasi sebelum pekerjaan dimulai.</p>
          </div>
          <div className="home-service-grid">
            {services.map((service) => (
              <Link href={service.href} className="home-service-card" key={service.number}>
                <div className="home-service-card-top"><span>{service.number}</span><Arrow /></div>
                <small>{service.category}</small>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="home-service-card-link">Lihat detail layanan <b>↗</b></span>
              </Link>
            ))}
          </div>
          <div className="home-services-footer"><span>PERLU SOLUSI DI LUAR DAFTAR INI?</span><Link href="/services">Diskusikan kebutuhan khusus <b>↗</b></Link></div>
        </div>
      </section>

      <section className="home-project-archive">
        <div className="shell home-project-archive-inner">
          <div><span className="home-section-kicker">PROJECT & REPOSITORY ARCHIVE</span><h2>Seluruh karya.<br /><em>Satu arsip terstruktur.</em></h2><p>Jelajahi proyek, repository, produk, eksperimen, dan dokumentasi pengembangan yang pernah dibuat.</p></div>
          <Link href="/projects" className="home-archive-button">Buka arsip proyek <Arrow /></Link>
        </div>
      </section>
    </main>
  );
}
