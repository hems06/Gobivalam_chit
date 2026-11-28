export interface EnquiryFields {
  name: string;
  mobile: string;
  email: string;
  scheme: string;
  location: string;
  message: string;
}
export type FieldErrors = Partial<Record<keyof EnquiryFields, string>>;

/** Strips +91 / 91 / 0 prefixes and separators; returns the 10-digit number or null. */
export function normaliseIndianMobile(raw: string): string | null {
  let d = raw.replace(/[\s\-().]/g, "");
  if (d.startsWith("+91")) d = d.slice(3);
  else if (d.startsWith("0091")) d = d.slice(4);
  else if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(f: EnquiryFields): FieldErrors {
  const e: FieldErrors = {};
  const name = f.name.trim();
  if (name.length < 2) e.name = "Please enter your full name.";
  else if (name.length > 80) e.name = "Name is too long.";

  if (!f.mobile.trim()) e.mobile = "Please enter your mobile number.";
  else if (!normaliseIndianMobile(f.mobile)) e.mobile = "Enter a valid 10-digit Indian mobile number (starting with 6–9).";

  if (f.email.trim() && !EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";

  if (!f.scheme) e.scheme = "Please choose a scheme (or 'Not sure yet').";

  const loc = f.location.trim();
  if (loc.length < 2) e.location = "Please tell us your town or city.";
  else if (loc.length > 100) e.location = "Location is too long.";

  if (f.message.length > 1000) e.message = "Message must be under 1000 characters.";
  return e;
}
