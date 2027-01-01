# Night02 Portfolio 🌙

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://www.netlify.com/)
[![GitHub](https://img.shields.io/badge/GitHub-NightRunners02-7c3aed?style=for-the-badge&logo=github&logoColor=white)](https://github.com/NightRunners02)

Portofolio pribadi interaktif milik **NightRunners02** — seorang creative developer yang berfokus pada pembuatan pengalaman web modern, responsif, dan interaktif dengan struktur folder modular untuk setiap menu sidebar.

## 📑 Daftar Isi

- [✨ Fitur](#-fitur)
- [🛠️ Teknologi yang Digunakan](#️-teknologi-yang-digunakan)
- [🚀 Cara Menjalankan](#-cara-menjalankan)
- [📁 Struktur Folder](#-struktur-folder)
- [🌐 Sosial Media](#-sosial-media)
- [📧 Kontak](#-kontak)
- [📚 Daftar Pustaka (Dapus)](#-daftar-pustaka-dapus)

## ✨ Fitur

- **Hero Section (`beranda/`)** — efek glitch neon, typing effect biru, parallax tilt, dan animasi floating avatar
- **Tentang Saya (`tentang/`)** — profil singkat, foto, dan informasi pribadi dalam Bahasa Indonesia
- **Keahlian (`keahlian/`)** — bar keahlian interaktif dengan animasi saat di-scroll
- **Proyek (`projects/`)** — daftar proyek unggulan beserta halaman detail masing-masing proyek
- **Rating Website (`rating/`)** — fitur rating bintang 1–5 interaktif, ringkasan skor rata-rata, grafik distribusi bintang, dan daftar ulasan pengunjung
- **FAQ (`faq/`)** — daftar pertanyaan umum dengan accordion interaktif
- **Kontak (`kontak/`)** — form kontak terintegrasi dengan **Supabase** serta tautan langsung ke Email, WhatsApp, dan Google Maps
- **Floating Music Player** — pemutar lagu lokal dari `assets/musik/` yang tetap berjalan dan tersinkron di `localStorage` antar halaman
- **Struktur Folder Per Sidebar** — setiap menu sidebar memiliki foldernya sendiri dan rute bersih di `netlify.json`

## 🛠️ Teknologi yang Digunakan

| Teknologi | Kegunaan |
|-----------|----------|
| **HTML5** | Struktur halaman utama & halaman tiap sidebar |
| **CSS3** | Styling, animasi, gradient, efek glow, glitch, neon |
| **JavaScript** | Interaktivitas, scroll reveal, custom cursor, rating, typed effect |
| **Express.js (Node.js)** | Server lokal port `3000` & API `/api/ratings` |
| **Font Awesome** | Ikon sosial media, rating bintang, kontak, dan dekorasi |
| **Typed.js** | Efek mengetik otomatis di hero (warna biru neon) |
| **Supabase** | Backend form kontak (database) |
| **Netlify** | Konfigurasi hosting & routing bersih via `netlify.json` |

## 🚀 Cara Menjalankan

1. Clone repositori ini:
   ```bash
   git clone https://github.com/NightRunners02/Night-Portofolio.git
   ```

2. Masuk ke folder project & instal dependensi:
   ```bash
   cd Night-Portofolio
   npm install
   ```

3. Jalankan server pengembangan di port `3000`:
   ```bash
   npm run dev
   ```

4. Buka `http://localhost:3000` di browser Anda.

## 📁 Struktur Folder

```text
Night-Portofolio/
├── index.html                  # Halaman utama portofolio (semua section)
├── netlify.json                # Konfigurasi redirect & header Netlify
├── package.json                # Konfigurasi dependensi & skrip Node.js
├── server.js                   # Server Express (port 3000) & API /api/ratings
├── metadata.json               # Metadata aplikasi
├── README.md                   # Dokumentasi, badges, dan daftar pustaka
├── assets/
│   ├── css/
│   │   └── style.css           # Stylesheet global & komponen rating
│   ├── js/
│   │   ├── main.js             # Script utama (navbar, cursor, FAQ, kontak)
│   │   └── music.js            # Script floating music player
│   └── musik/
│       └── Tetrix Bass & ROY KNOX - When I'm Gone (...).mp3
├── data/
│   └── ratings.json            # Penyimpanan data ulasan & rating website
├── beranda/
│   └── index.html              # Halaman folder sidebar Beranda
├── tentang/
│   └── index.html              # Halaman folder sidebar Tentang
├── keahlian/
│   └── index.html              # Halaman folder sidebar Keahlian
├── projects/
│   ├── index.html              # Halaman folder sidebar Proyek
│   ├── mobile-app.html         # Detail proyek Aplikasi Mobile
│   ├── web-dashboard.html      # Detail proyek Web Dashboard
│   └── game-platform.html      # Detail proyek Platform Game
├── rating/
│   ├── index.html              # Halaman folder sidebar Rating Website
│   └── rating.js               # Logika interaktif fitur Rating
├── faq/
│   └── index.html              # Halaman folder sidebar FAQ
└── kontak/
    └── index.html              # Halaman folder sidebar Kontak
```

## 🌐 Sosial Media

- 🐙 **GitHub:** [NightRunners02](https://github.com/NightRunners02)
- 📘 **Facebook:** [Khairy Zhafran](https://web.facebook.com/khairy.zhafran.315)
- 📸 **Instagram:** [@catfun0202](https://www.instagram.com/catfun0202/)
- ▶️ **YouTube:** [Khairy Zhafran](https://www.youtube.com/@khairyzhafran7018)

## 📧 Kontak

Jika ingin menghubungi, silakan kirim pesan melalui form kontak di website atau langsung:
- 📧 **Email:** [hafizgaming02@gmail.com](mailto:hafizgaming02@gmail.com)
- 💬 **WhatsApp:** [Chat via WA](https://wa.me/6281234567890)
- 📍 **Lokasi:** [Indonesia](https://www.google.com/maps?q=Indonesia)

## 📚 Daftar Pustaka (Dapus)

Berikut daftar referensi, pustaka, dan sumber daya yang digunakan dalam pengembangan website ini (semua tautan dapat ditekan):

1. [MDN Web Docs — HTML, CSS, & JavaScript Reference](https://developer.mozilla.org/) — Referensi standar Web API, `IntersectionObserver`, `localStorage`, dan CSS Flexbox/Grid.
2. [Font Awesome 6.5.1 Documentation](https://fontawesome.com/icons) — Pustaka ikon antarmuka, bintang rating, dan sosial media.
3. [Typed.js — Matt Boldt (GitHub)](https://github.com/mattboldt/typed.js/) — Pustaka efek animasi mengetik otomatis pada bagian Hero.
4. [Express.js Official Documentation](https://expressjs.com/) — Framework server Node.js untuk penyajian file statis dan endpoint `/api/ratings`.
5. [Supabase REST API Documentation](https://supabase.com/docs/guides/api) — Dokumentasi integrasi backend database untuk formulir kontak.
6. [Netlify Docs — Redirects and Rewrites](https://docs.netlify.com/routing/redirects/) — Referensi konfigurasi rute halaman dan header caching.
7. [NoCopyrightSounds (NCS) — Tetrix Bass & ROY KNOX: When I'm Gone (feat. Ellen Louise)](https://ncs.io/) — Sumber audio latar bebas hak cipta untuk pemutar musik mengambang.
8. [Shields.io — Quality Metadata Badges](https://shields.io/) — Pembuatan badge status dan teknologi pada dokumentasi README.

---

<p align="center">Dibuat dengan ❤️ oleh <strong>NightRunners02</strong> — Semua konten dalam Bahasa Indonesia 🇮🇩</p>
