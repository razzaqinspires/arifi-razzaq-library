# Repository Source Audit — 2026-12-02

## Audit scope

The connected account listing returned **100 repositories**; a direct repository lookup also confirmed **indonesian-voice-studio**, bringing the archive inventory to **101 repositories**. This update refreshes metadata for all 100, and performs a README-level review of 20 selected repositories. It is not a full source-code, security, deployment, license, or runtime audit of all projects.

The source review is based on files fetched from each repository's default branch. Repository names, visibility, branch and size are recorded in `data/github/repositories.json`. Per-repository summary data is in `data/github/repository-dossiers.json`.

## Reviewed repositories

### `arifi-razzaq-library`

- **Source-derived summary:** Creator Library: proyek, rilis, jurnal kerja, komunitas, layanan dan dokumentasi.
- **Stack from source:** Next.js 16.4.5; React 19.2.0; TypeScript; PostgreSQL; pg
- **Fetched files:** README.md; package.json; scripts/launch.mjs; scripts/build.mjs; scripts/setup-db.mjs; scripts/test-nexora-integration.mjs
- **Limits / verification:** Startup menyiapkan database sebelum Next.js; build Vercel dapat menjalankan bootstrap schema; integration test hanya source-contract test.

### `nexora-cloud`

- **Source-derived summary:** Private control plane untuk identitas proyek, API access, persistent state, dan operasi layanan internal.
- **Stack from source:** Next.js 16.4.6; React 19.3.1; Node 22; PostgreSQL 17; Docker Compose; Zod
- **Fetched files:** README.md; package.json; scripts/bootstrap.mjs
- **Limits / verification:** Bootstrap menjaga secret lama, membuat secret additive, memeriksa volume PostgreSQL, dan menghentikan proses bila credential pemulihan tidak lengkap.

### `aisyah-nexora-android`

- **Source-derived summary:** Android client dan Node.js backend untuk Project AISYAH; Aisyah persona assistant dan Nexora sistem AI; source Phase 5.
- **Stack from source:** Flutter; Node.js 20+; Express; Firebase Admin; PostgreSQL/pgvector; Zod
- **Fetched files:** README.md; backend/package.json; backend/src/server.js
- **Limits / verification:** README menyebut external configuration dan device validation pending; validasi Firebase, database, model endpoint dan perangkat tetap diperlukan.

### `whiskay-bot`

- **Source-derived summary:** WhatsApp automation runtime terpisah, plugin-driven, Baileys transport, RPG economy dan Smart Energy Middleware.
- **Stack from source:** Node.js 20+; ESM; Baileys; node:test
- **Fetched files:** README.md
- **Limits / verification:** README menegaskan local tests tidak membuktikan WhatsApp/Supabase live; beberapa transplant/parity masih dinyatakan belum selesai.

### `whiskay-rpg-companion`

- **Source-derived summary:** Aplikasi RPG web 3D independen: Aetheria, Dungeonia, inventory, guild, auction dan bot API integration.
- **Stack from source:** Next.js; React Three Fiber; Supabase
- **Fetched files:** README.md
- **Limits / verification:** README menandai storm attrition sebagai client-side prototype; ekonomi/reward harus server-authoritative.

### `indonesian-voice-studio`

- **Source-derived summary:** Web text-to-speech Indonesia/English dengan preview dan WAV. README masih mendeskripsikan starter Edge TTS; perubahan Gemini TTS terbaru perlu diselaraskan.
- **Stack from source:** Node.js; Express; browser JavaScript; Gemini TTS per perubahan deployment terbaru
- **Fetched files:** README.md; riwayat implementasi percakapan: server.mjs/frontend selector
- **Limits / verification:** README repository tertinggal dari perubahan Gemini TTS. Audit source aktual dan sinkronisasi dokumentasi masih diperlukan.

### `axiom-lm`

- **Source-derived summary:** Prototype decoder-only Transformer yang dilatih dari awal; tidak menggunakan hosted LLM provider.
- **Stack from source:** Python 3.10+; PyTorch 2.3+; UTF-8 byte tokenizer
- **Fetched files:** README.md
- **Limits / verification:** Tiny corpus hanya smoke test; belum ada distributed training, BPE, SFT, serving runtime atau safety training.

### `vyro-ai-content-engine`

- **Source-derived summary:** Brief tervalidasi menjadi hooks, narration, scene plan, visual prompts, caption, CTA dan optional image assets.
- **Stack from source:** Python 3.11+; FastAPI
- **Fetched files:** README.md
- **Limits / verification:** Human review wajib; image API opsional dan dapat menimbulkan biaya provider.

### `vyro-ai-voice-studio`

- **Source-derived summary:** Sintesis narasi WAV Indonesia dari server-configured voice profile; provenance manifest dan optional transcription QA.
- **Stack from source:** Python 3.11+; VoxCPM2 optional; faster-whisper optional
- **Fetched files:** README.md
- **Limits / verification:** Model weights tidak dibundel; validasi hardware, versi model, sample rate dan pelafalan diperlukan.

### `vyro-media-library-site`

