"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
type DossierFile={path:string;blobSha?:string;href:string;selected:boolean};
export function DossierTools({fullName,repositoryUrl,defaultBranch}:{fullName:string;repositoryUrl:string;defaultBranch:string}){
 const[feedback,setFeedback]=useState("");
 const copy=async(value:string,label:string)=>{try{await navigator.clipboard.writeText(value);setFeedback(label+" disalin")}catch{setFeedback("Clipboard tidak tersedia pada browser ini")}};
 return <div className="dossier-tools" aria-label="Aksi dossier">
  <button type="button" onClick={()=>copy(fullName,"Identitas repository")}><span aria-hidden="true">▣</span> Salin identitas</button>
  <button type="button" onClick={()=>copy("git clone "+repositoryUrl+".git","Perintah clone")}><span aria-hidden="true">⌘</span> Salin perintah clone</button>
  <a href={repositoryUrl} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↗</span> GitHub upstream</a>
  <button type="button" onClick={()=>window.print()}><span aria-hidden="true">⌑</span> Cetak / PDF</button>
  <span className="dossier-tools-feedback" role="status" aria-live="polite">{feedback||"Aksi lokal · tidak mengubah repository"}</span><small>Branch tercatat · {defaultBranch}</small>
 </div>
}
export function DossierFileExplorer({files}:{files:DossierFile[]}){
 const[query,setQuery]=useState("");const[expanded,setExpanded]=useState(false);
 const filtered=useMemo(()=>{const term=query.trim().toLocaleLowerCase("id-ID");return files.filter(file=>!term||file.path.toLocaleLowerCase("id-ID").includes(term)||(file.blobSha||"").toLowerCase().includes(term))},[files,query]);
 const groups=useMemo(()=>{const map=new Map<string,DossierFile[]>();for(const file of filtered){const slash=file.path.lastIndexOf("/");const folder=slash>=0?file.path.slice(0,slash):"ROOT";map.set(folder,[...(map.get(folder)||[]),file])}return [...map.entries()].sort((a,b)=>a[0].localeCompare(b[0]))},[filtered]);
 return <div className="dossier-explorer">
  <div className="dossier-explorer-toolbar"><label className="dossier-explorer-search"><span aria-hidden="true">⌕</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Cari nama file atau folder..." aria-label="Cari file dalam arsip"/></label><span className="dossier-explorer-count">{filtered.length} / {files.length} FILE</span><button type="button" onClick={()=>setExpanded(value=>!value)}>{expanded?"Ringkas folder":"Perluas folder"}</button></div>
  {groups.length?<div className="dossier-explorer-groups">{groups.map(([folder,entries])=><details className="dossier-explorer-folder" key={folder} open={expanded||Boolean(query)||groups.length<=3}>
   <summary><span className="dossier-folder-glyph" aria-hidden="true">⌄</span><strong>{folder==="ROOT"?"Root files":folder}</strong><small>{entries.length} file</small></summary>
   <div className="dossier-file-list">{entries.map(file=><article className={"dossier-file-item"+(file.selected?" is-selected":"")} key={file.path}>
    <span className="dossier-file-icon" aria-hidden="true">{file.path.split(".").pop()?.slice(0,4).toUpperCase()||"FILE"}</span>
    <div className="dossier-file-copy"><strong>{file.path.split("/").pop()}</strong><span>{file.path}</span>{file.blobSha?<code>Git blob SHA · {file.blobSha}</code>:null}<Link className="dossier-file-open" href={file.href} scroll={false} aria-current={file.selected?"page":undefined}>{file.selected?"Sedang dibuka ✓":"Baca source di sini ↗"}</Link></div><span className="dossier-file-state">SNAPSHOT</span>
   </article>)}</div>
  </details>)}</div>:<p className="dossier-muted-note">Tidak ada file yang cocok dengan pencarian tersebut.</p>}
  <p className="dossier-explorer-footnote">Hanya file yang tercatat pada manifest snapshot yang ditampilkan. Pembacaan source berlangsung di halaman dossier ini.</p>
 </div>
}
