import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "../data/company";
import { Reveal, SectionHeading } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faqs" className="section bg-paper">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently asked questions"
            intro="Quick answers about how our chit schemes work. For scheme-specific conditions, please speak to our team."
          />
        </Reveal>
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={Math.min(i, 4) * 0.04}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    isOpen ? "border-gold shadow-card" : "border-forest/10"
                  }`}
                >
                  <h3 className="font-sans text-base">
                    <button
                      type="button"
                      id={`faq-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold !text-forest"
                    >
                      {f.q}
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition duration-300 ${
                          isOpen ? "rotate-45 bg-forest text-gold" : "bg-forest/[0.07] text-forest"
                        }`}
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
