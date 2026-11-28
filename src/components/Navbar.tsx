import { useEffect, useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/company";
import { useScrollSpy } from "../lib/hooks";
import { useEnquiry } from "./EnquiryContext";
import { Logo } from "./ui";

const IDS = NAV_LINKS.map((l) => l.id);

/** Smooth-scrolls on the home page, routes to /#section from any other page. */
export function SectionLink({
  id,
  className,
  children,
  onClick,
  scrollDelay = 0,
  ...rest
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  /** Wait this many ms before scrolling (lets the mobile menu finish closing first). */
  scrollDelay?: number;
} & React.AriaAttributes) {
  const { pathname } = useLocation();
  const handle = (e: MouseEvent) => {
    onClick?.();
    if (pathname === "/") {
      e.preventDefault();
      const go = () => {
        if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
        else document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      if (scrollDelay) setTimeout(go, scrollDelay);
      else go();
      // Keep the URL clean so a refresh always opens on Home.
      if (window.location.hash) history.replaceState(null, "", "/");
    }
  };
  return (
    <Link to={id === "home" ? "/" : `/#${id}`} onClick={handle} className={className} {...rest}>
      {children}
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { openEnquiry } = useEnquiry();
  const spy = useScrollSpy(IDS);
  const active = pathname === "/" ? spy : "";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-shadow duration-300 ${
        scrolled ? "border-forest/10 bg-white/95 shadow-soft backdrop-blur" : "border-transparent bg-white"
      }`}
    >
      <nav aria-label="Main navigation" className="container-x flex h-[72px] items-center justify-between gap-4">
        <SectionLink id="home" className="flex min-w-0 items-center gap-3" aria-label="Shri SR Gobivalam Chits – home">
          <Logo size={50} />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-[15px] font-bold uppercase tracking-wide text-forest sm:text-lg">
              Shri SR Gobivalam
            </span>
            <span className="block truncate text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold-700 sm:text-xs">
              Chits Pvt Ltd
            </span>
          </span>
        </SectionLink>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <SectionLink
                id={l.id}
                aria-current={active === l.id ? "page" : undefined}
                className={`relative rounded-full px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                  active === l.id ? "text-forest" : "text-ink-soft hover:text-forest"
                }`}
              >
                {l.label}
                {active === l.id && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-gold" />}
              </SectionLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => openEnquiry()} className="btn btn-gold hidden !min-h-[44px] !px-5 sm:inline-flex">
            Enquire Now
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 text-forest xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full overflow-hidden border-t border-forest/10 bg-white shadow-soft xl:hidden"
          >
            <ul className="container-x flex max-h-[calc(100vh-140px)] flex-col overflow-y-auto py-3">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <SectionLink
                    id={l.id}
                    onClick={() => setOpen(false)}
                    scrollDelay={320}
                    aria-current={active === l.id ? "page" : undefined}
                    className={`flex min-h-[48px] items-center justify-between border-b border-forest/5 text-base font-semibold ${
                      active === l.id ? "text-forest" : "text-ink-soft"
                    }`}
                  >
                    {l.label}
                    {active === l.id && <span className="h-2 w-2 rounded-full bg-gold" />}
                  </SectionLink>
                </li>
              ))}
              <li className="py-4">
                <button
                  type="button"
                  className="btn btn-gold w-full"
                  onClick={() => {
                    setOpen(false);
                    openEnquiry();
                  }}
                >
                  Enquire Now
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
