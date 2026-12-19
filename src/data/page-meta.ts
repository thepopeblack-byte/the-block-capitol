import { articles } from "./articles";
import { contactEmail, streetAddress } from "./site";

const origin = "https://theblockcapitol.com";
const pages: Record<string, { title: string; description: string }> = {
  "/": {
    title: "The BlockCapitol — Coworking, AI & Startup Hub",
    description: "A coworking space, cohort hub, incubation centre, and startup support community in Kaduna. Work, learn, and build across AI, blockchain, and Web3.",
  },
  "/events": {
    title: "Events — The BlockCapitol",
    description: "Explore workshops and community meetups at The BlockCapitol in Kaduna, with photos and recaps from past events.",
  },
  "/articles": {
    title: "Articles — The BlockCapitol",
    description: "Stories from The BlockCapitol community in Kaduna. Explore event recaps, emerging builders, and ideas across AI, blockchain, and entrepreneurship.",
  },
};

export function pageMeta(path: string) {
  const pathname = path.replace(/\/+$/, "") || "/";
  const url = origin + pathname;
  const article = articles.find((entry) => entry.path === pathname);
  const cover = article ?? (pathname === "/articles" ? articles[0] : undefined);
  const { title, description } = article ? {
    title: `${article.title} — The BlockCapitol`, description: article.description,
  } : pages[pathname] ?? {
    title: "Page not found — The BlockCapitol",
    description: "Explore The BlockCapitol coworking space, programmes and community events.",
  };
  const social = {
    "og:title": title,
    "og:description": description,
    "og:url": url,
    "og:type": article ? "article" : "website",
    "og:image": origin + (cover?.cover ?? "/blockcapitol-community.jpg"),
    "og:image:alt": cover?.coverAlt ?? "Community members together at The BlockCapitol in Kaduna",
  };
  const schema = article ? {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: article.title, description, datePublished: article.published,
    author: { "@type": "Organization", name: article.author, url: origin + "/" },
    image: social["og:image"], mainEntityOfPage: url,
  } : pathname === "/" ? {
    "@context": "https://schema.org", "@type": "LocalBusiness",
    name: "The BlockCapitol", url, email: contactEmail, image: social["og:image"],
    address: {
      "@type": "PostalAddress", streetAddress,
      addressLocality: "Kaduna", addressRegion: "Kaduna", addressCountry: "NG",
    },
  } : null;
  return { title, description, url, social, schema, indexable: !!(article || pages[pathname]) };
}
