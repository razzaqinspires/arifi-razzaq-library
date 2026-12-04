"use client";

import Link from "next/link";
import { useState } from "react";

type ServiceKey = "website" | "automation" | "commerce" | "support";

const categories: { id: ServiceKey; number: string; title: string; description: string; icon: string; count: string }[] = [
  { id: "website", number: "01", title: "Website Development", description: "Company profile, business website, tour & travel, dan landing page.", icon: "web", count: "1 live preview" },
  { id: "automation", number: "02", title: "AI & Automation", description: "WhatsApp automation, AI assistant, dan integrasi workflow.", icon: "automation", count: "Consultation" },
  { id: "commerce", number: "03", title: "Digital Product & Commerce", description: "Katalog digital, product landing page, dan pengalaman e-commerce.", icon: "commerce", count: "Consultation" },
  { id: "support", number: "04", title: "Maintenance & Support", description: "Pengembangan lanjutan, perbaikan, optimasi, dan dokumentasi.", icon: "support", count: "Consultation" },
];

const serviceDetails: Record<ServiceKey, { eyebrow: string; title: string; description: string; points: string[]; action: string; message: string }> = {
  website: {
    eyebrow: "WEBSITE DESIGN & DEVELOPMENT",
    title: "Website yang dirancang sesuai kebutuhan bisnis.",
    description: "Mulai dari company profile, katalog layanan, halaman promosi, hingga website tour dan transport. Lihat hasil website yang sudah dipublikasikan.",
    points: ["Responsive desktop & mobile", "Informasi layanan dan katalog", "Integrasi WhatsApp & formulir kontak"],
    action: "Konsultasi pembuatan website",
    message: "Halo Razzaq Ventures, saya ingin konsultasi pembuatan website."
  },
  automation: {
    eyebrow: "AI INTEGRATION & AUTOMATION",
    title: "Kurangi pekerjaan berulang dengan sistem digital.",
    description: "Perencanaan bot WhatsApp, asisten AI, integrasi API, dan otomasi alur kerja berdasarkan proses bisnis.",
    points: ["WhatsApp bot & customer workflow", "Integrasi API dan AI provider", "Otomasi proses dan notifikasi"],
    action: "Konsultasikan otomasi",
    message: "Halo Razzaq Ventures, saya ingin konsultasi AI dan otomasi."
  },
  commerce: {
    eyebrow: "DIGITAL PRODUCT & E-COMMERCE",
    title: "Bangun pengalaman digital untuk produk dan brand.",
    description: "Katalog digital, product landing page, brand presentation, dan integrasi menuju kanal penjualan.",
    points: ["Product showcase & katalog", "Brand story dan landing page", "Tautan marketplace dan CTA"],
    action: "Konsultasikan produk digital",
    message: "Halo Razzaq Ventures, saya ingin konsultasi katalog digital atau e-commerce."
  },
  support: {
    eyebrow: "MAINTENANCE & DIGITAL SUPPORT",
    title: "Jaga website dan sistem tetap terawat.",
    description: "Pendampingan setelah rilis untuk pembaruan, perbaikan, optimasi performa, dan dokumentasi teknis.",
    points: ["Perbaikan bug dan update konten", "Optimasi tampilan mobile", "Dokumentasi dan pengembangan bertahap"],
    action: "Konsultasikan maintenance",
    message: "Halo Razzaq Ventures, saya ingin konsultasi maintenance website atau sistem."
  }
};

const whatsapp = (message: string) => `https://wa.me/6283193905842?text=${encodeURIComponent(message)}`;
const heruUrl = "https://heru-bali-tour-website.vercel.app/";
const lumoraUrl = "https://shopee.co.id/Kado-Unik-Berkesan-%E2%80%93-LUMORA-Aromatherapy-Candle-Lilin-Soy-Wax-Handmade-85g-i.1003147266.56615863881?extraParams=%7B%22display_model_id%22%3A356355495087%2C%22model_selection_logic%22%3A3%7D";
const razzaqVenturesUrl = "https://razzaq-ventures-platform.vercel.app/";
const razzaqVenturesDocsUrl = "https://github.com/razzaqinspires/razzaq-ventures-platform/blob/main/docs/ARCHITECTURE.md";

function CategoryIcon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.65, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "web") return <svg viewBox="0 0 24 24" {...common}><rect x="3" y="4" width="18" height="16" rx="2.4"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01M7 13h4m-4 3h7"/></svg>;
  if (name === "automation") return <svg viewBox="0 0 24 24" {...common}><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="4.3"/><path d="m10.5 12 1.1 1.1 2.1-2.3"/></svg>;
  if (name === "commerce") return <svg viewBox="0 0 24 24" {...common}><path d="M4 8h16l-1.3 12H5.3L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3m-8 4h8"/></svg>;
  return <svg viewBox="0 0 24 24" {...common}><path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5"/><path d="M12 7v5l3 2"/><path d="M16 3.5h5v5m-.3-4.7-5.1 5.1"/></svg>;
}

