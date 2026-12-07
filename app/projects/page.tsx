"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type Project = {
  id: string; name: string; repo?: string; category: string; status: string;
  summary: string; detail: string; stack: string[]; image?: string; version?: string;
  featured?: boolean; external?: string;
};

const projects: Project[] = [
  { id:"whiskay-bot", name:"WHISKAY-BOT", repo:"whiskay-bot", category:"Bot & Automation", status:"Active development", version:"Runtime modular", featured:true, image:"/images/projects/whiskay-bot.svg", summary:"WhatsApp automation dengan runtime plugin modular.", detail:"Arsitektur Node.js dan Baileys dengan command discovery, plugin ES Modules, sistem energi, downloader, serta integrasi layanan yang dipisahkan per modul.", stack:["Node.js","Baileys","ES Modules","Automation"] },
  { id:"aisyah", name:"AISYAH × NEXORA", repo:"aisyah-nexora-android", category:"AI & Robotics", status:"In development", version:"Software-first · HHP-01", featured:true, image:"/images/projects/aisyah-nexora.svg", summary:"Asisten Android dengan persona Aisyah dan sistem Nexora.", detail:"Mencakup Google Authentication, identitas pengguna, persistent memory, memory governance, context engine, serta roadmap voice, vision, dan prototipe humanoid.", stack:["Flutter","Node.js","PostgreSQL","pgvector"] },
  { id:"whiskay-rpg", name:"WHISKAY RPG", repo:"whiskay-rpg-companion", category:"Game Development", status:"Prototype development", version:"3D · Open World", featured:true, image:"/images/projects/whiskay-rpg.svg", summary:"RPG open-world isekai dengan companion dan eksplorasi.", detail:"Dikembangkan dengan Next.js dan React Three Fiber. Fokus pada streaming aset, animasi karakter, LOD, world interaction, dan sistem progresi yang dapat diuji.", stack:["Next.js","React Three Fiber","Three.js","GLB"] },
  { id:"lumora", name:"LUMÓRA", category:"Product & Brand", status:"Product brand", version:"Lavender · 85 g", featured:true, image:"/images/projects/lumora-sticker.svg", summary:"Produk aromatherapy candle berbahan soy wax dengan aroma Lavender.", detail:"Identitas produk lifestyle dengan label ivory, ilustrasi botanical, dan spesifikasi kemasan yang konsisten. Artwork Library merupakan rekonstruksi visual, bukan master cetak produksi.", stack:["Product design","Aromatherapy","Soy wax","Lifestyle"], external:"https://shopee.co.id/Kado-Unik-Berkesan-%E2%80%93-LUMORA-Aromatherapy-Candle-Lilin-Soy-Wax-Handmade-85g-i.1003147266.56615863881?extraParams=%7B%22display_model_id%22%3A356355495087%2C%22model_selection_logic%22%3A3%7D" },
  { id:"heru", name:"HERU BALI TOUR", repo:"heru-bali-tour-website", category:"Web & SaaS", status:"Published website", summary:"Website layanan tour dan transport Bali.", detail:"Beranda, katalog armada, layanan, FAQ, dan booking WhatsApp. Source client-work disimpan dengan provenance; penggunaan ulang memerlukan izin.", stack:["Next.js","Responsive UI","WhatsApp"] },
  { id:"nexora-bot", name:"NEXORA WHATSAPP BOT", repo:"nexora-whatsapp-bot", category:"Bot & Automation", status:"Active development", summary:"Automation WhatsApp dengan AI multi-provider dan RPG interaktif.", detail:"Native flow, visual RPG, JSONL persistence, cache, owner controls, dan stage-based engineering notes.", stack:["Node.js","Baileys","Sharp","JSONL"] },
  { id:"nexora-cloud", name:"NEXORA CLOUD", repo:"nexora-cloud", category:"Infrastructure", status:"Controlled prototype", summary:"Control plane dan layanan cloud untuk ekosistem proyek.", detail:"Fokus pada deployment terkontrol, PostgreSQL, backup, telemetry, dan pemisahan layanan.", stack:["Node.js","Docker","PostgreSQL"] },
  { id:"axiom", name:"AXIOM-LM", repo:"axiom-lm", category:"AI Research", status:"Research prototype", summary:"Decoder-only Transformer yang dilatih dari inisialisasi lokal.", detail:"Byte tokenizer UTF-8, causal self-attention, next-token training, dan checkpoint lokal.", stack:["Python","PyTorch","Transformer"] },
  { id:"vyro", name:"VYRO MEDIA SUITE", repo:"vyro-media-library-site", category:"Creative Technology", status:"Multi-repository development", summary:"Pipeline modular dari brief sampai media render.", detail:"Content Engine, Voice Studio, Script Intake, Video Render Engine, Publisher, Scheduler, dan Library Site.", stack:["Python","FastAPI","Node.js","Vite"] },
  { id:"vyro-engine", name:"VYRO AI CONTENT ENGINE", repo:"vyro-ai-content-engine", category:"Creative Technology", status:"Release 1.3.0", summary:"Brief tervalidasi menjadi paket konten produksi.", detail:"Hook, narration, scene plan, shot direction, caption, CTA, hashtag, dan visual prompt dengan human review.", stack:["Python","FastAPI","Content pipeline"] },
  { id:"vyro-voice", name:"VYRO AI VOICE STUDIO", repo:"vyro-ai-voice-studio", category:"Creative Technology", status:"Release 1.2.0", summary:"Sintesis narasi Indonesia ke WAV dengan profil suara terotorisasi.", detail:"Reference audio validation, chunking, provenance hashes, dan optional transcription QA.", stack:["Python","FastAPI","VoxCPM2"] },
  { id:"vyro-site", name:"VYRO MEDIA LIBRARY SITE", repo:"vyro-media-library-site", category:"Web & SaaS", status:"Release 3.0.0", summary:"Template-first media library dan browser Studio Demo.", detail:"Photo editor, experimental WebM editor, integrasi konten, image dan voice, serta manual approval sebelum render MP4.", stack:["Vite","Node.js","Vercel","IndexedDB"] },
  { id:"voice-studio", name:"INDONESIAN VOICE STUDIO", repo:"indonesian-voice-studio", category:"AI Research", status:"Deployment reported READY", summary:"Text-to-speech narasi dengan voice dan gaya bicara.", detail:"Migrasi backend ke TTS server-side, chunking, dan WAV; deployment serta audio end-to-end tetap perlu verifikasi terpisah.", stack:["Node.js","Express","Gemini TTS"] },
  { id:"xarvionex", name:"XARVIONEX", repo:"xarvionex", category:"Product & Brand", status:"Brand ecosystem", summary:"Brand layanan teknologi dan pengembangan website.", detail:"Ekosistem brand digital dengan repositori core, official web, dan landing project terkait.", stack:["Web development","Digital services"] },
  { id:"library", name:"ARIFI RAZZAQ LIBRARY", repo:"arifi-razzaq-library", category:"Infrastructure", status:"Active development", summary:"Pusat portofolio, rilis, jurnal, komunitas, dan dokumentasi.", detail:"Next.js App Router, Creator Studio, member area, provenance, dan indeks engineering /next.", stack:["Next.js","React","TypeScript","PostgreSQL"] }
];

