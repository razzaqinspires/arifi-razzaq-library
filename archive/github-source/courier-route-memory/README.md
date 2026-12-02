# 🚚 Courier Route Memory

**Courier Route Memory** adalah aplikasi sederhana untuk membantu kurir menyimpan, mencari, dan mengingat kembali titik pengantaran yang pernah dikunjungi beserta riwayat paket.

Aplikasi ini dirancang dengan konsep **offline-first**, sehingga data utama tersimpan langsung di browser perangkat.

Tujuan utamanya sederhana:

> **Jangan cuma ingat alamat. Ingat titik, patokan, riwayat, dan pengalaman pengantaran.**

---

## ✨ Fitur

### 📍 Memory Titik

Simpan lokasi yang pernah dikunjungi:

- Nama penerima / nama titik
- Alamat
- Catatan lokasi
- Patokan rumah
- Koordinat GPS
- Jumlah kunjungan
- Waktu pembuatan titik

Contoh catatan:

```text
Masuk gang kedua setelah warung.
Rumah pagar hitam.
Dekat masjid.
Motor jangan dibawa terlalu masuk.
```

---

### 📦 Memory Paket

Setiap paket dapat menyimpan:

Nomor resi

Nama penerima

Nomor HP

Alamat

Catatan

Status paket

Tanggal pengantaran

Hubungan dengan titik tertentu


Status yang tersedia:

Belum diantar
Sudah diantar
Gagal


---

# 🧭 Navigasi

Setiap titik dapat langsung dibuka menggunakan Google Maps.

Jika titik memiliki koordinat GPS:

GPS → Google Maps

Jika belum memiliki GPS:

Alamat → Google Maps


---

### 📍 GPS

Aplikasi dapat mengambil koordinat lokasi menggunakan GPS perangkat.

Contoh:

Latitude  : 3.1234567
Longitude : 98.1234567

Koordinat tersebut disimpan bersama titik.


---

### 🔎 Pencarian

Cari berdasarkan:

Nama penerima

Alamat

Nomor resi

Catatan

Data paket


Contoh:

Budi

atau:

Gang Melati

atau:

JNE12345


---

### 🔢 Statistik

Dashboard menampilkan:

Total Titik
Total Paket
Total Paket Diantar
Total Kunjungan

Contoh:

Titik       247
Paket       1.284
Diantar     1.102
Kunjungan   583


---

### ↺ Riwayat Titik

Setiap titik dapat memiliki beberapa paket.

Contoh:

```text
RUMAH PAK BUDI

Alamat:
Jl. Melati No. 12

Kunjungan:
8 kali

Riwayat Paket:

20-08-2026
JNE123456
Sudah diantar

15-08-2026
SPX987654
Sudah diantar

02-08-2026
JNT555555
Gagal
```
Dengan begitu, satu rumah tidak perlu dianggap sebagai lokasi baru setiap kali ada paket.


---

💾 Backup & Restore

Aplikasi menyediakan backup database.

Backup JSON

Data dapat disimpan sebagai:

courier-route-memory-backup.json

Contoh struktur:

{
  "points": [],
  "packages": []
}

Backup dapat digunakan untuk:

Cadangan data

Pindah perangkat

Restore setelah browser terhapus

Menyimpan arsip



---

### 📊 Export CSV

Data juga dapat diekspor menjadi:

courier-route-memory.csv

CSV dapat dibuka menggunakan:

Microsoft Excel

Google Sheets

LibreOffice Calc

Aplikasi spreadsheet lainnya



---

### 🌓 Dark Mode

Aplikasi memiliki mode:

Light Mode
Dark Mode

Pengaturan tema disimpan di browser.


---

### 📱 Responsive

Interface dirancang agar dapat digunakan pada:

Desktop

Laptop

Tablet

Smartphone


Tampilan otomatis menyesuaikan ukuran layar.


---

### 🏗️ Teknologi

Project ini menggunakan:

HTML
CSS
JavaScript
Node.js
Express
LocalStorage
Geolocation API

Struktur sederhana:

courier-route-memory/
│
├── package.json
│
├── server.js
│
├── README.md
│
└── www/
    │
    ├── index.html
    ├── style.css
    └── app.js


---

### 🚀 Instalasi

Persyaratan

Pastikan sudah memiliki:

