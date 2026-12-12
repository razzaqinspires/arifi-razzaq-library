const base=(process.env.BASE_URL||"http://localhost:3000").replace(/\/$/,"");
const routes=["/","/projects","/assets","/next","/git","/api/health"];
const failures=[];
for(const route of routes){
 try{
  const response=await fetch(base+route,{signal:AbortSignal.timeout(15000),redirect:"follow"});
  const body=await response.text();
  if(!response.ok)failures.push(route+" returned HTTP "+response.status);
  if(route==="/api/health"&&response.ok){
   const data=JSON.parse(body);
   if(data.status!=="ok"||data.database!=="connected")failures.push("/api/health did not report a connected database");
  }
  if(route==="/assets"&&response.ok&&!body.includes("Unified Asset"))failures.push("/assets content marker missing");
  if(route==="/projects"&&response.ok&&!body.includes("Ideas into"))failures.push("/projects content marker missing");
  console.log((response.ok?"PASS":"FAIL")+" "+route+" "+response.status);
 }catch(error){failures.push(route+" failed: "+error.message);console.error("FAIL "+route+" "+error.message);}
}
if(failures.length){console.error("\nSmoke test failures:\n- "+failures.join("\n- "));process.exitCode=1;}
else console.log("\nAll public route smoke checks passed.");
