"use client";

import { useRef, useState } from "react";

export type UploadedMedia = { url: string; type: string; path: string; size: number };
type Props = {
  postSlug: string;
  existingCount: number;
  onUploaded: (media: UploadedMedia) => void;
  uploadEndpoint?: string;
};

const MAX_FILE_BYTES = 3 * 1024 * 1024;
const MAX_MEDIA_PER_POST = 6;

export function CommunityMediaUploader({ postSlug, existingCount, onUploaded, uploadEndpoint = "/api/admin/media" }: Props) {
  const [files, setFiles] = useState<File[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");

  async function uploadFiles() {
    if (!files.length || uploading) return;
    if (existingCount + files.length > MAX_MEDIA_PER_POST) {
      setError(`Maksimal ${MAX_MEDIA_PER_POST} media per post.`);
      return;
    }
    const oversized = files.find((file) => file.size > MAX_FILE_BYTES);
    if (oversized) {
      setError(`File ${oversized.name} melebihi batas 3 MB.`);
      return;
    }

    setUploading(true);
    setError("");
    let completed = 0;
    try {
      for (const file of files) {
        setProgress(`Mengunggah ${completed + 1}/${files.length}: ${file.name}`);
        const form = new FormData();
        form.set("file", file);
        form.set("postSlug", postSlug);
        const response = await fetch(uploadEndpoint, { method: "POST", body: form });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || `Upload ${file.name} gagal.`);
        onUploaded(data.media as UploadedMedia);
        completed += 1;
      }
      setFiles([]);
      if (inputRef.current) inputRef.current.value = "";
      setProgress(`${completed} media berhasil disimpan ke repository publik GitHub.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload media gagal.");
      if (completed > 0) setProgress(`${completed} dari ${files.length} file sudah berhasil diunggah.`);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="community-media-uploader">
      <label>
        Upload media post ke GitHub
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
          multiple
          disabled={uploading || existingCount >= MAX_MEDIA_PER_POST}
          onChange={(event) => {
            setFiles(Array.from(event.target.files ?? []));
            setError("");
            setProgress("");
          }}
        />
      </label>
      <small>{existingCount} media sudah terlampir. JPG, PNG, WebP, GIF, MP4, WebM, MOV · maksimal 3 MB per file · maksimal 6 media per post. File akan menjadi publik.</small>
      {files.length > 0 && <small>{files.length} file dipilih: {files.map((file) => file.name).join(", ")}</small>}
      <div className="form-actions">
        <button className="button-secondary" type="button" disabled={!files.length || uploading} onClick={uploadFiles}>
          {uploading ? "Mengunggah..." : "Upload ke repository media"}
        </button>
        {files.length > 0 && <button className="button-text" type="button" disabled={uploading} onClick={() => { setFiles([]); if (inputRef.current) inputRef.current.value = ""; }}>Batal</button>}
      </div>
      {progress && <p className="form-notice" role="status">{progress}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}
