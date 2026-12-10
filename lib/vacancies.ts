export type Opportunity = {
  slug: string;
  title: string;
  category: string;
  status: "program" | "open" | "urgent" | "closed";
  summary: string;
  audience: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
  duration?: string;
  arrangement?: string;
  deadline?: string;
  technicalTestUrl?: string;
  period: string;
  source: string;
  portfolioRequired?: boolean;
  applicationUrl?: string;
};

export const officialRegistrationUrl = "https://seal.or.id/s/B1-2027";
export const openInternshipsPath = "/magang?status=active#peluang";
export const openInternshipsLabel = "Lihat posisi terbuka";
export const officialTechnicalTestUrl =
  "https://seal.or.id/s/TechnicalTestSEALMagangBatch1_2027";
export const officialProgram = "https://www.instagram.com/seal.or.id/";
export const statusLabel = {
  program: "Pengumuman program",
  open: "Dibuka",
  urgent: "Segera Dibutuhkan",
  closed: "Tutup",
} satisfies Record<Opportunity["status"], string>;
const historicRequirements =
  "Mahasiswa D3 semester 5 atau S1/D4 semester 5 atau 7. Lulusan baru juga dapat melamar pada periode ini.";

const roleDescriptions: (Pick<
  Opportunity,
  "slug" | "title" | "category" | "summary"
> & { status?: Exclude<Opportunity["status"], "program"> })[] = [
  {
    slug: "frontend-developer",
    title: "Frontend Developer",
    category: "Teknologi",
    status: "urgent",
    summary:
      "Pengembangan antarmuka website dan pengalaman pengguna di browser.",
  },
  {
    slug: "backend-developer",
    title: "Backend Developer",
    category: "Teknologi",
    status: "urgent",
    summary:
      "Pengembangan layanan di sisi server, API, dan pengelolaan data aplikasi.",
  },
  {
    slug: "fullstack-developer",
    title: "Fullstack Developer",
    category: "Teknologi",
    summary:
      "Pengembangan aplikasi web dari antarmuka hingga layanan di sisi server.",
  },
  {
    slug: "quality-assurance",
    title: "Quality Assurance",
    category: "Teknologi",
    summary:
      "Pengujian aplikasi dan pemeriksaan kualitas fitur sebelum digunakan.",
  },
  {
    slug: "system-analyst",
    title: "System Analyst",
    category: "Teknologi",
    summary:
      "Analisis kebutuhan pengguna dan alur sistem untuk pengembangan aplikasi.",
  },
  {
    slug: "data-scientist",
    title: "Data Scientist",
    category: "Data & AI",
    summary:
      "Pengolahan data dan pemodelan untuk memahami pola serta menjawab kebutuhan proyek.",
  },
  {
    slug: "mobile-developer",
    title: "Mobile Developer",
    category: "Teknologi",
    summary:
      "Pengembangan aplikasi mobile dengan antarmuka dan fungsi yang mudah digunakan.",
  },
  {
    slug: "data-analyst",
    title: "Data Analyst",
    category: "Data & AI",
    summary:
      "Analisis dan visualisasi data untuk membantu tim memahami hasil dan mengambil keputusan.",
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    category: "Data & AI",
    summary:
      "Pengembangan solusi berbasis kecerdasan buatan untuk kebutuhan proyek.",
  },
  {
    slug: "kol-specialist",
    title: "KOL Specialist",
    category: "Pemasaran",
    summary:
      "Riset kreator dan koordinasi kerja sama untuk kebutuhan komunikasi brand.",
  },
  {
    slug: "gis-engineer",
    title: "GIS Engineer",
    category: "Teknologi",
    summary: "Pengolahan data geografis dan pengembangan solusi berbasis peta.",
  },
  {
    slug: "project-manager-associate",
    title: "Project Manager Associate",
    category: "Manajemen proyek",
    summary:
      "Koordinasi rencana, progres, dan komunikasi tim dalam pelaksanaan proyek.",
  },
  {
    slug: "project-administrator",
    title: "Project Administrator",
    category: "Manajemen proyek",
    summary:
      "Administrasi proyek, pencatatan progres, dan pengelolaan dokumen tim.",
  },
  {
    slug: "technical-writer",
    title: "Technical Writer",
    category: "Teknologi",
    summary:
      "Penulisan dokumentasi teknis dan panduan yang mudah dipahami pengguna.",
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    category: "Desain",
    status: "urgent",
    summary: "Perancangan alur pengguna dan antarmuka produk digital.",
  },
  {
    slug: "graphic-designer",
    title: "Graphic Designer",
    category: "Desain",
    summary: "Pengembangan materi visual untuk komunikasi dan kebutuhan brand.",
  },
  {
    slug: "digital-marketing-specialist",
    title: "Digital Marketing Specialist",
    category: "Pemasaran",
    summary:
      "Perencanaan konten dan aktivitas pemasaran melalui kanal digital.",
  },
  {
    slug: "business-development",
    title: "Business Development",
    category: "Bisnis & operasional",
    summary:
      "Riset peluang bisnis dan pengembangan hubungan dengan calon mitra.",
  },
  {
    slug: "accounting",
    title: "Accounting",
    category: "Bisnis & operasional",
    summary: "Pencatatan transaksi dan pengelolaan dokumen pendukung keuangan.",
  },
  {
    slug: "human-resource-development",
    title: "Human Resource Development (HRD)",
    category: "Bisnis & operasional",
    summary:
      "Dukungan administrasi SDM, proses rekrutmen, dan kegiatan pengembangan tim.",
  },
  {
    slug: "account-executive",
    title: "Account Executive",
    category: "Bisnis & operasional",
    summary: "Komunikasi dengan klien dan koordinasi kebutuhan kerja sama.",
  },
];

