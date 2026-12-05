import Link from "next/link";

export function RegistrationPending() {
  return (
    <section className="account-unavailable" role="status" aria-live="polite">
      <span className="account-unavailable-icon" aria-hidden="true">+</span>
      <span className="account-unavailable-label"><i/> PENDAFTARAN PRA-PELUNCURAN</span>
      <h3>Pendaftaran anggota segera dibuka.</h3>
      <p>Formulir dan alur akun sudah disiapkan. Pendaftaran akan diaktifkan setelah penyimpanan akun dan verifikasi WhatsApp lulus pemeriksaan operasional.</p>
      <div className="account-unavailable-checks">
        <span><b>01</b> Penyimpanan identitas dan sesi yang persisten</span>
        <span><b>02</b> Verifikasi nomor WhatsApp melalui OTP</span>
        <span><b>03</b> Pengujian keamanan proses pendaftaran</span>
      </div>
      <p className="account-unavailable-footnote">Belum punya akun? Anda dapat kembali setelah pembukaan pendaftaran diumumkan.</p>
      <Link href="/login" className="button-secondary">Sudah punya akun? Masuk</Link>
    </section>
  );
}
