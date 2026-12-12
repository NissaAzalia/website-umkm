# Website Profil UMKM - Florist

Website statis untuk memperkenalkan profil usaha, katalog produk bunga & hadiah, galeri media, serta halaman kontak UMKM **Florist** (UMKM fiktif di Batang, Jawa Tengah).

## Fitur

- **5 Halaman Utama:**
  - `index.html`: Beranda, hero section dengan tombol promo interaktif, produk unggulan, jam buka & lokasi, serta tautan WhatsApp.
  - `tentang.html`: Cerita usaha, foto tim Florist, dan nilai usaha (menggunakan grid & card Bootstrap 5).
  - `produk.html`: Katalog produk dinamis dari `data/products.json`, filter kategori, tombol sembunyikan kartu, produk pilihan, dan tabel daftar harga.
  - `galeri.html`: Dokumentasi media usaha dan pemutar audio (`assets/audio/intrumen.mp3`).
  - `kontak.html`: Form kontak dengan validasi, preview data, penyimpanan preferensi (`localStorage`), dan form langganan newsletter.
- **Aksesibilitas & Navigasi:** HTML semantik, *skip link* ke konten utama, `aria-live` untuk status dinamis, serta menu hamburger responsif untuk tampilan mobile (`js/nav.js`).
- **Styling:** CSS responsif dengan *custom properties* (`css/style.css`) dan Bootstrap 5.3.8 pada halaman `produk.html` dan `tentang.html`.
- **JavaScript:** Fetch API (`js/catalog-api.js`), validasi form & `localStorage` (`js/form.js`), validasi newsletter (`js/newsletter.js`), promo interaktif (`js/script.js`), dan toggle menu (`js/nav.js`).

## Cara Menjalankan

1. Buka folder proyek di VS Code.
2. Jalankan menggunakan **Live Server** atau server statis lokal (wajib memakai server lokal agar `fetch("data/products.json")` di `produk.html` dapat berjalan).
3. Buka `index.html` melalui browser.

## Live URL
https://website-umkm-delta.vercel.app/

## Catatan QA


- **Console:** Tidak ada error JavaScript di seluruh halaman (`index.html`, `tentang.html`, `produk.html`, `galeri.html`, `kontak.html`).
- **Network:** Seluruh aset (CSS, JS, gambar `.svg`/`.jpg`, audio `.mp3`, dan `data/products.json`) termuat dengan status `200 OK`.
- **Lighthouse:**
  - Performance: `50`
  - Accessibility: `96`
  - Best Practices: `96`
  - SEO: `91`
  - Isu prioritas: `Optimasi ukuran aset gambar (assets/images/*.svg berukuran 1,3–2,7 MB) dan pemuatan aset eksternal untuk meningkatkan skor Performance.`
