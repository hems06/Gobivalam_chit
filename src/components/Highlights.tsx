import { CalendarDays, Gavel, Smartphone, UserRoundCheck, Users } from "lucide-react";
import { Reveal } from "./ui";

const ITEMS: { icon: typeof Users; big?: string; label: string }[] = [
  { icon: Users, big: "20", label: "Members per Chit Group" },
  { icon: CalendarDays, big: "20", label: "Month Chit Duration" },
  { icon: Gavel, label: "Transparent Auction Process" },
  { icon: Smartphone, label: "Online Access" },
  { icon: UserRoundCheck, label: "Member-Focused Service" },
];

export default function Highlights() {
  return (
    <section aria-label="Company highlights" className="relative z-10 -mt-20 lg:-mt-24">
      <div className="container-x">
        <Reveal>
          <ul className="grid grid-cols-2 overflow-hidden rounded-3xl border border-gold/40 bg-white shadow-card md:grid-cols-5">
            {ITEMS.map(({ icon: Icon, big, label }, i) => (
              <li
                key={label}
                className={`group relative flex flex-col items-center px-4 py-7 text-center transition hover:bg-ivory ${
                  i === ITEMS.length - 1 ? "col-span-2 md:col-span-1" : ""
                } ${i > 0 ? "md:border-l md:border-forest/10" : ""} ${i > 1 ? "border-t border-forest/10 md:border-t-0" : ""} ${
                  i % 2 === 1 && i < 4 ? "border-l border-forest/10 md:border-l" : ""
                }`}
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-forest/[0.07] text-forest ring-1 ring-gold/50 transition group-hover:bg-forest group-hover:text-gold">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {big && <span className="mt-3 font-display text-4xl font-bold leading-none text-forest">{big}</span>}
                <span className="mt-3 max-w-[11rem] text-[13px] font-semibold leading-snug text-ink-soft">{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
