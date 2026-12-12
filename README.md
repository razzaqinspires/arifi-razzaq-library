# Arifi Razzaq Library — Projects, Products & Documentation

**Versi: 0.25.1** · Next.js 16 · React 19 · TypeScript · Supabase PostgreSQL

Ruang publik untuk mendokumentasikan karya digital, proses kerja, pembelajaran, eksperimen, dan diskusi komunitas. Digital Hub di `/hub` menjadi pusat navigasi untuk Project Directory, Engineering Archive, Digital Library, Work Journal, Services Studio, Community Space, Template Gallery, Roadmap, Unified Search, dan Infrastructure. Website ini mengembangkan Creator Library menjadi pusat proyek dan dokumentasi dengan area yang dipisahkan melalui navigasi khusus:

1. **Library** — source code, script, bot, aplikasi, tools, modifikasi buatan sendiri, dan berkas rilis yang memang siap dibagikan.
2. **Jurnal Kerja** — catatan pengembangan, eksperimen, troubleshooting, pembelajaran, serta proses di balik sebuah project.
3. **Ruang Komunitas** — post diskusi, pertanyaan, pertukaran pengalaman, dan komentar pembaca.
4. **Projects & Services** — portofolio proyek, starter website templates, dan konsultasi pengembangan digital melalui WhatsApp Razzaq Ventures.

Konten publik tidak dimaksudkan sebagai salinan catatan internal bisnis. Jangan publikasikan modal, data pribadi, kredensial, token, password, konfigurasi privat, atau informasi pihak lain tanpa izin.


## v0.25.1 — Registration form visibility fix

- Always render the two-step member registration form; the pre-launch placeholder no longer hides the fields.
- Step one includes full name, date of birth, and mobile/WhatsApp number. Step two includes username and password setup.
- Remove mandatory profile-photo upload.
- Keep account submission gated until Nexora identity and WhatsApp OTP are configured. When disabled, the form clearly tells users that entered data is not sent or saved.

## v0.25.0 — Service-first landing and member entry

- Replaced the homepage project gallery with a minimal service-first landing page.
- Prioritized member registration and login links above the service catalogue.
- Reduced primary navigation to Services, Project Archive, and Library; secondary destinations remain available through quick navigation and the footer.
- Each service card opens its relevant detail section on `/services`; the complete project and repository register remains on `/projects`.
- Kept account registration gated. The current Library deployment has no Nexora Cloud endpoint/integration-key configuration, so the existing Nexora-backed registration cannot be safely activated. Supabase PostgreSQL configuration alone is not evidence that Supabase Auth is integrated.

## v0.24.0 — Repository Intelligence v2, Project Dossier v2, Asset Registry, and Production Reliability

- Added internal `/projects/[slug]` detail pages for the 16-entry project register. Every project card now opens its own Library page; source dossier navigation stays internal at `/next?repo=...`.
- Added `/assets` and a provenance-aware registry for 11 project and brand assets.
- Added five 3840×2160 vector covers for Lumóra, WHISKAY RPG, AISYAH × NEXORA, VYRO MEDIA, and Razzaq Ventures. The approved Lumóra label remains unchanged; the Razzaq Ventures editorial cover is not a replacement for the master RV logo; VYRO MEDIA remains independent.
- Added a v2 Git Autonomy scan for public branch names and latest GitHub releases while preserving read-only child-repository boundaries and private metadata-only policy.
- Added project-registry integrity tests, route smoke checks, version/commit/database fields to `/api/health`, and pinned GitHub Actions actions.
- Updated the editorial design system with responsive dossier/asset layouts and keyboard focus states.

The repository inventory baseline remains the 9 December snapshot until the owner-wide read-only Git Autonomy scan completes with `GH_AUTONOMY_TOKEN`. No private source is copied into the public Library.

## v0.23.1 — Archive hygiene, governance operations, and lockfile integrity

- Moved agent instructions to `docs/governance/AGENTS.md`; the root retains `README.md` and required application/tool configuration.
- Relocated the checksum manifest to `archive/manifests/SHA256SUMS.txt` and updated Git Autonomy to maintain it there.
- Updated the governance workflow to stage the relocated manifest and generated governance state.
- Changed default Actions token permissions to read-only and elevated write permissions only for the inventory job.
- Synchronized `package-lock.json` with application version `0.23.1`; the previous lockfile still declared `0.20.0`.
- Added an operator runbook for the read-only `GH_AUTONOMY_TOKEN`, manual scans, scheduled scans, findings triage, and recovery boundaries.

Verification boundary: this change is prepared on a dedicated branch for CI review. The first complete owner-wide scan still requires `GH_AUTONOMY_TOKEN`. No child repository is modified.

## Yang berubah pada v0.20.0 — member login dan two-step registration

- Membangun ulang form pendaftaran menjadi dua langkah: identitas anggota dan keamanan akun.
- Menambahkan indikator progres, ringkasan profil sebelum submit, pratinjau foto, kontrol mengganti/menghapus foto, serta validasi username dan password secara langsung.
- Menampilkan persyaratan password (panjang, huruf besar/kecil, angka, dan simbol) sebelum tombol pendaftaran diaktifkan.
- Menormalisasi nomor WhatsApp menjadi format E.164 ketika dikirim ke layanan identitas, dengan kode negara ditampilkan terpisah pada input.
- Menambahkan tombol tampil/sembunyikan password, indikator proses, pesan error yang lebih jelas, pencegahan submit ganda, dan navigasi antar-langkah.
- Merapikan login dengan normalisasi username, penanganan respons API yang aman, state verifikasi, serta tautan bantuan akses akun.
- Mengubah halaman status backend yang belum aktif agar tidak mengekspos nama environment variable kepada pengunjung.
- Memastikan halaman login dan pendaftaran membaca status konfigurasi server secara dinamis.
- Tidak mengubah kontrak endpoint Nexora yang sudah digunakan. Pendaftaran tetap terkunci sampai layanan identitas dan verifikasi WhatsApp siap.

## Yang berubah pada v0.19.0 — Lumóra spotlight, compact homepage, dan member account UX

