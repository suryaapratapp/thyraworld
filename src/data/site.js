export const siteName = "Thyra World";
export const founderName = "Shubham Salehria";

/**
 * Canonical origin for the live site — used for canonical links, Open Graph
 * URLs, the sitemap, and JSON-LD.
 *
 * ⚠️ SET THIS TO YOUR REAL DOMAIN BEFORE LAUNCH. A canonical tag pointing at
 * the wrong host actively hurts search ranking, so this is the one value that
 * must be correct. It is referenced in exactly one place so you only edit here.
 */
export const siteUrl = "https://www.thyraworld.in";

export const contactEmail = "shubham.salehria1994@gmail.com";
export const whatsappNumber = "918894303410";
export const whatsappDisplay = "+91 88943 03410";
export const whatsappBaseUrl = `https://wa.me/${whatsappNumber}`;

export const instagramHandle = "thyraworld";
export const instagramProfile = "https://www.instagram.com/thyraworld/";
export const shubhamInstagramHandle = "shubhamsalehria";
export const shubhamInstagramProfile = "https://www.instagram.com/shubhamsalehria/";

/** Where we make and ship from — used in local-business structured data. */
export const businessRegion = "Himachal Pradesh, India";
export const servesArea = "India";

// Formspree endpoint backing every form on the site.
export const formspreeEndpoint = "https://formspree.io/f/xlgqojwk";

// Separate endpoint for the community sign-up popup, so those submissions stay
// out of the main enquiry inbox.
export const communityFormEndpoint = "https://formspree.io/f/xykrbqze";

/**
 * The Contact page renders one form whose fields adapt to the chosen intent.
 * `value` is what lands in the Formspree submission, so keep these readable —
 * they become the subject line and the first thing you read in the email.
 */
export const enquiryTypes = [
  {
    value: "Product enquiry",
    label: "Product enquiry",
    blurb: "Ask about a product, colours, availability, or delivery.",
    cta: "Send enquiry",
  },
  {
    value: "Gift or pre-order",
    label: "Gift / pre-order",
    blurb: "Festival, wedding, or bulk gifting — book it ahead of time.",
    cta: "Send gift enquiry",
  },
  {
    value: "Custom order",
    label: "Custom order",
    blurb: "Share a custom idea, or a change to one of our designs.",
    cta: "Send custom order",
  },
  {
    value: "Learn crochet",
    label: "Learn crochet",
    blurb: "Join the waitlist for lessons and the Thyra World community.",
    cta: "Join the waitlist",
  },
];

export function createWhatsAppLink(productName) {
  const message = productName
    ? `Hi Thyra World, I'm interested in ${productName}. Please share more details.`
    : "Hi Thyra World, I would like to enquire about your handmade products.";

  return `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

/** Pre-filled WhatsApp message for gifting and festival pre-orders. */
export function createGiftWhatsAppLink(occasion) {
  const message = occasion
    ? `Hi Thyra World, I'd like to pre-order handmade gifts for ${occasion}. Could you share options and timelines?`
    : "Hi Thyra World, I'd like to pre-order handmade gifts. Could you share options and timelines?";

  return `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function createMailtoLink(subject = "Enquiry from Thyra World website") {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
}
