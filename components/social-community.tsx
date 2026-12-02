"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { CommunityMediaUploader, type UploadedMedia } from "@/components/community-media-uploader";

type Post = {
  id: string;
  body: string;
  createdAt: string;
  username: string;
  fullName: string;
  likes: number;
  comments: number;
  liked: boolean;
};

type SocialComment = {
  id: string;
  body: string;
  username: string;
  fullName: string;
};

function splitPostContent(body: string) {
  const lines = body.split("\n");
  const mediaUrls = lines
    .map((line) => line.trim())
    .filter((line) => /^https:\/\/raw\.githubusercontent\.com\/\S+$/.test(line));
  const text = lines
    .filter((line) => !/^https:\/\/raw\.githubusercontent\.com\/\S+$/.test(line.trim()))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return { text, mediaUrls };
}

function isVideoUrl(url: string) {
  const path = url.toLowerCase().split("?")[0];
  return [".mp4", ".webm", ".mov"].some((extension) => path.endsWith(extension));
}

export function SocialCommunity() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [comment, setComment] = useState<Record<string, string>>({});
  const [comments, setComments] = useState<Record<string, SocialComment[]>>({});
  const [uploadedMedia, setUploadedMedia] = useState<UploadedMedia[]>([]);

  useEffect(() => {
    let active = true;

    fetch("/api/nexora/social/posts", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!active) return;
        if (response.ok) setPosts(data.posts ?? []);
        else setError(data.error || "Gagal memuat komunitas.");
      })
      .catch(() => {
        if (active) setError("Tidak dapat memuat komunitas. Periksa koneksi lalu coba kembali.");
      });

    return () => {
      active = false;
    };
  }, []);

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const mediaLines = uploadedMedia.map((media) => media.url);
      const postBody = [body.trim(), ...mediaLines].filter(Boolean).join("\n\n");
      if (postBody.length > 3000) {
        throw new Error("Teks dan URL media melewati batas 3.000 karakter. Kurangi teks atau lampiran.");
      }
      const response = await fetch("/api/nexora/social/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: postBody }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Posting gagal.");
      setPosts((current) => [data.post, ...current]);
      setBody("");
      setUploadedMedia([]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Posting gagal.");
    } finally {
      setBusy(false);
    }
  }

  async function like(post: Post) {
    const response = await fetch(`/api/nexora/social/posts/${post.id}/like`, { method: "POST" });
    const data = await response.json();
    if (response.ok) {
      setPosts((current) => current.map((item) => item.id === post.id
        ? { ...item, liked: data.liked, likes: data.likes }
        : item));
    } else {
      setError(data.error || "Like gagal.");
    }
  }

  async function sendComment(post: Post) {
    const value = comment[post.id] || "";
    const response = await fetch(`/api/nexora/social/posts/${post.id}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: value }),
    });
    const data = await response.json();
    if (response.ok) {
      setComment((current) => ({ ...current, [post.id]: "" }));
      setPosts((current) => current.map((item) => item.id === post.id
        ? { ...item, comments: item.comments + 1 }
        : item));
      setComments((current) => ({ ...current, [post.id]: [...(current[post.id] || []), data.comment] }));
    } else {
      setError(data.error || "Komentar gagal.");
    }
  }

  async function loadComments(post: Post) {
    const response = await fetch(`/api/nexora/social/posts/${post.id}/comments`);
    const data = await response.json();
    if (response.ok) setComments((current) => ({ ...current, [post.id]: data.comments || [] }));
    else setError(data.error || "Komentar gagal dimuat.");
  }

  async function share(post: Post) {
    await fetch(`/api/nexora/social/posts/${post.id}/share`, { method: "POST" });
    await navigator.clipboard.writeText(`${window.location.origin}/community#${post.id}`).catch(() => {});
    setError("Tautan post disalin jika izin clipboard tersedia.");
  }

  return (
    <div className="social-community">
      <form className="social-composer" onSubmit={create}>
        <label htmlFor="social-post">Bagikan pemikiran atau perkembangan proyek</label>
        <textarea
          id="social-post"
          rows={4}
          maxLength={1300}
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Apa yang ingin kamu bagikan?"
          placeholder="Apa yang ingin kamu bagikan? (opsional bila melampirkan media)"
        />
        <div>
          <small>{body.length}/1300 karakter teks</small>
          <button className="button-primary" disabled={busy || (!body.trim() && uploadedMedia.length === 0)}>
            {busy ? "Mengirim…" : "Publikasikan post"}
          </button>
        </div>
        <CommunityMediaUploader
          postSlug="member-community-post"
          existingCount={uploadedMedia.length}
          uploadEndpoint="/api/community/media"
          onUploaded={(media) => setUploadedMedia((current) => [...current, media])}
        />
        {uploadedMedia.length > 0 && (
          <p className="form-notice" role="status">
            {uploadedMedia.length} media sudah diunggah ke repository publik dan akan dilampirkan saat post diterbitkan.
          </p>
        )}
      </form>

      {error && <p className="form-notice" role="status">{error}</p>}
      {posts.map((post) => {
        const content = splitPostContent(post.body);
        return (
          <article className="social-post" id={post.id} key={post.id}>
            <header>
              <div className="comment-avatar">{post.fullName.slice(0, 1).toUpperCase()}</div>
              <div>
                <strong>{post.fullName}</strong>
                <small>@{post.username} · {new Date(post.createdAt).toLocaleString("id-ID")}</small>
              </div>
            </header>
            {content.text && <p className="social-post-body">{content.text}</p>}
            {content.mediaUrls.length > 0 && (
              <section className="post-media-grid" aria-label="Media post komunitas">
                {content.mediaUrls.map((url, index) => (
                  isVideoUrl(url) ? (
                    <video key={url} className="post-media-video" controls preload="metadata" playsInline>
                      <source src={url} />
                    </video>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={url} className="post-media-image" src={url} alt={`Lampiran ${index + 1} dari ${post.fullName}`} loading="lazy" />
                  )
                ))}
              </section>
            )}
            <div className="social-actions">
              <button type="button" onClick={() => like(post)}>{post.liked ? "♥" : "♡"} {post.likes} Suka</button>
              <button type="button" onClick={() => loadComments(post)}>{post.comments} Komentar</button>
              <button type="button" onClick={() => share(post)}>Bagikan ↗</button>
            </div>
            <div className="social-comment-list">
              {(comments[post.id] || []).map((item) => (
                <p key={item.id}><strong>@{item.username}</strong> {item.body}</p>
              ))}
              <div className="social-comment-form">
                <input
                  value={comment[post.id] || ""}
                  maxLength={1200}
                  placeholder="Tulis komentar…"
                  onChange={(event) => setComment((current) => ({ ...current, [post.id]: event.target.value }))}
                />
                <button type="button" onClick={() => sendComment(post)} disabled={!(comment[post.id] || "").trim()}>Kirim</button>
              </div>
            </div>
          </article>
        );
      })}
      {!posts.length && <p className="muted-text">Belum ada post komunitas. Masuk untuk membuat post pertama.</p>}
      <p className="account-switch">Perlu akun? <Link href="/register">Daftar</Link> atau <Link href="/login">masuk</Link>.</p>
    </div>
  );
}
