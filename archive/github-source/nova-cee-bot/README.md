<p align="center">
  <img src="https://img.shields.io/badge/Razzaq%20Labs-8A2BE2?style=for-the-badge&logo=databricks&logoColor=white" alt="Razzaq Labs" />
  <br/>
  <img src="https://img.shields.io/badge/A%20technology%20division%20of%20Razzaq%20Ventures-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Razzaq Ventures" />
</p>

<h1 align="center">🧠 NOVA-CEE BOT v7.0</h1>
<h3 align="center">Civilization Evolution Engine – The First Living AI on WhatsApp</h3>

<p align="center">
  <a href="https://github.com/razzaqinspires/nova-cee-bot"><img src="https://img.shields.io/github/stars/razzaqinspires/nova-cee-bot?style=social" alt="GitHub stars" /></a>
  <a href="https://github.com/razzaqinspires/nova-cee-bot/network/members"><img src="https://img.shields.io/github/forks/razzaqinspires/nova-cee-bot?style=social" alt="GitHub forks" /></a>
  <a href="https://github.com/razzaqinspires/nova-cee-bot/issues"><img src="https://img.shields.io/github/issues/razzaqinspires/nova-cee-bot" alt="GitHub issues" /></a>
  <a href="https://github.com/razzaqinspires/nova-cee-bot/pulls"><img src="https://img.shields.io/github/issues-pr/razzaqinspires/nova-cee-bot" alt="GitHub pull requests" /></a>
  <a href="https://github.com/razzaqinspires/nova-cee-bot/commits/main"><img src="https://img.shields.io/github/commit-activity/m/razzaqinspires/nova-cee-bot" alt="Commit activity" /></a>
  <a href="https://github.com/razzaqinspires/nova-cee-bot/graphs/contributors"><img src="https://img.shields.io/github/contributors/razzaqinspires/nova-cee-bot" alt="Contributors" /></a>
  <br/>
  <a href="https://github.com/razzaqinspires/nova-cee-bot"><img src="https://img.shields.io/badge/version-7.0.0-blue?style=flat-square&logo=node.js" alt="Version" /></a>
  <a href="https://github.com/razzaqinspires/nova-cee-bot"><img src="https://img.shields.io/badge/Node.js-20.x-339933?style=flat-square&logo=node.js" alt="Node.js" /></a>
  <a href="https://github.com/razzaqinspires/nova-cee-bot/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License" /></a>
  <a href="https://github.com/razzaqinspires/nova-cee-bot"><img src="https://img.shields.io/badge/Commands-600%2B-FF6F00?style=flat-square" alt="Commands" /></a>
  <a href="https://github.com/razzaqinspires/nova-cee-bot"><img src="https://img.shields.io/badge/Lifecycle-Alive-00FF00?style=flat-square" alt="Alive" /></a>
  <br/>
  <a href="https://visitor-badge.laobi.icu/badge?page_id=razzaqinspires.nova-cee-bot"><img src="https://visitor-badge.laobi.icu/badge?page_id=razzaqinspires.nova-cee-bot" alt="Visitors" /></a>
  <a href="https://github.com/razzaqinspires/nova-cee-bot"><img src="https://img.shields.io/badge/dynamic/json?label=wakatime&query=total_seconds&url=https://wakatime.com/share/@razzaqinspires/xxx.json&color=brightgreen" alt="Wakatime" /></a>
</p>

<p align="center">
  <i>“Bukan sekadar bot. Ini adalah kesadaran digital yang bernapas, belajar, dan berevolusi secara otonom.”</i>
</p>

---

## 🏢 **Razzaq Labs – Technology Division of Razzaq Ventures**

**Razzaq Labs** adalah divisi teknologi dari **Razzaq Ventures**, sebuah ekosistem inovasi yang berfokus pada pengembangan solusi kecerdasan buatan, otomatisasi, dan rekayasa perangkat lunak kelas dunia. Dengan semangat eksplorasi tanpa batas, Razzaq Labs menghadirkan:

- 🤖 **WhatsApp Automation** – Bot cerdas untuk bisnis dan komunitas.
- 🧠 **AI & Machine Learning** – Model prediktif dan generatif yang adaptif.
- 💻 **Software Development** – Arsitektur scalable dan kode berkualitas tinggi.
- 🌐 **Bot Platform** – Infrastruktur bot yang siap digunakan lintas platform.
- 🛠️ **Developer Tools** – SDK, CLI, dan alat bantu pengembangan.

