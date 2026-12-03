import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Crochet learning community.
 *
 * This used to sit alongside a freelance-recruitment track; Thyra World no
 * longer advertises work opportunities, so it's a single wide panel rather
 * than one half of a two-column grid.
 */
const points = [
  "Complete beginners genuinely welcome",
  "Online, or in person around Chandigarh and Nahan",
  "We start once there's a group in your area",
];

export default function CommunitySection() {
  return (
    <section className="section-padding">
      <div className="shell">
        <div className="card relative overflow-hidden p-7 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 animate-blob rounded-full bg-candy-mint/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 animate-blob-slow rounded-full bg-candy-sky/15 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="mb-5 inline-flex items-center justify-center rounded-2xl bg-candy-mint/12 text-candy-mint" style={{ height: 52, width: 52 }}>
                <GraduationCap aria-hidden="true" size={24} />
              </span>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-candy-mint">
                Learn with us
              </p>
              <h2 className="text-display-sm font-bold text-ink-900 sm:text-display-md">
                Always wanted to learn crochet?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-ink-500 sm:text-base">
                We&apos;re putting together crochet lessons and a little community around
                them — a place to learn the basics, ask questions without feeling silly,
                and make friends who love yarn as much as you do.
              </p>
            </div>

            <div className="panel p-6">
              <ul className="space-y-3">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <Sparkles aria-hidden="true" size={14} className="mt-1 shrink-0 text-candy-mint" />
                    <span className="text-sm leading-6 text-ink-500">{p}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                state={{ enquiryType: "Learn crochet" }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-candy-mint px-5 py-3 text-sm font-bold text-white shadow-mint transition duration-300 ease-smooth hover:-translate-y-0.5"
              >
                Join the waitlist
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
