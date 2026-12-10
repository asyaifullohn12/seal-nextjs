import { ClipboardCheck, Compass, Flag, Handshake } from "lucide-react";
import Breadcrumbs from "../breadcrumbs";
import { ContactBand, mediaPath } from "../_company/shared";
import { achievementHeading } from "../../lib/seal-achievements";
import ImpactStats from "../impact-stats";

export const metadata = { title: "Tentang SEAL" };

const committee = [
  ["arief-yahya", "Dr. Ir. Arief Yahya, M.Sc", "Chairman SEAL"],
  ["priyantono-rudito", "Dr. Priyantono Rudito", "Vice Chairman SEAL"],
  ["david-santoso", "KRAT David Santoso KR", "CEO SEAL"],
  ["amar-alpabet", "Amar Alpabet", "Lead Startup"],
  ["nia-limanto", "Nia Limanto", "Project Manager"],
];
const goals = [
  [
    "Profesionalisme di Industri",
    "Melatih peserta bekerja dengan jujur, menjaga mutu, dan bertanggung jawab atas hasilnya.",
  ],
  [
    "Pemecahan Masalah",
    "Membantu peserta beradaptasi dan mencari solusi bersama di lingkungan kerja yang menghargai perbedaan.",
  ],
  [
    "Produk untuk Kebutuhan Pengguna",
    "Menggunakan teknologi baru untuk mengembangkan produk dan layanan yang dibutuhkan pengguna.",
  ],
];
const mission = [
  "Membantu mahasiswa belajar dan bekerja dalam tim.",
  "Melibatkan mahasiswa dalam riset dan pengembangan teknologi.",
  "Bekerja dengan mitra agar mahasiswa bisa belajar dan mengasah keterampilan.",
  "Menyiapkan mahasiswa untuk bersaing di tingkat regional dan nasional melalui program SEAL.",
];
const values = [
  {
    title: "Profesional",
    description: "Belajar dari pengalaman dan terbuka pada cara kerja baru.",
    Icon: ClipboardCheck,
  },
  {
    title: "Inisiatif",
    description:
      "Berani mengusulkan ide saat merancang kegiatan atau mengembangkan teknologi.",
    Icon: Flag,
  },
  {
    title: "Kolaboratif",
    description:
      "Memberi ruang bagi setiap mahasiswa untuk berkontribusi dengan keterampilannya.",
    Icon: Handshake,
  },
];
const partners = [
  "KEK Singhasari",
  "Amazon Web Services",
  "Kampus Merdeka",
  "Universitas Brawijaya",
  "MagangHub",
  "Profile Image Studio",
  "Kominfo Jawa Timur",
  "Politeknik Negeri Malang",
  "Universitas Muhammadiyah Malang",
  "Malang Creative Center",
  "Universitas Jember",
  "Universitas Negeri Malang",
  "Politeknik Negeri Banyuwangi",
  "SMK Telkom Malang",
];
export default function About() {
  return (
    <main className="cp">
      <div className="wrap cp-about">
        <Breadcrumbs current="Tentang SEAL" />
        <header className="cp-about-hero">
          <div>
            <h1>Social Economic Accelerator Lab</h1>
            <p className="cp-lead">
              SEAL berbasis di KEK Singhasari, Malang. Bersama perguruan tinggi
              dan praktisi industri, kami melatih peserta dan mengerjakan proyek
              teknologi bagi mitra sektor publik.
            </p>
          </div>
          <img
            className="cp-detail-art"
            src={mediaPath("about")}
            alt="Orang-orang berdiskusi di ruang rapat"
            width={1800}
            height={1200}
            fetchPriority="high"
          />
        </header>
        <section id="tim" className="cp-section" aria-labelledby="tentang-tim">
          <h2 id="tentang-tim" lang="en">
            Steering Committee
          </h2>
          <ul className="cp-team">
            {committee.map(([photo, name, role]) => (
              <li key={photo}>
                <div className="cp-team-portrait">
                  <img
                    loading="lazy"
                    src={mediaPath(`team-${photo}-studio-v2`)}
                    alt=""
                    width={600}
                    height={800}
                  />
                </div>
                <div className="cp-team-identity">
                  <h3>{name}</h3>
                  <p lang="en">{role}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section
          id="capaian"
          className="cp-section cp-about-achievements"
          aria-labelledby="tentang-capaian"
        >
          <h2 id="tentang-capaian">{achievementHeading}</h2>
          <ImpactStats animate={false} />
        </section>
        <section
          id="tujuan"
          className="cp-section cp-about-goals"
          aria-labelledby="tentang-tujuan"
        >
          <h2 id="tentang-tujuan">Tujuan SEAL</h2>
          <ul className="cp-about-goal-list" role="list">
            {goals.map(([title, description]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <div className="cp-section cp-about-direction">
          <section
            id="visi"
            className="cp-about-vision-panel"
            aria-labelledby="tentang-visi"
          >
            <header className="cp-about-vision-head">
              <h2 id="tentang-visi">Visi SEAL</h2>
              <Compass size={28} strokeWidth={1.5} aria-hidden />
            </header>
            <p className="cp-about-vision">
              Kami ingin mahasiswa berani mengembangkan teknologi yang
              bermanfaat bagi masyarakat. Untuk itu, kami memadukan pembelajaran
              akademik dengan pengembangan karakter dan integritas.
            </p>
          </section>
          <section
            id="misi"
            className="cp-about-mission-panel"
            aria-labelledby="tentang-misi"
          >
            <h2 id="tentang-misi">Misi SEAL</h2>
            <ul className="cp-about-mission">
              {mission.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
        <section
          id="nilai"
          className="cp-section cp-about-values"
          aria-labelledby="tentang-nilai"
        >
          <h2 id="tentang-nilai">Nilai Kerja SEAL</h2>
          <ul className="cp-about-values-list" role="list">
            {values.map(({ title, description, Icon }) => (
              <li key={title}>
                <Icon
                  className="cp-about-value-icon"
                  size={24}
                  strokeWidth={1.6}
                  aria-hidden
                />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section
          id="mitra"
          className="cp-section"
          aria-labelledby="tentang-mitra"
        >
          <h2 id="tentang-mitra">Mitra SEAL</h2>
          <p className="cp-subtitle">
            Kami bekerja sama dengan perguruan tinggi, lembaga pemerintah, dan
            perusahaan.
          </p>
          <ul className="cp-partners">
            {partners.map((name, index) => (
              <li key={name}>
                <span className="cp-partner-mark">
                  <img loading="lazy" src={mediaPath(`partner-${index + 1}`)} alt="" />
                </span>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </section>
        <ContactBand
          title="Bicarakan Kerja Sama dengan SEAL"
          body="Ceritakan proyek digital atau pelatihan yang ingin Anda kerjakan bersama kami. Untuk pertanyaan seputar program atau magang, Anda juga bisa menghubungi tim SEAL."
        />
      </div>
    </main>
  );
}
