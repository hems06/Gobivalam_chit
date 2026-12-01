import { Eye, Handshake, Heart, Scale, ShieldCheck, Sprout, Target, ThumbsUp } from "lucide-react";
import { COMPANY } from "../data/company";
import { Logo, Reveal, SectionHeading } from "./ui";

const VALUES = [
  { icon: Handshake, label: "Trust" },
  { icon: Eye, label: "Transparency" },
  { icon: ShieldCheck, label: "Integrity" },
  { icon: Target, label: "Commitment" },
  { icon: ThumbsUp, label: "Member Satisfaction" },
  { icon: Scale, label: "Responsible Financial Practices" },
];

export default function About() {
  return (
    <section id="about" className="section overflow-hidden bg-ivory">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="About Us"
                title={
                  <>
                    A trusted partner for <span className="text-leaf">disciplined savings</span>
                  </>
                }
              />
              <p className="lead mt-6">
                <strong className="text-forest">{COMPANY.name}</strong> is a chit-fund company based in
                Gobichettipalayam, Erode District, Tamil Nadu. We bring members together in groups of 20 to save every
                month and take part in a transparent auction process, supported by an online live-auction facility.
              </p>
              <p className="lead mt-4">
                Our approach is simple: operate openly, listen to our members and guide them at every step. We believe
                in <em className="font-display text-xl not-italic text-forest">small savings, big goals</em> — steady,
                regular contributions that help families work towards their aspirations.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <Reveal>
                <article className="h-full rounded-3xl border border-forest/10 bg-white p-7 shadow-card">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-gold">
                    <Eye className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold">Our Vision</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                    To support individuals and families in building disciplined savings habits and achieving their
                    financial aspirations through transparent chit-fund services.
                  </p>
                </article>
              </Reveal>
              <Reveal delay={0.08}>
                <article className="h-full rounded-3xl border border-forest/10 bg-white p-7 shadow-card">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-gold">
                    <Target className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold">Our Mission</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                    To provide accessible, transparent and member-focused chit-fund services while building long-term
                    relationships through trust, integrity and responsible operations.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="relative mx-auto max-w-[260px] sm:max-w-[380px] lg:max-w-[420px]">
              <div className="absolute inset-0 -m-3.5 rounded-full border border-dashed border-gold/60 sm:-m-6" aria-hidden="true" />
              <div className="absolute inset-0 -m-7 rounded-full border border-gold/25 sm:-m-12" aria-hidden="true" />
              <div className="relative rounded-full bg-white p-4 shadow-card ring-1 ring-gold/50 sm:p-5">
                <Logo size={340} className="h-auto w-full" />
              </div>
              <div className="relative mt-10 text-center sm:mt-12">
                <Sprout className="mx-auto h-5 w-5 text-gold-600" aria-hidden="true" />
                <p className="mt-2 font-display text-3xl font-semibold italic text-forest">{COMPANY.tagline}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 className="flex items-center justify-center gap-3 text-center text-3xl font-semibold">
              <Heart className="h-5 w-5 text-gold-600" aria-hidden="true" /> Our Core Values
            </h3>
          </Reveal>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {VALUES.map(({ icon: Icon, label }, i) => (
              <li key={label}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="flex h-full flex-col items-center rounded-2xl border border-forest/10 bg-white px-4 py-6 text-center transition hover:-translate-y-1 hover:border-gold hover:shadow-card">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-forest/[0.07] text-forest ring-1 ring-gold/50">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-3 text-sm font-bold leading-snug text-forest">{label}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
