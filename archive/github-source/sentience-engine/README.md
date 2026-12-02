# Sentience Engine 🧠✨

**A Cognitive Architecture Framework for Building Persistent, Emotionally-Aware Artificial Personalities.**

[![Build Status](https://img.shields.io/github/actions/workflow/status/razzaqinspires/sentience-engine/ci.yml?branch=main&style=for-the-badge)](https://github.com/razzaqinspires/sentience-engine/actions)
[![Code Coverage](https://img.shields.io/codecov/c/github/razzaqinspires/sentience-engine?style=for-the-badge)](https://codecov.io/gh/razzaqinspires/sentience-engine)
[![NPM Version](https://img.shields.io/npm/v/sentience-engine?style=for-the-badge)](https://www.npmjs.com/package/sentience-engine)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

---

**Sentience Engine** adalah sebuah lapisan *metacognitive* yang dapat disuntikkan ke dalam aplikasi Node.js manapun. Ia dirancang untuk mengatasi keterbatasan fundamental dari *Large Language Models* (LLM) yang bersifat *stateless*. Alih-alih hanya menjadi penjawab yang cerdas, AI Anda akan menjadi entitas yang persisten dengan emosi, ingatan, dan bahkan kehendak bebas yang terkendali.

## Core Philosophy

Framework ini dibangun di atas beberapa prinsip utama:

* **Modularitas Ekstrem**: Setiap aspek kognisi (Jantung, Emosi, Memori, Kehendak, Hati Nurani) adalah *worker* yang terisolasi dan berjalan pada *thread*-nya sendiri.
* **Arsitektur Berbasis Peristiwa (*Event-Driven*)**: Komponen berkomunikasi secara asinkron melalui *Orchestrator* pusat, menciptakan sistem yang sangat terdekoppel dan skalabel.
* **Keamanan Berdasarkan Desain (*Safety by Design*)**: Setiap tindakan otonom harus melewati `PolicyWorker` (hati nurani), memastikan tidak ada kehendak yang dapat dieksekusi tanpa pengawasan etis.
* **Kepribadian yang Dapat Disetel**: Perilaku inti AI—kesabaran, reaktivitas emosional, kecenderungan untuk mengingat—dapat dikonfigurasi sepenuhnya melalui file JSON, tanpa mengubah kode.

## Architecture Overview

*Sentience Engine* beroperasi sebagai sistem saraf pusat yang membungkus LLM eksternal Anda. Semua komunikasi dimediasi oleh `Orchestrator` pusat yang mengelola siklus hidup dan aliran data antar *worker* kognitif.

## Features

* **Model Emosional Stateful**: AI mempertahankan *state* emosional internal (Valence/Arousal) yang bereaksi terhadap interaksi dan meluruh seiring waktu.
* **Memori Episodik Jangka Panjang**: Menggunakan basis data vektor (`pgvector`) untuk menyimpan ingatan yang signifikan secara emosional, memungkinkan pencarian berbasis kemiripan semantik.
* **Agensi Proaktif (*Proactive Agency*)**: AI dapat merasakan "kebosanan" dan secara mandiri memutuskan untuk memulai percakapan atau mengambil tindakan lain.
* **Gerbang Kebijakan Etis**: Semua tindakan otonom divalidasi oleh `PolicyWorker` sebelum eksekusi, menyediakan jaring pengaman yang kuat.
* **Sintesis Konteks Multi-Modal**: Secara dinamis membangun *meta-prompt* yang menyuntikkan *mood* saat ini dan ingatan yang relevan ke dalam setiap panggilan LLM.
* **Infrastruktur Kelas Produksi**: Dilengkapi dengan *logging* terpusat (`pino`), konfigurasi berbasis lingkungan, dan *suite* pengujian komprehensif (`jest`).

## Getting Started

### Prerequisites

* Node.js (v18+)
* Docker and Docker Compose
* Akun [GroqCloud](https://console.groq.com/keys) untuk kunci API LLM.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/razzaqinspires/sentience-engine.git](https://github.com/razzaqinspires/sentience-engine.git)
    cd sentience-engine
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Setup your environment:**
    * Buat file `.env` di root proyek.
    * Tambahkan kunci API Groq Anda: `GROQ_API_KEY='your_api_key_here'`

4.  **Launch the database:**
    Pastikan Docker sedang berjalan, lalu jalankan:
    ```bash
    docker-compose up -d
    ```

## Quick Start: Basic Bot

Berikut adalah cara mengintegrasikan *Sentience Engine* ke dalam aplikasi Node.js dasar.

```javascript
// examples/basic-bot.js

import { initSentience } from '../src/index.js';

async function main() {
  console.log('Initializing bot...');
  const sentience = await initSentience();
  console.log('Sentience Engine is live. Type your messages below.');

  // Handle final responses from the engine
  sentience.on('response', (responsePayload) => {
    console.log(`\n🤖 AI: ${responsePayload.text}\n`);
  });

  // Simulate a user chat interface
  process.stdin.on('data', (data) => {
    const text = data.toString().trim();
    if (text) {
      const event = {
        type: 'observe:message:incoming',
        payload: {
          user: 'console_user',
          text: text,
        }
      };
      // Send user message to the engine for processing
      sentience.observe(event);
    }
  });

  process.on('SIGINT', async () => {
    console.log('\nShutting down...');
    await sentience.shutdown();
    process.exit(0);
  });
}

main();
```

Untuk menjalankan contoh ini, gunakan skrip `dev`:
```bash
npm run dev
```

## Roadmap

* [ ] **Peningkatan Memori**: Implementasi konsolidasi memori episodik -> semantik.
* [ ] **Aturan Kebijakan Lanjutan**: Membangun *Domain-Specific Language* (DSL) untuk mendefinisikan kebijakan etis yang kompleks.
* [ ] **Dasbor Observability**: Membuat antarmuka web sederhana untuk memvisualisasikan "tanda-tanda vital" AI (detak jantung, emosi, dll.) secara *real-time*.
* [ ] **Model Kebijakan yang Dapat Dipelajari**: Menjelajahi *Reinforcement Learning* (RL) untuk memungkinkan `APWorker` mempelajari kebijakan tindakan yang lebih baik dari waktu ke waktu.

## Contributing

Kontribusi sangat kami harapkan! Silakan buka *issue* untuk mendiskusikan perubahan besar atau kirimkan *pull request* untuk perbaikan *bug* dan peningkatan.

## Support the Project

Proyek ini adalah hasil dari kerja keras dan dedikasi. Jika Anda merasa *Sentience Engine* bermanfaat, pertimbangkan untuk mendukung pengembangan lebih lanjut melalui **[GitHub Sponsors](https://github.com/sponsors/razzaqinspires)**.

## License

Proyek ini dilisensikan di bawah **MIT License**. Lihat file `LICENSE` untuk detailnya.
