import { connection } from "next/server";
import { PageTitle } from "../_company/shared";
import { talents } from "../../lib/talents";
import Directory from "./directory";
import "./directory.css";

const directoryProfiles = talents.map(
  ({ id, slug, name, role, area, campus, text, imageWidth, imageHeight, hasPortrait }) => ({
    id,
    slug,
    name,
    role,
    area,
    campus,
    text,
    imageWidth,
    imageHeight,
    hasPortrait,
  }),
);

export const metadata = { title: "Talent Pool" };
export default async function TalentPool() {
  await connection();
  return (
    <main className="cp">
      <PageTitle
        current="Talent Pool"
        title="Talent Pool"
        intro="Kenali peserta dan alumni SEAL lewat proyek yang mereka kerjakan."
      />
      <section className="wrap cp-content">
        <div className="cp-heading-row">
          <h2>Daftar Profil</h2>
        </div>
        <Directory profiles={directoryProfiles} />
      </section>
    </main>
  );
}