- Memadatkan homepage menjadi hero produk Lumóra, empat kategori layanan utama, akses cepat ke Proyek/Library/Jurnal/Komunitas, dan CTA anggota.
- Menghapus pengulangan katalog repository dan showcase panjang dari homepage; katalog lengkap tetap berada pada halaman Library dan Layanan.
- Menambahkan aset produk Lumóra dengan background transparan di `public/images/lumora/lumora-lavender-cutout.webp`; PNG cutout resolusi penuh digunakan sebagai file master produksi.
- Mempertahankan tautan pembelian Lumóra dan situs resmi Razzaq Ventures.
- Menampilkan empat layanan: Website Development, AI & Automation, Digital Product & Commerce, serta Maintenance & Support. Contoh website publik HERU BALI TOUR tetap ditautkan sebagai hasil live.
- Merancang ulang halaman Masuk dan Buat Akun dengan panel manfaat anggota, kartu form, dan layout responsif.
- Merapikan form pendaftaran menjadi dua tahap visual (identitas dan keamanan), preview foto profil, validasi username/password, serta kontrol tampil/sembunyikan password.
- Memperbaiki validasi nomor WhatsApp dan status loading/error form.
- Login/register tetap menggunakan Nexora Cloud melalui same-origin `/api/nexora/*` BFF dan cookie HttpOnly; tidak dibuat sistem autentikasi kedua.
- Form login baru ditampilkan jika `NEXORA_CLOUD_URL` dan `NEXORA_LIBRARY_INTEGRATION_KEY` tersedia. Kedua variabel tersebut belum ada pada konfigurasi Vercel yang diperiksa untuk rilis ini, sehingga halaman menampilkan status koneksi belum aktif.
- Halaman masuk/daftar tidak dimasukkan ke sitemap dan diberi metadata `noindex`.
- Pendaftaran publik ditutup secara default oleh `NEXORA_PUBLIC_REGISTRATION_ENABLED=false`; halaman menampilkan status pra-peluncuran dan BFF menolak POST pendaftaran saat flag belum diaktifkan.
- Pendaftaran hanya boleh dibuka setelah Nexora Cloud, migration v3, database persisten, secrets server, dan OTP WhatsApp benar-benar siap.
- Tidak menambah dependency runtime atau mengubah skema database.

## Yang berubah pada v0.18.0 — Unified Search untuk konten publik

- Menambahkan halaman `/search` sebagai satu pintu pencarian untuk tiga sumber publik: inventaris repository GitHub, post/jurnal/komunitas yang berstatus published, dan rilis Library.
- Menggunakan endpoint yang sudah ada (`/api/github/repositories`, `/api/posts`, dan `/api/releases`) sehingga tidak membuat salinan data atau mengubah skema PostgreSQL.
- Hasil ditampilkan per kelompok sumber dengan tautan langsung ke dossier repository, halaman post, dan detail rilis.
- Pencarian melakukan debounce, membatalkan request lama, menampilkan loading/empty/error parsial, dan tetap memperlihatkan hasil dari sumber lain jika salah satu endpoint gagal.
- Command Search global sekarang meneruskan kata kunci ke `/search?q=...`, bukan hanya katalog repository.
- Konten privat dan post yang belum dipublikasikan tidak dimasukkan karena endpoint post hanya mengembalikan `published = TRUE`, sementara endpoint repository hanya menampilkan visibility public.
- Menambahkan desain responsif untuk hasil pencarian, kategori sumber, loading state, dan empty state.
- Tidak menambahkan dependency runtime dan tidak mengubah skema database.

## Yang berubah pada v0.17.0 — Command Search, responsive navigation, dan SEO signals

- Mengganti navigasi mobile yang sebelumnya menyisakan tautan terpotong dengan menu responsif, deskripsi tautan, penanda halaman aktif, dan akses akun.
- Menambahkan Command Search global dari header, dengan pintasan `Ctrl/⌘ + K` atau tombol `/` ketika fokus tidak berada di kolom teks.
- Menambahkan pencarian halaman dan jalur langsung untuk mencari repository melalui Library.
- Menghubungkan parameter `/library?q=...` ke input pencarian katalog agar pencarian dari Command Search langsung dijalankan.
- Menambahkan structured data Schema.org untuk Organization dan WebSite, termasuk SearchAction ke katalog Library.
- Memperbarui roadmap untuk memisahkan kemampuan yang sudah tersedia dari pencarian lintas-jurnal yang masih memerlukan indeks.
- Menyempurnakan permukaan hero, state fokus keyboard, menu mobile, dialog pencarian, dan kompatibilitas dark/light theme.
- Tidak menambahkan dependency runtime atau mengubah skema database.

## Yang berubah pada v0.16.2 — category restore without cascading state

- Menghapus sinkronisasi kategori via `useEffect` yang memicu aturan ESLint `react-hooks/set-state-in-effect`.
- Memakai `key` berbasis query kategori pada halaman Library agar komponen browser diinisialisasi ulang secara deterministik saat kembali dari dossier.
- Mempertahankan kategori aktif pada URL dan hasil navigasi sebelumnya/berikutnya.
- Tidak mengubah inventaris repository, aset Lumóra, atau skema database.

## Yang berubah pada v0.16.1 — Lumóra product campaign and official brand link

- Menambahkan foto produk Lumóra Lavender yang diperbarui pada `public/images/projects/lumora-lavender-razzaq-ventures.webp`.
- Mengganti foto produk lama pada homepage dengan aset baru berformat WebP untuk pemuatan lebih ringan.
- Menautkan monogram dan label induk Razzaq Ventures ke domain Vercel resmi `https://razzaq-ventures-platform.vercel.app/`, yang ditemukan pada daftar domain production Vercel dan berstatus verified.
- Memisahkan CTA pembelian Lumóra di Shopee dari CTA situs resmi Razzaq Ventures.
- Menambahkan tautan dokumentasi teknis platform yang benar-benar ada, yaitu `docs/ARCHITECTURE.md` pada repository `razzaq-ventures-platform`; tidak membuat URL halaman `/docs` yang belum terbukti tersedia.
- Dokumentasi platform menjelaskan webhook integrasi sebagai scaffold validasi saja; situs showcase tidak mengklaim integrasi WhatsApp production sudah aktif.
- Tidak mengubah skema database atau menambahkan dependency.