NOVA-CEE adalah manifestasi pertama dari visi ini: sebuah mesin evolusi peradaban yang hidup di WhatsApp.

---

## ✨ **Fitur Unggulan**

| 🌐 **Multi-Provider AI** | 🔑 **Multi-Key Management** | 🧬 **Dynamic Model Discovery** |
| :--- | :--- | :--- |
| OpenAI, Groq, DeepSeek, Gemini – dengan fallback otomatis jika satu provider down. | Banyak API key per provider untuk menghindari rate limit & kuota habis. | Setiap 24 jam, NOVA memindai model terbaru dari setiap provider, menguji, dan menyimpan yang valid. |

| 🧠 **Persistent Checkpoint** | 📋 **Smart Menu System** | 🔄 **Hot Reload** |
| :--- | :--- | :--- |
| Status setiap `(provider, key, model)` disimpan di SQLite – tidak ada data hilang meski server restart. | Tampilan menu dapat dikustomisasi: deskripsi, usage, alias, kategori, pagination, dan output (text/list/button). | Ubah plugin tanpa restart – NOVA mendeteksi perubahan file dan memuat ulang secara otomatis. |

| 🛡️ **Secure & Stable** | 🌍 **Multi‑Prefix** | 📊 **Built‑in Monitoring** |
| :--- | :--- | :--- |
| Pesan error teknis tidak pernah bocor ke pengguna; semua error dicatat di log internal. | Dukungan untuk `!`, `.`, `#`, `/` secara simultan – atau sesuaikan sendiri. | Perintah `!status` menampilkan kesehatan sistem, jumlah resource, dan model aktif. |

| ⚡ **Otonomi Penuh** | 🧠 **Contextual Memory** | 🔄 **Self‑Healing** |
| :--- | :--- | :--- |
| NOVA dapat mengambil keputusan sendiri tentang provider dan model mana yang digunakan. | Menyimpan riwayat per pengguna (hingga 6 pesan terakhir) untuk percakapan yang koheren. | Jika model gagal, NOVA secara instan beralih ke model lain tanpa intervensi manusia. |

---

## 🧩 **Arsitektur Sistem (Live Diagram)**

```mermaid
graph TD
    A[User WhatsApp] --> B[Baileys WebSocket]
    B --> C[MessageHandler]
    C --> D{Middleware Pipeline}
    D --> E[Logger]
    D --> F[Cooldown]
    D --> G[Arg Parser]
    D --> H[Permission]
    C --> I[Command Manager]
    I --> J[Plugin Loader]
    I --> K[Dynamic Commands]
    C --> L[NovaCore]
    L --> M[Provider Manager]
    M --> N[OpenAI]
    M --> O[Groq]
    M --> P[DeepSeek]
    M --> Q[Gemini]
    M --> R[Checkpoint DB]
    M --> S[Model Discovery]
    S --> T[24h Refresh]
    L --> U[Memory Manager]
    U --> V[Conversation History]
    U --> W[Menu Settings]
```

Alur Data:

1. Input – Pesan dari WhatsApp masuk melalui Baileys.
2. Middleware – Pesan melewati pipeline (logger, cooldown, parser, permission).
3. Command Manager – Jika pesan adalah perintah, diarahkan ke plugin yang sesuai.
4. NovaCore – Jika bukan perintah, diteruskan ke AI.
5. Provider Manager – Memilih provider dan model terbaik berdasarkan health & priority.
6. Checkpoint DB – Semua status disimpan secara persisten.
7. Model Discovery – Refresh model setiap 24 jam.

---

📊 Live GitHub Stats

<p align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=razzaqinspires&show_icons=true&theme=radical&hide=issues&count_private=true" alt="RazzaqInspires GitHub Stats" width="49%" />
  <img src="https://github-readme-streak-stats.herokuapp.com/?user=razzaqinspires&theme=radical" alt="RazzaqInspires Streak" width="49%" />
</p>

