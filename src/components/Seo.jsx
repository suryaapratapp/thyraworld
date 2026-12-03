import { useEffect } from "react";
import { siteName, siteUrl } from "../data/site.js";

/**
 * Per-page SEO head management.
 *
 * Deliberately dependency-free (no react-helmet) — the site is small and this
 * is a few dozen lines of DOM work. Every tag it creates is marked with
 * `data-seo` so that navigating between routes replaces the previous page's
 * tags instead of stacking duplicates on top of them.
 *
 * Note this runs client-side. Crawlers that execute JavaScript (Google, Bing)
 * will see these tags; ones that don't read only the static HTML shell, which
 * is why `scripts/prerender.mjs` writes a correct shell per route at build time.
 */

const DEFAULT_IMAGE = "/images/og-thyra.jpg";

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    el.setAttribute("data-seo", "");
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    el.setAttribute("data-seo", "");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setJsonLd(blocks) {
  // Replace wholesale — stale structured data is worse than none.
  document.head
    .querySelectorAll('script[type="application/ld+json"][data-seo]')
    .forEach((n) => n.remove());

  for (const block of blocks.filter(Boolean)) {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.setAttribute("data-seo", "");
    s.textContent = JSON.stringify(block);
    document.head.appendChild(s);
  }
}

export default function Seo({
  title,
  description,
  path = "/",
  image = DEFAULT_IMAGE,
  type = "website",
  jsonLd = [],
  noindex = false,
}) {
  // Callers pass `jsonLd` as an inline array, which is a new reference every
  // render — compare by value so the effect only runs when it really changes.
  const jsonLdKey = JSON.stringify(jsonLd);

  useEffect(() => {
    const url = `${siteUrl}${path === "/" ? "" : path}`;
    const absoluteImage = image?.startsWith("http") ? image : `${siteUrl}${image}`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertLink("canonical", url);

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:image", absoluteImage);
    upsertMeta("property", "og:site_name", siteName);
    upsertMeta("property", "og:locale", "en_IN");

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", absoluteImage);

    upsertMeta("name", "robots", noindex ? "noindex,nofollow" : "index,follow");

    setJsonLd(JSON.parse(jsonLdKey));
  }, [title, description, path, image, type, noindex, jsonLdKey]);

  return null;
}
