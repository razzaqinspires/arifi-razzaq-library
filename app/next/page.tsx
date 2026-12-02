import Link from "next/link";
import repoIndex from "@/data/github/repositories.json";
import dossierIndex from "@/data/github/repository-dossiers.json";

export default async function NextArchivePage({searchParams}:{searchParams:Promise<{repo?:string;q?:string}>}) {
 const params=await searchParams;
 const selected=params.repo;
 const query=(params.q??"").trim().toLowerCase();
 const allRepos=repoIndex.repositories;
 const selectedRepo=allRepos.find(item=>item.name===selected);
 const dossier=dossierIndex.dossiers.find(item=>item.name===selected);
 const filtered=allRepos.filter(item=>!query || [item.name,item.full_name,item.visibility,item.default_branch].some(value=>String(value).toLowerCase().includes(query)));
 const readmeReviewed=allRepos.filter(item=>item.audit_status==="readme-reviewed").length;
 const sourceReviewed=allRepos.filter(item=>item.audit_status==="source-reviewed-no-readme").length;
 const emptyRepos=allRepos.filter(item=>item.audit_status==="empty-or-no-files").length;
 const metadataOnly=allRepos.filter(item=>item.audit_status==="metadata-only").length;
 return <main className="inner-page"><div className="shell">
  <header className="page-intro"><span className="eyebrow">ARIFI RAZZAQ / NEXT · ENGINEERING ARCHIVE</span><h1>Rekam kerja & repositori.</h1><p>Arsip proyek berbasis source yang di-fetch: README, manifest, dokumentasi, dan script yang telah diperiksa. Seluruh navigasi detail tetap berada di halaman /next pada website ini.</p></header>
  <section className="state-panel"><span className="eyebrow">SOURCE REGISTER · 02 DEC 2026</span><h2>{selectedRepo?selectedRepo.name:"GitHub repository register"}</h2><p>{selectedRepo?selectedRepo.full_name+" · "+selectedRepo.visibility+" · branch "+selectedRepo.default_branch:"Seluruh repository yang terlihat melalui koneksi GitHub dicatat dalam manifest lokal."}</p><p>{allRepos.length} repository terindeks · {readmeReviewed} README ditinjau · {sourceReviewed} source ditinjau tanpa README · {emptyRepos} repo kosong · {metadataOnly} metadata-only.</p><Link href="/projects" className="button-secondary">Kembali ke register proyek</Link></section>
  {selectedRepo && <section className="library-home"><div className="section-heading"><div><span className="eyebrow">PROJECT DOSSIER</span><h2>{selectedRepo.name}</h2></div><span className="project-status">{selectedRepo.audit_status}</span></div>
   {dossier?<><p>{dossier.summary}</p><p><strong>Stack dari source:</strong> {dossier.stack}</p><h3>File yang diperiksa</h3><ul>{dossier.files.map(file=><li key={file}><code>{file}</code></li>)}</ul>{dossier.source_refs?.length ? <><h3>Source snapshot dan Git blob</h3><ul>{dossier.source_refs.map(ref=><li key={ref.path}><code>{ref.path}</code> · <code>{ref.blob_sha}</code> · {ref.archived?"tersimpan":"belum diarsipkan"}</li>)}</ul></> : null}<h3>Batasan dan status verifikasi</h3><p>{dossier.limits}</p></>:<><p>Belum ada dossier terstruktur untuk repository ini. Metadata tetap ditampilkan tanpa mengarang detail source.</p>{selectedRepo.readme_snapshot_path ? <p><strong>Snapshot README:</strong> <code>{selectedRepo.readme_snapshot_path}</code></p> : null}</>}
   <p><strong>Provenance:</strong> metadata berasal dari GitHub repository listing. Detail source sesuai file yang dicatat pada <code>docs/REPOSITORY_SOURCE_AUDIT.md</code>. Secret, environment value, session, dan data runtime tidak disalin.</p><Link href="/next" className="project-link">← Kembali ke seluruh repositori</Link>
  </section>}
  <section className="library-home"><div className="section-heading"><div><span className="eyebrow">REPOSITORY INDEX</span><h2>Seluruh repositori</h2></div><span>{filtered.length} / {allRepos.length}</span></div>
   <form action="/next" method="get" className="archive-search"><label htmlFor="repo-search">Cari repository</label><input id="repo-search" name="q" defaultValue={params.q??""} placeholder="Nama repository, visibility, branch..." /><button className="button-secondary" type="submit">Cari</button></form>
   <div className="project-detail-list">{filtered.map(item=><article className="project-detail-card" key={item.full_name}><div className="project-detail-copy"><div className="project-card-meta"><span className="project-type">{item.visibility} · {item.default_branch}</span><span className="project-status">{item.audit_status}</span></div><h3>{item.name}</h3><p>{item.full_name} · {item.size_kb.toLocaleString("en-US")} KB</p><Link className="project-link" href={`/next?repo=${encodeURIComponent(item.name)}`}>Buka dossier di halaman ini <span>→</span></Link></div></article>)}</div>
  </section>
  <section className="library-home"><div className="section-heading"><div><span className="eyebrow">ARCHIVE STANDARD</span><h2>Source, provenance & audit.</h2></div></div><p>Standar dossier: identitas, README, package manifest, dokumentasi, entry point, command scripts, tests, arsitektur, status, batasan, risiko, commit/ref, dan provenance file. Arsip snapshot tidak otomatis berarti seluruh source sudah ditinjau atau diuji.</p><p>Metadata-only berarti source belum diperiksa. Source-reviewed-no-readme berarti file kode/manifest telah diperiksa tetapi README tidak tersedia. Empty-or-no-files berarti tree tidak menyediakan file yang dapat diaudit. Jangan mengarsipkan secret, token, .env, session, data pengguna, atau kredensial. Catatan audit: <code>docs/REPOSITORY_SOURCE_AUDIT.md</code>.</p></section>
 </div></main>;
}