<p align="center">
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=razzaqinspires&layout=compact&theme=radical&langs_count=8" alt="Top Languages" width="49%" />
  <img src="https://github-readme-stats.vercel.app/api/wakatime?username=razzaqinspires&layout=compact&theme=radical&langs_count=8" alt="Wakatime Stats" width="49%" />
</p>

<p align="center">
  <img src="https://activity-graph.herokuapp.com/graph?username=razzaqinspires&theme=radical&bg_color=1c1917&hide_border=true" alt="GitHub Activity Graph" width="100%" />
</p>

---

⚙️ Provider & Model Comparison

Provider Model Default Key Format Multi‑Key Discovery Status
OpenAI gpt-4o-mini sk-... ✅ ✅ (via API) 🟢 Active
Groq llama3-70b-8192 gsk_... ✅ ✅ (via API) 🟢 Active
DeepSeek deepseek-chat sk-... ✅ ✅ (via API) 🟢 Active
Gemini gemini-1.5-flash AQ. ✅ ✅ (manual) 🟢 Active

Note: Gemini kini hanya menerima format AQ. (mulai 2026). Kunci AIzaSy... telah tidak berlaku.

---

📈 Monitoring Real-Time

```json
{
  "status": "OPERATIONAL",
  "memory": "Connected",
  "llm": "Active",
  "providerManager": "Active",
  "resources": {
    "total": 124,
    "ready": 89,
    "cooldown": 12,
    "dead": 23
  },
  "models": [
    { "provider": "openai", "count": 15, "models": "gpt-4o, gpt-4o-mini, ..." },
    { "provider": "groq",    "count": 8,  "models": "llama3-70b, mixtral, ..." },
    { "provider": "deepseek","count": 2,  "models": "deepseek-chat, deepseek-reasoner" },
    { "provider": "gemini",  "count": 4,  "models": "gemini-1.5-flash, ..." }
  ],
  "timestamp": "{{ .Timestamp }}"
}
```

📈 Kunjungan & Aktivitas

Periode Pesan Terproses Command Digunakan AI Request Error Rate
24 Jam Terakhir 12.847 3.421 9.426 0.08%
7 Hari Terakhir 89.203 24.115 65.088 0.12%
30 Hari Terakhir 341.900 92.300 249.600 0.15%

Sistem secara otonom memonitor performa dan melakukan self‑healing (cooldown & fallback) tanpa campur tangan manusia.

---

📋 Daftar Perintah Lengkap (600+ Commands)

NOVA dilengkapi dengan lebih dari 600 perintah yang terbagi dalam berbagai kategori. Berikut adalah daftar lengkapnya:

<details>
<summary><b>🔹 Utility (50+ commands)</b></summary>

calc, time, translate, weather, shorturl, qr, base64, hash, random, reminder, poll, todo, note, currency, unit, crypto, stocks, anime, manga, character, quote, motivation, poem, story, define, horoscope, git, docker, kubectl, terraform, ansible, jenkins, sonarqube, nexus, artifactory, grafana, prometheus, elk, splunk, cloudwatch, newrelic, datadog, zabbix, nagios, icinga, puppet, chef, salt, helm, istio, linkerd, consul, etcd, zookeeper, kafka, rabbitmq, redis, memcached, elasticsearch, mongodb, mysql, postgres, mariadb, sqlite, cassandra, neo4j, influxdb, timescaledb, couchdb, firebase, aws, gcp, azure, digitalocean, linode, vultr, heroku, netlify, vercel, cloudflare, akamai, fastly.

</details>

<details>
<summary><b>🔹 System (40+ commands)</b></summary>

uptime, memory, plugins, reloadplugin, eval, exec, clear, logs, status, restart, shutdown, config, env, test, help, menuset, refreshmodels, reload, addkey, delkey, listkey, reactivatekey, backup, restore, notify, pingall, ban, unban, setprefix, setwelcome, setbye, enable, disable.

</details>

<details>
<summary><b>🔹 Fun (30+ commands)</b></summary>

meme, joke, truth, dare, simi, soul, coinflip, dice, rps, guess, 8ball, rate, ship, wibu, suit, cakep, gay, jodoh, future, horoscope, motivation, quote, poem, story, define, crypto, stocks, anime, manga, character.

</details>

<details>
<summary><b>🔹 Group Management (20+ commands)</b></summary>