## Yang berubah pada v0.15.1 — consistent Library search and category counts

- Pencarian Library kini mencakup nama, metadata GitHub, topics, ringkasan dossier, stack, dan daftar file yang ditinjau.
- Hitungan kategori mengikuti kata kunci pencarian aktif; jumlah hasil pencarian dan jumlah inventaris total dibedakan.
- Filter kategori disinkronkan kembali ketika parameter URL berubah, termasuk navigasi kembali browser.
- Label hasil pencarian menampilkan kata kunci aktif dan jumlah repository yang benar-benar ditemukan.
- Placeholder pencarian diperjelas agar pengguna tahu bahwa nama file dan isi ringkasan dossier juga dapat dicari.
- Tidak mengubah skema database atau menambah dependency.

## Yang berubah pada v0.16.0 — dossier-aware Library search

- Memperluas pencarian Library agar mencakup ringkasan dossier, stack teknologi, catatan batas audit, dan nama file yang tercatat pada snapshot, bukan hanya nama/deskripsi/language/topics repository.
- Memperbaiki pengurutan aktivitas terbaru agar memprioritaskan waktu push terakhir, dengan fallback ke waktu update metadata.
- Menambahkan opsi pengurutan Stars terbanyak dan Fork terbanyak di katalog Library.
- Memperjelas teks jumlah hasil agar sesuai dengan hasil pencarian yang sedang difilter.
- Tidak mengubah skema PostgreSQL atau menambahkan dependency.

## Yang berubah pada v0.15.0 — professional repository dossier canvas

- Merombak halaman `/next?repo=` menjadi dossier satu repository, bukan halaman detail yang diikuti daftar seluruh repository.
- Memecah identitas repository, metrik, ringkasan teknis, profil, klasifikasi, source snapshot, status peninjauan, provenance, dan batas audit ke dalam kartu terpisah yang responsif.
- Menampilkan metadata yang tersedia dari manifest: repository ID, kategori, visibility, branch, ukuran, bahasa, license, stars, forks, tanggal dibuat/diubah/push terakhir, topics, dan status archive.
- Menghubungkan file snapshot dengan Git blob SHA dari dossier jika referensi tersedia; daftar file yang ditinjau dibedakan dari file yang benar-benar tersimpan.
- Menambahkan navigasi kembali ke Library dan tombol sebelumnya/berikutnya yang hanya menelusuri repository publik dalam kategori yang sama.
- Menghapus daftar penuh repository di bagian bawah dossier agar pengguna tidak perlu scroll melewati katalog berulang.
- Menyamakan klasifikasi kategori antara katalog Library, filter kategori, dan navigasi dossier menggunakan satu helper bersama yang juga mempertimbangkan ringkasan dossier.
- Menegaskan batas verifikasi: README atau source snapshot tidak berarti runtime, keamanan, lisensi, dan deployment sudah diaudit.
- Tidak menambahkan dependency atau mengubah skema database.

## Yang berubah pada v0.14.0 — service-first homepage and brand storefront

- Menghapus showcase homepage yang mencampur daftar proyek internal, prototype, bot, dan aplikasi dengan penawaran jasa kepada calon klien.
- Menggantinya dengan kategori layanan interaktif: Website Development, AI & Automation, Digital Product & Commerce, dan Maintenance & Support.
- Kategori Website menampilkan portofolio yang sudah live. Saat ini hanya HERU BALI TOUR yang ditampilkan sebagai satu-satunya contoh website publik; seluruh kartu pratinjau mengarah langsung ke website, bukan ke halaman daftar proyek.
- Kategori layanan lain menampilkan ruang lingkup dan tautan konsultasi WhatsApp; tidak menampilkan contoh proyek yang belum dipublikasikan.
- Menambahkan feature brand LUMÓRA dari Razzaq Ventures dengan visual candle, keterangan Lavender, soy wax, 85 g, dan tautan menuju listing produk Shopee.
- Register proyek teknis tetap tersedia pada halaman /projects; homepage kini lebih berorientasi pada penawaran layanan dan brand produk.
- Tidak ada dependency baru atau perubahan skema PostgreSQL.

## Yang berubah pada v0.13.0 — brand asset completion and adaptive theme

- Mengganti placeholder huruf "RV" pada hero dengan aset monogram Razzaq Ventures berbasis vector yang diturunkan dari artwork monogram brand yang sudah tersedia.
- Menambahkan ikon SVG konsisten pada kartu Workspace Navigator untuk proyek, engineering archive, library, dan jurnal.
- Menambahkan kontrol tema di navigation bar dengan tiga preferensi: Otomatis, Terang, dan Gelap.
- Mode Otomatis menggunakan jam lokal dan zona waktu browser/perangkat pengunjung: terang pukul 06.00–17.59 dan gelap pukul 18.00–05.59. Preferensi manual disimpan di localStorage; mode otomatis diperiksa ulang setiap menit dan saat tab aktif kembali.
- Menambahkan bootstrap tema sebelum interaksi untuk mengurangi kilatan tema yang salah saat halaman dimuat, serta memperbarui warna browser status bar.
- Memperluas token warna dan komponen dark mode pada navigasi, hero, kartu, formulir, library, jurnal, dan footer.
- Tidak menggunakan layanan geolokasi atau mengirim zona waktu pengguna ke server; penghitungan dilakukan di browser berdasarkan waktu lokal perangkat.

## Yang berubah pada v0.12.0 — workspace navigator and platform roadmap

- Menambahkan Workspace Navigator pada homepage sebagai titik masuk terstruktur menuju proyek, engineering archive internal `/next`, Library publik, dan Jurnal Kerja.
- Menambahkan halaman `/roadmap` untuk menjelaskan area peningkatan platform, membedakan fitur yang sudah tersedia, pekerjaan lanjutan, dan prasyarat operasional yang belum terpenuhi.
- Memperjelas hierarki visual homepage dengan kartu navigasi responsif, status hover/focus, dan tautan internal same-tab berbasis Next.js Link.
- Tidak menambahkan dependency runtime atau mengubah skema database/API pada rilis ini.
- Upload media GitHub tetap berstatus menunggu repository media publik dan token scoped; halaman roadmap tidak menyatakan fitur tersebut aktif.
- Status build dan deployment harus diverifikasi melalui hasil Vercel setelah commit ini.

