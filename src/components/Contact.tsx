import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, MAPS_EMBED_URL, MAPS_OPEN_URL, whatsappLink } from "../data/company";
import EnquiryForm from "./EnquiryForm";
import { Reveal, SectionHeading, WhatsAppIcon } from "./ui";

export default function Contact() {
  return (
    <section id="contact" className="section bg-white">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Contact Us"
            title="Let's start your savings journey"
            intro="Call, message or visit us. Or send an enquiry and our team will get back to you."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="space-y-5">
              <div className="rounded-3xl border border-forest/10 bg-ivory/60 p-5 sm:p-7">
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest text-gold">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-sans text-sm font-bold uppercase tracking-wider !text-gold-700">Address</h3>
                      <address className="mt-1 text-[15px] font-medium not-italic leading-relaxed text-ink">
                        {COMPANY.name}
                        <br />
                        {COMPANY.address.map((l) => (
                          <span key={l} className="block text-ink-soft">
                            {l}
                          </span>
                        ))}
                      </address>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest text-gold">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-sans text-sm font-bold uppercase tracking-wider !text-gold-700">Phone</h3>
                      <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                        {COMPANY.phones.map((p) => (
                          <a
                            key={p.tel}
                            href={`tel:${p.tel}`}
                            className="inline-flex min-h-[32px] items-center text-[15px] font-semibold text-forest hover:text-leaf hover:underline"
                          >
                            {p.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest text-gold">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-sans text-sm font-bold uppercase tracking-wider !text-gold-700">Email</h3>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="mt-1 inline-block break-all text-[15px] font-semibold text-forest hover:text-leaf hover:underline"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </li>
                </ul>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-7 w-full bg-whatsapp text-white shadow-soft hover:-translate-y-0.5 hover:brightness-95"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                </a>
              </div>

              <div className="overflow-hidden rounded-3xl border border-forest/10 shadow-card">
                <iframe
                  title="Map showing the Shri SR Gobivalam Chits office in Gobichettipalayam"
                  src={MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-72 w-full border-0"
                  allowFullScreen
                />
                <a
                  href={MAPS_OPEN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-center gap-2 bg-white text-sm font-semibold text-forest transition hover:bg-ivory"
                >
                  Open in Google Maps <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-gold/40 bg-ivory p-5 shadow-card sm:p-9">
              <h3 className="text-3xl font-semibold">Send us an enquiry</h3>
              <p className="mb-6 mt-2 text-sm text-ink-soft">
                Fields marked <span className="text-red-700">*</span> are required.
              </p>
              <EnquiryForm idPrefix="contact" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
