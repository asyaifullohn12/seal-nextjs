import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Breadcrumbs from "../../breadcrumbs";
import { mediaPath, SourceLink } from "../../_company/shared";
import { programs } from "../../_company/programs";
import ProgramGallery from "../../_company/program-gallery";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: programs.find((p) => p.slug === slug)?.name ?? "Program" };
}

export default async function ProgramDetail({ params }: Props) {
  const { slug } = await params;
  const p = programs.find((item) => item.slug === slug);
  if (!p) notFound();
  const isMagangMandiri = p.slug === "magang-mandiri";
  const photos = p.photos.map((photo) => ({
    src: mediaPath(photo.image),
    alt: photo.alt,
    framing: "framing" in photo ? photo.framing : undefined,
  }));
  return (
    <main className="cp program-detail">
      <div className="program-detail-top detail-banner">
        <div className="wrap">
          <Breadcrumbs current={p.name} />
          <div className="program-detail-hero">
            <header className="program-detail-copy">
              <h1>{p.name}</h1>
              {p.availability && (
                <span className="program-status">Sedang dibuka</span>
              )}
              <p className="cp-lead">{p.description}</p>
              <div className="cp-actions">
                {p.action.startsWith("/") ? (
                  <Link className="btn primary" href={p.action}>
                    {p.cta}
                    <ArrowRight size={18} aria-hidden />
                  </Link>
                ) : (
                  <a className="btn primary" href={p.action}>
                    {p.cta}
                    <ArrowUpRight size={18} aria-hidden />
                  </a>
                )}
              </div>
            </header>
            <ProgramGallery key={p.slug} programName={p.name} photos={photos} />
          </div>
        </div>
      </div>
      <div className="wrap program-detail-bottom">
        <section
          className="program-activities"
          aria-labelledby="activities-heading"
        >
          <header className="program-activities-intro">
            <h2 id="activities-heading">{p.activityHeading}</h2>
            <p>{p.activityIntro}</p>
          </header>
          <ul className="program-activity-list" role="list">
            {p.activities.map((activity) => (
              <li key={activity.title}>
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </li>
            ))}
          </ul>
        </section>
        {!isMagangMandiri && p.source !== p.action && (
          <SourceLink href={p.source}>
            Baca informasi program di situs resmi SEAL
          </SourceLink>
        )}
      </div>
    </main>
  );
}
