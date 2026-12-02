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

- **README reviewed:** README was fetched and reviewed; selected manifests/scripts may also be listed in this document.
- **Metadata only:** repository identity metadata exists, but this update does not claim that its README or source has been reviewed.
- **Not a full audit:** README summaries do not establish that all described features are implemented, deployed, secure, or operational.

## Provenance and preservation rules

- Source origin is the repository and default branch listed in the manifest.
- When archiving source files, preserve the exact bytes, repository, branch/ref, path, blob SHA, license and attribution. Calculate a content SHA-256 for each archived file.
- Do not copy secrets, `.env`, API keys, session files, passwords, database URLs, private customer data, or runtime records.
- Public visibility is not a blanket license to redistribute assets or client work.
- Do not overwrite source repository files; this Library is an index and work record, not a replacement for original repositories.

## Next audit batch

Fetch README, package manifest, scripts, tests, workflow files, entry points and project docs for the remaining metadata-only repositories. Record exact source paths and blob SHAs. Then run repository-specific tests only where execution environments are available; mark tests as not run otherwise.
