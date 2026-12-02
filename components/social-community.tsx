"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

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

export function SocialCommunity() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [comment, setComment] = useState<Record<string, string>>({});
  const [comments, setComments] = useState<Record<string, SocialComment[]>>({});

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
      const response = await fetch("/api/nexora/social/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Posting gagal.");
      setPosts((current) => [data.post, ...current]);
      setBody("");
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
          maxLength={3000}
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Apa yang ingin kamu bagikan?"
          required
        />
        <div>
          <small>{body.length}/3000</small>
          <button className="button-primary" disabled={busy || !body.trim()}>
            {busy ? "Mengirim…" : "Publikasikan post"}
          </button>
        </div>
      </form>
      {error && <p className="form-notice" role="status">{error}</p>}
      {posts.map((post) => (
        <article className="social-post" id={post.id} key={post.id}>
          <header>
            <div className="comment-avatar">{post.fullName.slice(0, 1).toUpperCase()}</div>
            <div>
              <strong>{post.fullName}</strong>
              <small>@{post.username} · {new Date(post.createdAt).toLocaleString("id-ID")}</small>
            </div>
          </header>
          <p className="social-post-body">{post.body}</p>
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
      ))}
      {!posts.length && <p className="muted-text">Belum ada post komunitas. Masuk untuk membuat post pertama.</p>}
      <p className="account-switch">Perlu akun? <Link href="/register">Daftar</Link> atau <Link href="/login">masuk</Link>.</p>
    </div>
  );
}
