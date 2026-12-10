import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import Breadcrumbs from "../../breadcrumbs";
import { mediaPath } from "../../_company/shared";
import { articles, prepareArticleBody } from "../../../lib/articles";
import { formatArticleDate } from "../../../lib/article-date";
import "./article.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article ? { title: article.title, description: article.summary } : {};
}

function ArticleContents({ sections }: { sections: ReturnType<typeof prepareArticleBody>["sections"] }) {
  return (
    <nav aria-label="Daftar isi artikel" className="wawasan-toc-links">
      <ol>
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`}>{title}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const { html, sections, readingMinutes } = prepareArticleBody(article.body);
  const showContents = sections.length >= 3;
  const related = articles
    .filter((item) => item.slug !== slug && item.category === article.category)
    .slice(0, 2);

  return (
    <main className="cp wawasan-reader" data-contents={showContents}>
      <article aria-labelledby="judul-artikel">
        <header className="wawasan-article-banner">
          <div className="wrap wawasan-reading-width">
            <Breadcrumbs
              current="Artikel"
              parents={[{ href: "/wawasan", label: "Wawasan" }]}
            />
            <div className="wawasan-article-intro" data-cover={Boolean(article.image)}>
              <div className="wawasan-article-header">
                <p className="wawasan-article-category">{article.category}</p>
                <h1 id="judul-artikel" data-long-title={article.title.length > 85}>
                  {article.title}
                </h1>
                <div className="wawasan-article-meta">
                  <time dateTime={article.iso}>{formatArticleDate(article.iso)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{readingMinutes} menit baca</span>
                </div>
              </div>

              {article.image && (
                <figure className="wawasan-article-cover" data-poster={article.image === "stories"}>
                  <img src={mediaPath(article.image)} alt="" fetchPriority="high" />
                </figure>
              )}
            </div>
          </div>
        </header>

        <div className="wrap wawasan-reading-width wawasan-reading-layout">
          {showContents && (
            <aside className="wawasan-toc-desktop">
              <p>Daftar Isi</p>
              <ArticleContents sections={sections} />
            </aside>
          )}
          <div className="wawasan-reading-main">
            {showContents && (
              <details className="wawasan-toc-mobile">
                <summary>Daftar Isi <ChevronDown size={18} aria-hidden /></summary>
                <ArticleContents sections={sections} />
              </details>
            )}
            <div className="wawasan-prose" dangerouslySetInnerHTML={{ __html: html }} />
            <footer className="wawasan-article-end">
              <Link className="btn secondary" href="/wawasan">
                <ArrowLeft size={17} aria-hidden /> Kembali ke Wawasan
              </Link>
            </footer>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="wrap wawasan-reading-width wawasan-related" aria-labelledby="wawasan-related-title">
          <h2 id="wawasan-related-title">Bacaan Terkait</h2>
          <ul>
            {related.map((item) => (
              <li key={item.id}>
                <Link href={`/wawasan/${item.slug}`}>
                  <span>{item.title}</span>
                  <ArrowRight size={18} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