## Penyempurnaan identitas visual dan kesiapan web

- Menambahkan aset vector SVG resmi untuk monogram Arifi Razzaq, wordmark Arifi Razzaq Library, monogram Razzaq Ventures, wordmark Razzaq Ventures, dan social preview.
- Menghubungkan logo monogram ke navigasi utama dan wordmark Razzaq Ventures ke footer.
- Menambahkan Web App Manifest, robots.txt, metadata Open Graph/Twitter, favicon SVG berbasis brand, dan sitemap dinamis untuk halaman publik inti.
- Aset logo disimpan sebagai SVG ringan agar tajam pada layar beresolusi tinggi dan tidak menambah dependency runtime.
- Deployment Production terakhir telah terverifikasi READY pada Vercel; setiap perubahan setelah commit tersebut tetap harus melewati build dan pemeriksaan deployment baru.

## Yang berubah pada v0.11.1 — build repair and storage boundaries

- Memperbaiki TypeScript pada katalog `/next` dengan normalisasi metadata repository yang opsional sebelum filter dan render.
- Mengecualikan `archive/` dari pemeriksaan TypeScript aplikasi. Folder tersebut berisi snapshot sumber/provenance dari repository lain, bukan modul runtime aplikasi; file historis seperti integrasi Neon tidak boleh ikut dikompilasi.
- Menetapkan GitHub sebagai object/media store komunitas: file gambar dan video berada pada repository publik khusus `razzaqinspires/arifi-razzaq-library-media`; PostgreSQL tidak menyimpan binary media.
- PostgreSQL/Supabase tetap dipakai secara terbatas untuk record post, komentar, rating, likes, URL media, dan relasi yang memang memerlukan query terstruktur. Tidak ada Supabase Storage atau tabel binary media.
- Upload media memakai GitHub Contents API dari server, dengan validasi MIME dan signature, ukuran maksimal 3 MB per file, hingga enam lampiran per post, serta token fine-grained yang hanya diberi Contents read/write pada repository media.
- Repository media publik dan `GITHUB_MEDIA_TOKEN` merupakan prasyarat operasional. Jangan menganggap upload publik sudah aktif sampai repository dibuat, token dipasang sebagai Vercel Secret, dan upload uji berhasil.
- Build Vercel sebelumnya sudah membuktikan koneksi Supabase PostgreSQL dan bootstrap skema/seed berhasil; kegagalan terjadi pada type-check, bukan koneksi database.
- Vercel build berikutnya harus memverifikasi kembali TypeScript, lint, Next.js production build, dan deployment Production setelah commit ini.

## Yang berubah pada v0.11.0 — GitHub media storage and lightweight PostgreSQL

- Memperbaiki type-check /next dengan tipe repository eksplisit untuk metadata description, language, dan tanggal pembaruan yang bersifat opsional.
- Menghapus konfigurasi serta skrip provisioning Neon yang tidak lagi digunakan; menghapus dependency Neon yang tidak diperlukan dari lockfile.
- Memperbarui label, script, versi package ke 0.11.0, dan rentang Node.js menjadi >=22.16.0 <27.
- Menambahkan API admin /api/admin/media yang menerima upload terautentikasi, memvalidasi MIME dan signature file, lalu mengunggah file ke GitHub Contents API.
- Menambahkan uploader media ke Creator Studio dan feed komunitas anggota; gambar/video diunggah berurutan, maksimal 3 MB per file dan 6 file per post. Feed anggota menyimpan URL publik sebagai baris di body post dan merender preview media; post dapat berisi teks, media, atau keduanya.
- Menambahkan lampiran media_urls pada post. PostgreSQL hanya menyimpan URL media; byte gambar/video disimpan sebagai file pada repository GitHub publik khusus.
- Menambahkan rendering lampiran gambar dan video pada halaman detail post serta style uploader/gallery.
- Menambahkan dokumentasi konfigurasi repository media dan token. Repository razzaqinspires/arifi-razzaq-library-media dan GITHUB_MEDIA_TOKEN masih harus disiapkan sebelum upload publik dapat dipakai.
- Menambahkan environment GITHUB_MEDIA_REPOSITORY dan GITHUB_MEDIA_BRANCH pada Vercel Production, Preview, dan Development. Token upload tidak disimpan ke source code atau Git.
- Menambahkan GitHub Actions quality workflow untuk menjalankan `npm ci`, ESLint, TypeScript, dan Next.js production build pada setiap push/PR ke `main`; run `46864092462` pada commit `f7efa53` lulus seluruh tahap tersebut.
- Mengecualikan source snapshot `archive/` dari lint aplikasi agar salinan provenance tidak diperlakukan sebagai source aplikasi yang harus dieksekusi.
- Memperbarui README dan panduan database agar PostgreSQL tetap dipakai untuk data ringan terstruktur, bukan penyimpanan binary.

Status QA: source changes sudah dipush ke main; build Vercel untuk commit perubahan ini perlu diperiksa setelah deployment. Upload media end-to-end masih menunggu repository publik dan token scoped.
## Yang berubah pada v0.10.0 — inventory refresh and reproducible sync

- Menyelaraskan inventaris aktif menjadi 100 repository yang dikembalikan oleh koneksi GitHub; satu repository lama tetap disimpan sebagai record historis dan tidak dihitung sebagai repository aktif.
- Menambahkan `scripts/sync-github-repositories.mjs` untuk mengambil inventaris pemilik melalui GitHub REST API, memperbarui metadata dan status historical, serta menghasilkan katalog Markdown.
- Menambahkan opsi `--with-readmes` untuk fetch README repository publik, menyimpan Git blob SHA dan SHA-256, serta melewati konten yang tampak mengandung credential. Repository privat tetap metadata-only.
- Memperjelas status aktif/historis pada halaman internal `/next`, yang tetap menggunakan navigasi satu halaman dan tidak membuka GitHub View atau tab baru.
- Menambahkan `docs/GITHUB_REPOSITORY_CATALOG.md` sebagai katalog proyek berbasis data manifest dan dossier terverifikasi.
- Menyediakan workflow export ZIP melalui GitHub Actions; arsip mengecualikan `.git`, dependency, build output, ZIP lama, dan file `.env` selain `.env.example`.

