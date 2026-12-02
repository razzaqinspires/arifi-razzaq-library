# VYRO Instagram Publisher

**Release:** 1.3.0 · **Python:** 3.11+ · **Integration:** official Meta Instagram Platform APIs.

Publisher ini adalah komponen operator/internal. Website publik `vyro-media-library-site` tidak boleh memanggil service ini, menyimpan token, atau menampilkan tombol publikasi internal.

## Perubahan 1.3.0

- Mendukung single image, feed video, Reels, dan carousel campuran (2–10 item).
- Manifest `PublishManifest` dengan validasi tipe media, jumlah item, caption, URL publik, alt text, dan approval record.
- Workflow carousel membuat child containers, menunggu pemrosesan setiap item, membuat parent container, lalu mempublikasikan setelah siap.
- Human review diperkuat: deklarasi approval, konfirmasi hak media, disclosure review, flag CLI, dan live confirmation terpisah.
- Audit JSONL dengan redaksi token, password, bearer string, serta query URL bertanda tangan.
- SQLite publication ledger yang mencegah penggunaan ulang `content_id` dan menandai job berisiko sebagai `NEEDS_REVIEW`.
- Validasi HTTPS, kredensial URL, port, alamat privat/lokal, DNS publik, dan optional CDN host allowlist.
- Pemeriksaan akun, publishing quota, retry terbatas untuk GET saja, dan larangan blind retry untuk POST yang non-idempotent.
- Penjadwalan tidak dimasukkan di sini. Gunakan repository VYRO Publishing Scheduler sebagai pengendali job terpisah.

## Install

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -e '.[dev]'
cp .env.example .env
# isi token secara privat; jangan pernah commit .env
```

## Konfigurasi

Isi `IG_USER_ID`, `IG_ACCESS_TOKEN`, `IG_GRAPH_HOST`, dan `META_API_VERSION` berdasarkan Meta app dan mode login yang benar-benar diaktifkan. Nilai versi API harus diselaraskan dengan versi yang tersedia untuk aplikasi Meta milik operator; jangan mengandalkan default contoh tanpa pemeriksaan.

`IG_LIVE_PUBLISH=false` merupakan default aman. Untuk membatasi media URL hanya ke CDN tertentu, isi `MEDIA_ALLOWED_HOSTS` sebagai daftar host dipisahkan koma.

## CLI

```bash
vyro-ig version
vyro-ig check-config
vyro-ig doctor
vyro-ig publishing-limit
vyro-ig manifest-from-render path/to/render.manifest.json --media-url https://media.example.com/render.mp4 --output publish-manifest.json
vyro-ig validate-manifest examples/reel_manifest.json --skip-dns-check
vyro-ig job-status vyro-reel-001
vyro-ig publish examples/reel_manifest.json --dry-run
vyro-ig insights MEDIA_ID --metrics reach,views
```

Live publication membutuhkan seluruh syarat berikut: manifest disetujui oleh reviewer, `rights_confirmed=true`, `disclosure_reviewed=true`, flag `--human-approved`, flag `--confirm-live`, dan `IG_LIVE_PUBLISH=true`.

```bash
vyro-ig publish path/to/approved-manifest.json --human-approved --confirm-live
```

Perintah di atas memicu publikasi nyata ke akun Instagram yang dikonfigurasi. Periksa akun, konten, hak media, disclosure, caption, dan URL final sebelum menjalankannya.

## Manifest

Lihat `examples/reel_manifest.json` dan `examples/carousel_manifest.json`. Untuk menyiapkan manifest langsung dari keluaran Video Render Engine, gunakan `vyro-ig manifest-from-render`; command tersebut sengaja menghasilkan manifest yang belum disetujui. Jenis media:

- `IMAGE`: satu gambar JPEG yang tersedia melalui HTTPS publik.
- `VIDEO`: satu video feed.
- `REELS`: satu video Reel; `share_to_feed` dapat diatur.
- `CAROUSEL`: 2–10 item gambar/video campuran.

File media harus dapat diambil Meta dari URL publik pada saat proses publikasi. Publisher tidak melakukan transcode atau upload file: pastikan format, codec, durasi, ukuran, rasio, dan metadata media sudah sesuai spesifikasi media Meta untuk tipe publikasi yang digunakan. Manifest adalah kontrak metadata, bukan upload file. Gunakan `--skip-dns-check` saat hanya memvalidasi format contoh atau dry-run offline; sebelum live publish, DNS publik divalidasi lagi. URL internal, localhost, port non-443, IP non-publik, URL dengan kredensial, serta host di luar allowlist (bila diaktifkan) ditolak.

## Safety & operational semantics

- Token hanya dibaca dari environment privat dan dikirim melalui Authorization header; tidak pernah dicetak ke CLI atau audit log.
- GET boleh retry terbatas dengan backoff. POST create-container dan `media_publish` tidak diulang otomatis. Timeout/network error pada POST menghasilkan `PublicationUncertain`; periksa container dan akun sebelum mencoba kembali.
- Audit JSONL mencatat event tanpa token dan menyamarkan query string URL untuk menghindari kebocoran signed URL.
- SQLite ledger mengunci setiap `content_id` sebelum side-effect remote. Ledger lokal ini hanya menjamin duplikasi pada satu host; multi-worker memerlukan shared transactional database/queue. Status `NEEDS_REVIEW` memblokir pengulangan sampai operator memeriksa container/akun dan merekonsiliasi ledger secara manual. Hanya `FAILED_BEFORE_POST` yang boleh dilepas melalui `vyro-ig job-release-failed CONTENT_ID --confirm`; status `NEEDS_REVIEW` tidak dapat dihapus oleh perintah ini.
- Tidak ada endpoint publik, OAuth callback, token refresh, scheduling, atau media hosting di repository ini. Integrasi OAuth/storage harus dikelola oleh komponen backend yang terpisah.
- Gunakan Meta App Review, izin, tipe akun, dan API version yang sesuai. Jangan menganggap keberhasilan dry-run sebagai bukti akses publishing.

## Upload to GitHub

This ZIP is a local source release; it is not pushed automatically. Copy these files into an existing clone of `razzaqinspires/vyro-instagram-publisher`, inspect the staged changes, then run:

```bash
bash scripts/git-upload.sh "feat: upgrade VYRO Instagram Publisher to v1.3.0"
```

The helper performs `git add .`, checks staged paths for common secret files, runs `git diff --cached --check`, displays the staged changes, asks for confirmation, commits, and pushes the current branch to `origin`. Review `git status` and the diff yourself before confirming. See `docs/GITHUB_RELEASE_COMMANDS.md` for the full clone/copy/commit/push sequence.

## Test

```bash
python -m compileall -q src
pytest -q
ruff check .
ruff format --check .
```

Semua tes dalam paket menggunakan mock transport lokal. Tidak ada test yang menghubungi Meta atau mempublikasikan konten nyata.

## License

Proprietary. Lihat `LICENSE`.