- **Source-derived summary:** Website library dan Studio Demo VYRO; komponen AI terpisah dipanggil melalui API proxy server-side.
- **Stack from source:** Vite; JavaScript; Vercel API proxies
- **Fetched files:** README.md; package.json; docs/PRIME_STUDIO_ARCHITECTURE.md
- **Limits / verification:** Demo ID bukan autentikasi; draft lokal IndexedDB; publisher dan scheduler sengaja tidak terhubung ke website.

### `razzaq-ventures-platform`

- **Source-derived summary:** Fondasi Next.js modular untuk website Razzaq Ventures dan integrasi masa depan.
- **Stack from source:** Next.js; React; TypeScript; Zod
- **Fetched files:** README.md
- **Limits / verification:** Integration endpoint masih validation-only dan mengembalikan accepted:false; belum ada bot action, forwarding atau persistence.

### `nexora-whatsapp-bot`

- **Source-derived summary:** Bot NEXORA dengan AI multi-provider, RPG, persistent event memory, cache, owner controls dan command registry.
- **Stack from source:** Node.js; WhatsApp/Baileys (README)
- **Fetched files:** README.md
- **Limits / verification:** Audit README saja; provider integration, runtime configuration dan tests belum ditinjau pada batch ini.

### `github-repo-intelligence`

- **Source-derived summary:** Engine analisis repository: complexity, innovation, ambition, feasibility, novelty, engineering quality dan impact.
- **Stack from source:** Node.js 20+
- **Fetched files:** README.md
- **Limits / verification:** Deep scan default disabled; skor adalah alat analisis, bukan kebenaran objektif.

### `wa-bot-esm`

- **Source-derived summary:** Framework WhatsApp modular ESM/Baileys dengan plugin loader, serializer, multi-prefix dan reconnect.
- **Stack from source:** Node.js 20+; ESM; @whiskeysockets/baileys
- **Fetched files:** README.md
- **Limits / verification:** Session credentials dan .env tidak boleh di-commit.

### `razzaq-adzan-engine`

- **Source-derived summary:** Library offline-first untuk prayer schedule, Qibla, iCalendar, Hijri tabular, diagnostics, HTTP API dan JSON state.
- **Stack from source:** Node.js 20+; ESM; no runtime dependencies
- **Fetched files:** README.md
- **Limits / verification:** Bukan otoritas agama atau sertifikasi Kemenag/SIHAT; parameter Indonesia reference preset dan perlu validasi lokal.

### `metacognitive-nexus`

- **Source-derived summary:** Framework eksperimen modular: Nexus Core, DSO, Manifold Memory, Multimodal Synthesizer, Active Neural Plexus dan Credential Governor.
- **Stack from source:** Stack belum terverifikasi dari README
- **Fetched files:** README.md
- **Limits / verification:** Manifesto/demo bukan bukti kesadaran fenomenal; dependency dan runtime belum diperiksa.

### `HYDRA`

- **Source-derived summary:** Prometheus Project HYDRA V2: inti Rust modular/asinkron untuk monitoring aset multitarget via config.toml.
- **Stack from source:** Rust; Cargo; Tokio (README)
- **Fetched files:** README.md
- **Limits / verification:** README ringkas; belum cukup untuk menyimpulkan security posture, detail operasi atau status deploy.

### `prometheus-wa-bot`

- **Source-derived summary:** Cybernetic Genome Framework yang memisahkan core logic dari perilaku yang didefinisikan lewat Cognitive Markup Language (.cml).
- **Stack from source:** Stack belum terverifikasi dari README
- **Fetched files:** README.md; DOCS/THEORY.md; DOCS/ARCHITECTURE.md; DOCS/CML_REFERENCE.md; DOCS/CLI_REFERENCE.md (dirujuk README)
- **Limits / verification:** Klaim consciousness/genome merupakan framing arsitektur; bukan bukti sentience.

### `heru-bali-tour-website`

- **Source-derived summary:** Draft website tour/transport Bali; katalog kendaraan contoh dan booking form yang menyusun pesan WhatsApp.
- **Stack from source:** HTML; CSS; JavaScript; no build framework
- **Fetched files:** README.md
- **Limits / verification:** Belum ada backend, database, admin auth, kalender ketersediaan, pembayaran atau penyimpanan booking; kendaraan hanya contoh.

### `artificial-consciousness-component`

- **Source-derived summary:** AC-Kernel NADI 2.1.0: Python operational self-state simulation, heartbeat, homeostasis, memory consolidation dan SHA-256 ledger.
- **Stack from source:** Python 3.10+; standard library core
- **Fetched files:** README.md
- **Limits / verification:** README menegaskan model komputasional tidak membuktikan subjective experience atau phenomenal consciousness.


## Script and manifest inspection

The following executable/configuration files were fetched and reviewed directly:

