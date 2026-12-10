import { connection } from "next/server";
import { PageTitle } from "../_company/shared";
import { articles } from "../../lib/articles";
import ArticleDirectory from "./directory";
import "./wawasan.css";

export const metadata = {
  title: "Wawasan",
  description: "Artikel SEAL tentang keterampilan digital, karier, dan pengalaman peserta magang.",
};

const previews = articles.map(({ id, slug, title, iso, category, summary, image }) => ({
  id, slug, title, iso, category, summary, image,
}));

export default async function Insights() {
  await connection();
  return (
    <main className="cp insights-page">
      <PageTitle
        current="Wawasan"
        title="Wawasan"
        intro="Bacaan dari SEAL tentang keterampilan digital, pilihan karier, dan pengalaman peserta magang."
      />
      <section className="wrap insights-library" aria-labelledby="insights-heading">
        <div className="insights-heading">
          <h2 id="insights-heading">Artikel SEAL</h2>
        </div>
        <ArticleDirectory articles={previews} />
      </section>
    </main>
  );
}
