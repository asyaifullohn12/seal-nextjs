import Link from "next/link";
import { Mail, MessageCircle, Camera } from "lucide-react";
import { PageTitle, SourceLink } from "../_company/shared";

export const metadata = { title: "Kontak" };
const address =
  "Cluster Coding Factory, Kawasan Ekonomi Khusus Singhasari, Kec. Singosari, Kabupaten Malang, Jawa Timur 65153";
const contact = [
  {
    icon: Mail,
    title: "Email",
    body: "Kirim pertanyaan program atau usulan kerja sama ke tim SEAL lewat email.",
    label: "contact@seal.or.id",
    href: "mailto:contact@seal.or.id",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    body: "Tanya langsung ke tim SEAL tentang program yang ingin diikuti.",
    label: "+62 856 0892 1027",
    href: "https://wa.me/6285608921027",
  },
  {
    icon: Camera,
    title: "Instagram",
    body: "Lihat kegiatan peserta dan pengumuman program.",
    label: "@seal.or.id",
    href: "https://www.instagram.com/seal.or.id/",
  },
];
export default function Contact() {
  return (
    <main className="cp">
      <PageTitle
        current="Kontak"
        title="Hubungi SEAL"
        intro="Hubungi tim kami untuk pertanyaan program atau usulan kerja sama."
      />
      <div className="wrap cp-content">
        <div className="cp-contact-grid">
          {contact.map(({ icon: Icon, ...c }) => (
            <article className="cp-contact-card" key={c.title}>
              <span className="cp-icon">
                <Icon size={18} strokeWidth={1.5} aria-hidden />
              </span>
              <h2>{c.title}</h2>
              <p>{c.body}</p>
              <a
                className="cp-link"
                href={c.href}
                aria-label={`${c.title} SEAL ${c.label}`}
              >
                {c.label}
              </a>
            </article>
          ))}
        </div>
        <section className="cp-address">
          <div>
            <h2>Alamat Kantor</h2>
            <address>{address}</address>
            <a
              className="btn secondary"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
            >
              Lihat alamat di Google Maps
            </a>
          </div>
          <div className="cp-contact-aside">
            <h3>Pertanyaan tentang Magang</h3>
            <p>
              Halaman Magang memuat pengumuman terbaru, status posisi, dan cara
              mendaftar.
            </p>
            <Link className="cp-link" href="/magang">
              Lihat peluang magang
            </Link>
          </div>
        </section>
        <SourceLink href="https://seal.or.id/">
          Lihat kontak di situs resmi SEAL
        </SourceLink>
      </div>
    </main>
  );
}
