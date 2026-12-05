import Link from "next/link";

export function AccountAccessPending() {
  return (
    <section className="account-unavailable" role="status" aria-live="polite">
      <span className="account-unavailable-icon" aria-hidden="true">↗</span>
      <span className="account-unavailable-label"><i/> AKSES ANGGOTA SEMENTARA BELUM TERSEDIA</span>
      <h3>Layanan akun sedang disiapkan.</h3>
      <p>Halaman masuk sudah siap. Sistem autentikasi sedang menunggu koneksi layanan anggota agar sesi dan data akun dapat diverifikasi dengan aman.</p>
      <div className="account-unavailable-note"><b>Yang tetap bisa dilakukan</b><span>Anda masih dapat menjelajahi proyek, dokumentasi, dan layanan publik tanpa akun.</span></div>
      <Link href="/" className="button-secondary">Kembali ke beranda</Link>
    </section>
  );
}
