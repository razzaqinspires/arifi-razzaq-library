import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DATASET_API = process.env.NEXORA_DATABASE_API_URL?.replace(/\/$/, "");
const ALLOWED = new Set([
  "library-projects",
  "library-public-members",
  "library-posts",
  "nexora-services",
  "nexora-configurations",
  "razzaq-ventures-portfolio",
]);

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!ALLOWED.has(id)) {
    return NextResponse.json({ error: "Dataset tidak diizinkan." }, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  if (!DATASET_API) {
    return NextResponse.json({ error: "Nexora Database belum dikonfigurasi." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  try {
    const headers = new Headers();
    if (process.env.NEXORA_DATABASE_VERCEL_BYPASS) headers.set("x-vercel-protection-bypass", process.env.NEXORA_DATABASE_VERCEL_BYPASS);
    const upstream = await fetch(DATASET_API + "/v1/datasets/" + encodeURIComponent(id), { headers, cache: "no-store", signal: AbortSignal.timeout(10000) });
    const payload = await upstream.json().catch(() => null);
    if (!upstream.ok || !payload || payload.id !== id || !payload.data) {
      return NextResponse.json({ error: "Dataset tidak dapat dimuat." }, { status: upstream.ok ? 502 : upstream.status, headers: { "Cache-Control": "no-store" } });
    }
    return NextResponse.json(payload, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Nexora Database tidak dapat dijangkau." }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