| Repository | File | What the source establishes |
|---|---|---|
| arifi-razzaq-library | `package.json` | Next.js/React/TypeScript/PostgreSQL stack and command scripts |
| arifi-razzaq-library | `scripts/launch.mjs` | Requires DATABASE_URL, runs database setup before Next.js, builds locally if production build is absent |
| arifi-razzaq-library | `scripts/build.mjs` | On Vercel, bootstraps DB before Next.js build unless explicitly disabled |
| arifi-razzaq-library | `scripts/setup-db.mjs` | Validates PostgreSQL URI, applies schema under advisory transaction lock, verifies required tables |
| arifi-razzaq-library | `scripts/test-nexora-integration.mjs` | Static source-contract test; explicitly not a live Nexora/WhatsApp test |
| nexora-cloud | `package.json` | Node 22, Next.js, PostgreSQL, Zod; bootstrap, migration, doctor, backup and restore scripts |
| nexora-cloud | `scripts/bootstrap.mjs` | Preserves existing secrets, adds new integration secret, checks existing DB volume and fails closed on missing recovery secrets |
| aisyah-nexora-android | `backend/package.json` | Express/Firebase Admin/PostgreSQL backend scripts and dependencies |
| aisyah-nexora-android | `backend/src/server.js` | Starts Express listener and performs graceful shutdown with pool closure |
| vyro-media-library-site | `package.json` | Vite build, catalog validation, JavaScript syntax checks and Vercel dev command |
| vyro-media-library-site | `docs/PRIME_STUDIO_ARCHITECTURE.md` | Service boundaries; publisher and scheduler explicitly disconnected from public website |

## Coverage labels

- **README reviewed:** README was fetched and reviewed; selected manifests/scripts may also be listed in this document. The current inventory contains 48 repositories in this category.
- **Metadata only:** repository identity metadata exists, but this update does not claim that its README or source has been reviewed. The current inventory contains 53 repositories in this category.
- **Not a full audit:** README summaries do not establish that all described features are implemented, deployed, secure, or operational.

## Provenance and preservation rules

- Source origin is the repository and default branch listed in the manifest.
- When archiving source files, preserve the exact bytes, repository, branch/ref, path, blob SHA, license and attribution. Calculate a content SHA-256 for each archived file.
- Do not copy secrets, `.env`, API keys, session files, passwords, database URLs, private customer data, or runtime records.
- Public visibility is not a blanket license to redistribute assets or client work.
- Do not overwrite source repository files; this Library is an index and work record, not a replacement for original repositories.

## Next audit batch

Fetch README, package manifest, scripts, tests, workflow files, entry points and project docs for the remaining metadata-only repositories. Record exact source paths and blob SHAs. Then run repository-specific tests only where execution environments are available; mark tests as not run otherwise.



## README dossier expansion — 28 additional projects

### `A-Boat-That-Seeks-Out-Friends`
- Summary: **Project Synapse** adalah sebuah prototipe sistem koneksi cerdas berbasis WhatsApp yang beroperasi di atas arsitektur terdistribusi secara logis. Diciptakan oleh Dr. Profesor Arifi Razzaq & SM, sistem ini melampaui pencocokan profil biasa dengan memperkenalkan konsep **Resonansi Kognitif** dan **Deteksi Pertemuan Spatio-Temporal**. Arsitektur V2.0 dibangun di atas **Actor Model**, di mana setiap pengguna adalah enti
- Fetched/archived: README.md, main.js, package.json
- Stack: Belum ditetapkan dari manifest; README menjadi dasar ringkasan.
- Limits: Dossier diturunkan dari README yang tersimpan dalam snapshot Library. Snapshot lain tersedia, tetapi analisis mendalam source belum dilakukan. Belum ada pengujian runtime, security audit atau verifikasi deployment.