const categories = ["Semua proyek", ...Array.from(new Set(projects.map((p) => p.category)))];
const categoryCount = (category: string) => category === "Semua proyek" ? projects.length : projects.filter((p) => p.category === category).length;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={"projects-card" + (project.featured ? " projects-card-featured" : "")}>
      <div className="projects-card-art">
        {project.image ? <Image src={project.image} alt={project.name + " — project artwork"} fill sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw" priority={index < 3} /> : <div className="projects-art-fallback"><span>{project.name.split(/\s+/).map((part) => part[0]).join("").slice(0,3)}</span><small>ARIFI RAZZAQ / PROJECT ARCHIVE</small></div>}
        <span className="projects-card-number">PROJECT / {String(index + 1).padStart(2,"0")}</span>
        <span className="projects-card-status"><i />{project.status}</span>
      </div>
      <div className="projects-card-body">
        <div className="projects-card-kicker">{project.category}{project.version ? " · " + project.version : ""}</div>
        <h2>{project.name}</h2>
        <p className="projects-card-summary">{project.summary}</p>
        <p className="projects-card-detail">{project.detail}</p>
        <div className="projects-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="projects-card-footer">
          <span className="projects-repo-label"><b>{project.repo ? "GITHUB REPOSITORY" : "PRODUCT RECORD"}</b><code>{project.repo || "Razzaq Ventures · LUMÓRA"}</code></span>
          <div className="projects-actions">
            {project.external ? <a href={project.external} target="_blank" rel="noopener noreferrer" className="projects-secondary-link">Produk ↗</a> : null}
            {project.repo ? <Link href={"/next?repo=" + encodeURIComponent(project.repo)} className="projects-open-link">Buka dossier <span>↗</span></Link> : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua proyek");
  const [sort, setSort] = useState("featured");
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("id-ID");
    return projects.filter((p) => {
      const haystack = [p.name,p.repo,p.category,p.status,p.summary,p.detail,...p.stack].join(" ").toLocaleLowerCase("id-ID");
      return (!term || haystack.includes(term)) && (category === "Semua proyek" || p.category === category);
    }).sort((a,b) => sort === "name" ? a.name.localeCompare(b.name) : sort === "category" ? a.category.localeCompare(b.category) || a.name.localeCompare(b.name) : Number(Boolean(b.featured))-Number(Boolean(a.featured)) || a.name.localeCompare(b.name));
  }, [query,category,sort]);

  return (
    <main className="projects-page">
      <div className="projects-shell">
        <section className="projects-hero">
          <div className="projects-hero-copy">
            <span className="projects-eyebrow"><i /> RAZZAQ VENTURES / PROJECT REGISTER</span>
            <h1>Proyek yang<br/><em>dibangun dengan tujuan.</em></h1>
            <p>Portofolio engineering, riset, produk, dan eksperimen teknologi Arifi Razzaq. Setiap entri mengarah ke dossier internal dengan catatan source dan batas verifikasi yang jelas.</p>
            <div className="projects-hero-actions"><a href="#project-catalogue" className="projects-primary-button">Jelajahi katalog <span>↓</span></a><Link href="/next" className="projects-quiet-button">Project intelligence ↗</Link></div>
            <div className="projects-hero-note"><span>01 — 15</span><span>PORTFOLIO INDEX · DATASET 2026</span></div>
          </div>
          <div className="projects-hero-visual" aria-hidden="true">
            <div className="projects-orbit projects-orbit-one" /><div className="projects-orbit projects-orbit-two" />
            <div className="projects-core"><b>AR</b><span>RAZZAQ<br/>VENTURES</span></div>
            <i className="projects-spark projects-spark-one" /><i className="projects-spark projects-spark-two" /><i className="projects-spark projects-spark-three" />
            <div className="projects-visual-caption"><span>ENGINEERING ARCHIVE</span><b>RV / 026</b></div>
          </div>
        </section>
        <section className="projects-statbar" aria-label="Ringkasan katalog">
          <div><strong>{projects.length.toString().padStart(2,"0")}</strong><span>PORTFOLIO ENTRIES</span></div><div><strong>04</strong><span>FEATURED PROJECTS</span></div><div><strong>07+</strong><span>TECH DOMAINS</span></div><div><strong>01</strong><span>INTERNAL DOSSIER INDEX</span></div>
        </section>
        <section className="projects-catalogue" id="project-catalogue">
          <div className="projects-section-heading"><div><span className="projects-eyebrow">THE WORK / INDEX 001—015</span><h2>Project catalogue<span>.</span></h2><p>Telusuri proyek berdasarkan bidang, teknologi, atau nama repository.</p></div><div className="projects-count"><strong>{String(filtered.length).padStart(2,"0")}</strong><span>SHOWING / {projects.length}</span></div></div>
          <div className="projects-controls">
            <label className="projects-search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari proyek, repository, teknologi..." aria-label="Cari proyek" /><kbd>/</kbd></label>
            <label className="projects-sort"><span>Urutkan</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Pilihan utama</option><option value="name">Nama A–Z</option><option value="category">Kategori</option></select></label>
          </div>
          <div className="projects-filter-row" aria-label="Filter kategori">{categories.map((item) => <button key={item} type="button" className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}<small>{categoryCount(item)}</small></button>)}</div>
          <div className="projects-grid">{filtered.map((project,index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
          {!filtered.length ? <div className="projects-empty"><strong>Tidak ada proyek yang cocok.</strong><p>Ubah kata kunci atau kategori untuk melihat entri lain.</p><button type="button" onClick={() => {setQuery("");setCategory("Semua proyek");}}>Reset pencarian</button></div> : null}
        </section>
        <section className="projects-intelligence-strip"><div className="projects-strip-icon">⌘</div><div><span className="projects-eyebrow">BEYOND THE PORTFOLIO</span><h2>Setiap proyek punya jejak teknis.</h2><p>Buka dossier untuk membaca ringkasan, stack, snapshot source yang tersedia, dan bukti dokumentasi. Data yang belum diaudit tetap diberi batasan secara eksplisit.</p></div><Link href="/next">Masuk ke Project Intelligence <span>↗</span></Link></section>
      </div>
    </main>
  );
}
