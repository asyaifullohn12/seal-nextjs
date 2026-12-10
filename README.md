# SEAL

Situs Social Economic Accelerator Lab memuat profil organisasi, program, lowongan magang, Talent Pool, Wawasan, dan kontak. Situs ini memakai Next.js 16 (App Router), React 19, TypeScript, dan PostgreSQL untuk menyimpan lamaran.

## Jalankan secara lokal

Gunakan Node.js 24. Jalankan perintah berikut dari folder proyek.

```bash
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Untuk mengecek tipe dan mencoba build produksi, hentikan server pengembangan, lalu jalankan perintah berikut.

```bash
npm run typecheck
npm run build
npm start
```

## Formulir magang

Buka **Karir**, pilih posisi yang tersedia, lalu klik **Lamar Sekarang**. Formulir menerima satu CV PDF hingga 4 MB. Setelah formulir dan CV tersimpan, halaman konfirmasi menampilkan nomor pengiriman.

Siapkan PostgreSQL untuk menguji formulir. Salin `.env.example` ke `.env.local`, isi `DATABASE_URL`, lalu terapkan skema sebelum mengirim lamaran pertama.

```bash
npm run db:migrate
```

Isian formulir dan CV disimpan bersama di `seal_recruitment.applications` sebagai JSON dan PDF. Halaman konfirmasi mengambil judul posisi, jenis pengiriman, dan tanggal. Gunakan data fiktif dan CV contoh saat menguji formulir di Preview. Simpan URL database di variabel server dan jauhkan cadangan lamaran dari repositori.

Untuk memindahkan lamaran lama, impor dari cadangan SQLite yang konsisten. Skrip mempertahankan nomor pengiriman dan CV, melewati pengiriman yang sudah tersimpan, dan membatalkan impor jika nomor yang sama berisi data berbeda.

```bash
npm run db:migrate -- --from-sqlite /path/to/applications.sqlite
```

Formulir membatasi pengiriman menjadi 8 percobaan per 10 menit dari satu alamat IPv4 atau satu jaringan IPv6 /64. Percobaan yang melewati batas menerima respons `429` dengan waktu tunggu. Batas ini juga berlaku saat situs digunakan tanpa login. Jalankan migrasi skema sebelum memasang versi yang memakai batas pengiriman.

Posisi diatur di `lib/vacancies.ts`. Status `open` dan `urgent` menerima lamaran. Posisi `closed` tetap bisa dibaca.

### Verifikasi Turnstile

Gunakan widget Cloudflare Turnstile mode Managed dengan hostname `seal-preview.vercel.app`. Isi `TURNSTILE_SITE_KEY` dan `TURNSTILE_SECRET_KEY` untuk environment **Preview** di Vercel. Simpan secret hanya sebagai variabel server.

Jalankan migrasi skema sebelum deploy. Server memverifikasi token sebelum membaca CV dan hanya menerima satu pengiriman untuk setiap token. Formulir tetap bisa diakses tanpa akun. Di komputer lokal, kosongkan kedua variabel atau gunakan [kunci uji resmi Cloudflare](https://developers.cloudflare.com/turnstile/troubleshooting/testing/).

## GitHub dan Vercel Preview

Kode ada di [repositori privat SEAL](https://github.com/asyaifullohn12/seal-nextjs). Setiap push ke branch `preview` memicu build otomatis di Vercel. Setelah build berhasil, [Preview SEAL](https://seal-preview.vercel.app) menampilkan versi terbaru dan bisa dibuka tanpa login Vercel.

### Push perubahan

Dari folder proyek, pindah ke branch `preview` dan ambil perubahan terbaru sebelum mulai mengedit.

```bash
git switch preview
git pull --ff-only origin preview
```

Setelah perubahan siap, tambahkan file yang ingin dikirim. Contoh untuk perubahan README.

```bash
git add README.md
git commit -m "Perbarui panduan SEAL"
git push origin preview
git rev-parse --short HEAD
```

### Cek hasil deploy

1. Buka [Deployments proyek SEAL](https://vercel.com/syain/seal-nextjs/deployments) dan cari commit yang baru di-push.
2. Pastikan branch-nya `preview` dan environment-nya **Preview**. Tunggu status **Ready**. Jika build gagal, buka **Build Logs** pada deployment tersebut.
3. Buka [Preview SEAL](https://seal-preview.vercel.app) di jendela privat dan cek halaman yang diubah.

### Siapkan database Preview

Neon terhubung ke environment **Preview**. Untuk database Preview baru, terapkan [skema lamaran](db/applications.sql) lewat SQL Editor atau jalankan migrasi dari CLI.

```bash
vercel link
vercel env pull .env.preview.local --environment=preview
node --env-file=.env.preview.local scripts/migrate-applications.mjs
```

Biarkan `SEAL_SITE_ORIGIN` kosong untuk URL Preview yang dibuat Vercel. Isi variabel ini jika aplikasi berjalan di balik reverse proxy dengan origin tetap.

## Struktur proyek

- `app/` berisi halaman, gaya, dan API lamaran.
- `lib/vacancies.ts` memuat program dan data posisi.
- `lib/applications-store.ts` menyimpan lamaran dan mengambil data konfirmasi.
- `db/applications.sql` memuat skema PostgreSQL.
- `public/` berisi font Onest, logo, foto, dan ilustrasi.

Teks, angka capaian, dan foto organisasi merujuk pada [situs resmi SEAL](https://seal.or.id/). Font Onest disertakan dengan [lisensi OFL](public/fonts/OFL-Onest.txt).
