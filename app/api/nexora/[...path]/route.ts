import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const COOKIE='arifi_library_session';
function originAllowed(request:Request){const origin=request.headers.get('origin');if(!origin)return false;try{return new URL(origin).origin===new URL(request.url).origin;}catch{return false;}}
type Context={params:Promise<{path:string[]}>};
async function handle(request:Request,context:Context){
 if(!['GET','HEAD'].includes(request.method)&&!originAllowed(request))return NextResponse.json({error:'origin_not_allowed'},{status:403});
 const base=process.env.NEXORA_CLOUD_URL?.replace(/\/$/,'');const key=process.env.NEXORA_LIBRARY_INTEGRATION_KEY;
 if(!base||!key)return NextResponse.json({error:'Nexora Cloud belum dikonfigurasi pada server Library.'},{status:503});
 const {path}=await context.params;
 if(request.method==='POST'&&path.join('/')==='auth/register'&&process.env.NEXORA_PUBLIC_REGISTRATION_ENABLED!=='true')return NextResponse.json({error:'Pendaftaran anggota belum dibuka. Layanan Nexora Cloud dan verifikasi WhatsApp masih menunggu aktivasi.'},{status:403});
 const target=`${base}/api/v1/library/${path.map(encodeURIComponent).join('/')}${new URL(request.url).search}`;
 const jar=await cookies();const session=jar.get(COOKIE)?.value;const headers=new Headers({'x-nexora-library-key':key,'cache-control':'no-store'});
 if(session)headers.set('authorization',`Bearer ${session}`);
 if(request.headers.get('content-type'))headers.set('content-type',request.headers.get('content-type')!);
 let body:BodyInit|undefined;if(!['GET','HEAD'].includes(request.method))body=await request.text();
 let upstream:Response;try{upstream=await fetch(target,{method:request.method,headers,body,cache:'no-store',signal:AbortSignal.timeout(15000)});}catch{return NextResponse.json({error:'Nexora Cloud tidak dapat dijangkau. Periksa deployment dan konfigurasi API.'},{status:502});}
 const contentType=upstream.headers.get('content-type')||'application/json';const payload=contentType.includes('application/json')?await upstream.json().catch(()=>({error:'invalid_upstream_response'})):await upstream.arrayBuffer();
 const sessionToken=payload&&typeof payload==='object'&&'sessionToken'in payload?(payload as {sessionToken?:unknown}).sessionToken:null;
 const safePayload=payload&&typeof payload==='object'&&!(payload instanceof ArrayBuffer)?Object.fromEntries(Object.entries(payload).filter(([key])=>key!=='sessionToken')):payload;
 const response=safePayload instanceof ArrayBuffer?new NextResponse(safePayload,{status:upstream.status,headers:{'content-type':contentType,'cache-control':'no-store'}}):NextResponse.json(safePayload,{status:upstream.status,headers:{'cache-control':'no-store'}});
 if(typeof sessionToken==='string'&&sessionToken.length>=40)response.cookies.set(COOKIE,sessionToken,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:60*60*24*7});
 if(path.join('/')==='auth/logout'&&upstream.ok)response.cookies.set(COOKIE,'',{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:0});
 return response;
}
export async function GET(r:Request,c:Context){return handle(r,c)}
export async function POST(r:Request,c:Context){return handle(r,c)}
