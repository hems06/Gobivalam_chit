import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { COMPANY } from "../data/company";
import { useDocumentMeta } from "../lib/hooks";

function Placeholder({ children }: { children: ReactNode }) {
  return (
    <div className="my-4 rounded-xl border border-dashed border-gold-600 bg-gold/10 px-4 py-3 text-sm text-gold-700">
      <strong>[Placeholder]</strong> {children}
    </div>
  );
}

function LegalShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="container-x max-w-3xl">
        <Link to="/" className="text-sm font-semibold text-leaf hover:underline">
          ← Back to home
        </Link>
        <h1 className="mt-4 text-5xl font-semibold">{title}</h1>
        <div className="mt-6 flex gap-3 rounded-2xl border border-gold/50 bg-white p-4 text-sm text-ink-soft">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
          <p>
            This page is a draft structure. Its wording must be reviewed and approved by {COMPANY.name} (and its legal
            adviser) before the website is published.
          </p>
        </div>
        <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-ink-soft [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-3xl">
          {children}
        </div>
      </div>
    </section>
  );
}

export function PrivacyPolicy() {
  useDocumentMeta("Privacy Policy | Shri SR Gobivalam Chits Pvt Ltd");
  return (
    <LegalShell title="Privacy Policy">
      <h2>Information we collect</h2>
      <p>
        When you submit the enquiry form on this website we collect the details you enter: your name, mobile number,
        email address (optional), preferred scheme, location and message. If you contact us through WhatsApp or by
        phone, we receive the information you share in that conversation.
      </p>
      <h2>How we use it</h2>
      <p>We use these details only to respond to your enquiry and to tell you about our chit schemes.</p>
      <Placeholder>Data retention period, sharing with third parties, security measures and the grievance contact must be confirmed by the company.</Placeholder>
      <h2>Contact</h2>
      <p>
        For questions about your information, write to{" "}
        <a className="font-semibold text-forest underline" href={`mailto:${COMPANY.email}`}>
          {COMPANY.email}
        </a>
        .
      </p>
    </LegalShell>
  );
}

export function Terms() {
  useDocumentMeta("Terms and Conditions | Shri SR Gobivalam Chits Pvt Ltd");
  return (
    <LegalShell title="Terms and Conditions">
      <h2>Use of this website</h2>
      <p>
        The information on this website is for general guidance about the chit schemes of {COMPANY.name}. It is not an
        offer or a contract. Final scheme terms, eligibility and availability are subject to the company's approved
        documentation and chit agreement.
      </p>
      <h2>Chit registration details</h2>
      <Placeholder>Applicable chit registration details and registering authority – to be provided by the company.</Placeholder>
      <h2>Regulatory disclosures</h2>
      <Placeholder>Regulatory disclosures and compliance statements – to be provided and verified by the company.</Placeholder>
      <h2>Approved scheme agreements</h2>
      <Placeholder>Link to or summary of the approved chit agreement for each scheme.</Placeholder>
      <h2>Auction rules</h2>
      <Placeholder>Auction rules, commission and payment conditions – to be provided by the company.</Placeholder>
    </LegalShell>
  );
}
