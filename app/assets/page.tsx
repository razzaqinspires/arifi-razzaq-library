import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import registry from "@/data/asset-registry.json";
export const metadata:Metadata={title:"Unified Asset Registry",description:"Asset registry dengan provenance, format, ukuran, status persetujuan, dan penggunaan aset visual Arifi Razzaq Library."};
type Asset={id:string;name:string;path:string;kind:string;width:number;height:number;format:string;status:string;provenance:string;project:string;usage:string};
export default function AssetRegistryPage(){
 const assets=registry.assets as Asset[];
 return <main className="asset-registry-page"><div className="shell asset-registry-shell">
  <header className="asset-registry-hero"><span className="eyebrow">ARIFI RAZZAQ LIBRARY / ASSET GOVERNANCE</span><h1>Unified Asset<br/><em>Registry.</em></h1><p>Satu katalog untuk artwork proyek, brand marks, product labels, dan cover vector. Setiap aset memiliki ukuran, provenance, status, serta batas penggunaan yang tercatat.</p><div className="asset-registry-meta"><span>{assets.length} REGISTERED ASSETS</span><span>4K VECTOR STANDARD · 3840 × 2160</span><span>PROVENANCE TRACKED</span></div></header>
  <section className="asset-registry-grid">{assets.map((asset)=>{return <article className="asset-registry-card" key={asset.id}><Link href={asset.project?"/projects/"+asset.project:"/assets"} className="asset-registry-preview"><Image src={asset.path.startsWith("/")?asset.path:"/"+asset.path} alt={asset.name} fill sizes="(max-width: 720px) 90vw, 40vw"/></Link><div className="asset-registry-card-body"><div className="asset-registry-card-top"><span>{asset.kind}</span><span>{asset.format} · {asset.width} × {asset.height}</span></div><h2>{asset.name}</h2><p>{asset.provenance}</p><div className="asset-registry-status">{asset.status}</div><small>USAGE · {asset.usage}</small></div></article>})}</section>
  <footer className="asset-registry-footer"><p>Master logo Razzaq Ventures yang tersimpan tetap menjadi sumber kebenaran. Cover editorial tidak menggantikan logo master atau mengubah label produk yang sudah disetujui.</p><Link href="/projects">Kembali ke Project Directory ↗</Link></footer>
 </div></main>;
}