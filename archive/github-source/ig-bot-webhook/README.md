<div align="center">

# 🚀 Instagram Webhook Bot

### Production-Ready Instagram DM Automation Engine

Membangun sistem **Instagram Direct Message Automation** yang cepat, modular, scalable, dan mudah dikembangkan menggunakan **Node.js**, **Express**, dan **Meta Graph API**.

<p>

![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express)
![Meta](https://img.shields.io/badge/Meta-Graph_API-0866FF?style=for-the-badge&logo=meta)
![License](https://img.shields.io/badge/License-MIT-success?style=for-the-badge)

</p>

---

### ⚡ Fast • Secure • Modular • Production Ready

</div>

---

# 📖 Overview

Instagram Webhook Bot merupakan backend automation engine yang menerima event dari **Meta Webhook**, memproses pesan pengguna secara asynchronous, kemudian mengirim balasan otomatis menggunakan **Instagram Messaging API**.

Project ini dirancang agar mudah dikembangkan menjadi:

- AI Customer Service
- Auto Reply DM
- Lead Generation
- Sales Funnel
- Broadcast Engine
- Queue Management
- CRM Integration
- Payment Verification
- AI Chatbot

---

# ✨ Features

## Core

- Instagram Webhook Verification
- Instagram Messaging API
- Automatic DM Reply
- Queue Management
- VIP Queue
- Human Delay Simulation
- Environment Configuration
- Modular Architecture

---

## Automation

- Auto Welcome Message
- Auto Queue Number
- Auto VIP Registration
- Auto Payment Instructions
- Auto Verification Response

---

## Security

- Environment Variables
- Verify Token
- Access Token Isolation
- Production Ready Structure

---

## Scalability

Project ini dibuat agar mudah dikembangkan menjadi:

- OpenAI Integration
- Gemini AI
- Claude AI
- WhatsApp Gateway
- Telegram Bot
- Discord Bot
- PostgreSQL
- Redis
- MongoDB
- Docker
- Kubernetes
- Microservices

---

# 🏗 Project Architecture

```
                   Instagram User
                          │
                          ▼
                 Meta Graph API
                          │
                          ▼
                Webhook Endpoint
                          │
                          ▼
                 Express Server
                          │
          ┌───────────────┴───────────────┐
          ▼                               ▼
 Message Handler                   Verification
          │
          ▼
   Business Logic Engine
          │
   ┌──────┴─────────┐
   ▼                ▼
Queue Manager    VIP Queue
   │                │
   └──────┬─────────┘
          ▼
Instagram Messaging API
          │
          ▼
       Auto Reply
```

---

# 📂 Project Structure

```
.
├── server.js
├── package.json
├── .env.example
├── README.md
│
└── src
    ├── config.js
    │
    ├── handlers
    │   └── messageHandler.js
    │
    ├── services
    │   ├── instagram.js
    │   └── queueService.js
    │
    └── utils
        └── delay.js
```

---

# ⚙ Requirements

- Node.js 20+
- npm
- Instagram Professional Account
- Facebook Developer Account
- Meta App
- Meta Webhook

---

# 🚀 Installation

Clone Repository

```bash
git clone https://github.com/USERNAME/ig-bot-webhook.git
```

Masuk ke folder project

```bash
cd ig-bot-webhook
```

Install dependency

```bash
npm install
```

---

# 🔐 Environment Variables

Salin file:

```bash
cp .env.example .env
```

Isi konfigurasi berikut:

```env
PORT=5000

VERIFY_TOKEN=YOUR_VERIFY_TOKEN

PAGE_ACCESS_TOKEN=YOUR_LONG_LIVED_ACCESS_TOKEN
```

---

# ▶ Running Project

Development Mode

```bash
npm run dev
```

Production Mode

```bash
npm start
```

Server akan berjalan di

```
http://localhost:5000
```

---

# 🌐 Webhook Endpoint

Verify

```
GET /webhook
```

Receive Event

```
POST /webhook
```

---

# 🔄 Request Flow

```
User
 │
 ▼
Instagram DM
 │
 ▼
Meta Graph API
 │
 ▼
Webhook
 │
 ▼
Express Server
 │
 ▼
Message Handler
 │
 ▼
Queue Service
 │
 ▼
Instagram API
 │
 ▼
Auto Reply
```

---

# 📦 Tech Stack

| Technology | Description |
|------------|-------------|
| Node.js | JavaScript Runtime |
| Express | Backend Framework |
| Meta Graph API | Instagram Messaging |
| Fetch API | HTTP Client |
| dotenv | Environment Variables |

---

# 🔒 Security Best Practices

- Jangan upload `.env`
- Gunakan Long-Lived Access Token
- Gunakan HTTPS pada Production
- Regenerate token jika bocor
- Simpan credential di Environment Variables

---

# 🚀 Future Roadmap

- AI Chatbot
- OpenAI Integration
- Gemini Integration
- Claude Integration
- PostgreSQL Support
- Redis Queue
- Admin Dashboard
- Broadcast Message
- Analytics Dashboard
- Scheduler
- Multi Instagram Account
- Docker Support
- Kubernetes Deployment
- Web Dashboard
- Role Management
- REST API Documentation

---

# 🤝 Contributing

Kontribusi sangat terbuka.

1. Fork repository
2. Create Feature Branch

```bash
git checkout -b feature/new-feature
```

3. Commit

```bash
git commit -m "Add new feature"
```

4. Push

```bash
git push origin feature/new-feature
```

5. Open Pull Request

---

# ⭐ Support Project

Apabila project ini membantu, jangan lupa berikan ⭐ pada repository.

Star dari kalian sangat membantu pengembangan project ini.

---

# 📄 License

MIT License

Copyright (c) 2026 Arifi Razzaq

---

<div align="center">

## Made with ❤️ by Arifi Razzaq

**Building Automation • AI • Backend • Open Source**

Jika project ini bermanfaat, jangan lupa ⭐ repository ini.

</div>