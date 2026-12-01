import { Check, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { SectionLink } from "./Navbar";
import { Reveal, SectionHeading } from "./ui";

const FEATURES = [
  { title: "Clear objectives & financial planning assistance", text: "We help you match a scheme to your goals." },
  { title: "Flexible scheme selection", text: "Seven scheme values, from ₹1 Lakh to ₹25 Lakhs." },
  { title: "Transparent auction process", text: "A clear process, explained before you join." },
  { title: "Group participation", text: "20 members per chit group, saving together." },
  { title: "Secure savings management", text: "Systematic handling of monthly contributions." },
  { title: "Online live auction access", text: "Take part in the auction from your own mobile." },
];

export default function Features() {
  return (
    <section id="features" className="section bg-paper">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start">
        <div>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Company Features"
              title="Everything you need for a confident savings journey"
            />
          </Reveal>
          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={(i % 2) * 0.08} className="flex gap-4">
                  <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest text-gold">
                    <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-[17px] font-bold leading-snug !text-forest">{f.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{f.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.15}>
          <aside className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest to-forest-800 p-6 text-ivory shadow-card sm:p-11">
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-gold/30" aria-hidden="true" />
            <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full border border-gold/40" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-gold-300 ring-1 ring-gold/40">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Online Facility
            </span>
            <span className="mt-6 grid h-14 w-14 place-items-center rounded-2xl bg-gold text-forest-900">
              <Smartphone className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="mt-5 !text-ivory text-3xl font-semibold leading-tight sm:text-4xl">
              Online live auction access
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ivory/80">
              Participate in the auction from home. Our online facility is designed to keep the process clear, open and
              convenient for every member.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-ivory/70">
              <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" /> Auction rules are shared by our team
              before you join.
            </div>
            <SectionLink id="live-auction" className="btn btn-gold mt-7">
              See how it works
            </SectionLink>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
