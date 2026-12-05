import Link from "next/link";

const services = [
  { id: "website-development", number: "01", category: "WEBSITE DEVELOPMENT", title: "Website bisnis & company profile", description: "Website profil usaha, layanan, portofolio, FAQ, dan formulir kontak. Dapat disesuaikan untuk bisnis lokal maupun perusahaan." },
  { id: "tour-travel", number: "02", category: "WEBSITE DEVELOPMENT", title: "Tour, travel & rental", description: "Katalog armada atau paket perjalanan, halaman layanan, informasi destinasi, dan permintaan booking WhatsApp." },
  { id: "digital-product", number: "03", category: "DIGITAL PRODUCT & COMMERCE", title: "Landing page produk", description: "Halaman produk, brand story, galeri, CTA, dan tautan marketplace untuk kebutuhan promosi digital." },
  { id: "custom-applications", number: "04", category: "CUSTOM SOFTWARE", title: "Aplikasi & sistem khusus", description: "Perencanaan dan pengembangan aplikasi web/mobile serta dashboard berdasarkan ruang lingkup yang disepakati." },
  { id: "ai-automation", number: "05", category: "AI & AUTOMATION", title: "Bot & otomasi", description: "Otomasi WhatsApp, integrasi API, asisten AI, notifikasi, dan alur kerja digital." },
  { id: "consulting-support", number: "06", category: "MAINTENANCE & SUPPORT", title: "Pemeliharaan & pengembangan", description: "Perbaikan, pembaruan konten, optimasi tampilan mobile, dokumentasi, dan pengembangan bertahap." }
];

export default function ServicesPage() {
  return (
    <main className="inner-page">
      <div className="shell">
        <header className="page-intro">
          <span className="eyebrow">RAZZAQ VENTURES · DIGITAL SERVICES</span>
          <h1>Layanan pengembangan digital.</h1>
          <p>Ruang lingkup ditentukan setelah konsultasi. Estimasi harga, jadwal, dan deliverables ditulis dalam penawaran agar kedua pihak memiliki acuan yang jelas.</p>
        </header>
        <div className="service-detail-grid">
          {services.map((service) => (
            <article className="service-detail-card" id={service.id} key={service.id}>
              <span>{service.number} · {service.category}</span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <a className="project-link" href={`https://wa.me/6283193905842?text=${encodeURIComponent("Halo Razzaq Ventures, saya ingin konsultasi layanan: " + service.title + ".")}`} target="_blank" rel="noopener noreferrer">Konsultasikan layanan ↗</a>
            </article>
          ))}
        </div>
        <section className="consultation-panel">
          <div><span className="eyebrow">PROJECT CONSULTANCY</span><h2>Mulai dari kebutuhan bisnis Anda.</h2><p>Konsultasi awal untuk membahas tujuan, fitur, referensi desain, konten, jadwal, dan estimasi biaya.</p><strong>WhatsApp +62 831-9390-5842</strong></div>
          <a className="button-primary" href="https://wa.me/6283193905842?text=Halo%20Razzaq%20Ventures%2C%20saya%20ingin%20konsultasi%20layanan%20digital." target="_blank" rel="noreferrer">Hubungi konsultan ↗</a>
        </section>
      </div>
    </main>
  );
}
