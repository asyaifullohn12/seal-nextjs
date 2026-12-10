import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
} from "lucide-react";
import { rolePractice } from "../../../lib/role-practice";
import Breadcrumbs from "../../breadcrumbs";
import {
  internshipWorkDetails,
  officialTechnicalTestUrl,
  openInternshipsLabel,
  openInternshipsPath,
  opportunityBySlug,
  statusLabel,
} from "../../../lib/vacancies";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params) {
  const item = opportunityBySlug((await params).slug);
  return { title: item?.title ?? "Karir", description: item?.summary };
}

export default async function OpportunityPage({ params }: Params) {
  const item = opportunityBySlug((await params).slug);
  if (!item) notFound();
  const closed = item.status === "closed";
  const program = item.status === "program";
  const practice = rolePractice[item.slug];
  const status = program ? "open" : item.status;
  const { duration, arrangement } = internshipWorkDetails(item);
  const provisionalDeadline = closed ? "30 September 2025" : "31 Januari 2027";
  const deadline = item.deadline ?? (program ? undefined : provisionalDeadline);
  const tags = [
    "Magang Mandiri SEAL",
    item.category,
    ...(practice?.tags ?? item.skills),
    ...(closed ? [item.period] : []),
  ];
  const facts = [
    { label: "Durasi magang", value: duration, icon: Clock3 },
    { label: "Sistem kerja", value: arrangement, icon: MapPin },
    { label: "Batas lamaran", value: deadline, icon: CalendarDays },
  ].filter(({ value }) => Boolean(value));

  return (
    <>
      <header className="career-role-hero detail-banner">
        <div className="wrap">
          <Breadcrumbs
            current={item.title}
            parents={[{ href: "/magang", label: "Karir" }]}
          />
          <div className="career-role-top">
            <div>
              <div className="career-role-title">
                <h1>{item.title}</h1>
                <span className="career-badge" data-status={status}>
                  {statusLabel[status]}
                </span>
              </div>
              <ul
                className="career-tags"
                role="list"
                aria-label="Informasi posisi"
              >
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
            <div className="career-apply-actions">
              {program ? (
                <Link className="btn primary" href={openInternshipsPath}>
                  {openInternshipsLabel} <ArrowRight size={18} aria-hidden />
                </Link>
              ) : closed ? (
                <>
                  <button className="btn secondary" type="button" disabled>
                    Lamaran ditutup
                  </button>
                  <Link className="btn secondary" href="/magang#peluang">
                    Lihat posisi lain <ArrowRight size={18} aria-hidden />
                  </Link>
                </>
              ) : item.applicationUrl ? (
                <a className="btn primary" href={item.applicationUrl}>
                  Lamar sekarang <ArrowUpRight size={18} aria-hidden />
                </a>
              ) : (
                <Link
                  className="btn primary"
                  href={`/magang/${item.slug}/daftar`}
                >
                  Lamar sekarang <ArrowRight size={18} aria-hidden />
                </Link>
              )}
            </div>
          </div>
          {facts.length > 0 && (
            <dl className="career-role-facts" aria-label="Rincian magang">
              {facts.map(({ label, value, icon: Icon }) => (
                <div key={label}>
                  <dt>
                    <Icon size={18} aria-hidden />
                    {label}
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>
      <div className="wrap career-role-body">
        <div className="career-detail-content">
          <section>
            <h2>{program ? "Ringkasan Program" : "Ringkasan Posisi"}</h2>
            <p>{item.summary}</p>
            {item.responsibilities.map((line) => (
              <p key={line}>{line}</p>
            ))}
            {closed && <p>{item.audience}.</p>}
          </section>
          {practice && (
            <section>
              <h2>Rancangan Kurikulum</h2>
              <ul>
                {practice.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <h2>Persyaratan</h2>
            <ul>
              {item.requirements.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
          {!program && (
            <section className="career-apply-guide">
              <h2>Technical Test</h2>
              <a
                className="btn secondary"
                href={item.technicalTestUrl ?? officialTechnicalTestUrl}
              >
                Buka Technical Test <ArrowUpRight size={17} aria-hidden />
              </a>
            </section>
          )}
          {!closed && (
            <section>
              <h2>Cara Melamar</h2>
              <p>
                Pilih posisi yang Anda minati, lalu lengkapi data dan dokumen di
                formulir posisi tersebut.
              </p>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
