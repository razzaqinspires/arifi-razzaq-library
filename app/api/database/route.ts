import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DATASET_API = process.env.NEXORA_DATABASE_API_URL?.replace(/\/$/, "");

export async function GET() {
  if (!DATASET_API) {
    return NextResponse.json({ error: "Nexora Database belum dikonfigurasi." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  try {
    const headers = new Headers();
    if (process.env.NEXORA_DATABASE_VERCEL_BYPASS) headers.set("x-vercel-protection-bypass", process.env.NEXORA_DATABASE_VERCEL_BYPASS);
    const upstream = await fetch(DATASET_API + "/v1/datasets", { headers, cache: "no-store", signal: AbortSignal.timeout(10000) });
    const payload = await upstream.json().catch(() => null);
    if (!upstream.ok || !payload || !Array.isArray(payload.items)) {
      return NextResponse.json({ error: "Dataset index tidak tersedia." }, { status: upstream.ok ? 502 : upstream.status, headers: { "Cache-Control": "no-store" } });
    }
    return NextResponse.json({ source: "nexora-json-database", items: payload.items }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Nexora Database tidak dapat dijangkau." }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
