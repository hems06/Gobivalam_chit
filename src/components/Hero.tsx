import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { SectionLink } from "./Navbar";
import GrowthTree from "./GrowthTree";

const POINTS = ["Transparent auction process", "Online live-auction access", "Member-focused service"];

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="home" className="bg-paper relative overflow-hidden pb-28 pt-10 sm:pt-14 lg:pb-36 lg:pt-16">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <div>
          <motion.span {...fade(0)} className="eyebrow left">
            Gobichettipalayam · Erode District
          </motion.span>
          <motion.h1
            {...fade(0.08)}
            className="mt-5 text-[2.9rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.4rem]"
          >
            Save Today.
            <br />
            <span className="relative inline-block text-leaf">
              Build Tomorrow.
              <svg viewBox="0 0 300 10" className="absolute -bottom-2 left-0 h-2.5 w-full text-gold" aria-hidden="true" preserveAspectRatio="none">
                <path d="M2 7 C60 1 140 1 298 6" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>
          <motion.p {...fade(0.16)} className="lead mt-7 max-w-xl">
            Your financial goals deserve a trusted partner. Discover transparent chit-fund solutions designed to support
            your savings journey and financial ambitions.
          </motion.p>
          <motion.p {...fade(0.2)} lang="ta" className="mt-4 max-w-xl font-tamil text-[15px] font-medium text-gold-700">
            சேமிப்பில் நம்பிக்கை… வளர்ச்சியில் முன்னேற்றம்!
          </motion.p>

          <motion.div {...fade(0.26)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <SectionLink id="schemes" className="btn btn-green">
              Explore Chit Schemes <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </SectionLink>
            <SectionLink id="contact" className="btn btn-outline">
              <Phone className="h-5 w-5" aria-hidden="true" /> Contact Our Team
            </SectionLink>
          </motion.div>

          <motion.ul {...fade(0.34)} className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-forest">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-gold-600" aria-hidden="true" /> {p}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <GrowthTree className="floaty h-auto w-full drop-shadow-[0_24px_30px_rgba(7,91,36,0.18)]" />
        </motion.div>
      </div>
    </section>
  );
}
