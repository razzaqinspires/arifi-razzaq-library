"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";

type RegisterState = {
  fullName: string;
  whatsapp: string;
  birthDate: string;
  username: string;
  password: string;
  confirm: string;
};

const initialForm: RegisterState = {
  fullName: "",
  whatsapp: "",
  birthDate: "",
  username: "",
  password: "",
  confirm: "",
};

const passwordRules = [
  { label: "Minimal 12 karakter", test: (value: string) => value.length >= 12 },
  { label: "Huruf kecil dan besar", test: (value: string) => /[a-z]/.test(value) && /[A-Z]/.test(value) },
  { label: "Minimal satu angka", test: (value: string) => /[0-9]/.test(value) },
  { label: "Minimal satu simbol", test: (value: string) => /[^A-Za-z0-9]/.test(value) },
];

function errorMessage(payload: unknown, fallback: string) {
  if (payload && typeof payload === "object" && "error" in payload && typeof payload.error === "string") {
    return payload.error;
  }
  return fallback;
}

export function RegisterForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<RegisterState>(initialForm);
  const [avatar, setAvatar] = useState("");
  const [avatarName, setAvatarName] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const update = (key: keyof RegisterState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (error) setError("");
  };

  function handleAvatar(file?: File) {
    setError("");
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Pilih foto berformat JPEG, PNG, atau WebP.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError("Ukuran foto maksimal 2 MB. Kompres foto lalu coba lagi.");
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => setError("Foto profil tidak dapat dibaca. Pilih file lain.");
    reader.onload = () => {
      setAvatar(String(reader.result || ""));
      setAvatarName(file.name);
    };
    reader.readAsDataURL(file);
  }

  function continueToSecurity() {
    setError("");
    if (!formRef.current?.reportValidity()) return;
    if (!avatar) {
      setError("Tambahkan foto profil untuk melanjutkan.");
      return;
    }
    setStep(2);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      setError("Konfirmasi password belum sama.");
      return;
    }
    if (!passwordRules.every((rule) => rule.test(form.password))) {
      setError("Password belum memenuhi seluruh persyaratan keamanan.");
      return;
    }
    if (!avatar) {
      setStep(1);
      setError("Foto profil perlu dipilih kembali.");
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/nexora/auth/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({
          ...form,
          whatsapp: form.whatsapp.startsWith("+") ? form.whatsapp : `+${form.whatsapp}`,
          confirmPassword: form.confirm,
          avatarDataUrl: avatar,
        }),
      });
      const data: unknown = await response.json().catch(() => null);
      if (!response.ok) throw new Error(errorMessage(data, "Pendaftaran gagal. Periksa data dan coba kembali."));
      router.replace("/profile");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Tidak dapat menghubungi layanan akun. Coba kembali.");
    } finally {
      setBusy(false);
    }
  }

  const usernameValid = /^[a-z][a-z0-9]{3,23}$/.test(form.username);
  const passwordComplete = passwordRules.every((rule) => rule.test(form.password));
  const passwordMatch = form.confirm.length > 0 && form.password === form.confirm;

  return (
    <form ref={formRef} className="account-form register-form register-wizard" onSubmit={submit}>
      <div className="register-progress" aria-label={`Langkah ${step} dari 2`}>
        <div className={step === 1 ? "register-progress-step is-current" : "register-progress-step is-done"}>
          <span>{step === 1 ? "01" : "✓"}</span><div><strong>Profil</strong><small>Identitas anggota</small></div>
        </div>
        <div className="register-progress-line"><i style={{ width: step === 2 ? "100%" : "0%" }}/></div>
        <div className={step === 2 ? "register-progress-step is-current" : "register-progress-step"}>
          <span>02</span><div><strong>Keamanan</strong><small>Akses akun</small></div>
        </div>
      </div>

      {step === 1 ? (
        <section className="register-step-panel" aria-labelledby="register-profile-heading">
          <div className="register-step-heading"><div><span className="eyebrow">LANGKAH 1 · PROFIL</span><h3 id="register-profile-heading">Kenali anggota baru.</h3><p>Informasi ini digunakan untuk identitas dan verifikasi akun.</p></div><span className="register-step-index">01 / 02</span></div>

          <label>Nama lengkap<input required minLength={2} maxLength={100} autoComplete="name" placeholder="Masukkan nama lengkap" value={form.fullName} onChange={(event) => update("fullName", event.target.value)}/></label>

          <label>Nomor WhatsApp<div className="account-input-with-prefix"><span>+</span><input required type="tel" inputMode="tel" placeholder="6281234567890" pattern="[1-9][0-9]{7,14}" autoComplete="tel" value={form.whatsapp} onChange={(event) => update("whatsapp", event.target.value.replace(/[^0-9]/g, ""))}/></div><small>Masukkan kode negara dan nomor tanpa spasi. Contoh: 6281234567890.</small></label>

          <label>Tanggal lahir<input required type="date" max={new Date().toISOString().slice(0, 10)} min="1900-01-01" autoComplete="bday" value={form.birthDate} onChange={(event) => update("birthDate", event.target.value)}/></label>

          <div className="register-avatar-field">
            <span className="account-field-label">Foto profil</span>
            <div className="register-avatar-control">
              {avatar ? <Image className="register-avatar-preview" src={avatar} alt="Pratinjau foto profil" width={72} height={72} unoptimized/> : <span className="register-avatar-placeholder"><b>+</b><small>Foto</small></span>}
              <div className="register-avatar-actions">
                <label className="register-file-button">{avatar ? "Ganti foto" : "Pilih foto"}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => handleAvatar(event.target.files?.[0])}/></label>
                <small>{avatarName || "JPEG, PNG, atau WebP · Maksimal 2 MB"}</small>
                {avatar && <button className="register-remove-avatar" type="button" onClick={() => { setAvatar(""); setAvatarName(""); }}>Hapus foto</button>}
              </div>
            </div>
          </div>
          {error && <p className="account-error" role="alert">{error}</p>}
          <button className="button-primary account-submit register-next-button" type="button" onClick={continueToSecurity}>Lanjut ke keamanan <span>→</span></button>
          <p className="register-step-footnote">Langkah 1 dari 2 · Data profil dapat diperiksa kembali sebelum dikirim.</p>
        </section>
      ) : (
        <section className="register-step-panel" aria-labelledby="register-security-heading">
          <div className="register-step-heading"><div><span className="eyebrow">LANGKAH 2 · KEAMANAN</span><h3>Amankan akun Anda.</h3><p>Buat username unik dan password yang sulit ditebak.</p></div><span className="register-step-index">02 / 02</span></div>

          <div className="register-review-chip">
            {avatar && <Image src={avatar} alt="" width={38} height={38} unoptimized/>}
            <div><strong>{form.fullName}</strong><small>+{form.whatsapp.replace(/^\+/, "")}</small></div>
            <button type="button" onClick={() => setStep(1)}>Ubah profil</button>
          </div>

          <label>Username<input required minLength={4} maxLength={24} pattern="[a-z][a-z0-9]{3,23}" autoComplete="username" placeholder="contoh: arifi2026" value={form.username} onChange={(event) => update("username", event.target.value.toLowerCase().replace(/[^a-z0-9]/g, ""))}/><small className={form.username && !usernameValid ? "account-field-hint is-error" : "account-field-hint"}>{form.username ? (usernameValid ? "Format username valid. Ketersediaan diperiksa saat pendaftaran." : "4–24 karakter, huruf kecil dan angka, diawali huruf.") : "4–24 karakter, huruf kecil dan angka, diawali huruf."}</small></label>

          <label>Password<div className="password-field"><input required minLength={12} maxLength={128} type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Buat password yang kuat" value={form.password} onChange={(event) => update("password", event.target.value)}/><button type="button" onClick={() => setShowPassword((value) => !value)} aria-pressed={showPassword}>{showPassword ? "Sembunyikan" : "Tampilkan"}</button></div></label>

          <div className="password-rules" aria-live="polite">{passwordRules.map((rule) => <span className={rule.test(form.password) ? "is-valid" : ""} key={rule.label}><i>{rule.test(form.password) ? "✓" : "·"}</i>{rule.label}</span>)}</div>

          <label>Konfirmasi password<div className="password-field"><input required minLength={12} maxLength={128} type={showConfirm ? "text" : "password"} autoComplete="new-password" placeholder="Ulangi password" value={form.confirm} onChange={(event) => update("confirm", event.target.value)}/><button type="button" onClick={() => setShowConfirm((value) => !value)} aria-pressed={showConfirm}>{showConfirm ? "Sembunyikan" : "Tampilkan"}</button></div><small className={form.confirm && !passwordMatch ? "account-field-hint is-error" : "account-field-hint"}>{form.confirm ? (passwordMatch ? "Konfirmasi password cocok." : "Password belum sama.") : "Masukkan kembali password yang sama."}</small></label>

          <p className="account-privacy-note">Dengan membuat akun, Anda menyetujui penggunaan data profil untuk identitas dan verifikasi anggota. Setelah pendaftaran berhasil, lanjutkan verifikasi nomor WhatsApp melalui kode OTP.</p>
          {error && <p className="account-error" role="alert">{error}</p>}
          <div className="register-final-actions"><button className="button-secondary" type="button" disabled={busy} onClick={() => { setError(""); setStep(1); }}>Kembali</button><button className="button-primary account-submit" type="submit" disabled={busy || !usernameValid || !passwordComplete || !passwordMatch}>{busy ? <><i className="account-button-spinner"/> Membuat akun…</> : <>Buat akun anggota <span>↗</span></>}</button></div>
          <p className="register-step-footnote">Langkah 2 dari 2 · Pastikan username dan password sudah benar.</p>
        </section>
      )}
      <p className="account-switch">Sudah memiliki akun? <Link href="/login">Masuk di sini</Link></p>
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
    if (!username.trim() || !password) {
      setError("Masukkan username dan password terlebih dahulu.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/nexora/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({ username: username.trim().toLowerCase(), password }),
      });
      const data: unknown = await response.json().catch(() => null);
      if (!response.ok) throw new Error(errorMessage(data, "Login gagal. Periksa username dan password."));
      router.replace("/profile");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Tidak dapat menghubungi layanan akun. Coba kembali.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="account-form login-form" onSubmit={submit}>
      <label>Username<div className="account-login-input"><input required minLength={4} maxLength={24} autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="Username akun" value={username} onChange={(event) => { setUsername(event.target.value.toLowerCase().replace(/\s/g, "")); if (error) setError(""); }}/><span className="account-input-icon">@</span></div></label>
      <label>Password<div className="password-field"><input required type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Masukkan password" value={password} onChange={(event) => { setPassword(event.target.value); if (error) setError(""); }}/><button type="button" onClick={() => setShowPassword((value) => !value)} aria-pressed={showPassword}>{showPassword ? "Sembunyikan" : "Tampilkan"}</button></div></label>
      {error && <p className="account-error" role="alert">{error}</p>}
      <button className="button-primary account-submit" disabled={busy || !username.trim() || !password}>{busy ? <><i className="account-button-spinner"/> Memverifikasi…</> : <>Masuk ke Library <span>↗</span></>}</button>
      <div className="account-login-help"><span>Kesulitan mengakses akun?</span><a href="https://wa.me/6283193905842?text=Halo%20admin%20Arifi%20Razzaq%20Library%2C%20saya%20perlu%20bantuan%20akses%20akun." target="_blank" rel="noopener noreferrer">Hubungi bantuan</a></div>
      <p className="account-switch">Belum memiliki akun? <Link href="/register">Buat akun anggota</Link></p>
    </form>
  );
}
