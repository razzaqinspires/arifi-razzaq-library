import Link from "next/link";

export function RegistrationPending() {
  return (
    <section className="registration-pending" role="status" aria-live="polite">
      <span className="registration-pending-state"><i/> PENDAFTARAN PRA-PELUNCURAN</span>
      <h3>Pembuatan akun sedang dipersiapkan.</h3>
      <p>Halaman anggota dan formulir sudah dirancang. Pendaftaran publik akan dibuka setelah koneksi Nexora Cloud, penyimpanan akun, dan verifikasi WhatsApp dinyatakan siap.</p>
      <div className="registration-pending-checks">
        <span><b>01</b> Nexora Cloud & database persisten</span>
        <span><b>02</b> Migrasi identitas dan sesi</span>
        <span><b>03</b> Pengiriman OTP WhatsApp</span>
      </div>
      <Link href="/login" className="button-secondary">Sudah punya akun? Masuk</Link>
    </section>
  );
}
