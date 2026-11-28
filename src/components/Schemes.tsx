import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CalendarDays, Coins, Info, Users } from "lucide-react";
import { SCHEMES, SCHEME_FILTERS, formatINR, type Scheme } from "../data/company";
import { useEnquiry } from "./EnquiryContext";
import { Reveal, SectionHeading } from "./ui";

function SchemeCard({ s }: { s: Scheme }) {
  const { openEnquiry } = useEnquiry();
  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_28px_50px_-24px_rgba(7,91,36,0.4)]"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-forest via-gold to-forest opacity-80" />
      <div className="px-7 pb-2 pt-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Chit Value</p>
            <h3 className="mt-1 text-[2.6rem] font-bold leading-none">{s.value}</h3>
          </div>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold text-forest-900 shadow-gold">
            <Coins className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        <div className="mt-6 rounded-2xl bg-ivory px-5 py-4 ring-1 ring-gold/30">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Monthly Contribution</p>
          <p className="mt-0.5 font-display text-3xl font-bold text-leaf">{formatINR(s.monthly)}</p>
        </div>

        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex items-center justify-between border-b border-dashed border-forest/15 pb-3">
            <dt className="flex items-center gap-2 text-ink-soft">
              <Users className="h-4 w-4 text-gold-600" aria-hidden="true" /> Members
            </dt>
            <dd className="font-semibold text-forest">{s.members}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="flex items-center gap-2 text-ink-soft">
              <CalendarDays className="h-4 w-4 text-gold-600" aria-hidden="true" /> Duration
            </dt>
            <dd className="font-semibold text-forest">{s.months} months</dd>
          </div>
        </dl>
      </div>
      <div className="mt-auto p-7 pt-5">
        <button
          type="button"
          onClick={() => openEnquiry(s.value)}
          aria-label={`Enquire now about the ${s.value} scheme`}
          className="btn w-full bg-forest text-ivory transition group-hover:bg-gradient-to-b group-hover:from-gold group-hover:to-[#c39b3e] group-hover:text-forest-900"
        >
          Enquire Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.li>
  );
}

export default function Schemes() {
  const [filter, setFilter] = useState("all");
  const active = SCHEME_FILTERS.find((f) => f.id === filter)!;
  const list = SCHEMES.filter(active.test);

  return (
    <section id="schemes" className="section bg-white">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Chit Schemes"
            title="Choose the scheme that fits your goals"
            intro="Seven scheme values, each with 20 members and a 20-month duration. Select any scheme to send an enquiry with it already filled in."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div role="group" aria-label="Filter chit schemes" className="mt-10 flex flex-wrap justify-center gap-2.5">
            {SCHEME_FILTERS.map((f) => {
              const on = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f.id)}
                  className={`min-h-[44px] rounded-full border px-5 text-sm font-semibold transition ${
                    on
                      ? "border-forest bg-forest text-ivory shadow-soft"
                      : "border-forest/20 bg-white text-forest hover:border-gold hover:bg-ivory"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <p className="sr-only" role="status" aria-live="polite">
          Showing {list.length} {list.length === 1 ? "scheme" : "schemes"}
        </p>

        <motion.ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence initial={false}>
            {list.map((s) => (
              <SchemeCard key={s.id} s={s} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mx-auto mt-12 flex max-w-3xl items-start gap-3 rounded-2xl border border-gold/40 bg-ivory p-5 text-sm leading-relaxed text-ink-soft">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
          <p>
            Scheme details are as advertised in the company brochure. Final scheme terms, eligibility and availability
            are subject to the company's approved documentation. Please contact our team before enrolling.
          </p>
        </div>
      </div>
    </section>
  );
}
