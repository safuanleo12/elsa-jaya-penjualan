# PWA PT Elsa Jaya Spunbond — Data Penjualan

Paket ini membungkus Web App Google Apps Script Anda menjadi **Progressive Web App (PWA)** asli agar bisa diinstal di **Android, iPhone/iPad, dan Desktop (Windows/Mac)** serta terbuka **full-screen tanpa address bar**.

## Isi Paket (Semua di 1 Folder — Tanpa Subfolder)
Upload **semua file** di bawah ini langsung ke halaman utama (*root*) repository GitHub Anda:
- `index.html` — Shell PWA full-screen (terhubung ke URL deployment Web App GAS Anda + sinkron warna status bar otomatis + splash screen + tombol Install Aplikasi).
- `manifest.json` — Konfigurasi PWA (`display: standalone`, nama aplikasi, warna tema, dan ikon).
- `sw.js` — Service Worker anti-gagal (memenuhi syarat Installable PWA tanpa men-cache data real-time GAS).
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png` — Ikon aplikasi resmi logo EJS.
- `.nojekyll` — Menjaga GitHub Pages menyajikan semua file statis apa adanya.

## Cara Upload ke GitHub (Anti Gagal!)
1. Ekstrak file `pwa-elsa-jaya.zip` ke satu folder di komputer Anda.
2. Buka repository GitHub Anda → klik **Add file** → **Upload files**.
3. Klik **choose your files** → tekan **`Ctrl + A`** (pilih SEMUA file sekaligus: `index.html`, `manifest.json`, `sw.js`, dan semua file `.png`) → klik **Open**.
4. Klik tombol hijau **Commit changes**, tunggu 1–2 menit.
5. Buka link GitHub Pages Anda di Chrome Android / Safari iPhone / PC, lakukan **refresh 1x**, lalu klik **Install**!
