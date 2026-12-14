import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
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

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const { html, readingMinutes } = prepareArticleBody(article.body);
  const related = articles
    .filter((item) => item.slug !== slug && item.category === article.category)
    .slice(0, 2);

  return (
    <main className="cp wawasan-reader" data-related={related.length > 0}>
      <article aria-labelledby="judul-artikel">
        <header className="wawasan-article-banner">
          <div className="wrap wawasan-banner-width" data-cover={Boolean(article.image)}>
            <Breadcrumbs
              current="Artikel"
              parents={[{ href: "/wawasan", label: "Wawasan" }]}
            />
            <div className="wawasan-article-intro">
              <div className="wawasan-article-header">
                <p className="wawasan-article-category">{article.category}</p>
                <h1 id="judul-artikel" data-long-title={article.title.length >= 95}>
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

        <div className="wrap wawasan-reading-layout">
          <div className="wawasan-reading-column">
            <div className="wawasan-prose" dangerouslySetInnerHTML={{ __html: html }} />
            <footer className="wawasan-article-end">
              <Link className="btn secondary" href="/wawasan">
                <ArrowLeft size={17} aria-hidden /> Kembali ke Wawasan
              </Link>
            </footer>
          </div>

          {related.length > 0 && (
            <aside className="wawasan-related" aria-labelledby="wawasan-related-title">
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
            </aside>
          )}
        </div>
      </article>
    </main>
  );
}