## Yang berubah pada v0.9.0 — GitHub source archive expansion

- Memperluas register menjadi 101 record repository saat proses ekspansi awal, dengan 100 repository aktif pada refresh terbaru dan satu record historis; 101 dossier terstruktur dan 74 snapshot README tercatat.
- Menambahkan snapshot terpilih dari source code, dokumentasi, contoh konfigurasi non-secret, CLI/API, dan tests untuk VYRO Media pipeline, Ocha Lidya WhatsApp Bot, Claude AI Connector Skill, AION, Lyra-LLM, dan Sentience Engine.
- Menampilkan jumlah dossier, snapshot README, metadata-only, serta provenance file pada halaman internal `/next`. Detail repository tetap dibuka melalui navigasi satu situs; tidak ada tautan GitHub View atau tab baru di halaman dossier.
- Menjaga source archive berbasis file yang benar-benar di-fetch, mencatat Git blob SHA-1, dan mengecualikan credential, private key, environment secret, sesi, serta data runtime.
- Memisahkan snapshot dokumentasi dari audit implementasi penuh. Lint, typecheck, runtime tests, security review menyeluruh, browser QA, dan deployment produksi masih perlu verifikasi terpisah.

## Yang berubah pada v0.6.0

- Menghapus label dan susunan `SELECTED DIGITAL WORKS` yang berulang.
- Memindahkan detail proyek ke `/projects`; halaman utama hanya menampilkan ringkasan.
- Memisahkan `/services`, `/library`, `/journal`, `/community`, `/templates`, dan `/infrastructure` menjadi tab/halaman khusus.
- Menghapus kartu publik Neon Console dan Vercel dari showcase; halaman sistem internal hanya berisi produk yang dikembangkan Razzaq Ventures.
- Menambahkan lima cover landscape berbeda untuk HERU BALI TOUR, WHISKAY-BOT, AISYAH × NEXORA, WHISKAY RPG, dan LUMÓRA.
- Menambahkan fallback gambar landscape berdasarkan kategori untuk post yang belum memiliki cover khusus.
- Memperbarui navigasi, footer, template Tour & Travel, dokumentasi arsitektur, dan aturan visual publikasi.

## Yang berubah pada v0.5.0

- Menjadikan `npm start` sebagai satu perintah startup lokal: memuat environment, memeriksa koneksi PostgreSQL, menerapkan skema idempotent dengan advisory lock, memverifikasi tabel, membuat production build jika belum ada, lalu menjalankan Next.js.
- Menjadikan `npm run dev` memakai bootstrap database yang sama sebelum menjalankan server pengembangan.
- Mengubah `npm run build` agar pada Vercel menjalankan bootstrap PostgreSQL sebelum `next build`; build berhenti jika database tidak tersedia atau skema gagal disiapkan.
- Menambahkan endpoint health check `/api/health` dan perintah diagnostik `npm run db:check`.
- Mengoptimalkan pool PostgreSQL untuk fungsi serverless dengan satu koneksi per warm instance dan menganjurkan pooled connection URI.
- Menambahkan `docs/AUTOMATED_STARTUP.md` untuk membedakan startup aplikasi dari provisioning infrastruktur database.
- Menegaskan bahwa provisioning infrastruktur database adalah langkah terpisah, bukan proses yang dipanggil pada setiap start atau request Vercel.

## Yang berubah pada v0.4.0

- Menambahkan portofolio dan rekam jejak proyek dengan label status yang membedakan website live dari software yang masih dikembangkan.
- Menambahkan konsultasi jasa pengembangan website Razzaq Ventures dengan tautan WhatsApp `+62 831-9390-5842`.
- Menambahkan katalog template Tour & Travel, Company Profile, dan Product Landing. Tiga template HTML/CSS statis dapat dibuka offline dan dilihat melalui `/website-templates/index.html` (katalog), `/website-templates/company-profile/index.html`, dan `/website-templates/product-landing/index.html`.
- Menyimpan source HERU BALI TOUR pada `projects/client-work/heru-bali-tour/` beserta URL publiknya. Source tersebut adalah client work dan tidak otomatis berlisensi untuk penggunaan ulang.
- Mencatat WHISKAY-BOT dan AISYAH × NEXORA sebagai sistem/proyek internal; vendor database dan hosting tetap menjadi detail operasional privat, bukan portofolio.
- Menambahkan `docs/WORKLOG.md`, `docs/PORTFOLIO_AND_SERVICES.md`, `docs/NEON_SETUP.md`, dan `docs/governance/AGENTS.md`.
- Menambahkan panduan setup provider database sebagai langkah infrastruktur terpisah; provisioning tidak dieksekusi otomatis saat build.
- Menyesuaikan `db:setup` agar membaca `.env` dan `.env.local`.

## Yang berubah pada v0.3.0

- Mempertahankan katalog file, halaman detail rilis, download tracking, like, rating, komentar, dan Creator Studio yang sudah ada.
- Menambahkan kategori luas untuk software, bot, web, AI, embedded/robotics/IoT, aplikasi, game modding, open source, tutorial, product development, creative work, dan worklog.
- Menambahkan **Jurnal Kerja** dan **Ruang Komunitas** sebagai jenis konten terpisah dari rilis yang bisa diunduh.
- Menambahkan post publik dengan kategori, tags, cover opsional, URL referensi, pilihan featured, status draft/publikasi, dan halaman detail.
- Menambahkan komentar di setiap post, serta moderasi komentar release dan post dalam Creator Studio.
- Menyediakan starter posts publik untuk memberi konteks awal: dokumentasi website, Razzaq Adzan Engine, eksperimen WhatsApp bot, embedded systems, eksplorasi AI, pengembangan produk, dan topik diskusi komunitas.
- Memperluas SEO metadata, navigasi, responsive UI, dan panduan publikasi.
- Tidak menambahkan dependency runtime baru.

## Struktur konten

