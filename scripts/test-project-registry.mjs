import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { resolve, sep } from "node:path";

const root=process.cwd();
const projects=JSON.parse(await readFile(resolve(root,"data/project-registry.json"),"utf8"));
const assets=JSON.parse(await readFile(resolve(root,"data/asset-registry.json"),"utf8"));
assert.equal(projects.schema_version,1);
assert.equal(assets.schema_version,1);
assert.ok(projects.projects.length>=15,"Project registry should cover the full catalogue");
assert.equal(new Set(projects.projects.map((item)=>item.id)).size,projects.projects.length,"Project IDs must be unique");
assert.equal(new Set(assets.assets.map((item)=>item.id)).size,assets.assets.length,"Asset IDs must be unique");
const assetIds=new Set(assets.assets.map((item)=>item.id));
for(const project of projects.projects){
 for(const field of ["id","name","category","status","summary","detail","stack","evidence"])assert.ok(project[field]!==undefined,project.id+" missing "+field);
 for(const id of project.assetIds||[])assert.ok(assetIds.has(id),project.id+" references unknown asset "+id);
 for(const path of [project.image,project.cover].filter(Boolean)){
  assert.ok(path.startsWith("/")&&!path.includes(".."),project.id+" has an unsafe asset path");
  const absolute=resolve(root,"public",path.slice(1));
  assert.ok(absolute.startsWith(resolve(root,"public")+sep),"Asset path escaped public directory");
  await access(absolute);
 }
}
for(const asset of assets.assets){
 assert.ok(asset.id&&asset.name&&asset.path&&asset.provenance&&asset.usage, "Asset metadata incomplete");
 assert.ok(asset.path.startsWith("/")&&!asset.path.includes(".."),asset.id+" path is unsafe");
 await access(resolve(root,"public",asset.path.slice(1)));
 if(asset.id.endsWith("-cover-4k")){
  assert.equal(asset.width,3840);assert.equal(asset.height,2160);
  const svg=await readFile(resolve(root,"public",asset.path.slice(1)),"utf8");
  assert.match(svg,/width="3840" height="2160"/,asset.id+" must be a 3840×2160 vector canvas");
 }
}
const lumora=assets.assets.find((item)=>item.id==="lumora-label-master");
assert.equal(lumora?.path,"/images/projects/lumora-sticker.svg","Approved Lumóra label master path must remain stable");
const rvCover=assets.assets.find((item)=>item.id==="razzaq-ventures-cover-4k");
assert.match(rvCover?.provenance||"",/master RV logo remains authoritative/i,"Editorial cover must not replace the master RV logo");
const vyro=projects.projects.find((item)=>item.id==="vyro");
assert.ok(vyro&&vyro.category==="Creative Technology","VYRO MEDIA must remain its own creative technology brand");
console.log("Project registry tests passed: unique IDs, all asset references, local paths, 4K canvases, Lumóra master and brand separation.");
