import "server-only";
import records from "./wawasan-articles.json";

export const articles = records;
export type ArticlePreview = Omit<(typeof articles)[number], "body">;

const headingPattern = /<h([23])>([\s\S]*?)<\/h\1>/g;
const textEntities: Record<string, string> = { amp: "&", gt: ">", lt: "<" };

function articleText(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/&(amp|gt|lt);/g, (_, entity) => textEntities[entity]).trim();
}

export function prepareArticleBody(body: string) {
  const hasSections = body.includes("<h2>");
  const sections: { id: string; title: string }[] = [];
  const html = body.replace(headingPattern, (_, level: string, text: string) => {
    if (hasSections && level === "3") return `<h3>${text}</h3>`;

    const title = articleText(text)
      .replace(/^[\s\p{Extended_Pictographic}\uFE0F\u200D]+/u, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!title) return `<h2>${text}</h2>`;

    const id = `bagian-${sections.length + 1}`;
    sections.push({ id, title });
    return `<h2 id="${id}" tabindex="-1">${text}</h2>`;
  });

  const words = articleText(body).split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  const readingMinutes = Math.max(1, Math.ceil(words / 200));

  return { html, sections, readingMinutes };
}
