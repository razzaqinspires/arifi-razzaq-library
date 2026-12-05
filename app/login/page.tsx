import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { LoginForm } from "@/components/account-forms";
import { AccountAccessPending } from "@/components/account-access-pending";

export const metadata: Metadata = { title: "Masuk akun", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <main className="account-page shell">
      <section className="account-presentation">
        <Link href="/" className="account-brand"><Image src="/brand/arifi-razzaq-monogram.svg" alt="" width={42} height={42}/><span>ARIFI RAZZAQ LIBRARY<small>BY RAZZAQ VENTURES</small></span></Link>
        <span className="eyebrow">MEMBER WORKSPACE</span>
        <h1>Satu akun untuk melanjutkan aktivitas Anda.</h1>
        <p>Kelola profil anggota, ikuti diskusi, simpan aktivitas, dan pantau pembaruan dari satu ruang kerja.</p>
        <div className="account-benefits">
          <span><b>01</b><strong>Profil anggota</strong><small>Identitas dan verifikasi akun.</small></span>
          <span><b>02</b><strong>Komunitas</strong><small>Diskusi dan interaksi publik.</small></span>
          <span><b>03</b><strong>Pembaruan</strong><small>Ikuti rilis serta catatan terbaru.</small></span>
        </div>
        <Link href="/register" className="account-side-link">Belum memiliki akun? Buat akun ↗</Link>
      </section>
      <section className="account-card">
        <span className="eyebrow">SELAMAT DATANG KEMBALI</span>
        <h2>Masuk akun.</h2>
        <p>Gunakan username dan password yang terdaftar di Library.</p>
        {process.env.NEXORA_CLOUD_URL && process.env.NEXORA_LIBRARY_INTEGRATION_KEY ? <LoginForm/> : <AccountAccessPending/>}
        <div className="account-form-footnote">Koneksi akun menggunakan sesi server Nexora dan cookie HttpOnly.</div>
      </section>
    </main>
  );
}