| Area | Isi | URL |
|---|---|---|
| Library | Downloadable release, source code, tools, apps, scripts | `/library` |
| Jurnal Kerja | Worklog, riset, proses, pelajaran, eksperimen | `/journal`; detail `/posts/[slug]` |
| Ruang Komunitas | Pertanyaan dan diskusi berbasis post | `/community`; detail `/posts/[slug]` |
| Creator Studio | Kelola release, post, draft, dan komentar | `/admin` |
| Portfolio & layanan | Karya, template website, konsultasi, dan sistem pendukung | `/projects`, `/templates`, `/services`, `/infrastructure` |

### Taksonomi Library

- Software & Coding
- Bot & Automation
- Web Development
- AI & Eksperimen
- Embedded, Robotics & IoT
- Aplikasi & Tools
- Game Modding
- Open Source
- Tutorial & Edukasi
- Product Development
- Creative & Content
- Worklog & Dokumentasi
- Riset & Eksperimen
- Lainnya

Kategori post memiliki cakupan yang serupa, dengan tambahan kategori Catatan Harian dan Diskusi Teknologi. Kategori lama tetap dapat diedit untuk menjaga kompatibilitas data existing.

## Sinkronisasi inventaris GitHub

Gunakan GitHub Personal Access Token dengan akses baca repository; simpan sebagai environment variable lokal dan jangan masukkan ke file yang di-commit. Perintah ini mengambil metadata semua repository milik owner yang terautentikasi dan menghasilkan katalog Markdown:

```bash
export GH_TOKEN="YOUR_GITHUB_TOKEN"
export GITHUB_OWNER="razzaqinspires"
npm run github:sync
```

Untuk fetch README repository publik yang aman menurut pemeriksaan credential sederhana:

```bash
npm run github:sync -- --with-readmes
```

Periksa `git diff` sebelum commit. Repository private hanya dicatat sebagai metadata dan source/README-nya tidak disalin.

## Jalankan lokal

Persyaratan: Node.js 22.16+, npm 10+, dan PostgreSQL 15+.

```bash
# Ekstrak ZIP lalu masuk ke folder proyek
cd arifi-razzaq-library

# Siapkan environment
cp .env.example .env
nvim .env
# .env.local is ignored by Git; keep real credentials only in local/Vercel secrets

# Install dependency
npm install

# Jalankan satu perintah; database disiapkan otomatis sebelum Next.js
npm run dev

# Untuk menjalankan production build lokal, lalu server production:
npm run build
npm start
```

Buka `http://localhost:3000`. Creator Studio berada di `http://localhost:3000/admin`.

Contoh konfigurasi `.env`:

