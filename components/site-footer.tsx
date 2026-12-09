import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell footer-inner">
    <div className="footer-main">
      <div>
        <img src="/brand/razzaq-ventures-wordmark.svg" alt="Razzaq Ventures" width="190" height="37" style={{display:"block",width:"190px",height:"auto",background:"#fff",borderRadius:"4px"}} />
        <p>Arifi Razzaq Library — pusat proyek, dokumentasi, produk, dan layanan digital.</p>
      </div>
      <div className="footer-links"><Link href="/hub">Digital Hub</Link><Link href="/git">Git Autonomy</Link><Link href="/projects">Proyek</Link><Link href="/services">Layanan</Link><Link href="/library">Library</Link><Link href="/journal">Rekam Jejak</Link><Link href="/community">Komunitas</Link><Link href="/templates">Template</Link><Link href="/infrastructure">Sistem Internal</Link><Link href="/admin">Creator Studio</Link></div>
      <div className="footer-consultant"><span>KONSULTASI WEBSITE</span><a href="https://wa.me/6283193905842" target="_blank" rel="noopener noreferrer">WhatsApp +62 831-9390-5842 ↗</a></div>
    </div>
    <div className="footer-bottom"><small>© {new Date().getFullYear()} Arifi Razzaq · Razzaq Ventures</small><small>PROJECTS · PRODUCTS · DOCUMENTATION</small></div>
  </div></footer>;
}
