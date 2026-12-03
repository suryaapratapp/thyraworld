/**
 * Post-build SEO generation.
 *
 * The site is a client-rendered SPA, so the HTML a crawler receives before any
 * JavaScript runs is a single empty shell. Crawlers that execute JS (Google,
 * Bing) will eventually see the <Seo /> tags, but everything else — social
 * link previews, WhatsApp, most SEO tooling — reads only the raw HTML.
 *
 * So after Vite builds, this writes one real HTML file per route with the
 * correct title, description, canonical, Open Graph tags and JSON-LD baked in.
 * The React app still hydrates and takes over; the shell just stops being
 * blank. It also emits robots.txt and sitemap.xml.
 *
 * Run automatically as part of `npm run build`.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

const { siteUrl, siteName } = await import("../src/data/site.js");
const { routeMeta, organizationLd, websiteLd, productLd, giftFaqLd } = await import(
  "../src/data/seo.js"
);
const { bags } = await import("../src/data/bags.js");

const abs = (p) => `${siteUrl}${p === "/" ? "" : p}`;
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ----------------------------- Route list ----------------------------- */

const staticRoutes = Object.entries(routeMeta).map(([path, meta]) => ({
  path,
  ...meta,
  image: "/images/og-thyra.jpg",
  type: "website",
  // Policy pages are real but low-value in search; keep them indexable but
  // lower priority than the commercial pages.
  priority: path === "/" ? "1.0" : path.includes("policy") || path === "/privacy" ? "0.3" : "0.8",
  jsonLd:
    path === "/"
      ? [organizationLd, websiteLd]
      : path === "/gifting"
        ? [organizationLd, giftFaqLd]
        : [organizationLd],
}));

const productRoutes = bags.map((b) => ({
  path: `/products/${b.id}`,
  title: `${b.code ? `${b.code} — ` : ""}${b.name} | Handmade Crochet Bag | ${siteName}`,
  description: `${b.tagline}. ${b.description}`.slice(0, 300),
  image: b.photos[0].full,
  type: "product",
  priority: "0.7",
  jsonLd: [organizationLd, productLd(b)],
}));

const routes = [...staticRoutes, ...productRoutes];

/* --------------------------- HTML generation --------------------------- */

const template = await readFile(join(dist, "index.html"), "utf8");

function buildHtml(route) {
  const url = abs(route.path);
  const image = route.image.startsWith("http") ? route.image : `${siteUrl}${route.image}`;

  const head = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta name="robots" content="index,follow" />`,
    `<meta property="og:type" content="${route.type}" />`,
    `<meta property="og:site_name" content="${esc(siteName)}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    ...route.jsonLd.map(
      (b) =>
        `<script type="application/ld+json">${JSON.stringify(b).replace(/</g, "\\u003c")}</script>`
    ),
  ].join("\n    ");

  // Strip the template's own title/description/OG so we don't emit duplicates.
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, "")
    .replace(/<meta\s+property="og:[\s\S]*?\/>/g, "")
    .replace(/<meta\s+name="twitter:[\s\S]*?\/>/g, "");

  return html.replace("</head>", `  ${head}\n  </head>`);
}

let written = 0;
for (const route of routes) {
  const html = buildHtml(route);
  if (route.path === "/") {
    await writeFile(join(dist, "index.html"), html);
  } else {
    const dir = join(dist, route.path.replace(/^\//, ""));
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "index.html"), html);
  }
  written += 1;
}

/* ------------------------------ sitemap ------------------------------ */

const today = new Date().toISOString().slice(0, 10);
const sitemapXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes
    .map(
      (r) =>
        `  <url>\n    <loc>${abs(r.path)}</loc>\n    <lastmod>${today}</lastmod>\n` +
        `    <changefreq>${r.path === "/" ? "weekly" : "monthly"}</changefreq>\n` +
        `    <priority>${r.priority}</priority>\n  </url>`
    )
    .join("\n") +
  `\n</urlset>\n`;

await writeFile(join(dist, "sitemap.xml"), sitemapXml);

/* ------------------------------ robots ------------------------------- */

await writeFile(
  join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
);

/* --------- SPA fallback for static hosts (Netlify / Cloudflare) -------- */
await writeFile(join(dist, "_redirects"), `/*  /index.html  200\n`);

console.log(
  `SEO: ${written} prerendered shells, sitemap.xml (${routes.length} urls), robots.txt, _redirects`
);
