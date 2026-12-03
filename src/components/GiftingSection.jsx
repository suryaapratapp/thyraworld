import { ArrowRight, CalendarClock, Gift } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader.jsx";
import { giftOccasions } from "../data/gifting.js";

/**
 * Home-page teaser for gifting and festival pre-orders. The full detail —
 * examples, promises and FAQs — lives on /gifting.
 */
export default function GiftingSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-mesh-soft" />

      <div className="shell relative">
        <SectionHeader
          eyebrow="Pre-orders & gifting"
          icon={Gift}
          title="Planning a festival, a wedding, or a gift?"
          description="Handmade takes time, which is exactly what makes it a good gift — and why it's worth booking ahead. We take pre-orders for festivals, weddings, and everything in between."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {giftOccasions.map((o) => (
            <article key={o.id} className="card card-hover flex flex-col p-5">
              <span
                className="mb-4 inline-flex w-fit items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]"
                style={{ background: `${o.accent}18`, color: o.accent }}
              >
                {o.eyebrow}
              </span>
              <h3 className="text-lg font-bold leading-snug text-ink-900">{o.title}</h3>
              <p className="mt-2 flex-1 text-[13px] leading-6 text-ink-500">{o.blurb}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold text-ink-400">
                <CalendarClock aria-hidden="true" size={13} />
                Order {o.lead} ahead
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/gifting"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-candy-gradient px-6 py-3.5 text-sm font-bold text-white shadow-pink transition duration-300 ease-smooth hover:-translate-y-0.5 hover:shadow-lift"
          >
            See gifting &amp; pre-orders
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
