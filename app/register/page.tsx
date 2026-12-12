import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { RegisterForm } from "@/components/account-forms";

export const metadata: Metadata = { title: "Buat akun anggota", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function RegisterPage() {
  return (
    <main className="account-page account-page-register shell">
      <section className="account-presentation">
        <Link href="/" className="account-brand"><Image src="/brand/arifi-razzaq-monogram.svg" alt="" width={42} height={42}/><span>ARIFI RAZZAQ LIBRARY<small>BY RAZZAQ VENTURES</small></span></Link>
        <span className="eyebrow">JOIN THE WORKSPACE</span>
        <h1>Buat ruang Anda di dalam Library.</h1>
        <p>Bangun identitas anggota, bergabung dalam diskusi, dan ikuti perjalanan pengembangan produk digital.</p>
        <div className="account-benefits">
          <span><b>01</b><strong>Identitas pribadi</strong><small>Profil anggota dengan username unik.</small></span>
          <span><b>02</b><strong>Interaksi komunitas</strong><small>Posting, komentar, dan diskusi.</small></span>
          <span><b>03</b><strong>Verifikasi WhatsApp</strong><small>Verifikasi nomor melalui kode OTP setelah pendaftaran.</small></span>
        </div>
        <Link href="/login" className="account-side-link">Sudah menjadi anggota? Masuk ↗</Link>
      </section>
      <section className="account-card account-register-card">
        <span className="eyebrow">ARIFI RAZZAQ LIBRARY · MEMBER</span>
        <h2>Buat akun anggota.</h2>
        <p>Lengkapi data berikut. Informasi digunakan untuk identitas dan verifikasi akun.</p>
        <RegisterForm registrationEnabled={process.env.NEXORA_PUBLIC_REGISTRATION_ENABLED === "true" && Boolean(process.env.NEXORA_CLOUD_URL && process.env.NEXORA_LIBRARY_INTEGRATION_KEY)} />
        <div className="account-form-footnote">Data hanya akan dikirim setelah layanan akun dan verifikasi WhatsApp aktif. Formulir dapat diisi, tetapi saat layanan belum siap, data tidak dikirim dan tidak disimpan.</div>
      </section>
    </main>
  );
}
