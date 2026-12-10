"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CardPageSize, CardPagination, useCardPagination } from "../card-pagination";
import { mediaPath } from "../_company/shared";
import { formatArticleDate } from "../../lib/article-date";
import type { ArticlePreview } from "../../lib/articles";

export default function ArticleDirectory({ articles }: { articles: ArticlePreview[] }) {
  const pagination = useCardPagination(articles.length);
  return (
    <>
      <CardPageSize pagination={pagination} itemLabel="artikel" />
        <ul className="insights-grid" role="list">
          {articles.slice(pagination.start, pagination.start + pagination.size).map((article, index) => (
            <li key={article.id}>
              <article>
                <Link
                  className="insight-card"
                  href={`/wawasan/${article.slug}`}
                  aria-labelledby={`insight-${article.id}`}
                >
                  <div className={article.id === 58 ? "insight-cover insight-poster" : "insight-cover"}>
                    <img
                      src={mediaPath(article.image)}
                      alt=""
                      loading={index < 3 ? undefined : "lazy"}
                    />
                  </div>
                  <div className="insight-body">
                    <p className="insight-category">{article.category}</p>
                    <h3 id={`insight-${article.id}`}>{article.title}</h3>
                    <p className="insight-summary">{article.summary}</p>
                    <div className="insight-footer">
                      <time dateTime={article.iso}>{formatArticleDate(article.iso)}</time>
                      <span className="insight-arrow">
                        <ArrowRight size={18} aria-hidden />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      <CardPagination pagination={pagination} label="Halaman artikel" />
    </>
  );
}
