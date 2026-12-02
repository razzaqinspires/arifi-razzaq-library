# 🧭 ATURAN KOLABORASI PROYEK AION

> **Internal Collaboration Protocol**  
> Dokumen ini menetapkan aturan wajib dalam kolaborasi proyek **AION**  
> untuk menjaga **stabilitas sistem, integritas arsitektur, dan disiplin engineering**.

---

## 🔑 Prinsip Umum

- AION adalah sistem **sensitif terhadap perubahan**
- Setiap perubahan kecil dapat berdampak besar pada keseluruhan arsitektur
- Disiplin kolaborasi adalah bagian dari **desain sistem**, bukan formalitas

Dengan berkontribusi pada proyek ini, setiap anggota dianggap **memahami dan menyetujui** aturan di bawah.

---

## 1️⃣ Selalu `git pull` Sebelum Kerja

Sebelum melakukan **perubahan apa pun**, setiap kontributor **WAJIB** menjalankan:

```bash
git pull origin main
```

### Alasan:
- Menghindari bekerja di versi kode yang sudah usang
- Mencegah konflik yang tidak perlu
- Menjaga sinkronisasi antar anggota tim

### Konsekuensi jika dilanggar:
- Push ditolak oleh remote
- Konflik besar saat merge
- Potensi kerusakan logika sistem

> *Jangan membangun di atas pondasi yang tidak sinkron.*

---

## 2️⃣ Dilarang Edit File CORE Tanpa Branch

### Apa yang dimaksud File CORE?
File yang mempengaruhi sistem utama AION, seperti:
- Core logic
- Engine
- Brain / Saraf
- Konfigurasi sistem utama

File CORE **TIDAK BOLEH** diedit langsung di branch `main`.

### Alur yang BENAR:
```bash
git checkout -b fitur-nama-branch
# lakukan perubahan
git push origin fitur-nama-branch
# buat Pull Request (PR)
```

### Tujuan aturan ini:
- Melindungi branch utama (`main`)
- Memudahkan rollback jika terjadi kegagalan
- Memastikan setiap perubahan melalui proses review

> *Main branch adalah jantung sistem, bukan area eksperimen.*

---

## 3️⃣ Update Manual via GitHub WAJIB Pull Request

### Yang dimaksud update manual:
- Edit file langsung melalui GitHub (browser)
- Upload / drag & drop file
- Perubahan tanpa melalui CLI Git

Semua update manual **WAJIB** melalui **Pull Request (PR)**.

### Diperbolehkan (manual):
- `README.md`
- Dokumentasi
- Catatan konfigurasi ringan

### DILARANG (manual):
- Core logic
- Algoritma utama
- Engine AION

### Alasan:
- Mencegah overwrite tidak disengaja
- Memastikan ada review tim
- Menjaga transparansi perubahan

> *Perubahan cepat tetap harus bertanggung jawab.*

---

## 4️⃣ Conflict adalah Tanggung Jawab Editor Terakhir

Jika terjadi conflict saat merge:

- Editor **TERAKHIR** yang mengedit / merge
  **WAJIB** menyelesaikan conflict tersebut.

### Tanggung jawab editor terakhir:
- Memahami sumber konflik
- Memilih atau menggabungkan logika yang benar
- Menjalankan pengujian
- Commit hasil resolusi conflict

Conflict **bukan kesalahan**.  
Namun, **mengabaikannya adalah masalah serius**.

> *Yang mengubah, yang bertanggung jawab.*

---

## 🛡️ Penutup

Aturan ini dibuat untuk:
- Menjaga stabilitas dan keberlanjutan AION
- Menghindari kekacauan kolaborasi
- Melatih disiplin engineering jangka panjang

Dengan berkontribusi ke proyek ini,  
setiap anggota dianggap **SETUJU** dan **WAJIB**
mematuhi seluruh protokol di atas.

---

> *“AION is not fragile — but it demands respect.”*
