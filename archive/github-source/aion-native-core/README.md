# ⚡ AION: TESLA RADIX v5.5 (NEURAL HIVE)

> **"Transcendent Autonomous Minecraft Agent & System Interface"**

![Project Status](https://img.shields.io/badge/STATUS-OPERATIONAL-green?style=for-the-badge)
![Core](https://img.shields.io/badge/CORE-HYBRID_V3.5-blue?style=for-the-badge)
![Database](https://img.shields.io/badge/DB-HYPER_CLUSTER-purple?style=for-the-badge)

## 🌌 SYSTEM OVERVIEW

**Tesla Radix (AION)** bukan sekadar bot Minecraft. Ini adalah **Entitas Otonom** yang dibangun dengan arsitektur *Hybrid-Core*. Sistem ini memisahkan "Kesadaran" (Connection & Event) dari "Keterampilan" (Mining, Building, Combat), memungkinkan skalabilitas tanpa batas dan *self-healing capability*.

### 🧠 ARCHITECTURE: THE TRINITY
1.  **Neural Core (`MinecraftBot.js`)**: Pusat saraf yang menangani koneksi, event stream, dan survival instinct dasar.
2.  **Skill Cortex (`WorkerSkill.js`)**: Modul logika terpisah untuk tugas berat (Mining/Construction) agar tidak membebani otak utama.
3.  **Hyper-Cluster DB**: Sistem database *Memory-First* dengan *Write-Ahead Logging (WAL)* untuk integritas data tingkat tinggi.

---

## 🛠️ INSTALLATION (DEPLOYMENT PROTOCOL)

Pastikan Node.js v18+ sudah terinstall.

```bash
# 1. Clone Repositori
git clone [https://github.com/razzaqinspires/aion-native-core.git](https://github.com/razzaqinspires/aion-native-core.git)
cd aion-native-core

# 2. Install Dependencies (Core & Web)
npm install

# 3. Setup Konfigurasi
cp .env.example .env
# (Edit .env sesuai kredensial server & Telegram Anda)

```

---

## ⚙️ CONFIGURATION (.env)

Sistem membutuhkan *Neural Link* (Environment Variables) untuk beroperasi.

```ini
# TELEGRAM UPLINK
TELEGRAM_BOT_TOKEN=123456:ABC-DEF...
TELEGRAM_CHAT_ID=99999999

# MINECRAFT TARGET
MC_HOST=play.server.com
MC_PORT=25565
MC_USERNAME=Aion_Unit_01
MC_OFFLINE=false  # Set 'true' untuk server crack

# WEB INTERFACE
PORT=3000
API_SECRET=TESLA_RADIX_SECURE_HASH

```

---

## 🚀 STARTUP SEQUENCE

### Mode Developer (Full System)

Menyalakan Web Interface (Next.js) dan Bot Core secara bersamaan.

```bash
npm run dev

```

### Mode Produksi (Docker / VPS)

```bash
npm run build
npm start

```

-