export const mandiriRoles: Opportunity[] = roleDescriptions.map((role) => ({
  ...role,
  status: role.status ?? "open",
  period: "Magang Mandiri",
  audience: "Mahasiswa dan lulusan baru",
  responsibilities: [],
  requirements: [
    "Program ini untuk mahasiswa dan lulusan baru.",
    "Lihat persyaratan dan dokumen tiap posisi pada formulir pendaftaran SEAL.",
  ],
  skills: [],
  source: officialProgram,
}));

export const opportunities: Opportunity[] = [
  {
    slug: "magang-mandiri",
    applicationUrl: officialRegistrationUrl,
    title: "Magang Mandiri",
    category: "Lintas bidang",
    status: "program",
    period: "Penerimaan program",
    summary:
      "Mahasiswa dan lulusan baru bisa mengerjakan proyek teknologi dan bisnis digital dengan bimbingan mentor SEAL.",
    audience: "Mahasiswa dan lulusan baru",
    responsibilities: [
      "Peserta bekerja dengan kasus industri, misalnya mengembangkan sistem atau menangani analisis dan pengembangan bisnis. Tugas tiap peserta bergantung pada posisi dan proyek.",
    ],
    requirements: [
      "Program ini untuk mahasiswa dan lulusan baru.",
      "Cek pengumuman SEAL untuk persyaratan dan dokumen yang diminta tiap posisi.",
    ],
    skills: [],
    source: "https://seal.or.id/",
  },
  ...mandiriRoles,
  {
    slug: "frontend-developer-2025",
    title: "Frontend Developer",
    category: "Teknologi",
    status: "closed",
    period: "Batch 2 · 2025",
    summary:
      "Magang pengembangan antarmuka di Kabupaten Malang, bagian dari Magang Mandiri SEAL angkatan kedua.",
    audience: "Mahasiswa atau lulusan baru bidang IT",
    responsibilities: [
      "Pengumuman posisi Frontend Developer tidak merinci tugas sehari-hari.",
    ],
    requirements: [
      historicRequirements,
      "Berasal dari jurusan IT.",
      "Seleksi mencakup tes teknis, wawancara, dan presentasi hasil tes.",
    ],
    skills: ["Perangkat lunak"],
    arrangement: "Hybrid · Kabupaten Malang",
    source: "https://www.kitalulus.com/lowongan/detail/frontend-developer-zxfz",
  },
  {
    slug: "administration-2025",
    title: "Administration",
    category: "Administrasi",
    status: "closed",
    period: "Batch 2 · 2025",
    summary:
      "Magang administrasi di Kabupaten Malang, bagian dari Magang Mandiri SEAL angkatan kedua.",
    audience: "Administrasi, manajemen, atau bidang terkait",
    responsibilities: [
      "Pengumuman posisi Administration tidak merinci tugas sehari-hari.",
    ],
    requirements: [
      historicRequirements,
      "Berasal dari jurusan administrasi, manajemen, atau bidang serupa.",
      "Seleksi mencakup tes teknis, wawancara, dan presentasi hasil tes.",
    ],
    skills: ["Administrasi"],
    arrangement: "Hybrid · Kabupaten Malang",
    source: "https://www.kitalulus.com/lowongan/detail/administration-jbrt",
  },
];

export const opportunityBySlug = (slug: string) =>
  opportunities.find((item) => item.slug === slug);

const githubRequiredRoles = new Set([
  "frontend-developer",
  "backend-developer",
  "fullstack-developer",
  "mobile-developer",
]);

export const requiresApplicationGithub = (slug: string) =>
  githubRequiredRoles.has(slug);

export function internshipWorkDetails(item: Opportunity) {
  const program = item.status === "program";
  return {
    duration: item.duration ?? (program ? undefined : "6 bulan"),
    arrangement: item.arrangement ?? (program ? undefined : "Hybrid"),
  };
}

export const maxDocumentSizeMB = 4;
export const maxDocumentSize = maxDocumentSizeMB * 1024 * 1024;
export const receiptPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
