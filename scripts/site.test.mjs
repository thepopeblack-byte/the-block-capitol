import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import process from "node:process";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { URL } from "node:url";

process.env.NODE_ENV = "production";
const { paths, render } = await import("../dist-ssr/prerender.js");
const origin = "https://theblockcapitol.com";

test("event promotion and registration end together at 11:30 WAT", (t) => {
  const end = Date.parse("2026-12-14T11:30:00+01:00");
  t.mock.timers.enable({ apis: ["Date"], now: end - 1000 });
  const events = render("/events").content;
  assert.match(render("/").content, /class="home-event"[^>]*href="\/events#beyond-nysc"/);
  assert.match(events, /https:\/\/luma.com\/y1xxpz84/);
  assert.equal(events.match(/luma\.com/g)?.length, 1);
  t.mock.timers.tick(1000);
  assert.doesNotMatch(render("/").content, /class="home-event"/);
  const archive = render("/events").content;
  assert.doesNotMatch(archive, /luma\.com/);
  assert.match(archive, /id="past-events"[\s\S]*id="beyond-nysc"/);
});

test("direct visits have the right metadata and readable content", () => {
  for (const path of paths) {
    const html = readFileSync("dist" + path + "/index.html", "utf8");
    assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'), path);
    assert.ok(html.includes('property="og:url" content="' + origin + path + '"'), path);
    assert.equal(html.match(/<h1\b/g)?.length, 1, path);
    assert.equal(html.includes('"BlogPosting"'), path.startsWith("/articles/"), path);
  }
});

test("Google Maps links and homepage metadata use the same Kaduna address", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const business = JSON.parse(html.match(/<script id="page-schema"[^>]*>(.*?)<\/script>/)[1]);
  assert.equal(business["@type"], "LocalBusiness");
  assert.equal(business.name, "The BlockCapitol");
  assert.equal(business.address.streetAddress, "No. 28 Independence Way");
  const address = "No. 28 Independence Way, Kaduna, Nigeria";
  for (const path of ["/", ...paths]) {
    const page = render(path);
    const href = page.content.match(/class="footer-location" href="([^"]+)"/)?.[1];
    assert.equal(href, "https://www.google.com/maps/search/?api=1&amp;query=" + encodeURIComponent(address), path);
    assert.ok(page.content.includes(address), path);
    assert.equal(page.schema?.["@type"] === "LocalBusiness", path === "/");
  }
});

test("internal links, section targets and image sources exist", () => {
  const pages = new Map(["/", ...paths].map(path => [path, render(path).content]));
  for (const [path, content] of pages) {
    for (const [, href] of content.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = new URL(href, origin + path);
      if (url.origin !== origin) continue;
      const target = pages.get(url.pathname);
      if (url.hash) assert.ok(target?.includes('id="' + url.hash.slice(1) + '"'), href);
      else assert.ok(target || existsSync("dist" + url.pathname), href);
    }
  }
});

test("the first paint respects a saved theme and falls back to the device", () => {
  for (const path of ["", ...paths]) {
    const html = readFileSync("dist" + path + "/index.html", "utf8");
    const head = html.split("</head>")[0];
    const bootstrap = head.match(/<script>([\s\S]*?)<\/script>/)?.[1];
    assert.ok(bootstrap, "Theme script missing on " + path);
    for (const [saved, dark, expected] of [
      ["dark", false, "dark"], ["light", true, "light"],
      [null, true, "dark"], ["invalid", false, "light"], [undefined, true, "dark"],
    ]) {
      const dataset = {};
      const scheme = {};
      runInNewContext(bootstrap, {
        document: { documentElement: { dataset }, querySelector: () => scheme },
        matchMedia: () => ({ matches: dark }),
        localStorage: { getItem() {
          if (saved === undefined) throw new Error("Storage disabled");
          return saved;
        } },
      });
      assert.equal(dataset.theme, expected);
      assert.equal(scheme.content, expected);
    }
  }
});
