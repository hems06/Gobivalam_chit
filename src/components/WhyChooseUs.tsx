import { Gavel, HeartHandshake, PiggyBank, Smartphone, Users, Headset } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";

const ITEMS = [
  { icon: PiggyBank, title: "Secure & Systematic Savings", text: "A disciplined monthly saving routine within a structured chit group." },
  { icon: Gavel, title: "Transparent Auction Process", text: "A clear, open auction process as described in the chit agreement." },
  { icon: HeartHandshake, title: "Trustworthy, Member-Focused Service", text: "Our team puts members first and builds relationships on trust." },
  { icon: Users, title: "Group-Based Participation", text: "Grow together with a group of 20 members in every chit." },
  { icon: Smartphone, title: "Online Access & Convenience", text: "Online access and live-auction participation from your mobile." },
  { icon: Headset, title: "Assistance Throughout", text: "Guidance from enquiry and enrolment through your membership journey." },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section bg-white">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Built around trust and your convenience"
            intro="The principles that guide how we serve every member."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <article className="group h-full rounded-3xl border border-forest/10 bg-ivory/60 p-8 transition duration-300 hover:-translate-y-1 hover:border-gold hover:bg-white hover:shadow-card">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-forest shadow-soft ring-1 ring-gold/40 transition group-hover:bg-forest group-hover:text-gold">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold leading-snug">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
