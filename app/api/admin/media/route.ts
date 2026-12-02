import { randomUUID } from "node:crypto";
import { isAdmin } from "@/lib/http";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_FILE_BYTES = 3 * 1024 * 1024;
const MEDIA_TYPES: Record<string, { extension: string; kind: "image" | "video" }> = {
  "image/jpeg": { extension: "jpg", kind: "image" },
  "image/png": { extension: "png", kind: "image" },
  "image/webp": { extension: "webp", kind: "image" },
  "image/gif": { extension: "gif", kind: "image" },
  "video/mp4": { extension: "mp4", kind: "video" },
  "video/webm": { extension: "webm", kind: "video" },
  "video/quicktime": { extension: "mov", kind: "video" },
};

function hasExpectedSignature(type: string, bytes: Buffer): boolean {
  if (type === "image/jpeg") return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === "image/png") return bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (type === "image/gif") return ["GIF87a", "GIF89a"].includes(bytes.toString("ascii", 0, 6));
  if (type === "image/webp") return bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
  if (type === "video/mp4" || type === "video/quicktime") return bytes.toString("ascii", 4, 8) === "ftyp";
  if (type === "video/webm") return bytes.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]));
  return false;
}

function safeSlug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70) || "community-post";
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Akses admin diperlukan." }, { status: 401 });

  const token = process.env.GITHUB_MEDIA_TOKEN;
  const repository = process.env.GITHUB_MEDIA_REPOSITORY;
  const branch = process.env.GITHUB_MEDIA_BRANCH || "main";

  if (!token) {
    return Response.json({ error: "Upload media belum dikonfigurasi. Tambahkan GITHUB_MEDIA_TOKEN sebagai Vercel Secret." }, { status: 503 });
  }
  if (!repository || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository)) {
    return Response.json({ error: "GITHUB_MEDIA_REPOSITORY belum dikonfigurasi dengan format owner/repository." }, { status: 503 });
  }

  try {
    const form = await request.formData();
    const candidate = form.get("file");
    const postSlug = safeSlug(String(form.get("postSlug") || "community-post"));
    if (!(candidate instanceof File)) {
      return Response.json({ error: "Pilih satu file media untuk diunggah." }, { status: 400 });
    }
    const mediaType = MEDIA_TYPES[candidate.type];
    if (!mediaType) {
      return Response.json({ error: "Format didukung: JPG, PNG, WebP, GIF, MP4, WebM, atau MOV." }, { status: 415 });
    }
    if (candidate.size <= 0 || candidate.size > MAX_FILE_BYTES) {
      return Response.json({ error: "Ukuran setiap media maksimal 3 MB." }, { status: 413 });
    }

    const bytes = Buffer.from(await candidate.arrayBuffer());
    if (!hasExpectedSignature(candidate.type, bytes)) {
      return Response.json({ error: "Isi file tidak sesuai dengan tipe media yang dikirim." }, { status: 415 });
    }

    const [owner, repo] = repository.split("/");
    const now = new Date();
    const year = String(now.getUTCFullYear());
    const month = String(now.getUTCMonth() + 1).padStart(2, "0");
    const fileName = `${postSlug}-${Date.now()}-${randomUUID().slice(0, 8)}.${mediaType.extension}`;
    const path = `community/${year}/${month}/${fileName}`;
    const encodedPath = path.split("/").map(encodeURIComponent).join("/");
    const uploadResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${encodedPath}`, {
      method: "PUT",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `media: add community asset ${fileName}`,
        content: bytes.toString("base64"),
        branch,
      }),
      cache: "no-store",
    });

    if (!uploadResponse.ok) {
      const status = uploadResponse.status;
      if (status === 404) {
        return Response.json({ error: "Repository media publik belum ditemukan. Buat repository GitHub terlebih dahulu dan isi GITHUB_MEDIA_REPOSITORY." }, { status: 503 });
      }
      if (status === 401 || status === 403) {
        return Response.json({ error: "GitHub menolak token upload. Periksa izin Contents: Read and write pada repository media." }, { status: 502 });
      }
      if (status === 409 || status === 422) {
        return Response.json({ error: "GitHub menolak commit media. Coba unggah ulang file tersebut." }, { status: 502 });
      }
      return Response.json({ error: `Upload GitHub gagal (HTTP ${status}).` }, { status: 502 });
    }

    const result = await uploadResponse.json() as {
      content?: { sha?: string };
      commit?: { sha?: string };
    };
    const encodedUrlPath = path.split("/").map(encodeURIComponent).join("/");
    const url = `https://raw.githubusercontent.com/${owner}/${repo}/${encodeURIComponent(branch)}/${encodedUrlPath}`;

    return Response.json({
      ok: true,
      media: {
        url,
        path,
        repository,
        type: candidate.type,
        kind: mediaType.kind,
        size: candidate.size,
        sha: result.content?.sha ?? null,
        commit: result.commit?.sha ?? null,
      },
    }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/admin/media]", error);
    return Response.json({ error: "Upload media gagal diproses." }, { status: 500 });
  }
}
