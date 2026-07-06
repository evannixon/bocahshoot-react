# BocahShoot — React + Vite

Landing page fotografi jalanan Surabaya, versi React. Fitur yang sama seperti
versi HTML sebelumnya: hero full-screen, velocity marquee, overlapping
category stack, dan booking interaktif (pilih paket → detail → WhatsApp).

## Sebelum dipakai

Ganti nilai placeholder ini dulu:

- `src/components/Booking.jsx` → `WA_NUMBER` (nomor WhatsApp asli)
- `src/components/Footer.jsx` → link Instagram / TikTok / WhatsApp / email
- Harga & deskripsi paket di `PACKAGES` (`Booking.jsx`)

## Jalankan di lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Build untuk produksi

```bash
npm run build
```

Hasilnya ada di folder `dist/`.

## SEO & Performa (sudah disiapkan)

- Meta description, Open Graph, Twitter Card, dan JSON-LD `LocalBusiness` sudah ada di `index.html` — ganti `https://bocahshoot.id/` dengan domain asli kamu di semua tempat (`canonical`, `og:url`, `sitemap.xml`).
- `public/robots.txt` dan `public/sitemap.xml` sudah disiapkan (update URL domainnya juga).
- Gambar hero pakai `loading="eager"` + `fetchpriority="high"` (karena ini elemen LCP), gambar lain pakai `loading="lazy"`.
- Font di-preconnect, gambar hero di-preload.

### Yang masih perlu kamu lakukan sendiri setelah live:
1. **Daftar Google Search Console** → submit `sitemap.xml`, minta re-index.
2. **Bikin Google Business Profile** buat "BocahShoot" di Surabaya — ini paling berpengaruh buat pencarian lokal ("fotografer motor surabaya").
3. **Ganti semua gambar hotlink** (dari `lh3.googleusercontent.com` / `images.unsplash.com`) dengan foto asli hasil jepretan kamu sendiri, disimpan di folder `public/` atau layanan gambar (Cloudinary/Imgix), format `.webp`, dikompres di bawah ±200KB per foto.
4. **Cek skor nyata** pakai [PageSpeed Insights](https://pagespeed.web.dev) atau tab Lighthouse di Chrome DevTools setelah deploy — angka di lokal beda sama kondisi jaringan asli.
5. Ganti `favicon.ico` di `public/` dengan logo BocahShoot.

## Deploy live

**Vercel (paling gampang untuk project Vite/React)**
1. Push folder ini ke repo GitHub.
2. Buka https://vercel.com/new, import repo tersebut.
3. Vercel otomatis mendeteksi Vite — klik Deploy.

**Netlify**
1. Push ke GitHub, lalu import di https://app.netlify.com.
2. Build command: `npm run build`, publish directory: `dist`.

**Netlify Drop (tanpa Git, paling cepat)**
1. Jalankan `npm run build` di lokal.
2. Drag folder `dist/` ke https://app.netlify.com/drop.
