import { Gavel, Home, MonitorSmartphone, Smartphone } from "lucide-react";
import { Logo, Reveal, SectionHeading } from "./ui";

const POINTS = [
  { icon: Home, text: "Take part from the comfort of your home" },
  { icon: Gavel, text: "A clear and transparent process" },
  { icon: MonitorSmartphone, text: "Live online auction participation" },
  { icon: Smartphone, text: "Information available instantly on your mobile" },
];

function PhoneMock() {
  return (
    <div className="relative mx-auto w-[270px] sm:w-[300px]" role="img" aria-label="Illustration of the online auction access screen on a mobile phone">
      <div className="absolute -inset-8 rounded-full bg-gold/15 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-[2.6rem] bg-forest-900 p-3 shadow-[0_40px_60px_-30px_rgba(3,42,17,0.7)] ring-1 ring-gold/50">
        <div className="absolute left-1/2 top-3 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-forest-900" aria-hidden="true" />
        <div className="overflow-hidden rounded-[2rem] bg-ivory px-6 pb-8 pt-12 text-center">
          <Logo size={72} className="mx-auto ring-2 ring-gold/60" />
          <p className="mt-3 font-display text-base font-bold uppercase leading-tight text-forest">
            Shri SR Gobivalam
            <span className="block text-[10px] font-semibold tracking-[0.2em] text-gold-700">Chits Pvt Ltd</span>
          </p>
          <div className="gold-rule my-5" />
          <p lang="ta" className="font-tamil text-[15px] font-semibold leading-relaxed text-forest">
            உங்கள் கணக்கு
            <br />
            எப்போதும் உங்கள் கையில்…
          </p>
          <div className="mt-6 space-y-2" aria-hidden="true">
            <div className="h-2.5 rounded-full bg-forest/10" />
            <div className="mx-auto h-2.5 w-4/5 rounded-full bg-forest/10" />
            <div className="mx-auto h-2.5 w-3/5 rounded-full bg-forest/10" />
          </div>
          <div className="mt-7 flex items-center justify-center gap-2 rounded-full bg-forest py-3 text-sm font-semibold text-ivory">
            <Gavel className="h-4 w-4 text-gold" aria-hidden="true" /> Online Access
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LiveAuction() {
  return (
    <section id="live-auction" className="section overflow-hidden bg-white">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <PhoneMock />
        </Reveal>
        <div>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Live Auction"
              title="Online live auction, right from your mobile"
              intro="Our online facility lets members take part in the auction without having to be present in person. The auction rules that apply to your scheme will be explained by our team before you join."
            />
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {POINTS.map(({ icon: Icon, text }, i) => (
              <li key={text}>
                <Reveal delay={i * 0.06} className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-ivory/60 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="pt-1.5 text-[15px] font-semibold leading-snug text-forest">{text}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
