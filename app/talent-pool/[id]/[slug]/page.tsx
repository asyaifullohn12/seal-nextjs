import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FolderOpen, Mail, UserRound } from "lucide-react";
import Breadcrumbs from "../../../breadcrumbs";
import { talentByRoute, talents } from "../../../../lib/talents";
import { ProfileBrandIcon } from "../../profile-icons";
import TalentIdentityCard from "../../talent-identity-card";
import "../../detail.css";

type Props = { params: Promise<{ id: string; slug: string }> };

export function generateStaticParams() {
  return talents.map((profile) => ({
    id: String(profile.id),
    slug: profile.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, slug } = await params;
  const profile = talentByRoute(id, slug);
  return {
    title: profile
      ? `${profile.name} · ${profile.role}`
      : "Profil Tidak Ditemukan",
    description: profile?.text,
  };
}

export default async function TalentDetail({ params }: Props) {
  const { id, slug } = await params;
  const profile = talentByRoute(id, slug);
  if (!profile) notFound();

  const profileLinks = [
    {
      label: "Portofolio",
      href: profile.portfolio,
      icon: <FolderOpen size={16} aria-hidden />,
    },
    {
      label: "Email",
      href: profile.email && `mailto:${profile.email}`,
      icon: <Mail size={16} aria-hidden />,
    },
    {
      label: "LinkedIn",
      href: profile.linkedin,
      icon: <ProfileBrandIcon name="linkedin" />,
    },
    {
      label: "Instagram",
      href: profile.instagram,
      icon: <ProfileBrandIcon name="instagram" />,
    },
    {
      label: "GitHub",
      href: profile.github,
      icon: <ProfileBrandIcon name="github" />,
    },
  ].filter(({ href }) => Boolean(href));

  const skillGroups = [
    { title: "Keahlian Teknis", items: profile.skills },
    { title: "Keterampilan Kerja", items: profile.workingStyle },
    { title: "Framework dan Alat", items: profile.tools },
    { title: "Bahasa Pemrograman", items: profile.languages },
  ];

  return (
    <main className="cp talent-detail wrap">
      <Breadcrumbs
        current={profile.name}
        parents={[{ href: "/talent-pool", label: "Talent Pool" }]}
      />
      <div className="talent-detail-grid">
        <div className="talent-profile-rail">
          <header className="talent-profile-card">
            <div className="talent-portrait detail-banner">
              {profile.hasPortrait === false ? (
                <span className="talent-portrait-placeholder"><UserRound size={48} aria-hidden /></span>
              ) : (
              <img
                src={`/media/company/talent-${profile.id}.webp`}
                alt={profile.name}
                width={profile.imageWidth}
                height={profile.imageHeight}
                fetchPriority="high"
              />
              )}
            </div>
            <div className="talent-identity">
              <h1>{profile.name}</h1>
              <p className="talent-role">{profile.role}</p>
              <dl className="talent-education">
                <div>
                  <dt>Pendidikan</dt>
                  <dd>
                    {profile.campus}
                    <span>{profile.department}</span>
                  </dd>
                </div>
                <div>
                  <dt>Program SEAL</dt>
                  <dd>{profile.program}</dd>
                </div>
              </dl>
              {profileLinks.length > 0 && (
                <ul
                  className="talent-profile-actions"
                  role="list"
                  aria-label="Tautan profil"
                >
                  {profileLinks.map(({ label, href, icon }) => (
                    <li key={label}>
                      <a className="btn secondary" href={href}>
                        {icon} {label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </header>
          <TalentIdentityCard
            profile={{
              id: profile.id,
              slug: profile.slug,
              name: profile.name,
              role: profile.role,
            }}
          />
        </div>
        <div className="talent-profile-content">
          <section aria-labelledby="proyek">
            <h2 id="proyek">Pengalaman Proyek</h2>
            {profile.about.split("\n\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {profile.projects.length > 0 && (
              <ul className="talent-project-list">
                {profile.projects.map((project) => (
                  <li key={project.name}>
                    <h3>{project.name}</h3>
                    <p className="talent-project-context">{project.context}</p>
                    <p>{project.description}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
          {skillGroups.map(({ title, items }) => (
            <section key={title}>
              <h2>{title}</h2>
              {items.length > 0 ? (
                <ul className="talent-tags">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>Belum tercantum di profil SEAL.</p>
              )}
            </section>
          ))}
        </div>
      </div>
      <div className="talent-profile-bottom">
        <Link className="btn secondary" href="/talent-pool">
          <ArrowLeft size={17} aria-hidden />
          Kembali ke Talent Pool
        </Link>
      </div>
    </main>
  );
}
