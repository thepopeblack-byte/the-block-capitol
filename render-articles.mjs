import { readFile, writeFile, mkdir } from "node:fs/promises";
import process from "node:process";
import { URL } from "node:url";
import { escapeHtml } from "./src/lib/article-markdown.js";

// Use the same components and metadata on direct visits and client navigation.
process.env.NODE_ENV = "production";
const { paths, render } = await import("./dist-ssr/prerender.js");
const template = await readFile(new URL("./dist/index.html", import.meta.url), "utf8");

function schemaTag(schema) {
  const data = JSON.stringify(schema).replace(/</g, "\\u003c");
  return '<script id="page-schema" type="application/ld+json">' + data + '</script>';
}

const homeSchema = schemaTag(render("/").schema);
await writeFile(new URL("./dist/index.html", import.meta.url),
  template.replace("</head>", () => homeSchema + "\n</head>"));

for (const path of paths) {
  const page = render(path);
  const tags = Object.entries(page.social).map(([property, value]) =>
    '<meta property="' + property + '" content="' + escapeHtml(value) + '" />'
  );
  if (page.schema) tags.push(schemaTag(page.schema));
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => "<title>" + escapeHtml(page.title) + "</title>")
    .replace(/<meta\s+name="description"[^>]*>/, () => '<meta name="description" content="' + escapeHtml(page.description) + '" />')
    .replace(/<link rel="canonical"[^>]*>/, () => '<link rel="canonical" href="' + escapeHtml(page.url) + '" />')
    .replace(/<meta\s+property="og:[^>]*>\s*/g, "")
    .replace("</head>", () => tags.join("\n") + "\n</head>")
    .replace('<div id="root"></div>', () => '<div id="root">' + page.content + '</div>')
    .replace(/<noscript[\s\S]*?<\/noscript\s*>/, "");
  const directory = new URL("./dist" + path + "/", import.meta.url);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL("index.html", directory), html);
}
