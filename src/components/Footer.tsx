import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, NAV_LINKS, SCHEMES, whatsappLink } from "../data/company";
import { SectionLink } from "./Navbar";
import { Logo, WhatsAppIcon } from "./ui";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-forest-800 to-forest-900 text-ivory/80">
      <div className="gold-rule" />
      <div className="container-x grid gap-12 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.3fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-ivory p-1 ring-2 ring-gold/70">
              <Logo size={64} />
            </span>
            <div className="leading-tight">
              <p className="font-display text-xl font-bold uppercase text-ivory">Shri SR Gobivalam</p>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Chits Pvt Ltd</p>
            </div>
          </div>
          <p className="mt-5 font-display text-2xl font-semibold italic text-gold-300">{COMPANY.tagline}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            A member-focused chit-fund company based in Gobichettipalayam, Erode District, offering transparent group
            savings schemes with an online live-auction facility.
          </p>
          <p lang="ta" className="mt-5 font-tamil text-lg font-semibold text-gold-300">
            {COMPANY.tamilBrand}
          </p>
        </div>

        <div>
          <h3 className="!text-gold-300 text-lg font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <SectionLink id={l.id} className="transition hover:text-gold-300">
                  {l.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="!text-gold-300 text-lg font-semibold">Chit Schemes</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SCHEMES.map((s) => (
              <li key={s.id}>
                <SectionLink id="schemes" className="transition hover:text-gold-300">
                  {s.value} <span className="text-ivory/50">· 20 × ₹{s.monthly.toLocaleString("en-IN")}</span>
                </SectionLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="!text-gold-300 text-lg font-semibold">Contact</h3>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <address className="not-italic leading-relaxed">{COMPANY.address.join(" ")}</address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                {COMPANY.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="transition hover:text-gold-300">
                    {p.display}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${COMPANY.email}`} className="break-all transition hover:text-gold-300">
                {COMPANY.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 font-semibold text-gold-300 transition hover:bg-gold/10"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/20">
        <div className="container-x space-y-4 py-6 text-xs text-ivory/60">
          <p className="leading-relaxed">
            CIN: {COMPANY.cin} (as printed on the company brochure). Chit registration details, regulatory disclosures
            and approved scheme agreements will be displayed here once confirmed by the company. Scheme terms,
            eligibility and availability are subject to the company's approved documentation.
          </p>
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
            <div className="flex gap-5">
              <Link to="/privacy-policy" className="hover:text-gold-300">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-gold-300">
                Terms and Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
