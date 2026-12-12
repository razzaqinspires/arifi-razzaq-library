import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import registry from "@/data/project-registry.json";

type Project={id:string;name:string;category:string;status:string;summary:string;detail:string;stack:string[];repository?:string;external?:string;image?:string|null;cover?:string|null;assetIds:string[];evidence:string};
const projects = registry.projects as Project[];
export function generateStaticParams(){return projects.map((project)=>({slug:project.id}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;const project=projects.find((item)=>item.id===slug);
 return project?{title:project.name,description:project.summary,openGraph:{title:project.name,description:project.summary,images:project.cover?[project.cover]:project.image?[project.image]:[]}}:{title:"Project not found"};
}
export default async function ProjectDetailPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const project=projects.find((item)=>item.id===slug);if(!project)notFound();
 const sourceHref=project.repository?"/next?repo="+encodeURIComponent(project.repository):null;
 return <main className="project-detail-page"><div className="shell project-detail-shell">
  <nav className="project-detail-breadcrumb"><Link href="/projects">← Semua proyek</Link><span>PROJECT DOSSIER</span><span>/</span><span>{project.category}</span></nav>
  <header className="project-detail-hero">
   <div className="project-detail-art">{project.cover||project.image?<Image src={project.cover||project.image||""} alt={project.name+" project artwork"} fill priority sizes="(max-width: 900px) 100vw, 1160px"/>:<div className="project-detail-art-fallback"><span>{project.category.toUpperCase()}</span><strong>{project.name}</strong><small>ARIFI RAZZAQ LIBRARY / PROJECT REGISTER</small></div>}<span className="project-detail-art-index">PROJECT / {String(projects.findIndex((item)=>item.id===project.id)+1).padStart(2,"0")}</span></div>
   <div className="project-detail-heading"><div><span className="eyebrow">{project.category.toUpperCase()} · ARIFI RAZZAQ LIBRARY</span><h1>{project.name}</h1><p>{project.summary}</p></div><span className="project-detail-status">{project.status}</span></div>
  </header>
  <div className="project-detail-grid">
   <section className="project-detail-main"><span className="eyebrow">PROJECT OVERVIEW</span><h2>Ringkasan proyek.</h2><p>{project.detail}</p><h3>Technology stack</h3><div className="project-detail-tags">{project.stack.map((item)=><span key={item}>{item}</span>)}</div><h3>Evidence & provenance</h3><p>{project.evidence}</p><p className="project-detail-note">Library menyimpan metadata, dossier, dan snapshot yang dipilih. Repository upstream tetap menjadi sumber utama; source eksternal tidak disalin ulang tanpa kebutuhan dan izin yang jelas.</p></section>
   <aside className="project-detail-aside"><span className="eyebrow">PROJECT ACTIONS</span>{sourceHref?<Link className="button-primary" href={sourceHref}>Buka dossier repository <span>↗</span></Link>:null}{project.external?<a className="button-secondary" href={project.external} target="_blank" rel="noopener noreferrer">Lihat produk / situs <span>↗</span></a>:null}<Link className="button-secondary" href="/assets">Buka Unified Asset Registry <span>↗</span></Link><Link className="button-secondary" href="/next">Project Intelligence <span>↗</span></Link><Link className="button-secondary" href="/projects">Kembali ke katalog <span>↗</span></Link></aside>
  </div>
 </div></main>;
}