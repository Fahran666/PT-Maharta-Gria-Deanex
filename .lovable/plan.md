Rencana implementasi berdasarkan permintaan Anda:

## 1. Konversi Proyek ke Vite + React Murni

Karena Anda memilih konversi penuh, setup proyek akan diubah dari TanStack Start menjadi aplikasi Vite React SPA murni tanpa TanStack Router/Query.

- **package.json**: hapus `@tanstack/react-start`, `@tanstack/react-router`, `@tanstack/react-query`, `@tanstack/router-plugin`, `nitro`, dan `@lovable.dev/vite-tanstack-config`. Tambahkan `@vitejs/plugin-react`.
- **vite.config.ts**: ganti dengan konfigurasi Vite murni yang memuat plugin React, Tailwind CSS, dan path alias `@/*`.
- **index.html**: buat file root HTML standar Vite yang memuat `src/main.tsx`.
- **src/main.tsx**: buat entry React 19 dengan `createRoot` dan render `<App />`.
- **src/App.tsx**: buat root component yang merender halaman kontak.
- **Bersihkan file TanStack**: hapus `src/router.tsx`, `src/server.ts`, `src/start.ts`, dan direktori `src/routes/` karena tidak lagi digunakan.
- **Tailwind**: pertahankan `src/styles.css` sebagai entry CSS (mungkin disederhanakan jika perlu).

## 2. Membuat Halaman Kontak (Komponen Terpisah)

Semua komponen dibuat sebagai Functional Component murni React + Tailwind CSS. Tidak menggunakan TanStack, tidak menggunakan shadcn, hanya React state standar jika diperlukan. Ikon menggunakan `lucide-react` yang sudah terpasang.

### Komponen yang dibuat:

#### A. Navbar (`src/components/Navbar.tsx`)
- Kiri: logo teks **"PT MAHARTA GRIA DEANEX"** dengan "PT" berwarna biru tua dan sisanya kombinasi biru tua + merah, font tebal.
- Tengah: menu navigasi — Beranda, Tentang Kami, Layanan, Karir, Berita, Kontak. Menu "Kontak" aktif dengan teks merah dan garis bawah merah. Menu lain biru tua/hitam.
- Kanan: tombol solid merah dengan sudut membulat bertuliskan **"Hubungi Kami"**.

#### B. ContactHeader (`src/components/ContactHeader.tsx`)
- Judul besar **"Hubungi Kami"** warna biru tua.
- Breadcrumb kecil: "Beranda > Hubungi Kami" dengan "Hubungi Kami" berwarna merah.

#### C. ContactCards (`src/components/ContactCards.tsx`)
- Layout grid 2 kolom (responsif menjadi 1 kolom di mobile).
- **Kartu Kiri (Telepon)**: latar putih, border/bayangan halus, icon telepon dalam lingkaran, teks "Telepon", nomor besar tebal "021-2784-3336" warna biru tua, garis pemisah tipis, deskripsi kecil.
- **Kartu Kanan (Perusahaan)**: latar abu-abu sangat muda/biru pucat, icon gedung dalam lingkaran, judul "PT Maharta Gria Deanex", garis pemisah merah pendek, paragraf deskripsi layanan penagihan.

#### D. BottomBanner (`src/components/BottomBanner.tsx`)
- Kotak panjang full-width dalam container, latar putih, border tipis.
- Kiri: icon headset putih dalam lingkaran biru tua.
- Tengah: teks tebal "Kami siap menjadi mitra terbaik untuk solusi penagihan Anda." dan deskripsi di bawahnya.
- Kanan: icon headset dengan gelembung chat.

## 3. Integrasi & Penyesuaian

- **src/App.tsx**: merender `Navbar`, `ContactHeader`, `ContactCards`, dan `BottomBanner` dalam layout container.
- **SEO/Metadata**: tambahkan metadata dasar di `index.html` (title, description, viewport).
- **Responsif**: semua komponen menggunakan utility Tailwind untuk tampilan desktop dan mobile.

## 4. Verifikasi

- Jalankan `bun run build` untuk memastikan tidak ada error.
- Jalankan preview/dev untuk memverifikasi tampilan halaman.

---

Catatan: gambar lampiran tidak ditemukan di upload, jadi implementasi mengikuti deskripsi detail yang Anda berikan. Jika Anda memiliki gambar referensi, silakan unggah agar saya bisa menyesuaikan lebih akurat.