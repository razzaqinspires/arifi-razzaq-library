import Link from "next/link";
import Image from "next/image";

const venturesUrl = "https://razzaq-ventures-platform.vercel.app/";
const lumoraUrl = "https://shopee.co.id/Kado-Unik-Berkesan-%E2%80%93-LUMORA-Aromatherapy-Candle-Lilin-Soy-Wax-Handmade-85g-i.1003147266.56615863881?extraParams=%7B%22display_model_id%22%3A356355495087%2C%22model_selection_logic%22%3A3%7D";
const heruUrl = "https://heru-bali-tour-website.vercel.app/";

const services = [
  { id: "01", code: "WEB / 01", title: "Website & Digital Experience", description: "Website bisnis, company profile, landing page, katalog, dan pengalaman digital yang dirancang untuk mengubah pengunjung menjadi pelanggan.", tags: "Next.js · UI/UX · E-commerce", href: heruUrl, label: "Lihat proyek Heru Bali Tour", external: true },
  { id: "02", code: "SYSTEM / 02", title: "Software & Automation", description: "Aplikasi web, dashboard operasional, integrasi API, bot WhatsApp, dan otomasi proses kerja.", tags: "Node.js · PostgreSQL · API", href: "/services#ai-automation", label: "Jelajahi kapabilitas", external: false },
  { id: "03", code: "AI / 03", title: "AI, Research & Prototyping", description: "Eksperimen AI, asisten digital, workflow agent, serta prototipe teknologi yang dapat diuji dan dikembangkan.", tags: "AI systems · R&D · Robotics", href: "/services#ai-automation", label: "Lihat bidang riset", external: false },
  { id: "04", code: "PRODUCT / 04", title: "Digital Product & Brand", description: "Pengembangan produk digital, aset kreatif, identitas brand, dan pengalaman commerce.", tags: "Product strategy · Branding", href: "/services#digital-product", label: "Lihat layanan produk", external: false }
] as const;

const projects = [
  { name: "Heru Bali Tour", category: "WEB EXPERIENCE", description: "Platform layanan tour dan transport dengan katalog armada dan alur pemesanan WhatsApp.", image: "/images/projects/heru-bali-tour.jpg", href: heruUrl, external: true, index: "01" },
  { name: "AISYAH × NEXORA", category: "AI / ANDROID / BACKEND", description: "Asisten digital dengan identitas pengguna, persistent memory, dan context engine.", image: "/images/projects/aisyah-nexora.svg", href: "/projects", external: false, index: "02" },
  { name: "WHISKAY RPG", category: "GAME / INTERACTIVE", description: "Eksperimen open-world RPG 3D dengan companion dan sistem animasi.", image: "/images/projects/whiskay-rpg.svg", href: "/projects", external: false, index: "03" }
] as const;

function Arrow() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M6 4h10v10"/></svg>;
}

