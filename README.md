# SEAL

Situs Social Economic Accelerator Lab berisi profil organisasi, program, direktori magang, Talent Pool, Wawasan, dan kontak. Versi ini memakai Next.js 16 (App Router), React 19, TypeScript, CSS, dan PostgreSQL untuk penyimpanan lamaran.

## Menjalankan di komputer lokal

Gunakan Node.js 24 dan npm. Jalankan dari folder proyek.

```bash
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Untuk mencoba build produksi, hentikan server pengembangan terlebih dahulu.

```bash
npm run typecheck
npm run build
npm start
```

## Formulir magang

Buka **Karir**, pilih posisi yang tersedia, lalu klik **Lamar Sekarang**. Formulir menerima satu CV PDF hingga 4 MB. Setelah formulir dan CV tersimpan, halaman konfirmasi menampilkan nomor pengiriman.

Isian formulir dan CV disimpan bersama di tabel privat `seal_recruitment.applications` sebagai JSON dan PDF. Halaman konfirmasi hanya membaca judul posisi, jenis pengiriman, dan tanggal.

Untuk menguji formulir secara lokal, siapkan database PostgreSQL, salin `.env.example` ke `.env.local`, lalu isi `DATABASE_URL`. Siapkan skema sebelum mengirim lamaran pertama.

```bash
npm run db:migrate
```

Jika instalasi lama memiliki berkas SQLite, impor dari cadangan yang konsisten ke database tujuan. Skrip mempertahankan nomor pengiriman dan CV, melewati pengiriman yang sudah tersimpan, dan membatalkan impor saat menemukan nomor yang sama dengan data berbeda.

```bash
npm run db:migrate -- --from-sqlite /path/to/applications.sqlite
```

Katalog posisi ada di `lib/vacancies.ts`. Posisi berstatus `open` atau `urgent` menerima lamaran. Posisi berstatus `closed` tetap dapat dibaca.

## Deploy Preview ke Vercel

Hubungkan folder ini ke proyek Vercel dengan `vercel link`. Sambungkan PostgreSQL, misalnya Neon dari Vercel Marketplace, ke environment **Preview**. Gunakan database Preview terpisah dengan data uji.

Aplikasi membaca URL pooled dari `DATABASE_URL`. Terapkan [skema lamaran](db/applications.sql) melalui SQL Editor database Preview. Jika memakai CLI, tarik variabel lingkungan Preview, lalu jalankan migrasi skema dan deploy.

```bash
vercel env pull .env.preview.local --environment=preview
node --env-file=.env.preview.local scripts/migrate-applications.mjs
vercel deploy --environment=preview
```

Biarkan `SEAL_SITE_ORIGIN` kosong untuk URL Preview yang dibuat Vercel. Gunakan variabel ini jika Anda menjalankan situs di balik reverse proxy dengan origin tetap.

## Mengunggah ke GitHub

Buat repositori kosong di akun GitHub Anda. Ganti alamat contoh di bawah dengan alamat repositori tersebut.

```bash
git init -b main
git add .
git commit -m "Initial SEAL Next.js website"
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

Jika repositori tujuan sudah berisi commit, klon repositori tersebut dan salin isi folder ini ke dalam hasil klon. Periksa perubahan sebelum commit dan push.

## Struktur proyek

- `app/` memuat halaman, navigasi, gaya, dan API lamaran.
- `lib/vacancies.ts` memuat program dan data posisi.
- `lib/applications-store.ts` mengelola database dan konfirmasi.
- `db/applications.sql` memuat skema PostgreSQL.
- `public/` memuat font Onest, logo, foto, dan ilustrasi.

Teks, angka capaian, serta foto organisasi merujuk pada [situs resmi SEAL](https://seal.or.id/). Font Onest disertakan dengan lisensi OFL.
