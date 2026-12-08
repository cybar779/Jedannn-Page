# Jedannn

Portofolio satu halaman untuk Jedannn. Latar polos, kartu solid, satu warna aksen. Desktop lebar penuh, tetap nyaman di ponsel. Heading Space Grotesk, label JetBrains Mono.

Tulisannya mengikuti skill anti-ai-slop di `skills/anti-slop/`: tanpa em-dash, tanpa kata generik kayak "komprehensif" atau "transformasi digital", tanpa framing "bukan X tapi Y", dan kalimatnya campur pendek dan panjang. Kalau ada teks baru, baca dulu `skills/anti-slop/SKILL.md` dan `skills/anti-slop/protocol/anti-ai-slop.id.md` sebelum nulis.

Runtime preview dan deploy workspace ini memakai TanStack Start (React 19, Tailwind CSS v4, Vite). Perilaku tema mengikuti kontrak yang sama dengan `next-themes`: `storageKey` `jedannn-theme`, default `system`.

## Menjalankan

Pratinjau sudah berjalan di halaman ini. Untuk pengembangan lokal di mesin sendiri:

```bash
npm install
npm run dev
```

Pemeriksaan:

```bash
npm run typecheck
npm run lint
npm run build:dev
```

> Jangan pakai `npm run build` untuk pemeriksaan visual: script itu juga menjalankan `db:migrate`. Pakai `build:dev` (vite build saja).

## Mengganti konten

Semua teks, tautan, dan angka ada di [src/config/site.ts](src/config/site.ts).

- Jangan mengarang bio, harga, testimoni, atau tech stack. Placeholder `TODO` harus diganti dengan data asli.
- Tautan kosong tidak menjadi `href="#"`. Item tanpa URL tampil sebagai kartu non-fokus berlabel "Segera hadir".
- WhatsApp: `https://wa.me/6285819646958`
- Telegram: `https://t.me/jedannnarcyh`
- All Tools: `https://app.jedannn.my.id/`
- JedannNime (katalog, bukan streaming): `https://anime.jedannn.my.id/`

## Screenshot project

Letakkan file 16:10, lebar minimal 1280px:

- `public/projects/app-dark.webp`
- `public/projects/app-light.webp`
- `public/projects/anime-dark.webp`
- `public/projects/anime-light.webp`

Kalau file belum ada, kartu menampilkan mockup browser CSS. Gambar gelap/terang ditukar lewat class `.dark` / `.light`, bukan lewat JavaScript.

## URL situs

`metadata` canonical memakai, berurutan:

1. `VITE_SITE_URL`
2. `NEXT_PUBLIC_SITE_URL`
3. Default `https://jedannn.my.id`

TODO: konfirmasi origin yang benar. Jangan membuat file `.env` di workspace deploy; set variabel di lingkungan hosting.

## Tema

Pilihan lama di `localStorage["jedannn-theme"]` (`light` | `dark` | `system`) tetap terbaca. Sebelum pengunjung memilih, tema mengikuti sistem. `theme-color` diperbarui dari token `--bg`.

## Struktur

```text
src/routes/            shell dokumen + halaman
src/styles.css         token, layout, komponen
src/config/site.ts     konten
src/components/layout  header, footer, progress, back-to-top
src/components/sections
src/components/ui
src/lib/motion.ts
src/lib/theme.ts
public/avatar.png
public/banner.jpg
public/site.webmanifest
```
