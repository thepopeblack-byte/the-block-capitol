import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation, type Location } from "react-router-dom";
import Navbar from "../components/main/navbar";
import Footer from "../components/main/footer";
import { pageMeta } from "../data/page-meta";

// Direct visits all have the key "default". Keep those scroll positions
// separate so a shared link doesn't inherit a different page's offset.
function scrollKey({ key, pathname, search, hash }: Location) {
  return key === "default" ? pathname + search + hash : key;
}

export default function RootLayout() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const meta = pageMeta(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", meta.url);
    document.querySelector('meta[name="robots"]')?.setAttribute("content",
      meta.indexable ? "index,follow" : "noindex,follow");
    for (const [property, value] of Object.entries(meta.social)) {
      document.querySelector(`meta[property="${property}"]`)?.setAttribute("content", value);
    }
    document.getElementById("article-schema")?.remove();
    if (meta.schema) {
      const schema = document.createElement("script");
      schema.id = "article-schema";
      schema.type = "application/ld+json";
      schema.textContent = JSON.stringify(meta.schema);
      document.head.appendChild(schema);
    }
  }, [pathname]);

  useEffect(() => {
    if (previousPath.current !== pathname || hash) {
      const target = document.getElementById(hash.slice(1)) ?? document.getElementById("main-content");
      if (target && !target.hasAttribute("tabindex")) target.tabIndex = -1;
      target?.focus({ preventScroll: true });
    }
    previousPath.current = pathname;
  }, [hash, pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <Outlet />
      <Footer />
      <ScrollRestoration getKey={scrollKey} />
    </>
  );
}
