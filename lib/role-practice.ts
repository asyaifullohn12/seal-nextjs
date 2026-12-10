type RolePractice = {
  tags: string[];
  topics: string[];
  exercise: string;
};

const frontendPractice: RolePractice = {
  tags: ["React", "UI responsif"],
  topics: [
    "Membangun antarmuka responsif dengan HTML, CSS, dan JavaScript.",
    "Mengembangkan komponen dengan React dan mengelola state aplikasi.",
    "Mengintegrasikan API, menggunakan Git, dan menguji alur pengguna.",
  ],
  exercise:
    "Buat daftar kelas dalam React dari data contoh. Tambahkan pencarian dan tampilkan kondisi saat data dimuat, kosong, atau gagal dimuat.",
};

export const rolePractice: Partial<Record<string, RolePractice>> = {
  "frontend-developer": frontendPractice,
  "frontend-developer-2025": frontendPractice,
  "backend-developer": {
    tags: ["REST API", "SQL"],
    topics: [
      "Merancang skema basis data dan relasi antarentitas.",
      "Membuat API REST dengan validasi masukan dan penanganan kesalahan.",
      "Menguji API dan mendokumentasikan kontrak respons.",
    ],
    exercise:
      "Buat API peminjaman buku. Sertakan pengujian untuk peminjaman yang berhasil dan penolakan saat buku sudah dipinjam.",
  },
  "fullstack-developer": {
    tags: ["Web Development", "API"],
    topics: [
      "Menentukan kebutuhan fitur dan menyusun skema data.",
      "Menghubungkan formulir antarmuka dengan API dan basis data.",
      "Menguji alur pengguna dari masukan sampai data tersimpan.",
    ],
    exercise:
      "Buat aplikasi agenda untuk menambah, mengubah, dan menyaring kegiatan. Sertakan data contoh serta petunjuk menjalankan aplikasi.",
  },
  "quality-assurance": {
    tags: ["Test Case", "Bug Reporting"],
    topics: [
      "Menurunkan skenario uji dari kriteria penerimaan fitur.",
      "Menguji alur utama, kasus batas, dan regresi.",
      "Mendokumentasikan masalah agar dapat direproduksi dan diuji ulang.",
    ],
    exercise:
      "Tulis enam kasus uji untuk formulir pendaftaran kelas. Buat satu contoh laporan bug yang mencatat langkah reproduksi, hasil aktual, dan hasil yang diharapkan.",
  },
  "system-analyst": {
    tags: ["Analisis Sistem", "Diagram Alur"],
    topics: [
      "Menggali kebutuhan pengguna dan batasan proses bisnis.",
      "Memetakan alur saat ini dan merancang alur usulan.",
      "Menulis kebutuhan sistem dan kriteria penerimaan yang bisa diuji.",
    ],
    exercise:
      "Petakan alur peminjaman ruang rapat yang masih memakai chat. Buat diagram usulan dan tiga kriteria penerimaan untuk mencegah bentrok jadwal.",
  },
  "data-scientist": {
    tags: ["Pemodelan Data", "Evaluasi Model"],
    topics: [
      "Memeriksa kualitas data dan mengeksplorasi pola awal.",
      "Membangun model pembanding dan memilih metrik evaluasi.",
      "Menjelaskan kinerja dan keterbatasan model kepada tim.",
    ],
    exercise:
      "Gunakan data penjualan contoh untuk memprediksi permintaan mingguan. Bandingkan model sederhana dengan rata-rata historis dan jelaskan cara mengevaluasinya.",
  },
  "mobile-developer": {
    tags: ["Mobile UI", "Penyimpanan Lokal"],
    topics: [
      "Membangun navigasi dan komponen antarmuka seluler.",
      "Mengelola state, penyimpanan lokal, dan respons API.",
      "Menguji tampilan dan alur saat koneksi jaringan terbatas.",
    ],
    exercise:
      "Buat aplikasi daftar tugas dua layar. Pengguna bisa menandai tugas selesai, dan perubahan tetap tersimpan setelah aplikasi dibuka ulang.",
  },
  "data-analyst": {
    tags: ["SQL", "Visualisasi Data"],
    topics: [
      "Membersihkan data dan menggabungkan tabel dengan SQL.",
      "Mendefinisikan metrik dan memilih visualisasi yang sesuai.",
      "Menyusun ringkasan temuan yang bisa ditindaklanjuti.",
    ],
    exercise:
      "Analisis data transaksi contoh. Buat grafik penjualan bulanan, bandingkan kategori produk, dan rangkum dua temuan beserta keterbatasan datanya.",
  },
  "ai-engineer": {
    tags: ["Integrasi AI", "Evaluasi Model"],
    topics: [
      "Memilih pendekatan AI untuk kebutuhan pengguna yang terukur.",
      "Menyiapkan data uji dan menilai ketepatan keluaran model.",
      "Mengintegrasikan model sambil menangani respons yang tidak pasti.",
    ],
    exercise:
      "Buat prototipe pencarian jawaban dari dokumen FAQ contoh. Uji lima pertanyaan, termasuk pertanyaan yang jawabannya tidak ada di dokumen.",
  },
  "kol-specialist": {
    tags: ["Riset Kreator", "Campaign Brief"],
    topics: [
      "Menilai kecocokan kreator berdasarkan audiens dan tujuan kampanye.",
      "Menyusun brief, jadwal, dan kebutuhan materi kerja sama.",
      "Mengevaluasi keluaran kampanye dengan metrik yang relevan.",
    ],
    exercise:
      "Pilih tiga kreator fiktif untuk kampanye kelas digital. Jelaskan kriteria prioritas dan tulis brief kerja sama untuk satu kreator.",
  },
  "gis-engineer": {
    tags: ["Data Spasial", "Pemetaan"],
    topics: [
      "Memeriksa koordinat, sistem proyeksi, dan kualitas data spasial.",
      "Mengolah layer dan melakukan analisis jarak atau cakupan.",
      "Menyusun peta dengan simbol dan legenda yang mudah dibaca.",
    ],
    exercise:
      "Gunakan data titik fasilitas umum contoh. Buat peta cakupan 500 meter, tampilkan legendanya, dan jelaskan pemilihan sistem proyeksi.",
  },
  "project-manager-associate": {
    tags: ["Perencanaan Proyek", "Manajemen Risiko"],
    topics: [
      "Memecah ruang lingkup menjadi tugas, tenggat, dan dependensi.",
      "Memprioritaskan risiko dan menyiapkan langkah mitigasi.",
      "Menyampaikan perkembangan dan keputusan kepada pemangku kepentingan.",
    ],
    exercise:
      "Susun rencana peluncuran situs dalam dua minggu. Tandai dependensi utama, pilih satu risiko yang harus ditangani lebih dulu, dan tulis pembaruan status untuk tim.",
  },
  "project-administrator": {
    tags: ["Dokumentasi", "Pelaporan"],
    topics: [
      "Menata dokumen, versi, dan riwayat keputusan proyek.",
      "Mencatat penanggung jawab dan tenggat tindak lanjut.",
      "Menyiapkan laporan progres yang konsisten dan mudah diperiksa.",
    ],
    exercise:
      "Ubah catatan rapat proyek contoh menjadi notulen, daftar tindak lanjut, dan catatan keputusan. Tandai informasi yang masih perlu dikonfirmasi.",
  },
  "technical-writer": {
    tags: ["Dokumentasi API", "Panduan Pengguna"],
    topics: [
      "Menentukan kebutuhan pembaca dan struktur dokumentasi.",
      "Menulis panduan langkah demi langkah dan contoh penggunaan.",
      "Memvalidasi petunjuk agar mudah diikuti tanpa konteks tambahan.",
    ],
    exercise:
      "Tulis panduan mulai cepat untuk API katalog contoh. Sertakan satu permintaan, contoh respons, dan cara menangani satu kesalahan umum.",
  },
  "ui-ux-designer": {
    tags: ["Desain UI/UX", "Prototyping"],
    topics: [
      "Merumuskan masalah dari kebutuhan dan perilaku pengguna.",
      "Menyusun alur, wireframe, dan prototipe yang bisa diuji.",
      "Mengevaluasi aksesibilitas dan mendokumentasikan keputusan desain.",
    ],
    exercise:
      "Rancang alur pendaftaran kelas di ponsel, dari memilih jadwal hingga konfirmasi. Tunjukkan satu kondisi kesalahan dan jelaskan cara pengguna memulihkannya.",
  },
  "graphic-designer": {
    tags: ["Desain Visual", "Tipografi"],
    topics: [
      "Menerjemahkan brief menjadi arah visual sesuai identitas merek.",
      "Mengatur hierarki, tipografi, dan komposisi.",
      "Mengadaptasi desain ke kanal dan ukuran yang berbeda.",
    ],
    exercise:
      "Buat visual pengumuman webinar dalam format feed dan story. Gunakan satu sistem tipografi dan jelaskan perubahan komposisi pada kedua format.",
  },
  "digital-marketing-specialist": {
    tags: ["Strategi Konten", "Analitik Kampanye"],
    topics: [
      "Menetapkan segmen audiens, kanal, dan tujuan kampanye.",
      "Menyusun kalender konten dan variasi pesan untuk pengujian.",
      "Membaca performa dan menentukan perbaikan kampanye.",
    ],
    exercise:
      "Buat rencana kampanye satu minggu untuk kelas daring. Tentukan dua kanal, contoh pesan, dan metrik untuk menilai kontribusi tiap kanal.",
  },
  "business-development": {
    tags: ["Riset Pasar", "Kemitraan"],
    topics: [
      "Memetakan segmen calon mitra berdasarkan kebutuhan dan peluang.",
      "Merumuskan nilai kerja sama yang dapat diuji.",
      "Menyusun prioritas pendekatan dan cara menilai hasilnya.",
    ],
    exercise:
      "Pilih dua segmen calon mitra untuk program pelatihan digital. Jelaskan prioritas Anda dan buat rancangan kerja sama satu halaman untuk segmen utama.",
  },
  accounting: {
    tags: ["Pencatatan", "Rekonsiliasi"],
    topics: [
      "Mengelompokkan transaksi berdasarkan bukti dan jenis akun.",
      "Menyusun pencatatan serta melakukan rekonsiliasi kas.",
      "Menelusuri selisih dan mencatat informasi yang perlu dikonfirmasi.",
    ],
    exercise:
      "Catat sepuluh transaksi kas contoh, cocokkan dengan mutasi rekening, dan jelaskan satu selisih yang masih perlu ditelusuri.",
  },
  "human-resource-development": {
    tags: ["Rekrutmen", "Onboarding"],
    topics: [
      "Menyusun kriteria posisi dan panduan wawancara.",
      "Menyiapkan orientasi peserta serta tindak lanjutnya.",
      "Mengelola data kandidat dengan pembatasan akses yang tepat.",
    ],
    exercise:
      "Buat panduan wawancara untuk satu posisi magang dan rencana orientasi minggu pertama. Gunakan data kandidat fiktif dalam contoh dokumen.",
  },
  "account-executive": {
    tags: ["Komunikasi Klien", "Follow-up"],
    topics: [
      "Menggali kebutuhan klien dan mencatat ruang lingkup diskusi.",
      "Menyusun tindak lanjut dan mengoordinasikan permintaan dengan tim.",
      "Menyampaikan perubahan jadwal atau ruang lingkup kepada klien.",
    ],
    exercise:
      "Tulis email tindak lanjut dari rapat klien fiktif. Rangkum kesepakatan, pertanyaan terbuka, dan jadwal tindak lanjut untuk tiap pihak.",
  },
  "administration-2025": {
    tags: ["Pengarsipan", "Spreadsheet"],
    topics: [
      "Menata dokumen administrasi dengan penamaan dan versi yang konsisten.",
      "Memeriksa kelengkapan data serta mencatat tindak lanjut.",
      "Menyusun ringkasan administrasi dari lembar kerja.",
    ],
    exercise:
      "Rapikan daftar pengajuan contoh, tandai entri ganda atau tidak lengkap, lalu buat ringkasan tindak lanjut untuk penanggung jawab.",
  },
};
