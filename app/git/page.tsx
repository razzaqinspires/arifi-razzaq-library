import Link from "next/link";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Git Autonomy",
  description: "Cross-repository inventory, issue governance, pull-request monitoring and append-only Git history for Arifi Razzaq Library."
};
export const dynamic = "force-dynamic";

type Finding = { severity: string; code: string; repository: string; message: string; paths?: string[] };
type Report = {
  status?: string; generated_at?: string; repository_count?: number; public_repository_count?: number;
  private_repository_count?: number; historical_repository_count?: number; open_issue_count?: number | null;
  open_pull_request_count?: number | null; new_repositories?: Array<{name:string;url:string}>;
  schema_version?: number; intelligence_version?: string; branch_release_scans?: Record<string,number>; latest_release_coverage?: number;
  findings?: Finding[]; findings_by_severity?: Record<string,number>; automation_policy?: string;
};
async function readJson<T>(file: string, fallback: T): Promise<T> {
  try { return JSON.parse(await readFile(path.join(process.cwd(), file), "utf8")) as T; }
  catch { return fallback; }
}
function count(value?: number | null) { return value == null ? "—" : Number(value).toLocaleString("en-US"); }
function date(value?: string) {
  if (!value) return "Belum tersedia";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" });
}
export default async function GitAutonomyPage() {
  const report = await readJson<Report>("data/github/git-autonomy-report.json", {});
  const issueIndex = await readJson<{repositories?:Array<{repository:string;open_issues:number;open_pull_requests:number}>}>("data/github/issues-index.json", {});
  const findings = report.findings || [];
  const newRepos = report.new_repositories || [];
  const ranked = [...issueIndex.repositories || []].sort((a,b)=>(b.open_issues+b.open_pull_requests)-(a.open_issues+a.open_pull_requests)).slice(0,12);
  return <main className="git-page"><div className="shell git-shell">
    <header className="git-hero"><span className="eyebrow">ARIFI RAZZAQ LIBRARY / GIT GOVERNANCE</span><h1>Git Autonomy.</h1><p>Control plane untuk mengamati seluruh repositori, merekonsiliasi metadata, memantau Issues dan Pull Requests publik, menilai jalur file berisiko, serta menyimpan histori perubahan secara append-only.</p><div className="git-hero-meta"><span>OWNER / RAZZAQINSPIRES</span><span>113 REPOSITORIES BASELINE</span><span>READ-ONLY CHILD REPOS</span></div></header>
    <p className="git-status-note"><strong>Status pemantauan:</strong> {report.status === "awaiting-first-scheduled-run" ? "Menunggu pemindaian otomatis pertama. Data di bawah merupakan baseline audit 9 Desember, bukan live status. Branch dan latest release akan terisi setelah scan v2 selesai." : "Laporan terakhir berhasil dimuat."} Terakhir diperbarui: {date(report.generated_at)}.</p>
    <section className="git-stats">
      <article className="git-stat"><strong>{count(report.repository_count)}</strong><span>Repositories</span></article>
      <article className="git-stat"><strong>{count(report.open_issue_count)}</strong><span>Open Issues</span></article>
      <article className="git-stat"><strong>{count(report.open_pull_request_count)}</strong><span>Open Pull Requests</span></article>
      <article className="git-stat"><strong>{count(findings.length)}</strong><span>Governance Findings</span></article>
      <article className="git-stat"><strong>{count(report.branch_release_scans?.scanned)}</strong><span>Branch / Release Scans</span></article>
      <article className="git-stat"><strong>{count(report.latest_release_coverage)}</strong><span>Latest Releases Found</span></article>
    </section>
    <section className="git-section"><div className="git-section-head"><h2>Repository coverage</h2><p>Inventory terpisah antara repository publik dan privat. Source privat tidak pernah disalin ke Library publik.</p></div><div className="git-policy-grid">
      <article><strong>{count(report.public_repository_count)} public</strong><p>Metadata, README snapshots yang dipilih, root inventory dan audit path.</p></article>
      <article><strong>{count(report.private_repository_count)} private</strong><p>Metadata only. Private issue details, source and README bodies are excluded from the public index.</p></article>
      <article><strong>{count(report.historical_repository_count)} historical</strong><p>Catatan lama tetap dipertahankan ketika repository tidak lagi muncul dalam inventory aktif.</p></article>
      <article><strong>Intelligence v{report.intelligence_version || "1.x"}</strong><p>Branch inventory dan latest release untuk repository publik. Hasil lengkap menunggu scan v2 pertama.</p></article>
    </div></section>
    <section className="git-section"><div className="git-section-head"><h2>New repositories discovered</h2><p>Delapan repositori yang belum ada di katalog sebelumnya telah ditambahkan bersama README snapshot dan dossier awal.</p></div><div className="git-repo-list">{newRepos.map((item)=><article className="git-repo-item" key={item.name}><strong>{item.name}</strong><p><Link href={item.url} target="_blank" rel="noreferrer">Open upstream repository ↗</Link></p></article>)}</div></section>
    <section className="git-section"><div className="git-section-head"><h2>Governance findings</h2><p>Path-level findings memerlukan peninjauan manual. Nama file tidak membuktikan bahwa secret telah terekspos.</p></div>{findings.length ? <div className="git-list">{findings.map((item,index)=><article key={item.code+item.repository+index}><span className={"git-pill "+item.severity}>{item.severity}</span><span className="git-pill">{item.code}</span><strong>{item.repository}</strong><p>{item.message}</p>{item.paths?.length ? <div className="git-path-list">{item.paths.map(p=><code key={p}>{p}</code>)}</div> : null}</article>)}</div> : <div className="git-panel"><p>No current findings.</p></div>}</section>
    <section className="git-section"><div className="git-section-head"><h2>Issue and PR monitor</h2><p>Indeks siklus hidup Issues dan Pull Requests publik (open maupun closed) akan terisi setelah workflow pertama berhasil mengakses semua repository menggunakan secret GH_AUTONOMY_TOKEN. Data issue privat tidak diekspor.</p></div><div className="git-grid"><article className="git-panel"><h3>Repository issue activity</h3>{ranked.length ? <div className="git-list">{ranked.map(item=><article key={item.repository}><strong>{item.repository}</strong><p>{count(item.open_issues)} issues · {count(item.open_pull_requests)} pull requests</p></article>)}</div> : <p className="git-status-note">Belum ada indeks per repository pada baseline awal.</p>}</article><article className="git-panel"><h3>Automation contract</h3><div className="git-list"><article><strong>Every six hours</strong><p>Scheduled repository discovery and issue/PR reconciliation.</p></article><article><strong>Append-only history</strong><p>Repository discovery, metadata changes, issue transitions and PR transitions are written to the event journal.</p></article><article><strong>Library-scoped writes</strong><p>Only this Library repository can be updated by the workflow. Child repositories remain read-only.</p></article></div></article></div></section>
    <section className="git-section"><div className="git-section-head"><h2>Git history and operations</h2><p>Git already stores commit history. The additional event journal records cross-repository changes that do not necessarily create commits in this Library.</p></div><div className="git-policy-grid"><article><strong>Shared event journal</strong><p>git/history/events.jsonl — append-only, SHA-256 event deduplication.</p></article><article><strong>Repository state</strong><p>git/state/repository-state.json — latest metadata and issue state used for change detection.</p></article><article><strong>Local hooks</strong><p>npm run git:hooks:install — pre-commit policy check and local post-commit audit metadata.</p></article></div><p className="git-status-note">Setup required: add GH_AUTONOMY_TOKEN in GitHub → Settings → Secrets and variables → Actions. See <Link href="https://github.com/razzaqinspires/arifi-razzaq-library/blob/main/git/README.md" target="_blank" rel="noreferrer">Git Autonomy setup documentation ↗</Link>.</p></section>
    <div className="digital-hub-bottom-cta"><div><span className="eyebrow">REPOSITORY INTELLIGENCE</span><h2>Continue to <em>Project Intelligence.</em></h2><p>Gunakan katalog dan dossier untuk membaca bukti source yang sudah diarsipkan.</p></div><div className="digital-hub-cta-links"><Link href="/next">Open Project Intelligence <span>↗</span></Link><Link href="/hub">Return to Digital Hub <span>↗</span></Link></div></div>
  </div></main>;
}
