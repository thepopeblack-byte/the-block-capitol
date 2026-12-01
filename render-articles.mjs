import { readFile, writeFile, mkdir } from "node:fs/promises";
import { URL } from "node:url";
import { articleMetadata } from "./src/data/article-metadata.js";
import { escapeHtml, renderArticleBody } from "./src/lib/article-markdown.js";

// Produce real HTML documents for direct visits, search and link previews.
// The existing React app takes over navigation after loading.
const template = await readFile(new URL("./dist/index.html", import.meta.url), "utf8");
const origin = "https://theblockcapitol.com";
const articles = await Promise.all(articleMetadata.map(async (article) => {
  const markdown = await readFile(new URL(`./src/content/${article.contentFile}`, import.meta.url), "utf8");
  return { ...article, path: `/articles/${article.slug}`, body: renderArticleBody(markdown, article.figures) };
}));
const coverImage = (article) => `<img src="${article.cover}" alt="${escapeHtml(article.coverAlt)}" width="${article.coverWidth}" height="${article.coverHeight}">`;
const cards = articles.map((article) => `<article class="article-card"><a class="article-card-image article-image-${article.coverStyle}" href="${article.path}">${coverImage(article)}</a><div class="article-card-copy"><p class="eyebrow">${article.category}</p><time datetime="${article.published}">${article.publishedLabel}</time><h3><a href="${article.path}">${escapeHtml(article.title)}</a></h3><p>${escapeHtml(article.description)}</p><a class="button button-primary" href="${article.path}">Read the story</a></div></article>`).join("");
const pages = [
  { path: "/articles", title: "Articles — Stories & Ideas from The BlockCapitol", description: "Stories from The BlockCapitol community in Kaduna. Explore event recaps, emerging builders, and ideas across AI, blockchain, and entrepreneurship.", cover: articles[0].cover, coverAlt: articles[0].coverAlt, content: `<main class="site-container articles-page"><h1>Articles</h1><section aria-labelledby="latest-articles"><h2 id="latest-articles">Latest articles</h2>${cards}</section></main>` },
  ...articles.map((article) => ({
    ...article,
    title: `${article.title} — The BlockCapitol`,
    article,
    content: `<main class="article-page"><article><header class="site-container article-header"><a href="/articles">All articles</a><p>${escapeHtml(article.category)}</p><h1>${escapeHtml(article.title)}</h1><p>${escapeHtml(article.description)}</p><p>By ${escapeHtml(article.author)} · <time datetime="${article.published}">${article.publishedLabel}</time></p></header><figure class="site-container article-cover article-cover-${article.coverStyle}">${coverImage(article)}<figcaption>${escapeHtml(article.coverCaption)}</figcaption></figure><div class="article-prose">${article.body}</div></article></main>`,
  })),
];
for (const page of pages) {
  let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${origin}${page.path}" />`);
  const social = { "og:title": page.title, "og:description": page.description, "og:type": page.article ? "article" : "website", "og:url": `${origin}${page.path}`, "og:image": `${origin}${page.cover}`, "og:image:alt": page.coverAlt };
  for (const [property, content] of Object.entries(social)) {
    const expression = new RegExp(`<meta\\s+property="${property}"\\s+content="[^"]*"\\s*\\/>`);
    html = html.replace(expression, `<meta property="${property}" content="${escapeHtml(content)}" />`);
  }
  if (page.article) {
    const article = page.article;
    const schema = { "@context": "https://schema.org", "@type": "BlogPosting", headline: article.title, description: article.description, datePublished: article.published, author: { "@type": "Organization", name: article.author, url: `${origin}/` }, image: `${origin}${article.cover}`, mainEntityOfPage: `${origin}${article.path}` };
    html = html.replace("</head>", `<script id="article-schema" type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script></head>`);
  }
  html = html.replace('<div id="root"></div>', `<div id="root">${page.content}</div>`).replace(/<noscript[\s\S]*?<\/noscript\s*>/, "");
  const directory = new URL(`./dist${page.path}/`, import.meta.url);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL("index.html", directory), html);
}