function ServiceGlyph({ index }: { index: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.45, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (index === "01") return <svg viewBox="0 0 32 32" {...common}><rect x="4" y="5" width="24" height="18" rx="2"/><path d="M10 27h12M16 23v4M8 10h16M11 15l3 3-3 3m6 0h5"/></svg>;
  if (index === "02") return <svg viewBox="0 0 32 32" {...common}><path d="M6 8h20v16H6zM11 4v4m10-4v4M11 24v4m10-4v4M2 13h4m20 0h4M2 19h4m20 0h4"/><circle cx="16" cy="16" r="4"/></svg>;
  if (index === "03") return <svg viewBox="0 0 32 32" {...common}><path d="M16 3 19 12l9 4-9 4-3 9-4-9-9-4 9-4 4-9Z"/><path d="m24 3 1.5 3.5L29 8l-3.5 1.5L24 13l-1.5-3.5L19 8l3.5-1.5L24 3Z"/></svg>;
  return <svg viewBox="0 0 32 32" {...common}><path d="m16 3 12 7-12 7L4 10l12-7Z"/><path d="m4 16 12 7 12-7M4 22l12 7 12-7"/></svg>;
}

export default function HomePage() {
  return <main className="atelier-home">
    <section className="atelier-hero">
      <div className="atelier-shell atelier-hero-grid">
        <div className="atelier-hero-copy">
          <div className="atelier-index"><span className="atelier-pulse"/> INDEPENDENT DIGITAL STUDIO <i/> MEDAN · INDONESIA</div>
          <p className="atelier-overline">IDEAS INTO WORKING SYSTEMS.</p>
          <h1>Membangun<br/><em>yang berarti.</em></h1>
          <p className="atelier-lede">Ruang kerja digital untuk merancang, membangun, dan mengembangkan produk, software, serta pengalaman digital bersama Razzaq Ventures.</p>
          <div className="atelier-actions">
            <Link href="/services" className="atelier-button atelier-button-primary">Mulai sebuah proyek <Arrow/></Link>
            <Link href="/projects" className="atelier-text-link">Lihat karya terpilih <span>↗</span></Link><Link href="/hub" className="atelier-text-link">Jelajahi Digital Hub <span>↗</span></Link>
          </div>
          <div className="atelier-hero-foot"><span>DESIGN <b>×</b> ENGINEERING <b>×</b> RESEARCH</span><span>AR / RV — 2026</span></div>
        </div>
        <div className="atelier-hero-art" aria-label="Arifi Razzaq digital workspace visual">
          <div className="atelier-art-grid"/>
          <div className="atelier-orbit atelier-orbit-one"/><div className="atelier-orbit atelier-orbit-two"/>
          <div className="atelier-art-core"><span>AR</span><small>INDEPENDENT<br/>BUILDER</small></div>
          <div className="atelier-float atelier-float-top"><small>01 / APPROACH</small><strong>Think<br/>precisely.</strong></div>
          <div className="atelier-float atelier-float-bottom"><small>02 / EXECUTION</small><strong>Build<br/>with intent.</strong></div>
          <div className="atelier-art-coordinate">3°35&apos; N<br/>98°40&apos; E</div>
          <div className="atelier-art-label">A DIGITAL ATELIER<br/>BY RAZZAQ VENTURES</div>
        </div>
      </div>
      <div className="atelier-marquee" aria-hidden="true"><div>STRATEGY <i>✳</i> DESIGN <i>✳</i> ENGINEERING <i>✳</i> PRODUCT THINKING <i>✳</i> RESEARCH <i>✳</i> STRATEGY <i>✳</i> DESIGN <i>✳</i> ENGINEERING <i>✳</i></div></div>
    </section>

    <section className="atelier-services atelier-shell" id="services">
      <div className="atelier-section-top"><div><span className="atelier-kicker">01 / WHAT WE DO</span><h2>Kapabilitas yang<br/><em>bisa digunakan.</em></h2></div><p>Bukan sekadar daftar teknologi. Pilih kebutuhan bisnis atau ide yang ingin diwujudkan—kami mulai dari masalah, lalu merancang solusi yang tepat.</p></div>
      <div className="atelier-service-list">
        {services.map((service) => {
          const content = <><span className="atelier-service-id">{service.id}</span><span className="atelier-service-icon"><ServiceGlyph index={service.id}/></span><span className="atelier-service-main"><small>{service.code}</small><strong>{service.title}</strong><p>{service.description}</p><i>{service.tags}</i></span><span className="atelier-service-cta">{service.label}<b><Arrow/></b></span></>;
          return service.external ? <a key={service.id} className="atelier-service-row" href={service.href} target="_blank" rel="noopener noreferrer">{content}</a> : <Link key={service.id} className="atelier-service-row" href={service.href}>{content}</Link>;
        })}
      </div>
      <div className="atelier-service-bottom"><span>LAYANAN DAPAT DISESUAIKAN DENGAN SKALA DAN KEBUTUHAN PROYEK.</span><Link href="/services">Lihat detail layanan <b>↗</b></Link></div>
    </section>

    <section className="atelier-work">
      <div className="atelier-shell">
        <div className="atelier-section-top atelier-work-heading"><div><span className="atelier-kicker">02 / SELECTED WORK</span><h2>Dirancang. Dibangun.<br/><em>Dijalankan.</em></h2></div><div className="atelier-work-note"><p>Beberapa karya yang merepresentasikan proses eksplorasi dan implementasi—dari website bisnis hingga sistem digital.</p><Link href="/projects">Arsip proyek lengkap <b>↗</b></Link></div></div>
        <div className="atelier-project-grid">
          {projects.map((project) => {
            const body = <><div className="atelier-project-image"><Image src={project.image} alt={project.name} fill sizes="(max-width: 700px) 92vw, 34vw"/><span>{project.index} / FEATURED</span><b><Arrow/></b></div><div className="atelier-project-meta"><small>{project.category}</small><h3>{project.name}</h3><p>{project.description}</p><span>Buka detail <i>↗</i></span></div></>;
            return project.external ? <a key={project.index} href={project.href} target="_blank" rel="noopener noreferrer" className="atelier-project-card">{body}</a> : <Link key={project.index} href={project.href} className="atelier-project-card">{body}</Link>;
          })}
        </div>
      </div>
    </section>

    <section className="atelier-product atelier-shell">
      <div className="atelier-product-frame">
        <div className="atelier-product-visual"><div className="atelier-product-halo"/><Image src="/images/projects/lumora-sticker.svg" alt="Stiker label Lumóra Aromatherapy Candle Lavender" width={480} height={355} sizes="(max-width: 700px) 70vw, 330px"/><span>RV / PRODUCT NO. 001</span></div>
        <div className="atelier-product-copy"><span className="atelier-kicker">03 / VENTURE PRODUCT</span><p className="atelier-product-parent">A PRODUCT BRAND BY RAZZAQ VENTURES</p><h2>LUMÓRA<span>®</span></h2><h3>Aromatherapy Candle — Lavender</h3><p>Produk lifestyle dengan aroma Lavender, soy wax, dan identitas visual yang dirancang untuk menghadirkan suasana tenang di rumah.</p><div className="atelier-product-spec"><span>SOY WAX</span><span>85 GRAM</span><span>LAVENDER</span></div><a href={lumoraUrl} target="_blank" rel="noopener noreferrer" className="atelier-button atelier-button-dark">Jelajahi produk <Arrow/></a><small className="atelier-product-foot">DISCOVER LUMÓRA · RAZZAQ VENTURES</small></div>
      </div>
    </section>

    <section className="atelier-contact">
      <div className="atelier-shell atelier-contact-inner"><div><span className="atelier-kicker">04 / YOUR NEXT MOVE</span><h2>Punya ide?<br/><em>Mari wujudkan.</em></h2><p>Ceritakan kebutuhanmu. Kita susun ruang lingkup, prioritas, dan langkah pengerjaan yang masuk akal.</p></div><div className="atelier-contact-actions"><Link href="/services" className="atelier-button atelier-button-primary">Diskusikan proyek <Arrow/></Link><Link href="/register" className="atelier-contact-link">Buat akun member <span>↗</span></Link><Link href="/login" className="atelier-contact-link">Masuk ke workspace <span>↗</span></Link></div></div>
    </section>
    <div className="atelier-bottomline"><div className="atelier-shell"><span>ARIFI RAZZAQ LIBRARY</span><span>AN INDEPENDENT DIGITAL WORKSPACE</span><a href={venturesUrl} target="_blank" rel="noopener noreferrer">RAZZAQ VENTURES ↗</a></div></div>
  </main>;
}