export function BusinessShowcase() {
  const [active, setActive] = useState<ServiceKey>("website");
  const detail = serviceDetails[active];

  return (
    <section className="business-offerings" id="layanan">
      <div className="shell">
        <header className="offerings-heading">
          <div>
            <span className="eyebrow">RAZZAQ VENTURES · SERVICES & BRANDS</span>
            <h2>Layanan digital untuk kebutuhan nyata.</h2>
            <p>Pilih bidang layanan untuk melihat ruang lingkup dan contoh hasil yang sudah dipublikasikan.</p>
          </div>
          <Link className="offerings-all-link" href="/services">Seluruh layanan <span>↗</span></Link>
        </header>

        <div className="offering-layout">
          <div className="offering-categories" role="tablist" aria-label="Kategori layanan">
            {categories.map((category) => (
              <button
                className={`offering-category ${active === category.id ? "is-active" : ""}`}
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active === category.id}
                aria-controls="offering-detail"
                onClick={() => setActive(category.id)}
              >
                <span className="offering-category-icon"><CategoryIcon name={category.icon}/></span>
                <span className="offering-category-copy"><small>{category.number} · BIDANG LAYANAN</small><strong>{category.title}</strong><span>{category.description}</span><em>{category.count}</em></span>
                <span className="offering-category-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>

          <section className="offering-detail" id="offering-detail" role="tabpanel" aria-label={detail.title}>
            <div className="offering-detail-top"><span className="eyebrow">{detail.eyebrow}</span><span className="offering-active-dot">Layanan konsultasi</span></div>
            <h3>{detail.title}</h3>
            <p>{detail.description}</p>
            <ul>{detail.points.map((point) => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul>
            {active === "website" ? (
              <div className="website-preview-area" id="website-examples">
                <div className="website-preview-heading"><div><span className="eyebrow">LIVE WEBSITE PORTFOLIO</span><strong>Website yang sudah online</strong></div><span className="preview-count">01 PROJECT</span></div>
                <a className="website-preview-card" href={heruUrl} aria-label="Buka website HERU BALI TOUR">
                  <div className="website-preview-image"><img src="/images/projects/heru-bali-tour.jpg" alt="Pratinjau website HERU BALI TOUR" loading="lazy"/><span className="website-live-label"><i/> LIVE WEBSITE</span><span className="website-preview-open">Kunjungi website ↗</span></div>
                  <div className="website-preview-copy"><div><small>TOUR · TRANSPORT · BALI</small><strong>HERU BALI TOUR</strong><p>Website layanan tour dan transport dengan katalog armada, informasi layanan, FAQ, dan permintaan booking WhatsApp.</p></div><span className="website-preview-arrow">↗</span></div>
                </a>
                <p className="portfolio-note">Saat ini satu website publik ditampilkan sebagai contoh portofolio. Karya berikutnya akan ditambahkan setelah siap dipublikasikan.</p>
              </div>
            ) : (
              <div className="offering-next-step"><span className="offering-next-icon"><CategoryIcon name={categories.find((item) => item.id === active)?.icon ?? "web"}/></span><div><strong>Ruang lingkup disesuaikan dengan kebutuhan.</strong><small>Diskusikan tujuan, fitur, jadwal, dan estimasi sebelum pengerjaan dimulai.</small></div></div>
            )}
            <a className="offering-contact-link" href={whatsapp(detail.message)} target="_blank" rel="noopener noreferrer">{detail.action} <span>↗</span></a>
          </section>
        </div>

        <section className="brand-product-feature" id="produk-razzaq-ventures">
          <div className="brand-product-image"><img src="/images/projects/lumora-lavender-razzaq-ventures.webp" alt="Lumóra Aromatherapy Candle Lavender dalam jar amber dengan bunga lavender" loading="lazy"/><span className="brand-product-tag">RAZZAQ VENTURES · PRODUCT BRAND</span></div>
          <div className="brand-product-copy">
            <a className="brand-product-parent" href={razzaqVenturesUrl} target="_blank" rel="noopener noreferrer" aria-label="Kunjungi situs resmi Razzaq Ventures"><img src="/brand/razzaq-ventures-symbol.svg" alt="" width="34" height="34"/><span>PRODUCTS BY RAZZAQ VENTURES <small>Situs resmi Razzaq Ventures ↗</small></span></a>
            <span className="eyebrow">AROMATHERAPY · HOME & LIFESTYLE</span>
            <h3>LUMÓRA</h3>
            <h4>Aromatherapy Candle — Lavender</h4>
            <p>Brand produk lifestyle dari Razzaq Ventures. Lumóra menghadirkan lilin aromaterapi beraroma Lavender dengan identitas kemasan yang dirancang untuk menemani suasana tenang di rumah.</p>
            <div className="brand-product-specs"><span>SOY WAX</span><span>85 G</span><span>LAVENDER</span></div>
            <div className="brand-product-actions"><a className="brand-product-link" href={lumoraUrl} target="_blank" rel="noopener noreferrer">Lihat produk Lumóra di Shopee <span>↗</span></a><a className="brand-ventures-link" href={razzaqVenturesUrl} target="_blank" rel="noopener noreferrer">Website resmi Razzaq Ventures <span>↗</span></a><a className="brand-docs-link" href={razzaqVenturesDocsUrl} target="_blank" rel="noopener noreferrer">Dokumentasi teknis platform <span>↗</span></a></div>
          </div>
        </section>
      </div>
    </section>
  );
}