```dotenv
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/arifi_library
ADMIN_PASSWORD=YOUR_LONG_UNIQUE_ADMIN_PASSWORD
SESSION_SECRET=YOUR_RANDOM_SECRET_AT_LEAST_32_CHARACTERS
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Buat session secret menggunakan `openssl rand -base64 48`. Jangan commit file `.env`, password, session secret, API token, atau cookie. Untuk database lokal non-SSL saja, `DATABASE_SSL=false` dapat diaktifkan.

## Workflow publikasi

### Rilis Library

1. Masuk ke `/admin` lalu pilih tab **Library & file**.
2. Isi judul, ringkasan, deskripsi, kategori, versi, dan URL unduhan.
3. Tambahkan video, thumbnail, tags, dan changelog bila tersedia.
4. Pastikan file benar-benar milikmu atau lisensinya memperbolehkan distribusi ulang.
5. Terbitkan lalu periksa halaman detail dan tautan download.

### Jurnal Kerja dan Ruang Komunitas

1. Pilih tab **Jurnal & post**.
2. Pilih jenis **Jurnal Kerja**, **Ruang Komunitas / Diskusi**, atau **Pengumuman**.
3. Isi judul, ringkasan, isi post, kategori, dan tags.
4. Simpan sebagai draft dengan mematikan opsi publikasi, atau langsung publikasikan.
5. Halaman post memiliki ruang komentar. Komentar release dan komentar post dapat dimoderasi pada tab Komentar.

Gunakan Jurnal Kerja untuk proses yang sedang berlangsung maupun hasil yang sudah selesai. Jelaskan statusnya dengan jujur—misalnya *eksperimen*, *prototype*, *dalam pengembangan*, atau *rilis stabil*.

## Lisensi

Setiap item yang diterbitkan ke Library harus memiliki keterangan lisensi atau izin distribusi yang sesuai. Repository website ini belum menetapkan lisensi default; sebelum source website ini dibagikan ulang secara open-source, tentukan dan tambahkan file `LICENSE` yang sesuai. Jangan menganggap semua konten yang tampil di website otomatis berlisensi sama.

## Batas publikasi dan hak cipta

- Jangan masukkan rincian modal atau biaya internal, alamat atau data pribadi, nomor telepon privat, password, session, token, secret, akses server, dan dokumen bisnis internal.
- Jangan membagikan source code milik orang lain, APK/game binary proprietary, aset berbayar, lisensi, atau konten berhak cipta tanpa izin.
- Untuk konten game modding, utamakan patch, konfigurasi, tutorial, source mod, atau tautan sumber resmi yang legal. Jangan mengemas ulang dan mengedarkan file game/aset komersial tanpa hak distribusi.
- Beri kredit dan cantumkan lisensi sesuai ketentuan proyek sumber.
- Hindari klaim berlebihan pada riset eksperimental. Pisahkan hipotesis, pengamatan, hasil uji, dan kesimpulan.
- Post publik dapat dikomentari pembaca. Jangan mengunggah informasi sensitif pada komentar.

## Arsitektur singkat

- Next.js App Router: halaman publik, API routes, dan Creator Studio.
- PostgreSQL: hanya data ringan terstruktur—record `releases`, teks dan metadata `posts`, `media_urls` (array URL publik), komentar, likes, dan ratings. Database tidak menyimpan byte gambar/video.
- Cookie anonim untuk identitas visitor like/rating dan komentar; bukan sistem akun komunitas.
- Admin berbasis password dan HMAC-signed HTTP-only cookie.
- File rilis tetap di-host pada layanan eksternal; aplikasi menyimpan URL dan menghitung redirect download.
- Lampiran komunitas disimpan sebagai file pada repository GitHub publik khusus; PostgreSQL hanya menyimpan URL/metadata media.
- API upload server-side menggunakan `GITHUB_MEDIA_TOKEN`; Creator Studio memerlukan sesi admin dan feed anggota memerlukan sesi member Nexora yang diverifikasi server-side. Keduanya memvalidasi format file dan mengirim file melalui GitHub Contents API.

## Database migration

v0.3.0 memperluas `db/schema.sql` dengan tabel `posts` dan `post_comments`, index, serta starter posts. Tidak ada tabel lama yang dihapus atau kolom rilis yang diubah. Untuk database existing, backup dahulu lalu jalankan:

```bash
npm run db:setup
```

Schema menggunakan `CREATE TABLE IF NOT EXISTS` dan starter posts memakai `ON CONFLICT (slug) DO NOTHING`, sehingga aman dijalankan ulang untuk setup tabel dan konten awal. Tetap lakukan backup sebelum perubahan database di production.

## Struktur file penting

| Path | Fungsi |
|---|---|
| `app/page.tsx` | Homepage overview dan ringkasan proyek |
| `app/posts/[slug]/page.tsx` | Halaman detail post |
| `components/library-browser.tsx` | Katalog rilis dan filter kategori |
| `components/post-browser.tsx` | Feed jurnal/komunitas, pencarian, filter, dan fallback cover kategori |
| `components/post-detail.tsx` | Konten post dan diskusi/komentar |
| `components/admin-dashboard.tsx` | CRUD release/post dan moderasi komentar |
| `app/api/posts/` | API post publik dan komentar |
| `app/api/admin/posts/` | API CRUD post khusus admin |
| `app/api/admin/post-comments/` | API moderasi komentar post |
| `db/schema.sql` | Schema release, post, engagement, dan komentar |
| `lib/content.ts` | Taksonomi kategori dan label jenis post |
| `lib/post-input.ts` | Sanitasi dan validasi input post/media URL |
| `app/api/admin/media/route.ts` | Upload media Creator Studio ke repository GitHub publik |
| `app/api/community/media/route.ts` | Upload media feed anggota dengan verifikasi sesi Nexora |
| `lib/github-media.ts` | Validasi file dan upload bersama melalui GitHub Contents API |
| `components/community-media-uploader.tsx` | UI upload gambar/video post |
| `docs/PUBLICATION_GUIDELINES.md` | Checklist publikasi dan praktik aman |

## Perintah

```bash
npm run dev        # bootstrap DB lalu jalankan server pengembangan
npm run build      # di Vercel: bootstrap DB lalu next build; lokal: next build
npm start          # bootstrap DB, build jika perlu, lalu jalankan server production lokal
npm run db:check   # uji koneksi dan tabel inti
npm run db:setup   # jalankan bootstrap skema secara manual
npm run lint       # ESLint
npm run typecheck  # TypeScript check
npm run github:sync # Sinkronisasi inventaris GitHub
```

Panduan satu-perintah dan alur Vercel: `docs/AUTOMATED_STARTUP.md`. Pada Vercel, platform memakai Build Command dan Node.js Functions; bukan proses `npm start` permanen. Pastikan `DATABASE_URL` production dan preview diatur pada Vercel sebelum deployment.


## Portfolio dan jasa website

Portofolio ringkas ditampilkan pada homepage; rincian proyek, layanan, template, jurnal, komunitas, dan sistem internal tersedia pada halaman khusus. HERU BALI TOUR tercatat sebagai website live yang diberikan oleh pemilik proyek. WHISKAY-BOT dan AISYAH × NEXORA tetap ditandai sebagai proyek pengembangan. Company Profile dan Product Landing adalah starter template, bukan klaim hasil proyek klien.

- Konsultasi website Razzaq Ventures: WhatsApp `+62 831-9390-5842`.
- HERU BALI TOUR live: <https://heru-bali-tour-website.vercel.app/>.
- Open templates: `website-templates/` (HTML/CSS, dapat dibuka offline).
- Source proyek klien: `projects/client-work/heru-bali-tour/` (tidak untuk distribusi ulang tanpa izin klien).

Lihat `docs/PORTFOLIO_AND_SERVICES.md` dan `docs/WORKLOG.md` untuk catatan lengkap.

## Supabase PostgreSQL

Database aktif Arifi Razzaq Library menggunakan Supabase PostgreSQL di region Singapore (`ap-southeast-1`). Detail proyek, skema awal, keamanan RLS, dan langkah konfigurasi koneksi tercatat di `docs/SUPABASE_SETUP.md`. Setelah pooled `DATABASE_URL` dipasang di `.env.local` dan Vercel, `npm start` / `npm run dev` menyiapkan skema sebelum server lokal berjalan, sedangkan setiap Vercel build menyiapkan skema sebelum `next build`. PostgreSQL hanya menampung data katalog, post, komentar, dan metadata/URL; file media binary tidak disimpan di database. Lihat `docs/AUTOMATED_STARTUP.md` dan `docs/GITHUB_MEDIA_STORAGE.md`. Jangan menyimpan database URI, kata sandi, atau API key ke repository.

Dokumentasi `docs/NEON_SETUP.md` dipertahankan sebagai catatan historis; konfigurasi aktif menggunakan Supabase PostgreSQL.

## Status publikasi v0.6.0

Source Library telah diperbarui dan dikemas untuk ditinjau. Pembaruan ini belum dipublikasikan ke deployment website Library: konteks Vercel yang tersedia pada sesi ini tidak menampilkan team/project yang dapat diakses. Jangan menganggap perubahan pada arsip source otomatis sudah tampil di domain produksi.

## Deployment

Deploy di platform yang mendukung Next.js 16 dan PostgreSQL, misalnya Vercel dengan database terkelola. Atur `DATABASE_URL`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL`, `GITHUB_MEDIA_REPOSITORY`, `GITHUB_MEDIA_BRANCH`, dan `GITHUB_MEDIA_TOKEN` pada environment deployment. `GITHUB_MEDIA_TOKEN` harus berupa Fine-grained PAT yang hanya memiliki Contents: Read and write pada repository media publik khusus, disimpan sebagai Vercel Secret. Untuk Supabase, gunakan pooled PostgreSQL URI (Transaction pooler) untuk route Node.js pada deployment serverless. Pada Vercel, `npm run build` menjalankan bootstrap skema otomatis dan membutuhkan `DATABASE_URL` yang valid; secara lokal, `npm start` atau `npm run dev` menjalankan bootstrap sebelum server aktif. Jangan mengandalkan filesystem deployment untuk menyimpan file unduhan atau lampiran komunitas.

