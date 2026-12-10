import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { rolePractice } from "../../../../lib/role-practice";
import { opportunityBySlug } from "../../../../lib/vacancies";
import Breadcrumbs from "../../../breadcrumbs";

type Props = { params: Promise<{ slug: string }> };

export const metadata = { title: "Technical Test" };

export default async function TechnicalTestPage({ params }: Props) {
  const { slug } = await params;
  const item = opportunityBySlug(slug);
  const practice = rolePractice[slug];
  if (!item || !practice) notFound();

  const rolePath = `/magang/${item.slug}`;

  return (
    <div className="wrap career-subpage career-application">
      <Breadcrumbs
        current="Technical Test"
        parents={[
          { href: "/magang", label: "Karir" },
          { href: rolePath, label: item.title },
        ]}
      />
      <header className="career-detail-head detail-banner">
        <h1>Technical Test</h1>
        <p className="career-lead">{item.title}</p>
      </header>
      <section className="career-application-note career-detail-content">
        <h2>Latihan Mandiri</h2>
        <p>{practice.exercise}</p>
      </section>
      <Link className="btn secondary" href={rolePath}>
        <ArrowLeft size={17} aria-hidden /> Kembali ke detail posisi
      </Link>
    </div>
  );
}
