# 🍿 LeniSnacks Gallery — Tutorial Lengkap dari Nol

## Struktur File Proyek
```
lenisnacks-gallery/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── GalleryPage.jsx
│   │   ├── GalleryGrid.jsx
│   │   ├── ContactSidebar.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── galleryData.js
│   ├── App.jsx
│   ├── index.jsx
│   └── index.css
├── package.json
└── tailwind.config.js
```

---

## 📋 LANGKAH 1 — Install Node.js

Sebelum mulai, kamu harus install **Node.js** dulu (ini yang menjalankan React).

1. Buka browser, pergi ke: https://nodejs.org/
2. Download versi **LTS** (yang besar, tulisannya "Recommended for most users")
3. Install seperti biasa (klik Next terus sampai selesai)
4. Verifikasi berhasil — buka **Command Prompt / Terminal**, ketik:
   ```
   node --version
   npm --version
   ```
   Jika muncul angka versi (contoh: `v20.11.0`), berarti berhasil ✅

---

## 📋 LANGKAH 2 — Buat Proyek React Baru

Buka **Command Prompt / Terminal**, lalu ketik perintah-perintah ini satu per satu:

```bash
# Buat proyek React baru bernama "lenisnacks-gallery"
npx create-react-app lenisnacks-gallery

# Masuk ke folder proyek
cd lenisnacks-gallery
```

Tunggu beberapa menit sampai selesai (perlu koneksi internet).

---

## 📋 LANGKAH 3 — Install Tailwind CSS

Masih di dalam folder `lenisnacks-gallery`, jalankan:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## 📋 LANGKAH 4 — Install react-icons

```bash
npm install react-icons
```

---

## 📋 LANGKAH 5 — Salin Semua File Kode

Sekarang, salin file-file dari folder yang diberikan ke dalam proyekmu:

1. **Hapus dulu** isi folder `src/` (hapus semua file bawaan: `App.js`, `App.css`, `App.test.js`, `logo.svg`, `reportWebVitals.js`, `setupTests.js`)
2. Salin semua file dari folder `src/` yang diberikan ke `src/` proyekmu
3. Salin `tailwind.config.js` ke root folder proyek (timpa yang sudah ada)
4. Salin isi `public/index.html` (timpa yang sudah ada)

### Konfigurasi Tailwind CSS
Buka file `tailwind.config.js` dan pastikan isinya seperti ini:
```js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
}
```

Buka file `src/index.css` dan ganti seluruh isinya dengan:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap');

* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: 'Nunito', sans-serif;
  -webkit-font-smoothing: antialiased;
}
```

---

## 📋 LANGKAH 6 — Jalankan Proyeknya

```bash
npm start
```

Browser akan otomatis terbuka di `http://localhost:3000` dan kamu akan melihat halaman Gallery LeniSnacks! 🎉

---

## 🛠️ Fitur yang Ada

| Fitur | Keterangan |
|-------|-----------|
| ✅ Navbar Responsif | Desktop + Mobile (hamburger menu) |
| ✅ Hero Section | Judul besar + tagline + breadcrumb |
| ✅ Gallery Grid | 3 kolom di desktop, 2 di tablet, 1 di HP |
| ✅ Hover Effect | Scale + overlay dengan nama foto |
| ✅ Lightbox Modal | Klik gambar → tampil fullscreen + navigasi panah |
| ✅ Contact Sidebar | Alamat, telepon, email, tombol WhatsApp |
| ✅ Footer Lengkap | Logo, links, kontak, ikon sosmed |

---

## 🎨 Cara Kustomisasi

### Ganti Warna Utama
Di setiap file `.jsx`, cari `#C8490A` (warna oranye) dan `#3B2A1A` (warna coklat tua) lalu ganti sesuai brand kalian.

### Ganti Data Gambar
Buka `src/data/galleryData.js`, ubah array `galleryImages`. Untuk gambar lokal, taruh file di `public/images/` lalu gunakan src seperti `/images/foto1.jpg`.

### Ganti Teks Kontak
Cari teks alamat/telepon/email di `ContactSidebar.jsx` dan `Footer.jsx`, ganti dengan data asli.

---

## ❓ Troubleshooting

**Error: `Cannot find module 'react-icons'`**
→ Jalankan `npm install react-icons` lagi

**Error: Tailwind tidak bekerja (styling tidak muncul)**
→ Pastikan `@tailwind base; @tailwind components; @tailwind utilities;` ada di paling atas `index.css`
→ Pastikan `content: ["./src/**/*.{js,jsx,ts,tsx}"]` ada di `tailwind.config.js`

**Port 3000 sudah dipakai**
→ Ketik `Y` saat ditanya "Would you like to run the app on another port?" — React akan pakai port lain

---

## 📦 Build untuk Production

Jika sudah selesai dan mau di-deploy:
```bash
npm run build
```
Folder `build/` akan dibuat, isinya bisa di-upload ke hosting (Netlify, Vercel, dll).
