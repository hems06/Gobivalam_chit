import { Gavel, HandCoins, LayoutGrid, UserPlus } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";

const STEPS = [
  {
    n: "01",
    icon: LayoutGrid,
    title: "Choose Your Scheme",
    text: "Select a suitable chit value based on your financial goals.",
  },
  {
    n: "02",
    icon: UserPlus,
    title: "Become a Member",
    text: "Complete the company's membership and verification process.",
  },
  {
    n: "03",
    icon: HandCoins,
    title: "Monthly Contributions",
    text: "Contribute according to your selected scheme and payment schedule.",
  },
  {
    n: "04",
    icon: Gavel,
    title: "Participate in Auctions",
    text: "Participate in the auction process according to the applicable chit agreement.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section bg-paper">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="A simple path from enquiry to participation"
            intro="New to chit funds? Here is how a chit scheme works in four easy steps."
          />
        </Reveal>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-[42px] hidden h-px border-t-2 border-dashed border-gold/60 md:block"
          />
          {STEPS.map(({ n, icon: Icon, title, text }, i) => (
            <li key={n} className="relative">
              <Reveal delay={i * 0.1} className="flex gap-5 md:block md:text-center">
                <div className="relative z-10 shrink-0 md:mx-auto md:w-fit">
                  <span className="grid h-[84px] w-[84px] place-items-center rounded-full border-2 border-gold bg-white shadow-card">
                    <span className="grid h-[64px] w-[64px] place-items-center rounded-full bg-forest text-gold">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="absolute -right-1 -top-1 grid h-8 w-8 place-items-center rounded-full bg-gold font-display text-sm font-bold text-forest-900 ring-4 ring-ivory">
                    {n}
                  </span>
                </div>
                <div className="md:mt-6">
                  <h3 className="text-2xl font-semibold">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
