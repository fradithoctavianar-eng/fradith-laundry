# Fradith Laundry – Tugas Cloud Computing (Vercel PaaS)

Katalog layanan UMKM laundry. Next.js (App Router) + Postgres Neon dari Vercel Marketplace.

## Struktur
- `app/page.js` halaman utama (nama dan NIM ada di footer, diatur di `lib/config.js`)
- `app/Catalog.js` formulir tambah produk, daftar produk, filter, kalkulator
- `app/actions.js` server action untuk menyimpan produk ke database
- `app/health/route.js` endpoint `/health`, menjalankan `SELECT 1` ke database
- `lib/db.js` koneksi database dan pembuatan tabel otomatis (isi awal 5 layanan)

## Jalankan lokal (opsional)
1. `npm install`
2. Salin `.env.example` menjadi `.env.local`, isi `DATABASE_URL` dari Neon
3. `npm run dev`, buka http://localhost:3000

## Deploy ke Vercel
1. Buat repository GitHub (public atau pastikan dosen bisa membuka), lalu `git init`, `git add .`, `git commit`, `git push` ke branch `main`.
2. Di Vercel: Add New > Project > import repository tersebut. Framework otomatis terdeteksi Next.js.
3. Di dashboard proyek: Storage (atau Marketplace) > Neon > Create/Connect. Variabel `DATABASE_URL` ditambahkan otomatis ke Environment Variables.
4. Redeploy agar variabel terbaca. Buka `https://NAMA-PROYEK.vercel.app` dan `/health`.
5. Preview: `git checkout -b ubah-teks`, ubah sedikit, push, buka Pull Request. Vercel membuat URL preview. Gabungkan ke `main`, lalu pastikan perubahan tampil di produksi.

## Penting
- Jangan commit `.env.local`. File `.gitignore` sudah mengecualikannya.
- Beberapa kali push ke `main` (misalnya mengubah teks) memperbanyak riwayat deployment untuk screenshot laporan.