## QA status

Pada log build sebelum perbaikan, koneksi Supabase PostgreSQL dan bootstrap skema berhasil; build gagal pada TypeScript check karena tipe metadata `/next` dan import konfigurasi Neon yang tidak digunakan. Kedua sumber kegagalan tersebut sudah diperbaiki pada v0.11.0. Hasil build deployment terbaru serta upload media end-to-end harus diverifikasi terpisah. Lihat `docs/QA_AND_CHANGELOG.md`.

## Public website structure (v0.6.0)

The public site is organized into dedicated destinations instead of repeating all content on the home page:

- `/projects` — detailed project register with individual landscape covers, scope, status, and relevant links.
- `/services` — website and digital development consultation.
- `/library` — public files, source code, scripts, and releases.
- `/journal` — chronological development notes and technical worklog.
- `/community` — discussions, questions, feedback, and collaboration.
- `/templates` — open website starter templates.
- `/infrastructure` — only Razzaq Ventures-owned systems and products; third-party vendor consoles are not presented as portfolio work.

The home page is an overview only. It contains concise project summaries and a route to detailed pages. Every featured project has its own landscape cover in `public/images/projects/`. Posts without an uploaded cover use a category-specific landscape fallback. See `docs/PORTFOLIO_INFORMATION_ARCHITECTURE.md`.


## Nexora Cloud Member System (v0.7.0)

The member area includes `/register`, `/login`, `/profile`, and an authenticated community feed. The Library frontend calls Nexora only through the server-side `/api/nexora/*` BFF. Configure `NEXORA_CLOUD_URL` and `NEXORA_LIBRARY_INTEGRATION_KEY` in the Library deployment. The integration key is server-only.

The paired Nexora Cloud source adds identity, database-backed sessions, OTP challenges, and social posts/comments/likes/shares. The paired Whiskay-Bot source adds the private OTP send webhook. Deploy Nexora and apply its database migration before deploying Library; configure the shared secrets and bot HTTPS webhook first. See `docs/DEPLOYMENT_AND_SECURITY.md` and the Nexora integration guide. Public registration must remain disabled operationally until the live health check reports database/schema readiness and OTP delivery has been tested with an authorized test number.


## v0.7.1 — WHISKAY-BOT Stage 82 record

See `docs/RELEASE-NOTES-v0.7.1.md`, `docs/WORKLOG.md`, and `docs/QA_AND_CHANGELOG.md`. Stage 82 worklog and community discussion are seeded idempotently in `db/schema.sql`; the dedicated landscape cover is `public/images/posts/whiskay-stage82-reliability.svg`.

Stage 82 publication status and migration notes: `docs/STAGE82-PUBLICATION-STATUS.md`.


## v0.8.0 — GitHub engineering archive and /next dossier index

- Added a complete metadata index for 101 repositories (100 from account listing plus one directly confirmed repository) visible to the connected GitHub account.
- Added 20 README-level source dossiers, with stack, fetched file list, limitations and explicit audit boundaries.
- Updated `/next` to read the local repository manifest and dossier data; repository detail navigation remains within the same website route and does not open GitHub View or a new tab.
- Added source snapshots for 20 README files and selected operational scripts from Arifi Razzaq Library, Nexora Cloud and VYRO MEDIA.
- Added Git blob SHA provenance records in `archive/github-source/PROVENANCE.md`.
- Added `docs/GITHUB_REPOSITORY_REGISTER.md` and `docs/REPOSITORY_SOURCE_AUDIT.md`.
- Metadata-only repositories remain clearly marked; no unsupported technical details are invented.
- Secrets, session files, .env values, database URLs, and private runtime data are excluded.

Audit scope and limitations: README review is not a full code/security/runtime/deployment audit. Dependency-backed lint, typecheck, build, browser QA and live deployment must be run separately.


## v0.8.0 deployment status

The GitHub source update is committed, but the Vercel Production build is blocked because the project has no `DATABASE_URL` environment variable. Configure the pooled PostgreSQL/Neon URL in Vercel Project Settings → Environment Variables and redeploy. Do not share the database credential in chat or commit it.

## Yang berubah pada v0.22.0 — Digital Hub directory

- Menambahkan halaman `/hub` sebagai pusat navigasi yang menyatukan 10 area platform: proyek, engineering archive, digital library, jurnal, layanan, komunitas, template, roadmap, pencarian, dan infrastruktur.
- Menambahkan hero editorial, kartu direktori responsif, prinsip platform, serta CTA menuju area inti.
- Menambahkan akses Digital Hub ke Command Search, footer, homepage, sitemap, dan roadmap.
- Tidak menambah dependency runtime, endpoint API, atau skema database.

## v0.23.0 — Git Autonomy & Repository Governance

- Reconciled the owner repository search across two pages: 113 live repositories and eight newly added public README snapshots/dossiers.
- Corrected the stale `ocha-lidya-whatsapp-bot` name/ID mismatch to the verified `ocha-lidya-platform` repository.
- Added a cross-repository observer for metadata, public root-file inventories, tracked-path risk indicators, all-state Issues and Pull Requests (open and closed).
- Added an append-only, deduplicated event journal and machine-readable repository/issue state under `git/` and `data/github/`.
- Added a six-hour GitHub Actions schedule and one automatically maintained governance issue in this Library repository.
- Added local Git pre-commit policy checks and post-commit metadata journaling templates.
- Child repositories remain read-only. The engine never pushes child source, closes child issues, merges PRs, or rewrites Git history.
- Public issue history includes open and closed Issues/Pull Requests; private repository issue details are excluded from the public index.
- Requires the read-only `GH_AUTONOMY_TOKEN` Actions secret for complete owner-wide discovery; without it the workflow fails closed.
- Initial audit flagged operational JSON/JSONL/backup path names in `ocha-lidya-bot` for owner privacy review. Path flags are not proof of secret exposure.
