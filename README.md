# Semua Kawan — Company Profile Toko Bangunan

Website company profile untuk toko bangunan **Semua Kawan**, dibuat dengan Vue 3 (Composition API) + Vite + Tailwind CSS. Desain mengikuti file Figma (versi Desktop 1440px, Tablet 768px, dan Mobile 390px).

## Menjalankan project

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Build produksi:

```bash
npm run build
npm run preview
```

## Halaman (Vue Router)

| Route       | Halaman       |
| ----------- | ------------- |
| `/`         | Beranda       |
| `/tentang`  | Tentang Kami  |
| `/layanan`  | Layanan       |
| `/tips`     | Tips & Panduan|
| `/kontak`   | Kontak        |
| `*`         | 404           |

Judul dokumen diperbarui otomatis per halaman lewat `router.afterEach`.

## Komponen

Header & navigasi:
`AppHeader`, `NavBar`, `MobileMenu`, `BrandLogo`, `FloatingWhatsApp`, `AppFooter`

Konten & UI:
`PageIntro`, `SectionHeading`, `ServiceCard`, `TestimonialCard`, `TeamCard`, `ArticleCard`, `CalloutCard`, `ContactForm`, `MapPlaceholder`, `AppModal`, `ServiceModal`

Data terpusat ada di `src/data/content.js` dan `src/data/navigation.js`.

## Fitur interaktif

1. **Form kontak** (`ContactForm`) — validasi nama/email/pesan + pesan sukses.
2. **Modal detail layanan** (`ServiceModal`) — klik kartu layanan di halaman Layanan; modal bisa dibuka lewat URL `?layanan=slug`, ditutup dengan tombol X, klik backdrop, atau tombol Escape.
3. **Filter kategori artikel** di halaman Tips & Panduan.
4. **Menu mobile** dengan drawer dan overlay.

## Catatan aset

- Font: Inter (lokal lewat `@fontsource-variable/inter`).
- Ikon: Font Awesome Free (`@fortawesome/fontawesome-free`).
- Foto: diekspor dari desain Figma di `src/assets/images/` (JPEG).
- Nomor WhatsApp, email, alamat, dan profil tim masih berupa data contoh.

## Struktur

```
src/
  assets/images/     foto hasil ekspor Figma
  components/        17 komponen SFC
  data/              data navigasi + konten
  router/            konfigurasi Vue Router
  views/             6 view halaman
  style.css          tema Tailwind v4 + class utilitas bersama
```
