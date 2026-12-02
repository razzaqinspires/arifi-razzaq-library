import { cookies } from "next/headers";
import { mediaUploadErrorResponse, uploadCommunityMedia } from "@/lib/github-media";

export const runtime = "nodejs";
export const maxDuration = 30;

const MEMBER_COOKIE = "arifi_library_session";

function originAllowed(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

async function verifyMemberSession(): Promise<"authorized" | "unauthorized" | "unavailable"> {
  const base = process.env.NEXORA_CLOUD_URL?.replace(/\/$/, "");
  const integrationKey = process.env.NEXORA_LIBRARY_INTEGRATION_KEY;
  const jar = await cookies();
  const session = jar.get(MEMBER_COOKIE)?.value;

  if (!session) return "unauthorized";
  if (!base || !integrationKey) return "unavailable";

  try {
    const response = await fetch(`${base}/api/v1/library/auth/me`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "x-nexora-library-key": integrationKey,
        Authorization: `Bearer ${session}`,
        "Cache-Control": "no-store",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (response.status === 401 || response.status === 403) return "unauthorized";
    if (!response.ok) return "unavailable";
    const payload = await response.json().catch(() => null);
    return payload && typeof payload === "object" && "user" in payload ? "authorized" : "unauthorized";
  } catch {
    return "unavailable";
  }
}

export async function POST(request: Request) {
  if (!originAllowed(request)) {
    return Response.json({ error: "Permintaan upload harus berasal dari halaman Library." }, { status: 403 });
  }

  const sessionStatus = await verifyMemberSession();
  if (sessionStatus === "unauthorized") {
    return Response.json({ error: "Silakan masuk ke akun Library untuk mengunggah media." }, { status: 401 });
  }
  if (sessionStatus === "unavailable") {
    return Response.json({ error: "Layanan akun Library sedang tidak tersedia. Coba lagi setelah Nexora Cloud aktif." }, { status: 503 });
  }

  try {
    const form = await request.formData();
    const candidate = form.get("file");
    if (!(candidate instanceof File)) {
      return Response.json({ error: "Pilih satu file media untuk diunggah." }, { status: 400 });
    }
    const media = await uploadCommunityMedia(candidate, String(form.get("postSlug") || "member-post"));
    return Response.json({ ok: true, media }, { status: 201 });
  } catch (error) {
    return mediaUploadErrorResponse(error);
  }
}