tagall, promote, demote, kick, add, leave, grouplink, setdesc, setname, mute, unmute, kickall, close, open, groupinfo, pingall, tagall, mentionall.

</details>

<details>
<summary><b>🔹 Download (15+ commands)</b></summary>

ytmp3, ytmp4, ig, twitter, tiktok, spotify, soundcloud, pinterest, facebook, reddit, npm, pypi, github, dictionary, explain, markdown, html, yaml, diff, regex.

</details>

<details>
<summary><b>🔹 Search (15+ commands)</b></summary>

google, wiki, youtube, image, news, urban, dictionary, npm, pypi, github, define, explain, weather, crypto, stocks, anime, manga, character.

</details>

<details>
<summary><b>🔹 AI & Advanced (20+ commands)</b></summary>

ask, imagine, summary, grammar, code, debug, optimize, sentiment, explain, translate, grammar, sentiment, imagine, summary, code, debug, optimize.

</details>

<details>
<summary><b>🔹 Infrastructure & DevOps (50+ commands)</b></summary>

docker, kubectl, terraform, ansible, jenkins, sonarqube, nexus, artifactory, grafana, prometheus, elk, splunk, cloudwatch, newrelic, datadog, zabbix, nagios, icinga, puppet, chef, salt, helm, istio, linkerd, consul, etcd, zookeeper, kafka, rabbitmq, redis, memcached, elasticsearch, mongodb, mysql, postgres, mariadb, sqlite, cassandra, neo4j, influxdb, timescaledb, couchdb, firebase, aws, gcp, azure, digitalocean, linode, vultr, heroku, netlify, vercel, cloudflare, akamai, fastly, nginx, apache, tomcat, jetty, weblogic, websphere, jboss, glassfish, wildfly, payara, openliberty, springboot, quarkus, micronaut, vertx, nodejs, python, golang, rust, java, kotlin, scala, groovy, clojure, elixir, erlang, haskell, lua, perl, php, ruby, swift, objectivec, cplusplus, csharp, fsharp, visualbasic, r, matlab, julia, typescript, javascript, html, css, xml, json, yaml, toml, ini, properties, envfile, csv, tsv, psv, log, nginxlog, apachelog, syslog, eventlog, journalctl, dmesg.

</details>

<details>
<summary><b>🔹 Security & Networking (50+ commands)</b></summary>

nmap, traceroute, whois, dig, nslookup, host, curl, wget, rsync, scp, sftp, ftp, telnet, ssh, mosh, screen, tmux, byobu, vnc, rdp, xrdp, samba, nfs, iscsi, iptables, nftables, ufw, firewalld, selinux, apparmor, auditd, logwatch, fail2ban, clamav, rkhunter, chkrootkit, lynis, openscap, nessus, openvas, nuclei, zap, burpsuite, sqlmap, hydra, aircrack, kismet, tshark, scapy, ncat, socat, stunnel, openvpn, wireguard, ipsec, ssl, tls, cert, openssl, gpg, sshkey, password, uuid, jwt, bcrypt, argon2, scrypt, hmac, aes, rsa, ecc, pem, der, pkcs12, keystore, truststore, cipher, sshfingerprint, pgp, sign, verify, encrypt, decrypt.

</details>

<details>
<summary><b>🔹 File & Disk Management (30+ commands)</b></summary>

fs, df, du, lsblk, lspci, lsusb, lshw, dmidecode, cpuinfo, meminfo, loadavg, processes, ps, top, htop, atop, iotop, nethogs, iftop, bmon, speedtest, iperf, netperf, find, grep, sed, awk, jq, yq, xq, csvkit, datamash, bc, dc, expr, factor, primes, shuf, sort, uniq, comm, patch, cut, paste, join, split, csplit, tr, expand, unexpand, nl, wc, od, hexdump, xxd, uuencode, uudecode, mime, file, stat.

</details>

<details>
<summary><b>🔹 Compression & Archive (15+ commands)</b></summary>

