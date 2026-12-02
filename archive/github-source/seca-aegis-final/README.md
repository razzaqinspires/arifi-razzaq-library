# AEGIS v3.1 - Autonomous Evolutionary Group Intelligence System

*Sebuah prototipe untuk ekosistem digital otonom yang dirancang untuk skalabilitas, ketahanan, dan kecerdasan modular.*

---

## Filosofi Desain

AEGIS bukanlah sekadar bot WhatsApp. Ia dirancang sebagai organisme digital dengan komponen-komponen terspesialisasi:
- **Overmind (`cluster.js`):** Otak utama yang mengawasi seluruh ekosistem, memastikan semua bagian berfungsi, dan mengelola siklus hidup.
- **Gateway (`gateway/module.js`):** Satu-satunya organ sensorik dan motorik. Ia merasakan dunia luar (menerima pesan) dan berbicara (mengirim pesan).
- **Processor (`processor/module.js`):** Otak pemroses murni yang *headless*. Ia menerima sinyal dari Gateway, berpikir (mengeksekusi plugin), dan mengirimkan niat untuk bertindak.
- **Redis:** Sistem peredaran darah dan saraf pusat, mengalirkan informasi (tugas) dari indera ke otak dan dari otak ke organ motorik.

---

## Fitur Superior

- **Arsitektur Kluster Self-Healing:** Memanfaatkan semua inti CPU dan secara otomatis melahirkan kembali setiap proses pekerja (`Drone`) yang gugur.
- **Spesialisasi Peran Drone:** Memisahkan tugas `Gateway` (I/O) dan `Processor` (CPU-bound) untuk stabilitas dan performa maksimal.
- **Antrian Tugas Fault-Tolerant:** Menggunakan pola `BRPOPLPUSH` di Redis dan proses `Janitor` untuk memastikan tidak ada satu pun perintah yang hilang, bahkan jika `Processor` *crash*.
- **Neuroplastisitas (Hot-Reload):** `Overmind` secara otomatis mendeteksi perubahan pada kode sumber dan meregenerasi semua `Drone` tanpa perlu me-restart proses utama.
- **Otoritas Siklus Hidup Absolut:** Proses `start` yang sepenuhnya otomatis, membersihkan *port* yang bentrok dan membangkitkan *database* eksternal. Proses `shutdown` yang anggun dan anti-macet.
- **Arsitektur Plugin Dinamis:** Perilaku dan perintah bot tidak di-*hardcode*, melainkan dimuat secara dinamis dari folder `/plugins`, memungkinkan ekspansi tanpa batas.
- **Memori Sosial:** `Gateway` secara aktif memetakan dan menyimpan metadata grup serta perubahan partisipan.

---

## Prasyarat

- **Node.js v18+**
- **Redis Server** (terinstal dan berjalan)

---

## Protokol Instalasi & Eksekusi

1.  **Kloning & Instalasi:**
    ```bash
    # Kloning repositori (jika ada) atau salin semua file
    npm install
    ```

2.  **Konfigurasi:**
    Salin file `config.example.json` (yang akan kita buat) menjadi `config.json`.
    ```bash
    cp config.example.json config.json
    ```
    Buka `config.json` dan isi semua nilainya, terutama `ownerJIDs`.

3.  **Kelahiran:**
    Jalankan perintah kehidupan. Sistem akan melakukan pembersihan, membangkitkan Redis, dan memulai AEGIS.
    ```bash
    npm start
    ```

4.  **Login:**
    Pada eksekusi pertama, pindai QR code yang muncul di terminal menggunakan aplikasi WhatsApp Anda.

---

## Leksikon Perintah Awal

- **`!ping`**: Mengecek latensi dan status responsif sistem.
- **`!myjid`**: Menampilkan JID Anda.
- **`!status`**: (Khusus Owner) Menampilkan status ringkas dari Drone yang merespons.