Node.js 18+
npm

Cek versi Node.js:

node --version

Contoh:

v20.x.x

Cek npm:

npm --version


---

### 💻 Menjalankan di PC

Masuk ke folder project:

cd courier-route-memory

Install dependency:

npm install

Kemudian jalankan:

npm start

Jika berhasil akan muncul:

====================================
   COURIER ROUTE MEMORY
====================================

PC: http://localhost:3000

Buka browser:

http://localhost:3000


---

### 📱 Mengakses dari HP

Aplikasi juga dapat dibuka dari HP jika PC dan HP berada di jaringan Wi-Fi yang sama.

Misalnya IP PC:

192.168.1.10

Port:

3000

Maka buka dari HP:

http://192.168.1.10:3000

> Pastikan firewall PC mengizinkan koneksi pada port 3000.




---

### 📍 Permission GPS

Untuk menggunakan fitur GPS, browser harus mendapatkan izin lokasi.

Ketika menekan:

📍 Ambil Lokasi

browser akan meminta permission.

Pilih:

Allow / Izinkan

GPS kemudian akan digunakan untuk mendapatkan:

Latitude
Longitude


---

### 🔐 Privasi Data

Versi saat ini menggunakan:

LocalStorage

Data utama disimpan pada browser perangkat.

Aplikasi tidak membutuhkan database online untuk fungsi dasar.

Artinya:

Data → Browser → Perangkat

bukan:

Data → Server → Internet

Namun karena menggunakan LocalStorage, backup tetap sangat disarankan.


---

### ⚠️ Keterbatasan Versi 1.0

Versi pertama masih memiliki beberapa keterbatasan.

Belum tersedia:

Database SQLite

Login pengguna

Sinkronisasi antar perangkat

Cloud backup otomatis

Scan barcode

OCR alamat

Peta internal

Deteksi otomatis lokasi terdekat

Pencocokan alamat cerdas

Import paket dari sistem ekspedisi

Notifikasi

Multi-user

Backend database


Versi ini merupakan fondasi awal.


---

### 🛣️ Roadmap

Version 1.0

Status:

✅ Basic Point Memory
✅ Package Memory
✅ GPS
✅ Google Maps Navigation
✅ Search
✅ Package Status
✅ Visit Counter
✅ History
✅ JSON Backup
✅ JSON Restore
✅ CSV Export
✅ Dark Mode
✅ Responsive UI


---

### 🚀 Version 2.0

Target pengembangan:

⬜ SQLite Database
⬜ PWA
⬜ Installable Android Web App
⬜ Offline Cache
⬜ Advanced Search
⬜ Fuzzy Address Search
⬜ Better GPS Management
⬜ Location Radius Detection


---

### 🧠 Version 3.0 — Smart Courier Memory

Konsep utama:

> "Pernah ke sini?"



Ketika kurir berada di suatu lokasi, aplikasi dapat membandingkan GPS saat ini dengan titik yang pernah disimpan.

Contoh:

📍 Kamu berada sekitar 38 meter
dari titik yang pernah dikunjungi.

Rumah:
Budi Santoso

Terakhir diantar:
12 Agustus 2026

Total kunjungan:
7 kali

Catatan:
Pagar hitam.
Masuk gang kedua.


---

### 🤖 Version 4.0 — Intelligent Courier Assistant

Fitur yang direncanakan:

Smart Address Matching

Jika alamat baru:

Jl Melati No 12

dan database memiliki:

Jalan Melati Nomor 12

aplikasi tetap dapat mengenalinya sebagai lokasi yang sama.


---

### Smart Point Recognition

Aplikasi dapat menggabungkan:

GPS
+
Alamat
+
Nama penerima
+
Nomor HP
+
Riwayat paket

untuk menentukan apakah sebuah paket kemungkinan besar berasal dari titik lama.


---

### Delivery Intelligence

Contoh informasi:

PENERIMA INI PERNAH DIKUNJUNGI 11 KALI

Waktu paling sering berhasil:
17:00 - 19:00

Catatan:
Penerima sering tidak berada di rumah
pada siang hari.


---

### 🗺️ Future Map

Versi mendatang dapat memiliki peta internal:

🟢
        Titik A

   🟢                 🔵
 Titik B            Titik C

             📍
           Kamu

                    🟢
                  Titik D

