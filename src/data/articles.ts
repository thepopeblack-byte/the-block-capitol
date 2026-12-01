import { articleMetadata } from "./article-metadata";
import { renderArticleBody } from "../lib/article-markdown";

const content = import.meta.glob("../content/*.md", {
  query: "?raw", import: "default", eager: true,
}) as Record<string, string>;

export const articles = articleMetadata.map((article) => {
  const markdown = content[`../content/${article.contentFile}`];
  if (!markdown) throw new Error(`Missing article content: ${article.contentFile}`);
  return {
    ...article,
    path: `/articles/${article.slug}`,
    readingMinutes: Math.max(1, Math.ceil(markdown.trim().split(/\s+/).length / 220)),
    body: renderArticleBody(markdown, article.figures),
  };
});
