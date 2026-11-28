import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { NOT_SURE, SCHEMES, whatsappLink } from "../data/company";
import { submitEnquiry } from "../lib/api";
import { normaliseIndianMobile, validateEnquiry, type EnquiryFields, type FieldErrors } from "../lib/validation";
import { WhatsAppIcon } from "./ui";

const EMPTY: EnquiryFields = { name: "", mobile: "", email: "", scheme: "", location: "", message: "" };
type Status = "idle" | "submitting" | "success" | "error";

export default function EnquiryForm({ presetScheme, idPrefix = "enq" }: { presetScheme?: string; idPrefix?: string }) {
  const [values, setValues] = useState<EnquiryFields>({ ...EMPTY, scheme: presetScheme ?? "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const openedAt = useRef(Date.now());
  const statusRef = useRef<HTMLDivElement>(null);

  // Keep the scheme in sync when a different "Enquire" button is used.
  useEffect(() => {
    if (presetScheme) setValues((v) => ({ ...v, scheme: presetScheme }));
  }, [presetScheme]);

  const set = (k: keyof EnquiryFields) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const id = (k: string) => `${idPrefix}-${k}`;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateEnquiry(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      (document.getElementById(id(first)) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("submitting");
    setServerError("");
    try {
      await submitEnquiry({
        ...values,
        name: values.name.trim(),
        mobile: normaliseIndianMobile(values.mobile)!,
        email: values.email.trim(),
        location: values.location.trim(),
        message: values.message.trim(),
        website: honeypot,
        elapsed: Date.now() - openedAt.current,
      });
      setStatus("success");
      setValues({ ...EMPTY, scheme: presetScheme ?? "" });
      setTimeout(() => statusRef.current?.focus(), 50);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
      setTimeout(() => statusRef.current?.focus(), 50);
    }
  }

  /** Opens WhatsApp with the entered details (works without any backend). */
  function whatsappFromForm() {
    const lines = [
      "Hello Shri SR Gobivalam Chits Pvt Ltd, I would like to enquire about your chit schemes.",
      values.scheme && `Scheme: ${values.scheme}`,
      values.name.trim() && `Name: ${values.name.trim()}`,
      values.location.trim() && `Location: ${values.location.trim()}`,
      values.message.trim() && `Message: ${values.message.trim()}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-leaf/30 bg-white p-8 text-center outline-none"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-leaf" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-semibold">Thank you – your enquiry is received</h3>
        <p className="mt-2 text-sm text-ink-soft">
          Our team will contact you on the mobile number you provided. If it is urgent, you can also call us or message
          us on WhatsApp.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-green">
            <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
          </a>
          <button type="button" className="btn btn-outline" onClick={() => setStatus("idle")}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const Err = ({ k }: { k: keyof EnquiryFields }) =>
    errors[k] ? (
      <p id={id(k + "-err")} role="alert" className="mt-1 text-sm text-red-700">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof EnquiryFields) => ({
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? id(k + "-err") : undefined,
  });
  const labelCls = "mb-1.5 block text-sm font-semibold text-forest";

  return (
    <form onSubmit={onSubmit} noValidate className="pb-20 sm:pb-0" aria-busy={status === "submitting"}>
      {status === "error" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mb-5 flex gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800 outline-none"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Your enquiry could not be sent.</p>
            <p className="mt-0.5">{serverError}</p>
            <button
              type="button"
              onClick={whatsappFromForm}
              className="mt-2 inline-flex items-center gap-1.5 font-semibold underline underline-offset-2"
            >
              <WhatsAppIcon className="h-4 w-4" /> Send these details on WhatsApp instead
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className={labelCls}>
            Full Name <span className="text-red-700">*</span>
          </label>
          <input id={id("name")} className="field" autoComplete="name" value={values.name} onChange={set("name")} placeholder="Your full name" {...aria("name")} />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor={id("mobile")} className={labelCls}>
            Mobile Number <span className="text-red-700">*</span>
          </label>
          <input
            id={id("mobile")}
            className="field"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            value={values.mobile}
            onChange={set("mobile")}
            placeholder="10-digit mobile number"
            {...aria("mobile")}
          />
          <Err k="mobile" />
        </div>
        <div>
          <label htmlFor={id("email")} className={labelCls}>
            Email Address <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <input id={id("email")} className="field" type="email" autoComplete="email" value={values.email} onChange={set("email")} placeholder="you@example.com" {...aria("email")} />
          <Err k="email" />
        </div>
        <div>
          <label htmlFor={id("scheme")} className={labelCls}>
            Preferred Chit Scheme <span className="text-red-700">*</span>
          </label>
          <select id={id("scheme")} className="field" value={values.scheme} onChange={set("scheme")} {...aria("scheme")}>
            <option value="">Select a scheme</option>
            {SCHEMES.map((s) => (
              <option key={s.id} value={s.value}>
                {s.value}
              </option>
            ))}
            <option value={NOT_SURE}>{NOT_SURE}</option>
          </select>
          <Err k="scheme" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("location")} className={labelCls}>
            Location <span className="text-red-700">*</span>
          </label>
          <input id={id("location")} className="field" autoComplete="address-level2" value={values.location} onChange={set("location")} placeholder="Town / city" {...aria("location")} />
          <Err k="location" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("message")} className={labelCls}>
            Message <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <textarea id={id("message")} rows={4} className="field resize-y" value={values.message} onChange={set("message")} placeholder="Anything you would like us to know?" {...aria("message")} />
          <Err k="message" />
        </div>

        {/* Honeypot: hidden from people, tempting for bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor={id("website")}>Leave this field empty</label>
          <input id={id("website")} tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={status === "submitting"} className="btn btn-gold flex-1 sm:flex-none">
          {status === "submitting" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              <Send className="h-5 w-5" aria-hidden="true" /> Submit Enquiry
            </>
          )}
        </button>
        <button type="button" onClick={whatsappFromForm} className="btn btn-outline flex-1 sm:flex-none">
          <WhatsAppIcon className="h-5 w-5 text-[#128C7E]" /> Enquire on WhatsApp
        </button>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-ink-soft">
        By submitting you agree to be contacted about chit schemes. Final scheme terms, eligibility and availability are
        subject to the company's approved documentation.
      </p>
    </form>
  );
}