Dengan informasi:

Titik yang pernah dikunjungi

Titik yang belum pernah dikunjungi

Paket pending

Paket gagal

Lokasi saat ini



---

### 📦 Future Package Import

Target berikutnya adalah memungkinkan kurir memasukkan banyak paket sekaligus.

Contoh CSV:

resi,nama,alamat,telepon
JNT001,Budi,Jl Melati 12,0812345678
JNT002,Andi,Jl Mawar 8,0812345679
JNT003,Siti,Jl Kenanga 4,0812345680

Kemudian aplikasi otomatis memasukkannya ke database.


---

### 📱 Future Android

Project ini dapat dikembangkan menjadi aplikasi Android menggunakan:

PWA

atau kemudian:

Capacitor

sehingga nantinya dapat menjadi aplikasi Android dengan fitur seperti:

Courier Route Memory

yang dapat di-install langsung pada smartphone.


---

### 🧩 Arsitektur Masa Depan

Jika project berkembang, struktur dapat berubah menjadi:

Courier Route Memory
│
├── Frontend
│   ├── Dashboard
│   ├── Map
│   ├── Packages
│   ├── Locations
│   └── History
│
├── Backend
│   ├── API
│   ├── Authentication
│   └── Sync
│
├── Database
│   ├── Users
│   ├── Locations
│   ├── Packages
│   ├── Visits
│   └── Routes
│
└── Intelligence
    ├── Address Matching
    ├── Location Matching
    └── Delivery Prediction


---

### 🔒 Keamanan

Untuk versi production, sistem perlu menambahkan:

Authentication
Authorization
Encrypted database
HTTPS
Secure API
Rate limiting
Input validation
Backup encryption

Jangan menyimpan data sensitif pelanggan secara sembarangan.


---

### ⚡ Filosofi Project

Courier Route Memory bukan sekadar aplikasi pencatat alamat.

Konsepnya adalah membangun:

> External Memory untuk seorang kurir.



Kurir setiap hari melewati banyak:

jalan
gang
rumah
komplek
toko
kantor
kos
apartemen

Masalahnya, otak manusia tidak dirancang untuk mengingat ribuan titik dengan sempurna.

Aplikasi ini mengambil sebagian beban tersebut.

Kurir
   ↓
Kunjungan
   ↓
GPS + Alamat + Catatan
   ↓
Courier Route Memory
   ↓
Riwayat
   ↓
Pengantaran berikutnya lebih cepat


---

### 📌 Contoh Penggunaan

Pertama kali

Kurir datang ke:

Jl. Mawar No. 12

Kemudian menyimpan:

Nama:
Budi

Patokan:
Pagar hitam

GPS:
3.1234567, 98.1234567


---

Dua minggu kemudian

Ada paket baru dengan alamat yang sama.

Kurir membuka aplikasi dan mencari:

Budi

Aplikasi menemukan:

📍 Rumah Budi

12 kunjungan

Terakhir:
18 Agustus 2026

Catatan:
Pagar hitam.
Masuk gang kedua.

🧭 Navigasi

Kurir tidak perlu mengingat dari nol.


---

### 🎯 Target Akhir

Visi jangka panjang project ini adalah menjadi:

> Personal Delivery Memory System



yang mampu membantu kurir mengetahui:

📍 Di mana saya pernah berada?

📦 Paket apa yang pernah saya antar?

🏠 Rumah ini pernah saya datangi?

🧭 Jalur mana yang paling mudah?

📝 Apa patokan lokasi ini?

⏱️ Kapan biasanya penerima ada?

🔄 Berapa kali saya pernah ke sini?

🤖 Apakah paket ini sebenarnya menuju
   lokasi yang sudah saya kenal?


---

### 📄 License

Project ini dibuat untuk penggunaan pribadi dan pengembangan lebih lanjut.

Lisensi dapat ditentukan kemudian apabila project dipublikasikan secara open-source.


---

### 👤 Developer

Arifi Razzaq

Project:

Courier Route Memory

Status:

🚧 Active Development


---

### ⭐ Future Vision

Courier Route Memory
        ↓
Smart Courier Memory
        ↓
Intelligent Delivery Assistant
        ↓
Personal Delivery Intelligence

Build once. Remember every delivery.