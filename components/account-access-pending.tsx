import Link from "next/link";

export function AccountAccessPending() {
  return (
    <section className="registration-pending account-access-pending" role="status" aria-live="polite">
      <span className="registration-pending-state"><i/> AUTH SERVICE BELUM TERHUBUNG</span>
      <h3>Layanan masuk belum diaktifkan.</h3>
      <p>Desain dan alur login sudah disiapkan. Library masih menunggu alamat Nexora Cloud dan integration key server-side sebelum sesi anggota dapat diverifikasi.</p>
      <div className="registration-pending-checks">
        <span><b>01</b> NEXORA_CLOUD_URL</span>
        <span><b>02</b> NEXORA_LIBRARY_INTEGRATION_KEY</span>
        <span><b>03</b> Uji sesi server dan cookie HttpOnly</span>
      </div>
      <Link href="/" className="button-secondary">Kembali ke beranda</Link>
    </section>
  );
}
