# jmsporttherapy.com

Website JM Sport Therapy (Astro, static).

- `/` landing page
- `/brand` brand guideline + download logo (SVG, PNG, ZIP)

## Jalankan

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # hasil di dist/
```

## Ubah info bisnis

Semua kontak, alamat, jam buka, dan link ada di `src/data/site.ts`.

## Font Nexa

Nexa (Fontfabric) adalah font utama brand tetapi berlisensi. Taruh file webfont berlisensi di
`public/fonts/` lalu aktifkan blok `@font-face` di `src/styles/global.css`. Tanpa itu situs memakai
cadangan Sora + Outfit (self-hosted lewat @fontsource).

## Deploy

Output statis di `dist/` bisa di-host di Netlify, Vercel, Cloudflare Pages, atau hosting biasa.
Setelah jmsporttherapy.com aktif, pasang redirect 301 dari jmsportmassage.com ke domain baru.

## Foto

Foto di `public/img/` adalah foto stok (Unsplash License). Ganti dengan foto klinik asli bila ada.
