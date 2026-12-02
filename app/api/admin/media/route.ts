import { isAdmin } from "@/lib/http";
import { mediaUploadErrorResponse, uploadCommunityMedia } from "@/lib/github-media";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Akses admin diperlukan." }, { status: 401 });

  try {
    const form = await request.formData();
    const candidate = form.get("file");
    if (!(candidate instanceof File)) {
      return Response.json({ error: "Pilih satu file media untuk diunggah." }, { status: 400 });
    }
    const media = await uploadCommunityMedia(candidate, String(form.get("postSlug") || "community-post"));
    return Response.json({ ok: true, media }, { status: 201 });
  } catch (error) {
    return mediaUploadErrorResponse(error);
  }
}
