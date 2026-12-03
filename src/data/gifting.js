/**
 * Gifting and pre-order content.
 *
 * This is the commercial heart of the site — handmade crochet sells hardest as
 * a gift — and it carries most of the long-tail search terms people actually
 * type ("handmade wedding return gifts India", "Raksha Bandhan gift for
 * sister", "crochet gift for bua"). Keep the wording natural; it is written to
 * be read, not stuffed.
 *
 * Lead times are deliberately generous. Everything is crocheted by hand, one
 * piece at a time, so a festival rush is a real constraint rather than a
 * marketing line.
 */

export const preOrderLeadWeeks = {
  single: "1–2 weeks",
  small: "2–3 weeks",
  bulk: "4–6 weeks",
};

export const giftOccasions = [
  {
    id: "festivals",
    eyebrow: "Festival pre-orders",
    title: "Festival gifting, booked in advance",
    blurb:
      "Diwali, Raksha Bandhan, Karva Chauth, Navratri, Christmas, New Year and Eid — the festival weeks are always our busiest, and handmade takes time. Book early and we'll have it ready and wrapped well before the date.",
    examples: [
      "Diwali hampers for family, staff and neighbours",
      "Rakhi gifts and matching sets for sisters and brothers",
      "Karva Chauth and Navratri thank-you favours",
      "Christmas and New Year gifting sets",
    ],
    lead: preOrderLeadWeeks.bulk,
    accent: "#FF4D8D",
  },
  {
    id: "weddings",
    eyebrow: "Wedding gifting",
    title: "Wedding gifts and return gifts",
    blurb:
      "Shaadi season means a long list — and the same box of sweets for everybody rarely feels personal. We make handmade sets in matching colours so each one feels considered, from the bride's closest people to the guests who travelled to be there.",
    examples: [
      "Bridesmaid and sister-of-the-bride gift sets",
      "Gifts for buas, chachis, mamis and masis",
      "Return gifts for guests, in matching colourways",
      "Trousseau pouches, potli bags and vanity cases",
    ],
    lead: preOrderLeadWeeks.bulk,
    accent: "#7C3AED",
  },
  {
    id: "family",
    eyebrow: "For the family",
    title: "Gifts for sisters, buas and the kids",
    blurb:
      "The relatives everybody forgets to shop for. A handmade bag in someone's own colour lands very differently from something picked up in a hurry — and for the children in the family we make smaller, sturdier versions they can actually carry around.",
    examples: [
      "Mini bags and pouches for kids at weddings",
      "Something personal for buas, bhabhis and cousins",
      "Matching sister sets in two colourways",
      "Name or initials stitched on request",
    ],
    lead: preOrderLeadWeeks.small,
    accent: "#06D6A0",
  },
  {
    id: "everyday",
    eyebrow: "Everyday occasions",
    title: "Birthdays, housewarmings and thank-yous",
    blurb:
      "Not every gift needs an occasion as big as a wedding. Coasters, mug cozies, pouches and little baskets make warm, useful presents — and because they're made to order, you can pick the colours of the person receiving them.",
    examples: [
      "Birthday and anniversary gifts",
      "Housewarming baskets and coaster sets",
      "Teacher, colleague and thank-you gifts",
      "Mother's Day and Women's Day hampers",
    ],
    lead: preOrderLeadWeeks.single,
    accent: "#FFD60A",
  },
];

/** Short, scannable promises shown next to the occasions. */
export const giftPromises = [
  {
    title: "Bulk and matching sets",
    body: "Ten pouches in the same colourway, or twenty coasters for a wedding — we take bulk orders and keep the batch consistent.",
  },
  {
    title: "Your colours, their colours",
    body: "Pick the yarn to match an outfit, a mandap, or simply someone's favourite shade. Every piece is made to order anyway.",
  },
  {
    title: "Gift-ready packaging",
    body: "Everything arrives wrapped and ready to hand over. Tell us if it's going straight to the recipient and we'll leave the invoice out.",
  },
  {
    title: "Delivered across India",
    body: "We ship anywhere in India. For festival and wedding dates we work backwards from the day you need it in hand.",
  },
];

/** FAQ — also emitted as FAQPage structured data for search results. */
export const giftFaqs = [
  {
    q: "How far in advance should I pre-order festival gifts?",
    a: "For Diwali, Raksha Bandhan and other festival weeks, four to six weeks is comfortable for a bulk order and two to three weeks for a handful of pieces. Everything is crocheted by hand one at a time, so the festival rush genuinely fills up — earlier is always safer.",
  },
  {
    q: "Do you take bulk orders for weddings?",
    a: "Yes. Wedding return gifts, bridesmaid sets and family gifting are some of the most common things we make. Tell us the quantity, the colours and the date you need them in hand, and we'll confirm whether it's possible before you commit.",
  },
  {
    q: "Can you make wedding gifts for children in the family?",
    a: "We do. Children's pieces are made smaller and a little sturdier — mini bags, pouches and purses that hold up to being actually used rather than just looked at.",
  },
  {
    q: "Can I choose the colours for a gift?",
    a: "Always. Every piece is made to order, so you can pick from the yarn colours we stock to match an outfit, a wedding palette or someone's favourite shade. We confirm the exact shade with you before we start.",
  },
  {
    q: "Do you gift wrap?",
    a: "Yes, everything arrives wrapped and ready to give. If it's being sent directly to the person receiving it, tell us and we'll leave out anything with a price on it.",
  },
  {
    q: "Do you deliver across India?",
    a: "We deliver anywhere in India. For a fixed date like a wedding or a festival, we plan the making and the shipping backwards from the day you need it in your hands.",
  },
];
