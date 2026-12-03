import {
  businessRegion,
  contactEmail,
  instagramProfile,
  servesArea,
  shubhamInstagramProfile,
  siteName,
  siteUrl,
  whatsappNumber,
} from "./site.js";
import { giftFaqs } from "./gifting.js";

/**
 * Structured data (JSON-LD) and per-route page metadata.
 *
 * Kept in one file so titles, descriptions and schema never drift apart, and
 * so `scripts/prerender.mjs` can import exactly the same definitions it writes
 * into the static HTML shells at build time.
 */

const abs = (p = "/") => `${siteUrl}${p === "/" ? "" : p}`;

/* ------------------------------ JSON-LD ------------------------------ */

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/favicon-192.png`,
  image: `${siteUrl}/images/og-thyra.jpg`,
  email: contactEmail,
  telephone: `+${whatsappNumber}`,
  description:
    "Thyra World is a women-led family brand making handmade crochet bags, baskets and accessories in India, with custom colours and gift pre-orders for festivals and weddings.",
  areaServed: servesArea,
  address: {
    "@type": "PostalAddress",
    addressRegion: businessRegion,
    addressCountry: "IN",
  },
  sameAs: [instagramProfile, shubhamInstagramProfile],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: siteName,
  inLanguage: "en-IN",
  publisher: { "@id": `${siteUrl}/#organization` },
};

/** Handmade, made-to-order, no fixed price — so no `offers` block. */
export function productLd(bag) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: bag.name,
    sku: bag.code || bag.id,
    url: abs(`/products/${bag.id}`),
    image: bag.photos.map((p) => `${siteUrl}${p.full}`),
    description: `${bag.tagline}. ${bag.description}`,
    category: bag.category,
    color: bag.colours.map((c) => c.name).join(", "),
    material: "Cotton T-shirt yarn",
    brand: { "@type": "Brand", name: siteName },
    manufacturer: { "@id": `${siteUrl}/#organization` },
    isHandmadeOrHandcrafted: true,
  };
}

export function breadcrumbLd(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

export function itemListLd(bags) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Thyra World handmade crochet bags",
    numberOfItems: bags.length,
    itemListElement: bags.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: abs(`/products/${b.id}`),
      name: b.name,
    })),
  };
}

export const giftFaqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: giftFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/* --------------------------- Route metadata --------------------------- */

export const routeMeta = {
  "/": {
    title: "Thyra World | Handmade Crochet Bags & Gifts, Made in India",
    description:
      "Handmade crochet bags, baskets and accessories by Thyra World. Custom colours, festival and wedding gift pre-orders, and delivery across India.",
  },
  "/products": {
    title: "Handmade Crochet Bags & Accessories | Thyra World",
    description:
      "Browse handmade crochet bags, baskets, coasters, mug cozies and pouches. Every piece made to order in your choice of colours, delivered across India.",
  },
  "/gifting": {
    title: "Festival, Wedding & Gift Pre-Orders | Thyra World",
    description:
      "Pre-order handmade crochet gifts for Diwali, Raksha Bandhan, weddings and birthdays. Return gifts, bulk sets, and personal gifts for sisters, buas and kids.",
  },
  "/about": {
    title: "About Thyra World | Women-Led Handmade Crochet Brand",
    description:
      "Meet Shubham Salehria and the story behind Thyra World — a women-led family brand making handmade crochet bags and accessories in India.",
  },
  "/contact": {
    title: "Contact Thyra World | Custom & Gift Enquiries",
    description:
      "Get in touch about a product, a custom order, or a festival and wedding gift pre-order. We reply to every message ourselves.",
  },
  "/privacy": {
    title: "Privacy Policy | Thyra World",
    description:
      "How Thyra World collects, uses and protects your information. We collect as little as we can and never sell your details.",
  },
  "/refund-policy": {
    title: "Refund & Cancellation Policy | Thyra World",
    description:
      "Thyra World's order, cancellation and refund terms. Cancel within 24 hours of order confirmation for a full refund; after that, 50% is deducted.",
  },
};
