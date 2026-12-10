import directoryProfiles from "./talent-directory.json";

export type Talent = {
  id: number;
  slug: string;
  name: string;
  role: string;
  area: string;
  campus: string;
  department: string;
  program: string;
  text: string;
  about: string;
  projects: { name: string; context: string; description: string }[];
  skills: string[];
  workingStyle: string[];
  tools: string[];
  languages: string[];
  hasPortrait?: boolean;
  imageWidth: number;
  imageHeight: number;
  portfolio: string;
  email: string;
  linkedin: string;
  instagram: string;
  github?: string;
};

export const talents: Talent[] = [
  {
    id: 316,
    slug: "diah-putri-nofianti",
    name: "Diah Putri Nofianti",
    role: "UI/UX Designer",
    area: "Desain",
    campus: "Politeknik Negeri Malang",
    department: "Teknik Informatika",
    program: "Magang Kedaireka",
    text: "Merancang antarmuka SEALS, platform pembelajaran bahasa Inggris untuk siswa SMK.",
    about:
      "Diah berfokus pada perancangan antarmuka web dan mobile. Pengalamannya mencakup proyek kelompok, kerja sama dengan UMKM, serta pengembangan produk pembelajaran bersama tim SEALS di program Kedaireka.",
    projects: [
      {
        name: "SEALS",
        context: "Magang Kedaireka",
        description:
          "Antarmuka web dan mobile untuk pembelajaran bahasa Inggris bagi siswa SMK bidang pariwisata dan bisnis.",
      },
      {
        name: "Privara",
        context: "Fresh Graduate Academy",
        description:
          "Desain aplikasi konsultasi kesehatan mental daring yang dikerjakan bersama kelompok.",
      },
      {
        name: "Hansya Shop",
        context: "Work in Tech",
        description:
          "Website profil UMKM aksesori dan perlengkapan mobil di Bali.",
      },
      {
        name: "Tentu Bantu",
        context: "Proyek kampus",
        description:
          "Aplikasi mobile untuk menghitung peringkat calon penerima bantuan BLT.",
      },
      {
        name: "SIBA",
        context: "Proyek kampus",
        description:
          "Rancangan aplikasi mobile untuk informasi cuaca dan peringatan bencana alam.",
      },
    ],
    skills: ["UI Design", "Ilustrasi", "Desain grafis", "Desain game"],
    workingStyle: ["Teliti", "Kreatif", "Terorganisir"],
    tools: [
      "Figma",
      "CorelDRAW",
      "MediBang Paint",
      "Canva",
      "Adobe Flash/Animate",
    ],
    languages: [],
    imageWidth: 400,
    imageHeight: 400,
    portfolio: "https://seal.or.id/s/portfolio-diah-putri-nofianti",
    email: "diahputrinofianti@gmail.com",
    linkedin: "https://www.linkedin.com/in/diahputrinofianti",
    instagram: "https://www.instagram.com/diaputr_/",
  },
  {
    id: 326,
    slug: "vina-najahah",
    name: "Vina Najahah",
    role: "Cloud Engineer",
    area: "Teknologi",
    campus: "Universitas Negeri Malang",
    department: "Teknik Informatika",
    program: "Studi Independen Bersertifikat",
    text: "Merancang antarmuka dan infrastruktur AWS untuk Pasar Malangan, direktori UMKM lokal.",
    about:
      "Dalam program SIB bersama SEAL, Vina mengerjakan desain antarmuka serta infrastruktur AWS untuk Pasar Malangan. Pengerjaannya melibatkan praktik DevOps, pengelolaan infrastruktur melalui kode, pemantauan, dan orkestrasi container.",
    projects: [
      {
        name: "Pasar Malangan",
        context: "Studi Independen Bersertifikat",
        description:
          "Platform direktori usaha yang membantu UMKM menampilkan informasi bisnis dan terhubung dengan pelanggan. Vina berkontribusi pada UI/UX serta infrastruktur cloud menggunakan AWS.",
      },
    ],
    skills: ["DevOps", "UI/UX Design", "Pengembangan web", "Cloud Computing"],
    workingStyle: [
      "Komunikatif",
      "Pemecahan masalah",
      "Manajemen waktu",
      "Adaptif",
    ],
    tools: [
      "Laravel",
      "Bootstrap",
      "TensorFlow",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Figma",
      "Git",
      "GitHub",
    ],
    languages: ["Python", "JavaScript", "SQL", "HTML", "CSS"],
    imageWidth: 400,
    imageHeight: 400,
    portfolio: "https://seal.or.id/s/portfolio-vina-najahah",
    email: "vinanajahah24@gmail.com",
    linkedin: "https://www.linkedin.com/in/vina-najahah-8a61a7335",
    instagram: "https://www.instagram.com/vinanajahhh/",
  },
  {
    id: 342,
    slug: "nimas-virda-auliya",
    name: "Nimas Virda Auliya",
    role: "Marketing",
    area: "Pemasaran",
    campus: "Universitas Negeri Malang",
    department: "Manajemen",
    program: "Magang Mandiri",
    text: "Membuat konten Instagram SEAL bersama tim desain dan media sosial.",
    about:
      "Nimas berpengalaman menyusun copy dan mengelola konten Instagram SEAL. Ia bekerja bersama tim desain grafis dan media sosial untuk menyesuaikan pesan dengan karakter brand serta audiensnya.",
    projects: [
      {
        name: "Konten Instagram SEAL",
        context: "Magang Mandiri",
        description:
          "Penulisan copy informatif dan persuasif serta koordinasi konten dengan tim desain dan media sosial.",
      },
    ],
    skills: [
      "Copywriting",
      "Pengelolaan media sosial",
      "Dasar SEO",
      "Analisis pemasaran",
      "Perencanaan konten",
      "Interpretasi data",
    ],
    workingStyle: [
      "Storytelling",
      "Komunikasi",
      "Kerja tim",
      "Manajemen waktu",
      "Adaptif",
    ],
    tools: [
      "Microsoft Office",
      "Google Workspace",
      "Canva",
      "CapCut",
      "WordPress",
      "Notion",
    ],
    languages: [],
    imageWidth: 266,
    imageHeight: 399,
    portfolio: "https://seal.or.id/s/portfolio-nimas-virda-auliya",
    email: "nimasvirdaa@gmail.com",
    linkedin: "https://www.linkedin.com/in/nimasvirdaauliya/",
    instagram: "https://www.instagram.com/nimasvrda/",
  },
  {
    id: 287,
    slug: "mohammad-zidan-caesar-pratama",
    name: "Mohammad Zidan Caesar Pratama",
    role: "Front End Developer",
    area: "Teknologi",
    campus: "Politeknik Negeri Banyuwangi",
    department: "Teknologi Rekayasa Perangkat Lunak",
    program: "Magang Mandiri",
    text: "Membuat antarmuka web responsif dari desain Figma dengan React dan Tailwind CSS.",
    about:
      "Zidan mengembangkan antarmuka web dengan latar belakang desain UI/UX. Ia mengimplementasikan desain Figma melalui React, Laravel, JavaScript, Tailwind CSS, dan WordPress dengan perhatian pada konsistensi tampilan serta kebutuhan pengguna.",
    projects: [
      {
        name: "Pengembangan Antarmuka Web",
        context: "Pengalaman pengembangan frontend",
        description:
          "Implementasi desain menjadi antarmuka responsif, pembuatan wireframe dan prototipe, serta integrasi frontend dengan API.",
      },
    ],
    skills: [
      "Pengembangan frontend",
      "Wireframe dan prototipe",
      "Pengembangan WordPress",
      "Integrasi API",
    ],
    workingStyle: ["Belajar mandiri", "Kerja tim", "Adaptif"],
    tools: [
      "React",
      "Laravel",
      "Tailwind CSS",
      "WordPress",
      "Figma",
      "Git",
      "GitHub",
      "GitLab",
    ],
    languages: ["JavaScript", "TypeScript", "HTML", "CSS", "PHP"],
    imageWidth: 257,
    imageHeight: 321,
    portfolio: "https://seal.or.id/s/portfolio-mohammad-zidan-caesar-pratama",
    email: "tamazidan87@gmail.com",
    linkedin:
      "https://www.linkedin.com/in/mohammad-zidan-caesar-pratama-244000344/",
    instagram: "https://www.instagram.com/pratamaziidan/",
  },
  {
    id: 262,
    slug: "desy-ayurianti",
    name: "Desy Ayurianti",
    role: "Frontend Developer",
    area: "Teknologi",
    campus: "Politeknik Negeri Malang",
    department: "Teknologi Informasi",
    program: "Maganghub Kemnaker",
    text: "Mengembangkan antarmuka web dan menelusuri bug untuk memperbaiki pengalaman pengguna.",
    about:
      "Desy menekuni pengembangan frontend dan debugging. Ia memperhatikan kebutuhan pengguna dan detail visual saat mengerjakan antarmuka web.",
    projects: [],
    skills: ["Pengembangan frontend", "Debugging"],
    workingStyle: [
      "Disiplin",
      "Konsisten",
      "Teliti",
      "Berpikir analitis dan kritis",
    ],
    tools: ["React", "AngularJS", "Tailwind CSS", "Bootstrap", "Laravel"],
    languages: ["JavaScript", "TypeScript"],
    imageWidth: 213,
    imageHeight: 282,
    portfolio: "https://seal.or.id/s/portfolio-desy-ayurianti",
    email: "desii.ayurianti@gmail.com",
    linkedin: "https://www.linkedin.com/in/desyayurianti",
    instagram: "https://www.instagram.com/_desyayuu",
    github: "https://github.com/desyayuu",
  },
  {
    id: 263,
    slug: "ayu-farah-fediasha",
    name: "Ayu Farah Fediasha",
    role: "Digital Marketing",
    area: "Pemasaran",
    campus: "Politeknik Negeri Malang",
    department: "Manajemen Pemasaran",
    program: "Maganghub Kemnaker",
    text: "Mengelola konten media sosial dan berkontribusi pada kampanye digital serta acara pemasaran.",
    about:
      "Ayu memiliki pengalaman dari magang dan proyek kampus dalam kampanye digital, kolaborasi dengan influencer, serta aktivasi merek. Ia mengerjakan copy, menyunting foto dan video, serta membantu pelaksanaan acara pemasaran.",
    projects: [],
    skills: [
      "Pengelolaan media sosial",
      "Copywriting",
      "Penyuntingan foto dan video",
      "Pelaksanaan acara pemasaran",
    ],
    workingStyle: [
      "Berpikir analitis, kritis, dan logis",
      "Kepemimpinan",
      "Kerja tim",
      "Adaptif",
    ],
    tools: [
      "Kalender konten",
      "AIDA",
      "SWOT",
      "7P",
      "Customer journey mapping",
      "Instagram Insights",
      "TikTok Analytics",
      "Canva",
      "CapCut",
      "VN",
      "InShot",
      "Google Trends",
      "Microsoft Office",
      "Google Workspace",
      "Google Analytics (dasar)",
      "MySQL",
      "XAMPP",
    ],
    languages: [],
    imageWidth: 217,
    imageHeight: 289,
    portfolio: "https://seal.or.id/s/portfolio-ayu-farah-fediasha",
    email: "ayufediasha@gmail.com",
    linkedin: "https://www.linkedin.com/in/ayufarah/",
    instagram: "https://www.instagram.com/_ayufarah/",
  },
];

talents.push(...directoryProfiles);

export const talentByRoute = (id: string, slug: string) =>
  talents.find((talent) => String(talent.id) === id && talent.slug === slug);
