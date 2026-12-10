import type { Metadata } from "next";
import { rolePractice } from "../../lib/role-practice";
import {
  careerBenefits,
  careerDescription,
  careerPositionsLabel,
  careerTitle,
} from "../_company/career-content";
import Breadcrumbs from "../breadcrumbs";
import Directory from "./directory";

export const metadata: Metadata = {
  title: "Karir",
  description: careerDescription,
};

const positionTags = Object.fromEntries(
  Object.entries(rolePractice).map(([slug, practice]) => [
    slug,
    practice?.tags,
  ]),
);

export default async function CareersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const initialStatus =
    (await searchParams).status === "active" ? "active" : "";

  return (
    <>
      <header className="career-intro">
        <div className="wrap">
          <Breadcrumbs current="Karir" />
          <div className="career-intro-grid">
            <div>
              <h1>{careerTitle}</h1>
              <p className="career-lead">{careerDescription}</p>
              <div className="career-head-actions">
                <a className="btn primary" href="#peluang">
                  {careerPositionsLabel}
                </a>
              </div>
            </div>
            <ul
              className="career-benefits"
              aria-label="Pengalaman selama magang"
            >
              {careerBenefits.map(({ icon: Icon, title, description }) => (
                <li key={title}>
                  <Icon aria-hidden />
                  <span>
                    <strong>{title}</strong>
                    <small>{description}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
      <Directory
        key={initialStatus}
        positionTags={positionTags}
        initialStatus={initialStatus}
      />
    </>
  );
}
