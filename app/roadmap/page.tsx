import Link from "next/link";

const available = [
  ["Git Autonomy", "Pemantauan lintas 113 repositori, root inventory, Issues, Pull Requests, path risk review, metadata drift dan append-only history. Memerlukan GH_AUTONOMY_TOKEN untuk pemindaian owner-wide.", "Kode tersedia · secret wajib dikonfigurasi"],
  ["Digital Hub Directory", "Halaman /hub sebagai pusat navigasi terstruktur untuk proyek, engineering archive, library, jurnal, layanan, komunitas, template, roadmap, pencarian, dan infrastruktur.", "Tersedia"],
  ["Workspace Navigator", "Homepage dengan akses cepat ke proyek, arsip engineering, library, dan jurnal.", "Tersedia"],
  ["Engineering Archive", "Katalog repository, dossier, source snapshot, dan provenance yang dibuka pada rute internal /next.", "Tersedia"],
  ["Library & Work Journal", "Area publik untuk rilis, dokumentasi, catatan proses, dan diskusi.", "Tersedia"],
  ["Responsive navigation", "Navigasi internal dengan menu mobile yang dapat diakses pada berbagai ukuran layar.", "Tersedia"],
  ["Command Search", "Pencarian dan navigasi cepat melalui tombol header, Ctrl/⌘ + K, atau tombol slash. Pencarian dapat diteruskan ke katalog repository Library.", "Tersedia"],
  ["SearchAction metadata", "Structured data WebSite dan SearchAction untuk halaman pencarian publik.", "Tersedia"],
  ["Unified Search", "Pencarian terpadu untuk repository publik, jurnal dan komunitas yang dipublikasikan, serta rilis Library.", "Tersedia"],
  ["Compact services homepage", "Homepage ringkas dengan spotlight Lumóra, empat kategori layanan, akses cepat, dan CTA anggota.", "Tersedia"],
  ["Member account experience", "Desain login/daftar dan server-side BFF tersedia; penggunaan menunggu NEXORA_CLOUD_URL, integration key, dan aktivasi pendaftaran.", "UI tersedia · backend menunggu konfigurasi"],
];

const planned = [
  ["Media publishing pipeline", "Aktivasi upload gambar/video ke repository GitHub media setelah repository publik dan token fine-grained tersedia."],
  ["Quality and accessibility pass", "Audit keyboard navigation, kontras, metadata, empty states, dan pengalaman mobile lintas halaman."],
  ["Library search expansion", "Perluasan pencarian ke isi file sumber, template, dan dokumentasi teknis setelah indeks konten terkurasi tersedia."],
  ["Content operations", "Alur editorial untuk draft, review, publikasi, dan catatan perubahan yang lebih terstruktur."],
  ["Member onboarding readiness", "Verifikasi kesehatan Nexora Cloud, migrasi identitas, persistence, dan pengiriman OTP sebelum pendaftaran publik dibuka penuh."],
];

export default function RoadmapPage() {
  return <main className="inner-page"><div className="shell">
    <header className="page-intro"><span className="eyebrow">PLATFORM EVOLUTION · 2026</span><h1>Roadmap platform.</h1><p>Catatan arah pengembangan Arifi Razzaq Library. Status di bawah membedakan kemampuan yang telah tersedia dari pekerjaan yang masih memiliki prasyarat atau belum diimplementasikan.</p></header>
    <section className="roadmap-section"><div className="section-heading"><div><span className="eyebrow">CURRENT CAPABILITIES</span><h2>Sudah tersedia</h2></div></div>
      <div className="roadmap-list">{available.map(([title,description,status])=><article className="roadmap-item" key={title}><div><h3>{title}</h3><p>{description}</p></div><span className="roadmap-status">{status}</span></article>)}</div>
    </section>
    <section className="roadmap-section"><div className="section-heading"><div><span className="eyebrow">NEXT ITERATIONS</span><h2>Pengembangan berikutnya</h2></div></div>
      <div className="roadmap-list">{planned.map(([title,description])=><article className="roadmap-item" key={title}><div><h3>{title}</h3><p>{description}</p></div><span className="roadmap-status roadmap-planned">Direncanakan</span></article>)}</div>
    </section>
    <div className="roadmap-note"><strong>Catatan operasional</strong><p>Roadmap bukan klaim bahwa semua item telah selesai. Upload media publik, misalnya, tetap membutuhkan repository media terpisah dan token GitHub dengan izin Contents yang terbatas.</p><Link href="/next">Buka engineering archive →</Link></div>
    <div className="hero-actions"><Link href="/projects" className="button-primary">Lihat proyek <span>↗</span></Link><Link href="/" className="button-secondary">Kembali ke beranda</Link></div>
  </div></main>;
}
