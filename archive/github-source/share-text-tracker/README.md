# Share Text Tracker v1.1

Versi 1.1 memperbaiki masalah `Cannot GET /dashboard`.

## Perbaikan

- `/` langsung membuka dashboard.
- `/dashboard` membuka dashboard.
- `/dashboard/` juga membuka dashboard.
- SQLite otomatis dibuat sebagai `tracker.db`.
- Tracking link `/r/KODE` mencatat klik lalu redirect.
- Unique visitor menggunakan cookie `stt_visitor`.
- Dashboard responsif untuk HP dan PC.
- Ada tombol Copy dan Test Link.
- Ada endpoint `/health`.

## Jalankan

Persyaratan: Node.js 18+.

```bash
npm install
npm start
```

Kemudian buka:

```text
http://localhost:3000/
```

atau:

```text
http://localhost:3000/dashboard
```

## Test

1. Buat campaign.
2. Masukkan URL tujuan, misalnya:
   `https://example.com`
3. Copy tracking link.
4. Buka link tersebut.
5. Browser akan diarahkan ke URL tujuan.
6. Kembali ke dashboard dan tekan Refresh.
7. Total klik akan bertambah.

## Struktur

```text
share-text-tracker-v1.1/
├── package.json
├── server.js
├── README.md
├── tracker.db          # dibuat otomatis setelah server berjalan
└── public/
    └── dashboard.html
```

## Catatan

Sistem menghitung kunjungan ke tracking URL. Sistem tidak dapat mengetahui secara langsung berapa orang yang menerima atau membaca pesan WhatsApp.

Unique visitor bergantung pada cookie browser. Jika pengguna menghapus cookie, memakai browser lain, atau memakai perangkat lain, sistem dapat menganggapnya sebagai visitor baru.