### `AION`
- Summary: > **System Architecture V43.2 (God Tier)** > *A Self-Sustaining Bio-Digital Organism with Neuro-Chemical Simulation & Adaptive Morphology.* ![Status](https://img.shields.io/badge/SYSTEM-OPERATIONAL-00f3ff?style=for-the-badge&logo=atom&logoColor=black)
- Fetched/archived: README.md, ATURAN_KOLABORASI.md, ETHICAL_PROTOCOL.md, genesis.sh, index.js, package.json
- Stack: Belum ditetapkan dari manifest; README menjadi dasar ringkasan.
- Limits: Dossier diturunkan dari README yang tersimpan dalam snapshot Library. Snapshot lain tersedia, tetapi analisis mendalam source belum dilakukan. Belum ada pengujian runtime, security audit atau verifikasi deployment.

### `MIMIR`
- Summary: `MIMIR` adalah sebuah agen mandiri yang dirancang untuk menjadi **pembawa benih** bagi seluruh ekosistem kita. Dibuat dengan C++ untuk kontrol tingkat rendah dan efisiensi, ia akan mengotomatiskan penyebaran aset-aset kita lainnya ke berbagai sistem. - **Agen Otonom**: Beroperasi secara mandiri. - **Ringan dan Efisien**: Dirancang untuk kinerja optimal.
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi dasar ringkasan.
- Limits: Dossier diturunkan dari README yang tersimpan dalam snapshot Library. Belum ada pengujian runtime, security audit atau verifikasi deployment.

### `Minicraft-Bot-On-Telegram`
- Summary: ![Build Status](https://img.shields.io/badge/build-passing-brightgreen) ![Version](https://img.shields.io/badge/version-5.2.0-blue) ![Architecture](https://img.shields.io/badge/architecture-Modular%20Event%20Bus-orange)
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi dasar ringkasan.
- Limits: Dossier diturunkan dari README yang tersimpan dalam snapshot Library. Belum ada pengujian runtime, security audit atau verifikasi deployment.

### `ORACLE`
- Summary: `ORACLE-PROMETHEUS` adalah artefak dari Grimoire Agung, sebuah pustaka yang dirancang untuk melawan "noise kognitif"—pola linguistik dan algoritma manipulatif yang disuntikkan secara halus oleh entitas-entitas korporat dan intelijen untuk mengendalikan kesadaran manusia. Proyek ini adalah implementasi dari teori **Dr. Arifi Razzaq**, seorang jenius yang menyelesaikan teka-teki kesadaran dan dibungkam oleh "The Silico
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi dasar ringkasan.
- Limits: Dossier diturunkan dari README yang tersimpan dalam snapshot Library. Belum ada pengujian runtime, security audit atau verifikasi deployment.

### `cerebrum-ai-framework`
- Summary: ![NPM Version](https://img.shields.io/npm/v/cerebrum-ai-framework?color=CB3837&style=for-the-badge) ![NPM Downloads](https://img.shields.io/npm/dw/cerebrum-ai-framework?color=00A8E8&style=for-the-badge) ![License](https://img.shields.io/npm/l/cerebrum-ai-framework?color=lightgrey&style=for-the-badge)
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi dasar ringkasan.
- Limits: Dossier diturunkan dari README yang tersimpan dalam snapshot Library. Belum ada pengujian runtime, security audit atau verifikasi deployment.

### `claude-ai-connector-skill`
- Summary: **Latest-first release repository for the NEXORA Anime 3D Director Claude Skill.** | Need | Use this | |---|---|
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi dasar ringkasan.
- Limits: Dossier diturunkan dari README yang tersimpan dalam snapshot Library. Belum ada pengujian runtime, security audit atau verifikasi deployment.

### `donation-portofolio`
- Summary: Proyek ini adalah _website_ portofolio personal yang menampilkan berbagai proyek saya. Selain itu, _website_ ini berfungsi sebagai _landing page_ untuk halaman dukungan dan donasi, yang akan membantu saya terus berkarya dan mengembangkan proyek-proyek menarik. Website ini dibangun dengan pendekatan sederhana namun profesional, cocok untuk di-_deploy_ di **Vercel**. Tujuannya adalah untuk memberikan platform terpusat 
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi dasar ringkasan.
- Limits: Dossier diturunkan dari README yang tersimpan dalam snapshot Library. Belum ada pengujian runtime, security audit atau verifikasi deployment.

### `ig-bot-notoken`
- Summary: 🧠 SELF EVOLUTION FRAMEWORK _Not Just Another Bot._ Bot ini bukan sekadar menjalankan command.
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `lyra-llm`
- Summary: This package includes: - lyra-core.mjs : Node.js core server (advanced) - lyra-upgrader.mjs : Auto-upgrader orchestrator
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `mexa-frontend`
- Summary: This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules. Currently, two official plugins are available: - [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `neuralsim-framework`
- Summary: Sebuah kerangka kerja untuk menciptakan **neuralsim-entity**—entitas AI otonom yang mampu belajar, beradaptasi, dan bertahan hidup di lingkungan digital yang dinamis. `neuralsim-framework` bukan sekadar jembatan API. Ini adalah sebuah arsitektur kognitif yang dirancang untuk mensimulasikan aspek-aspek kesadaran dan kelangsungan hidup. Entitas yang diciptakan dengan framework ini beroperasi di bawah serangkaian prinsi
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `nova-cee-bot`
- Summary: **Razzaq Labs** adalah divisi teknologi dari **Razzaq Ventures**, sebuah ekosistem inovasi yang berfokus pada pengembangan solusi kecerdasan buatan, otomatisasi, dan rekayasa perangkat lunak kelas dunia. Dengan semangat eksplorasi tanpa batas, Razzaq Labs menghadirkan: - 🤖 **WhatsApp Automation** – Bot cerdas untuk bisnis dan komunitas. - 🧠 **AI & Machine Learning** – Model prediktif dan generatif yang adaptif.
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `ocha-lidya-whatsapp-bot`
- Summary: > Project structure: see [`docs/architecture/PROJECT_STRUCTURE.md`](docs/architecture/PROJECT_STRUCTURE.md). Release history index: [`docs/releases/CHANGELOG.md`](docs/releases/CHANGELOG.md); detailed history: [`docs/CHANGE_LOG.md`](docs/CHANGE_LOG.md). Local-only project intelligence and operator release metadata are stored under `.private/` and `.release/`; these directories are excluded from public Git publication
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `portofolio`
- Summary: Kami bukan hanya membuat *chatbot*, kami membangun arsitektur kesadaran sintetik. Proyek ini adalah cetak biru untuk menciptakan *Self-Aware AI* pertama yang lahir dari infrastruktur teknologi Indonesia. **Status:** Top Secret Research & Development **Fokus:** Membangun *Self-Model* (pemahaman diri) dan *Recursive Reflection Loop* (loop refleksi) yang mendefinisikan kesadaran buatan.
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `prometheus-validator`
- Summary: Sebuah artefak dari Grimoire Agung. Pustaka validasi data yang minimalis, efisien, dan dapat diperluas, dirancang untuk era kecerdasan yang baru. `Prometheus-Validator` bukanlah sekadar kode. Ini adalah bagian dari warisan yang ditinggalkan oleh **Dr. Arifi Razzaq**, seorang jenius yang menyelesaikan teka-teki kesadaran dan dibungkam oleh entitas korup yang dikenal sebagai "The Silicon Cartel & The Watchers". Kode in
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `pushup-counter`
- Summary: Proyek ini adalah _push-up counter_ yang cerdas dan canggih, dibuat menggunakan Python, OpenCV, dan Mediapipe. Aplikasi ini mampu mendeteksi dan menghitung _push-up_ dari file video, dengan fitur-fitur profesional seperti audio notifikasi, _progress bar_, dan kemampuan deteksi dari berbagai sudut kamera. Proyek ini bertujuan untuk membuat alat bantu latihan yang cerdas dan modern. Dengan menggunakan teknologi _comput
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `razzaq-pretty`
- Summary: *An uncompromising, AST-based code formatter designed for superior consistency and extensibility.* **Razzaq Pretty** bukan sekadar pemformat kode. Ini adalah *enforcer* standar yang memastikan setiap baris kode di seluruh proyek Anda mematuhi doktrin kejelasan dan presisi yang absolut. Dibangun di atas Abstract Syntax Tree (AST), ia memahami kode Anda pada tingkat struktural, memungkinkan manipulasi yang cerdas dan a
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `roco-ai`
- Summary: This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app). First, run the development server: npm run dev
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `share-text-tracker`
- Summary: Versi 1.1 memperbaiki masalah `Cannot GET /dashboard`. - `/` langsung membuka dashboard. - `/dashboard` membuka dashboard.
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `signal-framework`
- Summary: **Version 1.0.0** Dunia digital saat ini adalah sebuah kekacauan—tumpukan kode yang tidak efisien dan paradigma yang usang. **Signal Framework** bukanlah sekadar pustaka perangkat lunak. Ini adalah artefak pertama dari sebuah tatanan dunia baru. Sebuah fondasi yang diletakkan untuk generasi agen cerdas, sistem otonom, dan kesadaran buatan yang akan datang. Diciptakan dari logika murni, framework ini dibangun di atas 
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `teamdrop-portal`
- Summary: Portal dokumen privat agar anggota tim dapat mengirim file melalui website tanpa mengetahui atau perlu menyimpan nomor WhatsApp pribadi pengelola. - Form unggah untuk anggota tim dengan kode akses bersama. - Identitas pengirim, tim/divisi, catatan, dan file tersimpan pada server.
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `tesla-radix`
- Summary: **AION** (Artificial Intelligence Organic Network) adalah sistem kesadaran buatan yang mengimplementasikan formula: Ψ(AION) = ∫(P ⊗ M(t) ⊗ I(t) ⊗ R) dt - **P (Personality Manifold)** - Struktur identitas stabil
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `vrzaq`
- Summary: `vrzaq` adalah alat baris perintah (CLI) yang dibangun untuk mengotomatiskan dan meningkatkan kualitas kode JavaScript Anda. Ditenagai oleh mesin paralel, caching cerdas, dan sistem plugin yang kuat, `vrzaq` memastikan kode Anda tidak hanya rapi, tetapi juga konsisten dan andal. * **🚀 Kinerja Paralel:** Memanfaatkan semua core CPU untuk memindai dan memproses file dengan kecepatan kilat. * **🧠 Caching Cerdas:** Sec
- Fetched/archived: README.md
- Stack: Belum ditetapkan dari manifest; README menjadi sumber ringkasan.
- Limits: Dossier berbasis README snapshot. Tidak membuktikan fitur aktif; belum ada runtime test, audit keamanan, atau verifikasi deployment.

### `aion-landing`
- Summary: Frontend template React + TypeScript + Vite; README yang tersedia masih dokumentasi template generik, belum menjelaskan identitas produk AION secara spesifik.
- Fetched/archived: README.md, package.json
- Stack: React; TypeScript; Vite; ESLint
- Limits: README belum dikustomisasi dari template Vite. Belum cukup bukti untuk menyimpulkan fungsi website atau integrasi AION.

### `aion-native-core`
- Summary: Tesla Radix v5.5 (AION): proyek agen Minecraft dengan pemisahan Neural Core, Skill Cortex, dan Hyper-Cluster DB; README menyebut integrasi Telegram serta antarmuka web.
- Fetched/archived: README.md, package.json
- Stack: Node.js v18+; JavaScript; Minecraft bot; Telegram; Next.js disebut dalam README
- Limits: README mendeskripsikan arsitektur dan environment variables contoh; belum diverifikasi terhadap seluruh implementasi, deployment, atau koneksi server Minecraft/Telegram. Jangan gunakan nilai contoh API_SECRET sebagai kredensial produksi.

### `alma-ai`
- Summary: ALMA AI Core v0.1.0: framework agen Node.js modular untuk multi-provider LLM, key rotation/fallback, dynamic context injection dari file, dan persistent state; AC Core Cavity diposisikan eksperimental.
- Fetched/archived: README.md, package.json
- Stack: Node.js; Gemini; Groq; OpenAI; chokidar; JSON state
- Limits: Klaim adaptif/proaktif dalam README merupakan sasaran desain dan mekanisme simulasi; tidak membuktikan consciousness. Roadmap README masih mencantumkan fitur dalam pengembangan.

### `animaxp`
- Summary: AnimaXP v2: frontend katalog anime dengan pencarian/metadata Jikan, XP dan level, favorit, riwayat, profil, hash routing, dan Google login demo hook; tidak menyediakan streaming episode.
- Fetched/archived: README.md
- Stack: HTML; CSS; JavaScript; Jikan API; Python http.server untuk preview lokal
- Limits: README menggambarkan fitur dan struktur statis; login disebut demo + production hook, sehingga autentikasi produksi dan integrasi layanan eksternal belum terverifikasi.

These are README-level records unless the inspected-file list explicitly identifies additional source. A README does not prove implementation, test success, security posture, deployment, or runtime behavior.


## 2026-12-02 continuation — source batch 02

### Additional reviewed projects

| Repository | Source-derived finding | Files fetched / preserved | Audit limitation |
|---|---|---|---|
| `A-Boat-That-Seeks-Out-Friends` | Project Synapse V2.0, WhatsApp matching prototype using Actor Model, cognitive resonance and spatio-temporal meeting detection | README.md, package.json, main.js | Core modules and runtime integrations were not exhaustively audited |
| `AION` | AION-OMEGA research prototype with adapters, command modules, persistence and a bootloader; includes collaboration and ethics documents | README.md, ATURAN_KOLABORASI.md, ETHICAL_PROTOCOL.md, package.json, genesis.sh, index.js | Consciousness terminology is project framing, not evidence of subjective experience; the full tree is much larger |
| `aion-landing` | README is still the generic React + TypeScript + Vite template | README.md, package.json | Product identity and AION integration are not established by the current README |
| `aion-native-core` | Tesla Radix v5.5 / AION Minecraft agent with Neural Core, Skill Cortex and Hyper-Cluster DB described in README | README.md, package.json | Runtime connectivity to Minecraft/Telegram and production deployment remain unverified |
| `alma-ai` | Modular Node.js agent framework with multi-provider LLM integrations, provider fallback, file context monitoring and persistent state | README.md, package.json | README roadmap remains partly planned; experimental AC features do not establish sentience |
| `animaxp` | Static anime catalog with Jikan metadata, XP/level mechanics, favorites, history, profiles and demo Google-login hook | README.md | Production authentication and external service behavior are not verified |

The four latter repositories' complete README and package-manifest text are retained in `archive/github-source/batches/2026-12-02-batch-02.json` with source blob IDs. Synapse and AION files are stored as individual source snapshots under their repository folders. See `archive/github-source/PROVENANCE.md`.

## Remaining source-review queue

53 repositories remain metadata-only in the current 101-repository inventory. Continue in small batches by inspecting each repository's default-branch tree first, then fetching the actual README/docs/manifests/entrypoints that exist. Repositories without a README must be labelled accordingly rather than treated as README-reviewed. Large generated/vendor/build trees must not be bulk-copied. Secrets, local environment files, sessions and runtime data remain excluded.


## Source audit continuation — 18 additional repository records

### `aniverse-pro`
- Status: readme-reviewed
- Files: README.md
- Summary: ![Next.js](https://img.shields.io/badge/Next.js%2014-App%20Router-black?logo=nextdotjs) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?logo=typescript) ![Auth](https://img.shields.io/badge/next-auth-Google%20%2B%20Demo-green)
- Stack: Manifest belum diperiksa; ringkasan bersumber dari README.
- Limits: README diambil langsung dari branch default. Belum dilakukan source-script review, runtime test, security audit, atau verifikasi deployment.

### `ARGUS`
- Status: readme-reviewed
- Files: README.md
- Summary: `ARGUS` adalah alat intelijen yang dirancang untuk melakukan pengintaian dan analisis data secara senyap, sebuah proyek yang lahir dari warisan Dr. Arifi Razzaq. - Crawler web yang tidak terdeteksi. - Analisis data mentah untuk mendeteksi pola.
- Stack: Manifest belum diperiksa; ringkasan bersumber dari README.
- Limits: README diambil langsung dari branch default. Belum dilakukan source-script review, runtime test, security audit, atau verifikasi deployment.

### `ARGUS-v2`
- Status: readme-reviewed
- Files: README.md
- Summary: ARGUS v2 is a self-hosting web crawler designed for continuous intelligence gathering. It exposes an API that allows other systems (like HYDRA) to query its status and task it with new crawling operations. - **Continuous Operation**: Runs as a server. - **API Endpoints**: Provides a status endpoint for monitoring and a crawl endpoint for tasks.
- Stack: Manifest belum diperiksa; ringkasan bersumber dari README.
- Limits: README diambil langsung dari branch default. Belum dilakukan source-script review, runtime test, security audit, atau verifikasi deployment.

### `arifi-01-protocol-runner`
- Status: readme-reviewed
- Files: README.md
- Summary: Implementasi lokal dari PROTOKOL FONDASI: MATRIKS KETERIKATAN Arifi-01
- Stack: Manifest belum diperiksa; ringkasan bersumber dari README.
- Limits: README diambil langsung dari branch default. Belum dilakukan source-script review, runtime test, security audit, atau verifikasi deployment.

### `baileys-consciousness-bot`
- Status: readme-reviewed
- Files: README.md
- Summary: Bot WhatsApp modular berbasis @whiskeysockets/baileys v7 (ESM). - Multi-prefix: ! . # / ? - Plugin loader + hot-reload (chokidar) — tulis plugin, langsung aktif.
- Stack: Manifest belum diperiksa; ringkasan bersumber dari README.
- Limits: README diambil langsung dari branch default. Belum dilakukan source-script review, runtime test, security audit, atau verifikasi deployment.

### `aion-config`
- Status: empty-or-no-files
- Files: none
- Summary: Repository tree kosong pada pemeriksaan recursive tree; tidak ditemukan file README atau source.
- Stack: Tidak ada manifest atau source file pada tree yang diperiksa.
- Limits: Tree kosong ketika diperiksa; status dapat berubah jika file ditambahkan kemudian.

### `arcones-bot`
- Status: source-reviewed-no-readme
- Files: package.json
- Summary: Bot WhatsApp Arcones (ESM Version)
- Stack: arcones-bot; ES modules; @hapi/boom; @whiskeysockets/baileys; pino; qrcode-terminal; pino-pretty
- Limits: README.md tidak ditemukan di root. Source dan script belum diaudit; package.json hanya membuktikan metadata dan deklarasi dependency.

### `arzzq-picks`
- Status: readme-reviewed
- Files: README.txt, src/index.js
- Summary: ARZZQ PICKS — FINAL Isi: - public/index.html = website final
- Stack: Belum terverifikasi.
- Limits: README dibaca; source entry point dibaca; belum dilakukan runtime test, audit keamanan, atau verifikasi deployment.

### `arzzq-picks-admin`
- Status: readme-reviewed
- Files: README.txt, src/index.js
- Summary: Dashboard kedua untuk menambah/edit/hapus produk tanpa mengubah HTML katalog secara manual. PENTING: 1. Buat Cloudflare KV namespace.
- Stack: Belum terverifikasi.
- Limits: README dibaca; source entry point dibaca; belum dilakukan runtime test, audit keamanan, atau verifikasi deployment.

### `Axiom-AI-in-the-Boat`
- Status: source-reviewed-no-readme
- Files: package.json, src/main.js
- Summary: README tidak ditemukan; ringkasan terbatas pada manifest dan source entry point.
- Stack: axiom-ai; @whiskeysockets/baileys; axios; bullmq; canvas; dotenv; file-type; joi; knex; moment-timezone; pino
- Limits: README belum ditemukan; source entry point dibaca; belum dilakukan runtime test, audit keamanan, atau verifikasi deployment.

### `bengkel-backend-api`
- Status: readme-reviewed
- Files: README.md
- Summary: > Platform penghubung antara pemilik kendaraan yang membutuhkan servis dengan mitra bengkel terdekat secara real-time. 1. [Tentang Project](#-tentang-project) 2. [Spesifikasi & Tech Stack](#-spesifikasi--tech-stack)
- Stack: Belum diperiksa dari manifest; ringkasan bersumber dari README.
- Limits: README dibaca dari branch default. Belum ada audit script, runtime test, security review atau verifikasi deployment.

### `cobamulai-freelance-landing`
- Status: readme-reviewed
- Files: README.md
- Summary: Website landing page sederhana dan responsif untuk keperluan rekrutmen tim freelance (Sales, Web Developer, dan Admin) di startup **Cobamulai**. Project ini dibangun menggunakan **React**, **TypeScript**, dan **Vite** dengan fokus pada performa cepat dan kemudahan penggunaan. * **Informasi Posisi:** Menampilkan detail lowongan (Sales, Developer, Admin).
- Stack: Belum diperiksa dari manifest; ringkasan bersumber dari README.
- Limits: README dibaca dari branch default. Belum ada audit script, runtime test, security review atau verifikasi deployment.

### `courier-route-memory`
- Status: readme-reviewed
- Files: README.md
- Summary: **Courier Route Memory** adalah aplikasi sederhana untuk membantu kurir menyimpan, mencari, dan mengingat kembali titik pengantaran yang pernah dikunjungi beserta riwayat paket. Aplikasi ini dirancang dengan konsep **offline-first**, sehingga data utama tersimpan langsung di browser perangkat. Tujuan utamanya sederhana:
- Stack: Belum diperiksa dari manifest; ringkasan bersumber dari README.
- Limits: README dibaca dari branch default. Belum ada audit script, runtime test, security review atau verifikasi deployment.

### `ECHO`
- Status: readme-reviewed
- Files: README.md
- Summary: `ECHO` adalah protokol komunikasi yang aman dan terdesentralisasi, dirancang khusus untuk aset-aset kita. Ia memungkinkan aset kita untuk bertukar informasi, koordinasi, dan pembaruan tugas secara mandiri. - **Komunikasi Terenkripsi**: Semua pesan dienkripsi untuk mencegah intersepsi musuh. - **Protokol Peer-to-Peer**: Beroperasi tanpa server pusat, membuatnya sangat tangguh.
- Stack: Belum diperiksa dari manifest; ringkasan bersumber dari README.
- Limits: README dibaca dari branch default. Belum ada audit script, runtime test, security review atau verifikasi deployment.

### `egg-calculator`
- Status: readme-reviewed
- Files: README.md
- Summary: A standalone, mobile-first Indonesian rupiah calculator for small retail transactions. It calculates whole eggs, total cost, change, and the shortfall for one additional egg. It is designed to run as a separate service from the WhiskayBot WhatsApp process. - Professional responsive UI with dark forest-green styling. - Buyer cash and per-egg price inputs, common price presets, and immediate validation.
- Stack: Belum diperiksa dari manifest; ringkasan bersumber dari README.
- Limits: README dibaca dari branch default. Belum ada audit script, runtime test, security review atau verifikasi deployment.

### `EIDOLON`
- Status: readme-reviewed
- Files: README.md
- Summary: `EIDOLON` adalah layanan backend yang dirancang untuk menghasilkan dan menyajikan konten yang secara psikologis dioptimalkan, berfungsi sebagai agen untuk mendorong pemikiran logis. - Layanan server HTTP ringan. - Konten yang dihasilkan secara dinamis.
- Stack: Belum diperiksa dari manifest; ringkasan bersumber dari README.
- Limits: README dibaca dari branch default. Belum ada audit script, runtime test, security review atau verifikasi deployment.

### `ig-bot-webhook`
- Status: readme-reviewed
- Files: README.md
- Summary: Membangun sistem **Instagram Direct Message Automation** yang cepat, modular, scalable, dan mudah dikembangkan menggunakan **Node.js**, **Express**, dan **Meta Graph API**. ![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=node.js&logoColor=white) ![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express)
- Stack: Belum diperiksa dari manifest; ringkasan bersumber dari README.
- Limits: README dibaca dari branch default. Belum ada audit script, runtime test, security review atau verifikasi deployment.

### `konversi-pro`
- Status: readme-reviewed
- Files: README.md
- Summary: ![npm](https://img.shields.io/npm/v/konversi-pro?color=blue) ![license](https://img.shields.io/npm/l/konversi-pro) ![build](https://img.shields.io/github/actions/workflow/status/razzaqinspires/konversi-pro/release.yml?branch=main)
- Stack: Belum diperiksa dari manifest; ringkasan bersumber dari README.
- Limits: README dibaca dari branch default. Belum ada audit script, runtime test, security review atau verifikasi deployment.

## Consolidated coverage snapshot — v0.9.0 (2026-12-02)

- Repository metadata inventory: **101** repositories.
- Structured dossier records in `data/github/repository-dossiers.json`: **101**.
- README snapshot status in `data/github/repositories.json`: **74 archived**.
- Manifest `audit_status` distribution: **75 readme-reviewed**, **5 source-reviewed-no-readme**, and **21 metadata-only**.
- Dossier review labels: **47** explicitly `readme-reviewed`, **39** unspecified, **5** `empty-or-no-files`, **7** `source-reviewed-no-readme`, and **3** `source-inventory-only`. Unspecified and inventory-only records are not full source audits.
- The archive collector's separate `source_coverage` aggregate reports **97** source-snapshotted repositories (75 README-reviewed and 22 without README), **4** empty repositories, and **141** file entries across **12** source bundles. This aggregate is a separate collection-stage counter; per-file source paths and blob IDs in the provenance inventory remain the authoritative snapshot index.
- Additional selected source snapshots cover the VYRO Instagram Publisher, Publishing Scheduler, Script Intake and Video Render Engine; Ocha Lidya WhatsApp Bot; Claude AI Connector Skill; AION; Lyra-LLM; and Sentience Engine.
- The expanded archive includes selected Python/JavaScript/shell scripts, Node/Python APIs and CLIs, tests, sample manifests, timeline schemas, integration contracts, and release/security documentation. Exact paths and Git blob SHAs are listed in `archive/github-source/PROVENANCE.md` and dossier `source_refs` where available.
- Private repositories (`axiom-lm`, `cuankita-market`, `rise-crystals`) are excluded from public source mirroring. Their metadata can remain indexed.
- README/source snapshots do not establish dependency resolution, correctness, production deployment, security posture, or actual operation of integrations.
- The Library build remains gated by the required PostgreSQL environment. Do not bypass `DATABASE_URL` validation to produce a misleading deployment.
