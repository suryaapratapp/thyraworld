import { ArrowRight, CalendarClock, Check, Gift, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import Seo from "../components/Seo.jsx";
import { giftFaqs, giftOccasions, giftPromises } from "../data/gifting.js";
import { createGiftWhatsAppLink } from "../data/site.js";
import { breadcrumbLd, giftFaqLd, organizationLd, routeMeta } from "../data/seo.js";

export default function GiftingPage() {
  const meta = routeMeta["/gifting"];

  return (
    <div className="relative">
      <Seo
        title={meta.title}
        description={meta.description}
        path="/gifting"
        jsonLd={[
          organizationLd,
          giftFaqLd,
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Gifting & Pre-orders", path: "/gifting" },
          ]),
        ]}
      />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-mesh-hero" />

      {/* ------------------------------ Hero ------------------------------ */}
      <section className="section-padding pb-10">
        <div className="shell">
          <SectionHeader
            eyebrow="Gifting & pre-orders"
            icon={Gift}
            title="Handmade gifts, booked ahead of the date"
            description="Festival hampers, wedding return gifts, and something personal for the sisters, buas and kids who usually get forgotten. Everything is crocheted by hand to order — so the sooner you tell us, the better we can do it."
          />

          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-2.5">
            {["Diwali", "Raksha Bandhan", "Weddings", "Karva Chauth", "Birthdays", "Housewarming", "Bulk orders"].map(
              (t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              )
            )}
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              href={createGiftWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5"
            >
              <MessageCircle aria-hidden="true" size={17} />
              Pre-order on WhatsApp
            </Button>
            <Button
              to="/contact"
              state={{ enquiryType: "Gift or pre-order" }}
              variant="secondary"
              className="px-6 py-3.5"
            >
              Send a gift enquiry
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* --------------------------- Occasions --------------------------- */}
      <section className="pb-4">
        <div className="shell grid gap-5 lg:grid-cols-2">
          {giftOccasions.map((o) => (
            <article key={o.id} className="card flex flex-col p-6 sm:p-8">
              <span
                className="mb-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]"
                style={{ background: `${o.accent}18`, color: o.accent }}
              >
                {o.eyebrow}
              </span>

              <h2 className="text-2xl font-bold leading-tight text-ink-900">{o.title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink-500">{o.blurb}</p>

              <ul className="mt-5 space-y-2.5">
                {o.examples.map((ex) => (
                  <li key={ex} className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      size={15}
                      className="mt-0.5 shrink-0"
                      style={{ color: o.accent }}
                    />
                    <span className="text-sm leading-6 text-ink-500">{ex}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-ink-100 pt-5">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-400">
                  <CalendarClock aria-hidden="true" size={14} />
                  Order {o.lead} ahead
                </p>
                <a
                  href={createGiftWhatsAppLink(o.title.toLowerCase())}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold transition hover:gap-2.5"
                  style={{ color: o.accent }}
                >
                  Enquire
                  <ArrowRight aria-hidden="true" size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* --------------------------- Promises ---------------------------- */}
      <section className="section-padding">
        <div className="shell">
          <SectionHeader
            eyebrow="How it works"
            title="What you get when you pre-order"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {giftPromises.map((p) => (
              <article key={p.title} className="panel p-5">
                <h3 className="text-base font-bold text-ink-900">{p.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-ink-500">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ FAQ ------------------------------ */}
      <section className="section-padding pt-0">
        <div className="shell">
          <SectionHeader eyebrow="Questions" title="Pre-order FAQs" />
          <div className="mx-auto max-w-3xl space-y-3">
            {giftFaqs.map((f) => (
              <details key={f.q} className="card group p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-[15px] font-bold text-ink-900">
                  {f.q}
                  <ArrowRight
                    aria-hidden="true"
                    size={16}
                    className="shrink-0 text-ink-300 transition group-open:rotate-90"
                  />
                </summary>
                <p className="mt-3 text-sm leading-7 text-ink-500">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ CTA ------------------------------ */}
      <section className="pb-20">
        <div className="shell">
          <div className="relative overflow-hidden rounded-4xl bg-candy-gradient p-8 text-center text-white shadow-pink sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 animate-blob rounded-full bg-white/20 blur-3xl" />
            <div className="relative">
              <h2 className="text-2xl font-bold sm:text-3xl">
                Tell us the date, we&apos;ll work backwards
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/90">
                Send us the occasion, roughly how many pieces, and when you need them in
                hand. We&apos;ll tell you honestly whether we can make it before you commit.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  href={createGiftWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                  className="border-transparent bg-white text-candy-pink hover:text-candy-violet"
                >
                  <MessageCircle aria-hidden="true" size={17} />
                  WhatsApp us
                </Button>
                <Link
                  to="/contact"
                  state={{ enquiryType: "Gift or pre-order" }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Send a gift enquiry
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
