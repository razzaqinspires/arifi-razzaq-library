import Link from "next/link";
import repoIndex from "@/data/github/repositories.json";
import dossierIndex from "@/data/github/repository-dossiers.json";

type RepositoryItem = {
  id: string;
  full_name: string;
  name: string;
  visibility: string;
  default_branch: string;
  size_kb: number;
  archived: boolean;
  url: string;
  audit_status: string;
  source_archive_status: string;
  inventory_status?: string;
  description?: string | null;
  language?: string | null;
  updated_at?: string | null;
  source_archived_paths?: string[];
};

export default async function NextArchivePage({searchParams}:{searchParams:Promise<{repo?:string;q?:string}>}) {
 const params=await searchParams;
 const selected=params.repo;
 const query=(params.q??"").trim().toLowerCase();
 const allRepos: RepositoryItem[] = (repoIndex.repositories as unknown as RepositoryItem[]).map((item) => ({ ...item, description: item.description ?? null, language: item.language ?? null }));
 const selectedRepo=allRepos.find(item=>item.name===selected);
 const dossier=dossierIndex.dossiers.find(item=>item.name===selected);
 const coverage=repoIndex.source_coverage;
 const activeCount=coverage.current_inventory_count??coverage.total_repositories??allRepos.filter((item: RepositoryItem)=>item.inventory_status==="active").length;
 const historicalCount=coverage.historical_repository_count??allRepos.filter((item: RepositoryItem)=>item.inventory_status==="historical").length;
 const filtered: RepositoryItem[] = allRepos.filter((item: RepositoryItem) => !query || [item.name,item.full_name,item.visibility,item.default_branch,item.audit_status,item.source_archive_status,item.inventory_status,item.description,item.language].some((value: unknown) => String(value ?? "").toLowerCase().includes(query)));
 const sourcePaths=selectedRepo?.source_archived_paths??[];
 const archiveStatus=selectedRepo?.source_archive_status;
 const statusLabel=(item: RepositoryItem)=>{
  if(item.inventory_status==="historical") return "Historis · tidak terlihat pada inventaris aktif";
  if(item.source_archive_status==="snapshotted") return item.audit_status==="readme-reviewed"?"README & source snapshot":"Source snapshot";
  if(item.source_archive_status==="private-source-excluded") return "Private · tidak disalin";
  if(item.source_archive_status==="empty-repository") return "Repository kosong";
  if(item.audit_status==="readme-reviewed") return "README ditinjau";
  if(item.audit_status==="source-reviewed-no-readme") return "Source ditinjau · tanpa README";
  return "Metadata saja";
 };
 return <main className="inner-page"><div className="shell">
  <header className="page-intro"><span className="eyebrow">ARIFI RAZZAQ / NEXT · ENGINEERING ARCHIVE</span><h1>Rekam kerja & repositori.</h1><p>Arsip berbasis source yang di-fetch: README, manifest, dokumentasi, entrypoint, skrip, dan file terpilih. Detail dibuka pada rute internal /next, tanpa GitHub View atau tab baru.</p></header>
  <section className="state-panel"><span className="eyebrow">SOURCE REGISTER · 02 DEC 2026</span><h2>{selectedRepo?selectedRepo.name:"GitHub repository register"}</h2><p>{selectedRepo?selectedRepo.full_name+" · "+selectedRepo.visibility+" · branch "+selectedRepo.default_branch+(selectedRepo.inventory_status==="historical"?" · record historis":" · inventaris aktif"):"Seluruh repository yang terlihat melalui koneksi GitHub dicatat dalam manifest lokal."}</p><p>{activeCount} repository aktif · {historicalCount} record historis · {coverage.readme_reviewed} snapshot README publik · {coverage.source_snapshotted} repository dengan source snapshot · {coverage.source_snapshotted_without_readme} snapshot tanpa README · {coverage.private_source_excluded} repository private dikecualikan · {coverage.empty_repositories} repository kosong.</p><Link href="/projects" className="button-secondary">Kembali ke register proyek</Link></section>
  {selectedRepo && <section className="library-home"><div className="section-heading"><div><span className="eyebrow">PROJECT DOSSIER</span><h2>{selectedRepo.name}</h2></div><span className="project-status">{statusLabel(selectedRepo)}</span></div>
   {dossier?<><p>{dossier.summary}</p><p><strong>Stack dari source:</strong> {dossier.stack}</p><h3>File yang ditinjau</h3><ul>{dossier.files.map((file:string)=><li key={file}><code>{file}</code></li>)}</ul><h3>Batasan dan status verifikasi</h3><p>{dossier.limits}</p></>:<p>Belum ada dossier teknis yang disusun. Halaman ini hanya menampilkan metadata dan file source yang berhasil diarsipkan.</p>}
   <h3>Source snapshot dalam Library</h3>
   {sourcePaths.length>0?<ul>{sourcePaths.map((file:string)=><li key={file}><code>{file}</code></li>)}</ul>
    :archiveStatus==="private-source-excluded"?<p>Repository ini berstatus private. Metadata tetap dicatat, tetapi source body tidak disalin ke Library publik.</p>
    :archiveStatus==="empty-repository"?<p>GitHub mengembalikan status repository kosong; belum ada Git tree/file source untuk diarsipkan.</p>
    :<p>Belum ada source snapshot publik untuk repository ini. Status metadata tidak digunakan untuk mengarang detail source.</p>}
   <p><strong>Provenance:</strong> metadata berasal dari GitHub repository listing. Path arsip dan source status tercatat pada <code>data/github/repositories.json</code>; Git blob SHA serta rincian bundle tercatat pada <code>archive/github-source/PROVENANCE.md</code> dan batch JSON. Secret, environment value, session, dan data runtime tidak disalin.</p><Link href="/next" className="project-link">← Kembali ke seluruh repositori</Link>
  </section>}
  <section className="library-home"><div className="section-heading"><div><span className="eyebrow">REPOSITORY INDEX</span><h2>Seluruh repositori</h2></div><span>{filtered.length} / {allRepos.length}</span></div>
   <form action="/next" method="get" className="archive-search"><label htmlFor="repo-search">Cari repository</label><input id="repo-search" name="q" defaultValue={params.q??""} placeholder="Nama repository, visibility, branch, status..." /><button className="button-secondary" type="submit">Cari</button></form>
   <div className="project-detail-list">{filtered.map((item: RepositoryItem)=><article className="project-detail-card" key={item.full_name}><div className="project-detail-copy"><div className="project-card-meta"><span className="project-type">{item.visibility} · {item.default_branch}</span><span className="project-status">{statusLabel(item)}</span></div><h3>{item.name}</h3><p>{item.description || item.full_name} · {item.size_kb.toLocaleString("en-US")} KB{item.language ? " · " + item.language : ""}{item.updated_at ? " · update " + item.updated_at.slice(0,10) : ""}</p><Link className="project-link" href={`/next?repo=${encodeURIComponent(item.name)}`}>Buka dossier di halaman ini <span>→</span></Link></div></article>)}</div>
  </section>
  <section className="library-home"><div className="section-heading"><div><span className="eyebrow">ARCHIVE STANDARD</span><h2>Source, provenance & audit.</h2></div></div><p>Standar dossier: identitas, README, package manifest, dokumentasi, entry point, command scripts, tests, arsitektur, status, batasan, risiko, commit/ref, dan provenance file. Source snapshot tidak otomatis berarti seluruh source sudah ditinjau atau diuji.</p><p>Metadata-only berarti belum ada source review publik. Source-reviewed-no-readme berarti file kode/manifest terpilih telah diperiksa tetapi README tidak tersedia. Private source dikecualikan dari arsip publik. Empty repository berarti Git tree sumber tidak tersedia. Jangan mengarsipkan secret, token, .env, session, data pengguna, atau kredensial. Catatan audit: <code>docs/REPOSITORY_SOURCE_AUDIT.md</code>.</p></section>
 </div></main>;
}
