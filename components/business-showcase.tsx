import Link from "next/link";

const projects = [
  { slug: "heru-bali-tour", name: "HERU BALI TOUR", category: "Website · Tour & Transport", status: "Published", image: "/images/projects/heru-bali-tour.jpg", description: "Website layanan tour dan transport Bali dengan katalog armada, informasi layanan, FAQ, dan alur permintaan pemesanan melalui WhatsApp.", href: "https://heru-bali-tour-website.vercel.app/", action: "Kunjungi website" },
  { slug: "whiskay-bot", name: "WHISKAY-BOT", category: "Software · WhatsApp Automation", status: "In development", image: "/images/projects/whiskay-bot.jpg", description: "Bot WhatsApp modular berbasis Node.js dan Baileys dengan arsitektur plugin, command discovery, downloader, dan Smart Energy System.", href: "https://github.com/razzaqinspires/whiskay-bot", action: "Lihat repositori" },
  { slug: "aisyah-nexora", name: "AISYAH × NEXORA", category: "AI · Android · Backend", status: "In development", image: "/images/projects/aisyah-nexora.jpg", description: "Asisten AI dan aplikasi Android dengan autentikasi pengguna, persistent memory, memory governance, context engine, serta backend Node.js dan PostgreSQL.", href: null, action: "Dokumentasi internal" },
  { slug: "whiskay-rpg", name: "WHISKAY RPG", category: "Game · 3D · Open World", status: "Prototype development", image: "/images/projects/whiskay-rpg.jpg", description: "Konsep RPG open-world isekai berbasis Next.js dan React Three Fiber dengan karakter 3D, sistem animasi, asset loading, dan companion experience.", href: null, action: "Dokumentasi internal" },
  { slug: "lumora", name: "LUMÓRA", category: "Product · Aromatherapy", status: "Product launched", image: "/images/projects/lumora.jpg", description: "Brand produk Razzaq Ventures dengan produk awal Lumóra Aromatherapy Candle — Lavender, termasuk identitas kemasan dan pemasaran e-commerce.", href: "https://www.tokopedia.com/", action: "Katalog marketplace" },
];

export function BusinessShowcase() {
  return (
    <section className="showcase-section" id="portfolio">
      <div className="shell">
        <div className="section-heading showcase-heading"><div><span className="eyebrow">PROJECTS BY RAZZAQ VENTURES</span><h2>Proyek yang benar-benar kami kerjakan.</h2><p>Setiap kartu menunjukkan satu proyek berbeda, bidang, status, dan hasil yang dapat diperiksa.</p></div><Link className="text-button" href="/projects">Lihat seluruh proyek ↗</Link></div>
        <div className="project-grid project-grid-visual">
          {projects.map((project) => <article className="project-card visual-project-card" key={project.slug}>
            <Link href={`/projects#${project.slug}`} className="project-image-link" aria-label={`Lihat detail ${project.name}`}><img className="project-cover-image" src={project.image} alt={`Visual landscape ${project.name}`} loading="lazy" /></Link>
            <div className="project-card-copy"><div className="project-card-meta"><span className="project-type">{project.category}</span><span className="project-status">{project.status}</span></div><h3>{project.name}</h3><p>{project.description}</p><Link className="project-link" href={`/projects#${project.slug}`}>Detail proyek <span>↗</span></Link></div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
