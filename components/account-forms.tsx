"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type RegisterState = {
  fullName: string; whatsapp: string; birthDate: string; username: string; password: string; confirm: string;
};

export function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState<RegisterState>({ fullName: "", whatsapp: "", birthDate: "", username: "", password: "", confirm: "" });
  const [avatar, setAvatar] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const update = (key: keyof RegisterState, value: string) => setForm((current) => ({ ...current, [key]: value }));

  function handleAvatar(file?: File) {
    setError("");
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 2 * 1024 * 1024) {
      setError("Foto harus JPEG, PNG, atau WebP dengan ukuran maksimal 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => setError("Foto profil tidak dapat dibaca. Coba pilih file lain.");
    reader.onload = () => setAvatar(String(reader.result || ""));
    reader.readAsDataURL(file);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (form.password !== form.confirm) { setError("Konfirmasi password tidak sama."); return; }
    if (!avatar) { setError("Tambahkan foto profil sebelum membuat akun."); return; }
    setBusy(true);
    try {
      const response = await fetch("/api/nexora/auth/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, confirmPassword: form.confirm, avatarDataUrl: avatar }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Pendaftaran gagal.");
      router.push("/profile");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Pendaftaran gagal. Periksa koneksi lalu coba lagi.");
    } finally { setBusy(false); }
  }

  return (
    <form className="account-form register-form" onSubmit={submit}>
      <div className="account-form-section"><span>01</span><strong>Identitas anggota</strong><small>Informasi dasar profil Anda.</small></div>
      <label>Nama lengkap<input required minLength={2} maxLength={100} autoComplete="name" placeholder="Nama sesuai identitas" value={form.fullName} onChange={(event) => update("fullName", event.target.value)}/></label>
      <label>Nomor WhatsApp<input required type="tel" inputMode="tel" placeholder="+6281234567890" pattern="\+[1-9][0-9]{7,14}" autoComplete="tel" value={form.whatsapp} onChange={(event) => update("whatsapp", event.target.value)}/><small>Gunakan format internasional, misalnya +6281234567890.</small></label>
      <label>Tanggal lahir<input required type="date" max={new Date().toISOString().slice(0, 10)} min="1900-01-01" autoComplete="bday" value={form.birthDate} onChange={(event) => update("birthDate", event.target.value)}/></label>
      <label className="account-file-field">Foto profil<input required type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => handleAvatar(event.target.files?.[0])}/><small>JPEG, PNG, atau WebP · Maksimal 2 MB.</small></label>
      {avatar && <div className="account-avatar-wrap"><Image className="account-avatar-preview" src={avatar} alt="Pratinjau foto profil" width={54} height={54} unoptimized/><span>Foto profil siap digunakan</span></div>}
      <div className="account-form-section"><span>02</span><strong>Keamanan akun</strong><small>Gunakan username dan password yang kuat.</small></div>
      <label>Username<input required minLength={4} maxLength={24} pattern="[a-z][a-z0-9]{3,23}" autoComplete="username" placeholder="contoh: arifi2026" value={form.username} onChange={(event) => update("username", event.target.value.toLowerCase().replace(/[^a-z0-9]/g, ""))}/><small>4–24 karakter, huruf kecil dan angka, diawali huruf.</small></label>
      <label>Password<div className="password-field"><input required minLength={12} maxLength={128} pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{12,128}" title="Minimal 12 karakter, huruf besar, huruf kecil, angka, dan simbol." type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Buat password yang kuat" value={form.password} onChange={(event) => update("password", event.target.value)}/><button type="button" onClick={() => setShowPassword((value) => !value)} aria-pressed={showPassword}>{showPassword ? "Sembunyikan" : "Tampilkan"}</button></div><small>Minimal 12 karakter, huruf besar, huruf kecil, angka, dan simbol.</small></label>
      <label>Konfirmasi password<div className="password-field"><input required minLength={12} maxLength={128} type={showConfirm ? "text" : "password"} autoComplete="new-password" placeholder="Ulangi password" value={form.confirm} onChange={(event) => update("confirm", event.target.value)}/><button type="button" onClick={() => setShowConfirm((value) => !value)} aria-pressed={showConfirm}>{showConfirm ? "Sembunyikan" : "Tampilkan"}</button></div></label>
      <p className="account-privacy-note">Data pendaftaran dikirim ke layanan identitas Nexora melalui server Library. Jangan gunakan password yang sama dengan akun penting lainnya.</p>
      {error && <p className="account-error" role="alert">{error}</p>}
      <button className="button-primary account-submit" disabled={busy || !avatar}>{busy ? "Membuat akun…" : "Buat akun anggota"}</button>
      <p className="account-switch">Sudah punya akun? <Link href="/login">Masuk ke akun</Link></p>
    </form>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/nexora/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Login gagal.");
      router.push("/profile");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Login gagal. Periksa koneksi lalu coba lagi.");
    } finally { setBusy(false); }
  }

  return (
    <form className="account-form login-form" onSubmit={submit}>
      <label>Username<input required minLength={4} maxLength={24} autoComplete="username" placeholder="Username akun" value={username} onChange={(event) => setUsername(event.target.value.toLowerCase())}/></label>
      <label>Password<div className="password-field"><input required type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Password akun" value={password} onChange={(event) => setPassword(event.target.value)}/><button type="button" onClick={() => setShowPassword((value) => !value)} aria-pressed={showPassword}>{showPassword ? "Sembunyikan" : "Tampilkan"}</button></div></label>
      {error && <p className="account-error" role="alert">{error}</p>}
      <button className="button-primary account-submit" disabled={busy || !username.trim() || !password}>{busy ? "Memeriksa akun…" : "Masuk ke Library"}</button>
      <p className="account-switch">Belum punya akun? <Link href="/register">Buat akun anggota</Link></p>
    </form>
  );
}
