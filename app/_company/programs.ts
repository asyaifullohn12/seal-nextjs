import { openInternshipsLabel, openInternshipsPath } from "../../lib/vacancies";

export const programs = [
  {
    slug: "magang-mandiri",
    name: "Magang Mandiri",
    availability: "Pendaftaran dibuka",
    type: "Magang",
    photos: [
      {
        image: "program-10",
        alt: "Pertemuan daring peserta Magang Mandiri SEAL",
      },
      {
        image: "program-10",
        framing: "close-up" as const,
        alt: "Tampilan dekat pertemuan daring Magang Mandiri SEAL",
      },
    ],
    summary:
      "Kerjakan proyek teknologi dan bisnis digital bersama mentor SEAL.",
    description:
      "Magang Mandiri memberi mahasiswa dan lulusan baru kesempatan mengerjakan proyek industri bersama tim SEAL.",
    activityHeading: "Dari Awal Proyek hingga Presentasi",
    activityIntro:
      "Tugas peserta mengikuti kebutuhan tim, mulai dari pengembangan sistem hingga analisis dan pengembangan bisnis.",
    activities: [
      {
        title: "Kerjakan Tugas Proyek",
        description: "Ikuti alur kerja proyek dari awal hingga akhir.",
      },
      {
        title: "Diskusi dengan Mentor",
        description:
          "Bahas keputusan teknis atau bisnis yang muncul selama proyek.",
      },
      {
        title: "Presentasikan Hasil",
        description: "Berlatih menjelaskan pekerjaan dan hasilnya kepada tim.",
      },
    ],
    cta: openInternshipsLabel,
    action: openInternshipsPath,
    source: "https://seal.or.id/",
  },
  {
    slug: "maganghub",
    name: "MagangHub Kemnaker",
    type: "Magang",
    photos: [
      {
        image: "program-9",
        alt: "Foto bersama peserta MagangHub Kemnaker di SEAL",
      },
      {
        // https://www.kemnaker.go.id/news/detail/maganghub-batch-3a-resmi-dimulai-55364-peserta-siap-jalani-program-pemagangan
        image: "maganghub-pembukaan-nasional",
        alt: "Suasana pembukaan program MagangHub nasional di Gedung Vokasi Kemnaker",
      },
    ],
    summary:
      "Terapkan keahlian di tempat kerja melalui program magang nasional Kemnaker.",
    description:
      "MagangHub adalah program pemagangan nasional Kemnaker bagi lulusan perguruan tinggi. Jadwal seleksi tersedia di portal MagangHub.",
    activityHeading: "Pengalaman Kerja di SEAL",
    activityIntro:
      "Peserta MagangHub di SEAL pernah terlibat dalam proyek cloud, pengolahan data, dan pengembangan sistem.",
    activities: [
      {
        title: "Tugas dalam Tim",
        description:
          "Terapkan pengetahuan dari kuliah saat mengerjakan tugas tim.",
      },
      {
        title: "Bimbingan Mentor Industri",
        description: "Pelajari alur dan cara kerja tim di lingkungan industri.",
      },
    ],
    cta: "Buka portal MagangHub",
    action: "https://maganghub.kemnaker.go.id/",
    source: "https://maganghub.kemnaker.go.id/",
  },
  {
    slug: "cyber-defense",
    name: "Cyber Defense Academy",
    type: "Akademi",
    photos: [
      {
        image: "program-2",
        alt: "Peserta berkumpul di ruang Cyber Defense Academy",
      },
      {
        // https://seal.or.id/article/57/langkah-besar-kek-singhasari-cda-resmi-dibuka-menteri-dan-gubernur-jatim-dukung-penguatan-keamanan-siber
        image: "cyber-defense-kegiatan",
        alt: "Kolase kegiatan Cyber Defense Academy di KEK Singhasari",
      },
    ],
    summary:
      "Pelajari keamanan siber lewat studi kasus dan simulasi perlindungan sistem.",
    description:
      "Cyber Defense Academy membahas dasar keamanan informasi dan penerapannya untuk melindungi sistem serta data.",
    activityHeading: "Studi Kasus dan Simulasi Keamanan",
    activityIntro:
      "Peserta memakai studi kasus untuk memahami risiko dan membahas pilihan perlindungan bersama mentor.",
    activities: [
      {
        title: "Analisis Ancaman",
        description:
          "Kenali ancaman dan nilai risikonya terhadap sistem serta data.",
      },
      {
        title: "Simulasi Perlindungan",
        description:
          "Pelajari langkah perlindungan untuk risiko yang ditemukan saat simulasi.",
      },
      {
        title: "Diskusi dengan Mentor",
        description:
          "Bahas cara menerapkan langkah keamanan sesuai kebutuhan industri.",
      },
    ],
    cta: "Tanyakan tentang akademi",
    action: "/kontak",
    source: "https://seal.or.id/",
  },
  {
    slug: "studi-independen",
    name: "Studi Independen Bersertifikat",
    type: "Pembelajaran",
    photos: [
      {
        image: "program-1",
        alt: "Peserta dan mitra berkumpul pada Demo Day Studi Independen Bersertifikat",
      },
      {
        // https://ikom.fisipol.unesa.ac.id/index.php/post/mengenal-profesi-content-creator-communication-strategist-joy-sigiro-dan-bella-putri-ikuti-studi-independen-bersertifikat-di-seal
        image: "studi-independen-sesi-daring",
        alt: "Perkenalan tim mentor dalam sesi daring Studi Independen Bersertifikat SEAL",
      },
    ],
    summary:
      "Ikuti pelatihan intensif sambil mengerjakan proyek dari mitra industri.",
    description:
      "Program Kampus Merdeka ini memberi mahasiswa kesempatan membangun portofolio dan mendapat pengakuan kompetensi. Konversi SKS bisa dibicarakan dengan kampus masing-masing.",
    activityHeading: "Pelatihan dan Proyek Industri",
    activityIntro:
      "Praktisi mendampingi mahasiswa saat mengerjakan proyek dari mitra industri.",
    activities: [
      {
        title: "Persiapan Proyek",
        description:
          "Pelajari materi dan keterampilan yang dibutuhkan untuk proyek.",
      },
      {
        title: "Praktik dalam Tim",
        description:
          "Terapkan materi pelatihan saat menyelesaikan tugas bersama tim.",
      },
      {
        title: "Dokumentasi Hasil",
        description:
          "Catat hasil proyek dan keterampilan yang bisa ditampilkan di portofolio.",
      },
    ],
    cta: "Tanyakan tentang program",
    action: "/kontak",
    source: "https://seal.or.id/",
  },
];
