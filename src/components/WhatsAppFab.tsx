import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { COMPANY, whatsappLink } from "../data/company";
import { WhatsAppIcon } from "./ui";

const ACTIONS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: whatsappLink(),
    external: true,
    icon: WhatsAppIcon,
    bg: "bg-whatsapp text-white",
    ariaLabel: "Chat with us on WhatsApp",
  },
  {
    id: "mail",
    label: "Mail",
    href: `mailto:${COMPANY.email}`,
    external: false,
    icon: Mail,
    bg: "bg-gold text-forest-900",
    ariaLabel: `Email ${COMPANY.email}`,
  },
  {
    id: "call",
    label: "Call",
    href: `tel:${COMPANY.phones[0].tel}`,
    external: false,
    icon: Phone,
    bg: "bg-forest text-ivory ring-1 ring-gold/50",
    ariaLabel: `Call ${COMPANY.phones[0].display}`,
  },
] as const;

/** Floating quick-contact launcher with WhatsApp, Mail, and Call actions. */
export default function WhatsAppFab() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.ul
            id="contact-fab-menu"
            aria-label="Quick contact options"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-end gap-2.5"
          >
            {ACTIONS.map(({ id, label, href, external, icon: Icon, bg, ariaLabel }, i) => (
              <motion.li
                key={id}
                initial={reduce ? false : { opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 8 }}
                transition={{ duration: 0.18, delay: reduce ? 0 : (ACTIONS.length - 1 - i) * 0.04 }}
              >
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={ariaLabel}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-2.5"
                >
                  <span className="rounded-full bg-forest-900 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-ivory shadow-md ring-1 ring-gold/40 transition group-hover:bg-forest">
                    {label}
                  </span>
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-full shadow-[0_8px_20px_-4px_rgba(0,0,0,0.35)] transition duration-200 group-hover:scale-105 ${bg}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="contact-fab-menu"
        aria-label={open ? "Close quick contact options" : "Open quick contact options (WhatsApp, Mail, Call)"}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-forest text-gold shadow-[0_8px_22px_-4px_rgba(0,0,0,0.38)] ring-2 ring-gold/70 transition duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-forest-700 sm:h-16 sm:w-16"
      >
        {open ? (
          <X className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
