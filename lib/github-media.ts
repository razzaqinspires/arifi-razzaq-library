import { randomUUID } from "node:crypto";

export const MAX_COMMUNITY_MEDIA_BYTES = 3 * 1024 * 1024;

const MEDIA_TYPES: Record<string, { extension: string; kind: "image" | "video" }> = {
  "image/jpeg": { extension: "jpg", kind: "image" },
  "image/png": { extension: "png", kind: "image" },
  "image/webp": { extension: "webp", kind: "image" },
  "image/gif": { extension: "gif", kind: "image" },
  "video/mp4": { extension: "mp4", kind: "video" },
  "video/webm": { extension: "webm", kind: "video" },
  "video/quicktime": { extension: "mov", kind: "video" },
};

export class MediaUploadError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = "MediaUploadError";
  }
}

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

export async function uploadCommunityMedia(file: File, requestedSlug: string) {
  const token = process.env.GITHUB_MEDIA_TOKEN;
  const repository = process.env.GITHUB_MEDIA_REPOSITORY;
  const branch = process.env.GITHUB_MEDIA_BRANCH || "main";

  if (!token) {
    throw new MediaUploadError("Upload media belum dikonfigurasi. Tambahkan GITHUB_MEDIA_TOKEN sebagai Vercel Secret.", 503);
  }
  if (!repository || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository)) {
    throw new MediaUploadError("GITHUB_MEDIA_REPOSITORY belum dikonfigurasi dengan format owner/repository.", 503);
  }
  if (!(file instanceof File)) throw new MediaUploadError("Pilih satu file media untuk diunggah.", 400);

  const mediaType = MEDIA_TYPES[file.type];
  if (!mediaType) {
    throw new MediaUploadError("Format didukung: JPG, PNG, WebP, GIF, MP4, WebM, atau MOV.", 415);
  }
  if (file.size <= 0 || file.size > MAX_COMMUNITY_MEDIA_BYTES) {
    throw new MediaUploadError("Ukuran setiap media maksimal 3 MB.", 413);
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  if (!hasExpectedSignature(file.type, bytes)) {
    throw new MediaUploadError("Isi file tidak sesuai dengan tipe media yang dikirim.", 415);
  }

  const [owner, repo] = repository.split("/");
  const now = new Date();
  const year = String(now.getUTCFullYear());
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const fileName = `${safeSlug(requestedSlug)}-${Date.now()}-${randomUUID().slice(0, 8)}.${mediaType.extension}`;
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
      throw new MediaUploadError("Repository media publik belum ditemukan. Buat repository GitHub terlebih dahulu dan isi GITHUB_MEDIA_REPOSITORY.", 503);
    }
    if (status === 401 || status === 403) {
      throw new MediaUploadError("GitHub menolak token upload. Periksa izin Contents: Read and write pada repository media.", 502);
    }
    if (status === 409 || status === 422) {
      throw new MediaUploadError("GitHub menolak commit media. Coba unggah ulang file tersebut.", 502);
    }
    throw new MediaUploadError(`Upload GitHub gagal (HTTP ${status}).`, 502);
  }

  const result = await uploadResponse.json() as {
    content?: { sha?: string };
    commit?: { sha?: string };
  };
  const encodedUrlPath = path.split("/").map(encodeURIComponent).join("/");
  const url = `https://raw.githubusercontent.com/${owner}/${repo}/${encodeURIComponent(branch)}/${encodedUrlPath}`;

  return {
    url,
    path,
    repository,
    type: file.type,
    kind: mediaType.kind,
    size: file.size,
    sha: result.content?.sha ?? null,
    commit: result.commit?.sha ?? null,
  };
}

export function mediaUploadErrorResponse(error: unknown) {
  if (error instanceof MediaUploadError) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  console.error("[community media upload]", error);
  return Response.json({ error: "Upload media gagal diproses." }, { status: 500 });
}
