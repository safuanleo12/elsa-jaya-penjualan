# PWA PT Elsa Jaya Spunbond — Data Penjualan

Paket ini membungkus Web App Google Apps Script Anda menjadi **Progressive Web App (PWA)** asli agar bisa diinstal di **Android, iPhone/iPad, dan Desktop (Windows/Mac)** serta terbuka **full-screen tanpa address bar**.

## Isi Paket
- `index.html` — Shell PWA full-screen (terhubung ke URL deployment Web App GAS Anda + sinkron warna status bar otomatis sesuai tab aktif + splash screen + tombol Install Aplikasi).
- `manifest.json` — Konfigurasi PWA (`display: standalone`, nama aplikasi, warna tema, dan ikon).
- `sw.js` — Service Worker ringan (agar memenuhi syarat Installable PWA tanpa men-cache data real-time GAS).
- `icons/` — Ikon aplikasi resmi dari logo EJS (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png`).

## Cara Deploy Gratis (Pilih Salah Satu — 1–2 Menit)

### Opsi 1 (Tercepat — Drag & Drop di Netlify Drop)
1. Buka **https://app.netlify.com/drop** (login gratis).
2. Tarik (drag & drop) folder `pwa-elsa-jaya` (atau file `pwa-elsa-jaya.zip`) ke halaman tersebut.
3. Anda langsung mendapat link HTTPS (misalnya `https://elsa-jaya-sales.netlify.app`).

### Opsi 2 (Cloudflare Pages — Gratis & Cepat)
1. Buka **https://dash.cloudflare.com** → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Beri nama project (misalnya `elsa-jaya-penjualan`), lalu upload folder `pwa-elsa-jaya` / file `pwa-elsa-jaya.zip`.
3. Klik **Deploy site** → langsung dapat link `https://elsa-jaya-penjualan.pages.dev`.

### Opsi 3 (GitHub Pages — Gratis)
1. Buat repository baru di GitHub, upload seluruh isi folder `pwa-elsa-jaya`.
2. Masuk **Settings → Pages → Source: Deploy from a branch (`main` / root)**.

## Cara Instal di HP & Laptop
- **Android (Chrome)**: Buka link PWA → ketuk tombol **Install** pada banner bawah (atau menu `⋮` → **Install app**).
- **iPhone / iPad (Safari)**: Buka link PWA di **Safari** → ketuk tombol **Share (ikon kotak panah ke atas)** → pilih **Tambah ke Layar Utama (Add to Home Screen)** → ketuk **Tambah**.
- **PC / Laptop (Chrome / Edge)**: Buka link PWA → klik tombol **Install** di banner bawah atau ikon Install di ujung kanan address bar.

> **Info Update GAS:** Jika suatu saat Anda membuat **New Deployment** di Google Apps Script (yang mengubah URL `/exec`), cukup ganti URL di file `index.html` (2 tempat: atribut `src` pada `<iframe>` dan konstanta `GAS_WEBAPP_URL`). Jika Anda memakai **Manage Deployments → Edit → New Version**, URL `/exec` tetap sama dan PWA otomatis memakai versi terbaru!
