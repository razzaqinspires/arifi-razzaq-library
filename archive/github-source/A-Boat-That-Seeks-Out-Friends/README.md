# Project Synapse V2.0 (Synapse Fabric)

**Project Synapse** adalah sebuah prototipe sistem koneksi cerdas berbasis WhatsApp yang beroperasi di atas arsitektur terdistribusi secara logis. Diciptakan oleh Dr. Profesor Arifi Razzaq & SM, sistem ini melampaui pencocokan profil biasa dengan memperkenalkan konsep **Resonansi Kognitif** dan **Deteksi Pertemuan Spatio-Temporal**.

Arsitektur V2.0 dibangun di atas **Actor Model**, di mana setiap pengguna adalah entitas otonom yang berkomunikasi melalui sebuah **Event Mesh**, menciptakan fondasi untuk sistem "multiverse" yang tangguh dan dapat diskalakan.

---

## Fitur Utama

-   **Onboarding Interaktif & Cerdas:** Alur perkenalan multibahasa dengan pemahaman bahasa alami (NLU) untuk input yang fleksibel dan bantuan AI untuk pertanyaan kreatif.
-   **Vektorisasi Kognitif:** Analisis psikolinguistik untuk menghasilkan "Vektor Kognitif" yang unik bagi setiap pengguna.
-   **Arsitektur Actor Model (V2.0):** Setiap pengguna adalah proses yang terisolasi dan *stateful*, meningkatkan ketahanan dan skalabilitas sistem secara masif.
-   **Komunikasi Berbasis Event (EventMesh):** Komunikasi antar-Aktor yang terdekopling, memungkinkan sistem yang fleksibel dan mudah diperluas.
-   **Pelacakan Spatio-Temporal (GeoIndex):** Kemampuan "Pokémon Go" untuk mendeteksi dan mencatat ketika dua pengguna berpapasan di dunia nyata.
-   **Sinkronisasi State Siap-Distribusi (CRDT):** Fondasi untuk sinkronisasi data tanpa konflik di lingkungan multi-worker atau multi-server di masa depan.
-   **Mode Prefix Dinamis:** Kontrol penuh bagi developer untuk mengubah cara perintah dipanggil (`!`, `.`, `#`, atau tanpa prefix).

---

## Daftar Perintah

-   `!menu`: Menampilkan menu perintah ini.
-   `!help`: Menampilkan panduan dan cara penggunaan bot.
-   `!profil`: Menampilkan profil dan hasil analisis Vektor Kognitif Anda.
-   `!cari`: Mencari pengguna baru yang cocok berdasarkan resonansi kognitif.
-   `!hubung [JID]`: Mengirim permintaan koneksi anonim ke pengguna.
-   `!terima [ID]`: Menerima permintaan koneksi yang masuk.
-   `!tolak [ID]`: Menolak permintaan koneksi yang masuk.
-   `!putus`: Mengakhiri sesi obrolan yang sedang aktif.
-   `!lokasi <latitude> <longitude>`: Memperbarui lokasi Anda untuk fitur pertemuan *spatio-temporal*. (Contoh: `!lokasi 3.595 98.672`)
-   `!pertemuan`: Menampilkan log pertemuan Anda dengan pengguna lain.

---

## Instalasi & Penggunaan

1.  **Prasyarat:** Node.js (v18 atau lebih baru).
2.  **Instalasi Dependensi:**
    ```bash
    npm install
    ```
3.  **Konfigurasi:** Edit file `config.js` dan tambahkan nomor WhatsApp Anda sebagai *owner* untuk mengakses perintah khusus developer.
4.  **Menjalankan Bot:**
    -   **Mode QR Code:**
        ```bash
        npm start
        ```
    -   **Mode Pairing Code:**
        ```bash
        node main.js --pairing-code
        ```
5.  Pindai QR code atau masukkan pairing code menggunakan aplikasi WhatsApp di ponsel Anda.

---