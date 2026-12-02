# AnimaXP v2 — Katalog Anime Legal

Katalog anime profesional dengan **kunci**, **XP/level**, **favorit**, **riwayat**, dan **profil**.
Metadata dari [Jikan API](https://jikan.moe) (MyAnimeList). **Tidak ada streaming episode ilegal.**

## Fitur v2

- Katalog: top, musim, search, genre chips, anime acak
- Detail: sinopsis, studio, ranking, trailer resmi, daftar episode (metadata)
- Link legal: Crunchyroll, Netflix, Prime Video, MAL
- **3 kunci** — buka detail = −1; habis → iklan 12 detik → isi 3
- **+1 XP/detik** + **bonus harian +50 XP**
- Level curve: `80 + level*40 + level²*5`
- Favorit (♡) & riwayat terakhir dilihat
- Profil: statistik level, XP, kunci, iklan, favorit
- Hash routing (`#/top`, `#/favorites`, `#/anime/52991`)
- Login Google (mode demo + hook produksi)
- Mobile bottom nav + responsive

## Jalankan

```bash
cd animaxp
python3 -m http.server 8080
```

Buka http://localhost:8080

## Struktur

```
animaxp/
  index.html
  css/styles.css
  js/api.js
  js/app.js
  js/auth.js
  js/gamification.js
  js/store.js
  README.md
```