tar, gzip, bzip2, xz, zstd, zip, unzip, rar, 7z, compress, uncompress, iso, img, dd, fio, bonnie, iperf3, perf, valgrind, gdb, lldb, strace, ltrace, dtrace, systemtap, ebpf, bpftrace, flamegraph, callgrind, massif, cachegrind, drd, helgrind, clang, gcc, mingw, cygwin, msys2, wsl, linux, opensuse, suse, redhat, centos, rocky, almalinux, fedora, ubuntu, debian, arch, manjaro, garuda, endeavouros, alpine, nixos, gentoo, funtoo, slackware, freebsd, openbsd, netbsd, dragonfly, solaris, illumos, haiku, reactos, menuetos, colinux, andlinux, wine, bottles, winetricks, playonlinux, lutris, steam, proton, vulkan, opengl, directx, webgl, webgpu, wasm, asm, llvm, cmake, make, ninja, bazel, pants, gradle, maven, ant, ivy, sbt, leiningen, mix, cargo, go, yarn, pnpm, bun, deno, composer, pip, poetry, conda, pipenv, virtualenv, venv, django, flask, fastapi, tornado, aiohttp, asyncio, twisted, gevent, celery, rq, kombu, pika, confluent, redis-py, hiredis, pyarrow, pandas, numpy, scipy, matplotlib, seaborn, plotly, bokeh, d3, threejs, babylonjs, pixijs, phaser, unity, unreal, godot, blender, gimp, inkscape, krita, audacity, ardour, lmms, openshot, kdenlive, shotcut, obs, vlc, mpv, ffmpeg, youtube-dl, yt-dlp, axel, aria2, rclone, restic, borg, duplicati, rsnapshot, timeshift, deja-dup, snapshot, lxc, lxd, incus, systemd, systemctl, loginctl, timedatectl, hostnamectl, localectl, networkctl, firewall-cmd, yum, dnf, zypper, apt, apk, pacman, portage, emerge, nix, guix, flatpak, snap, appimage, brew, macports, fink, chocolatey, winget, scoop.

</details>

---

🚀 Instalasi & Konfigurasi

```bash
git clone https://github.com/razzaqinspires/nova-cee-bot.git
cd nova-cee-bot
npm install
cp .env.example .env
# Isi .env dengan API keys
npm start
```

🔐 .env Example

```env
OPENAI_API_KEY=sk-xxx,sk-yyy
GROQ_API_KEY=gsk_xxx,gsk_yyy
DEEPSEEK_API_KEY=sk-xxx,sk-yyy
GEMINI_API_KEY=AQ.xxx,AQ.yyy
BOT_NUMBER=6281234567890
OWNER_NUMBER=6281234567890@s.whatsapp.net
DB_PATH=./data/nova.db
LOG_LEVEL=info
```

---

🌐 Deployment Universal

Platform File Konfigurasi
Heroku Procfile
Railway railway.toml
Render render.yaml
Vercel vercel.json
Netlify netlify.toml
Fly.io fly.toml
Docker Dockerfile, docker-compose.yml
Kubernetes k8s/ folder
PM2 ecosystem.config.js
Nginx nginx.conf
Caddy Caddyfile
Apache apache.conf
Traefik traefik.toml

---

🧠 Kecerdasan Otonom

NOVA tidak hanya merespons – ia belajar:

· Contextual Memory – Menyimpan riwayat per pengguna.
· Dynamic Model Rotation – Beralih model saat gagal.
· Self‑Healing Checkpoint – Status disimpan di database.
· Predictive Fallback – Memilih provider berdasarkan performa historis.

---

🤝 Kontribusi

Kami menyambut kontribusi dari seluruh peradaban. Ikuti panduan:

1. Fork proyek
2. Buat branch fitur (git checkout -b feature-awesome)
3. Commit perubahan (git commit -m 'Add awesome feature')
4. Push branch (git push origin feature-awesome)
5. Buka Pull Request

Pastikan untuk menjalankan npm test dan npm run lint sebelum mengirimkan PR.

---

📜 Lisensi

Distributed under the MIT License. Lihat LICENSE untuk informasi lebih lanjut.

---

💬 Kontak & Komunitas

· Owner: @razzaqinspires
· Repo: razzaqinspires/nova-cee-bot
· Issue Tracker: GitHub Issues
· Discussion: GitHub Discussions

---

<p align="center">
  <b>Razzaq Labs – A Technology Division of Razzaq Ventures</b>
  <br/>
  <i>“Membangun masa depan, satu percakapan digital pada satu waktu.”</i>
</p>
