import { notFound, redirect } from "next/navigation";
import { applicationTurnstile } from "../../../../lib/application-turnstile";
import {
  officialProgram,
  officialTechnicalTestUrl,
  opportunityBySlug,
  requiresApplicationGithub,
} from "../../../../lib/vacancies";
import Breadcrumbs from "../../../breadcrumbs";
import ApplicationForm from "./form";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const item = opportunityBySlug((await params).slug);
  return {
    title:
      item?.status === "program"
        ? "Formulir Uji Magang"
        : item
          ? `Formulir Lamaran ${item.title}`
          : "Formulir Lamaran Magang",
  };
}

export default async function ApplyPage({ params }: Props) {
  const item = opportunityBySlug((await params).slug);
  if (!item || item.status === "closed") notFound();
  if (item.applicationUrl) redirect(item.applicationUrl);
  const preview = item.status === "program";
  const turnstile = applicationTurnstile();
  return (
    <div className="wrap career-subpage career-application career-application-form">
      <Breadcrumbs
        current={preview ? "Formulir Uji" : "Formulir Lamaran"}
        parents={[
          { href: "/magang", label: "Karir" },
          { href: `/magang/${item.slug}`, label: item.title },
        ]}
      />
      <header className="career-detail-head detail-banner">
        <h1>
          {preview ? "Formulir Uji Magang" : `Formulir Lamaran ${item.title}`}
        </h1>
        {!preview && (
          <ul className="career-tags" role="list" aria-label="Informasi posisi">
            <li>Magang Mandiri SEAL</li>
            <li>{item.category}</li>
          </ul>
        )}
      </header>
      {preview && (
        <div className="career-application-note">
          <span className="career-mode-badge">Mode uji coba</span>
          <p>
            Gunakan identitas dan CV contoh untuk menguji pengiriman formulir.
          </p>
          <a className="career-text-link" href={officialProgram}>
            Buka Instagram SEAL
          </a>
        </div>
      )}
      {turnstile.state === "unavailable" ? (
        <p className="career-notice" role="status">
          Verifikasi keamanan belum tersedia. Silakan buka kembali formulir ini nanti.
        </p>
      ) : (
        <ApplicationForm
          slug={item.slug}
          preview={preview}
          portfolioRequired={Boolean(item.portfolioRequired)}
          githubRequired={requiresApplicationGithub(item.slug)}
          technicalTestUrl={item.technicalTestUrl ?? officialTechnicalTestUrl}
          turnstile={turnstile.state === "enabled" ? turnstile.widget : undefined}
        />
      )}
    </div>
  );
}
