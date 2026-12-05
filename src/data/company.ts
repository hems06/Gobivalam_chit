/** Single source of truth for company details (taken from the official brochures). */
export const COMPANY = {
  name: "SHRI SR GOBIVALAM CHITS PVT LTD",
  shortName: "Shri SR Gobivalam Chits",
  tagline: "Save Today | Grow Tomorrow",
  tamilBrand: "பெற்றோரே துணை",
  // CIN is printed on the company brochure. Must be verified by the company before publication.
  cin: "U64990TZ2026PTC040841",
  address: [
    "Palaniyappa Complex,",
    "Vellalapalayam Pirivu,",
    "Gobichettipalayam,",
    "Erode District – 638476,",
    "Tamil Nadu, India.",
  ],
  addressOneLine:
    "Palaniyappa Complex, Vellalapalayam Pirivu, Gobichettipalayam, Erode District – 638476, Tamil Nadu, India",
  phones: [
    { display: "94885 46398", tel: "+919488546398" },
    { display: "99443 74182", tel: "+919944374182" },
    { display: "93426 04339", tel: "+919342604339" },
  ],
  email: "shrisrgobivalamchits@gmail.com",
} as const;

/** The one WhatsApp number used everywhere on the site. */
export const WHATSAPP_NUMBER = "919944374182";
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Shri SR Gobivalam Chits Pvt Ltd, I would like to know more about your chit fund schemes. Please share the details.";

export function whatsappLink(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?origin=mfe&pb=!1m12!1m8!1m3!1d7820.7702058700752!2d77.4679518!3d11.4520967!3m2!1i1024!2i768!4f13.1!2m1!1sShri+SR+Gobivalam!6i16";
export const MAPS_OPEN_URL = "https://maps.app.goo.gl/M2eEQTpss82ZrcKM7";

export interface Scheme {
  id: string;
  /** Display label, e.g. "₹1 Lakh" */
  value: string;
  lakhs: number;
  members: number;
  monthly: number;
  months: number;
}

/** Scheme data exactly as advertised in the brochure (20 members, monthly contribution, 20 months). */
export const SCHEMES: Scheme[] = [
  { id: "1l", value: "₹1 Lakh", lakhs: 1, members: 20, monthly: 5000, months: 20 },
  { id: "2l", value: "₹2 Lakhs", lakhs: 2, members: 20, monthly: 10000, months: 20 },
  { id: "3l", value: "₹3 Lakhs", lakhs: 3, members: 20, monthly: 15000, months: 20 },
  { id: "5l", value: "₹5 Lakhs", lakhs: 5, members: 20, monthly: 25000, months: 20 },
  { id: "10l", value: "₹10 Lakhs", lakhs: 10, members: 20, monthly: 50000, months: 20 },
  { id: "20l", value: "₹20 Lakhs", lakhs: 20, members: 20, monthly: 100000, months: 20 },
  { id: "25l", value: "₹25 Lakhs", lakhs: 25, members: 20, monthly: 125000, months: 20 },
];

export const NOT_SURE = "Not sure yet";

export const SCHEME_FILTERS = [
  { id: "all", label: "All Schemes", test: (_s: Scheme) => true },
  { id: "small", label: "Up to ₹3 Lakhs", test: (s: Scheme) => s.lakhs <= 3 },
  { id: "mid", label: "₹5 – ₹10 Lakhs", test: (s: Scheme) => s.lakhs >= 5 && s.lakhs <= 10 },
  { id: "large", label: "₹20 Lakhs & above", test: (s: Scheme) => s.lakhs >= 20 },
];

export const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Chit Schemes", id: "schemes" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Features", id: "features" },
  { label: "Live Auction", id: "live-auction" },
  { label: "FAQs", id: "faqs" },
  { label: "Contact", id: "contact" },
];

export const FAQS = [
  {
    q: "What is a chit fund?",
    a: "A chit fund is a group savings arrangement. A fixed number of members contribute a set amount every month, and the pooled amount is given to a member each month through an auction process, as set out in the chit agreement. Please ask our team for the company's approved agreement for the full terms.",
  },
  {
    q: "How does a chit scheme work?",
    a: "You choose a scheme value, join a group, pay your monthly contribution and take part in the auction process according to the applicable chit agreement. The exact rules for each scheme are defined in the company's approved documentation.",
  },
  {
    q: "How many members participate?",
    a: "Every scheme advertised in our brochure has 20 members per chit group.",
  },
  {
    q: "What is the monthly contribution?",
    a: "It depends on the scheme: ₹5,000 for the ₹1 Lakh scheme, ₹10,000 for ₹2 Lakhs, ₹15,000 for ₹3 Lakhs, ₹25,000 for ₹5 Lakhs, ₹50,000 for ₹10 Lakhs, ₹1,00,000 for ₹20 Lakhs and ₹1,25,000 for ₹25 Lakhs.",
  },
  {
    q: "What is the duration of the schemes?",
    a: "The schemes advertised in our brochure run for 20 months.",
  },
  {
    q: "How does the auction process work?",
    a: "Our brochure describes a transparent auction process in which the amount is paid out through an auction based on the scheme. The detailed auction rules form part of the chit agreement and will be shared by our team. Please contact us for the rules that apply to your chosen scheme.",
  },
  {
    q: "How can I become a member?",
    a: "Choose a scheme, then send us an enquiry through the form on this page, by phone or on WhatsApp. Our team will guide you through the company's membership and verification process.",
  },
  {
    q: "How can I contact the company?",
    a: "Call 94885 46398, 99443 74182 or 93426 04339, write to shrisrgobivalamchits@gmail.com, message us on WhatsApp, or visit us at Palaniyappa Complex, Vellalapalayam Pirivu, Gobichettipalayam, Erode District – 638476.",
  },
];

export const formatINR = (n: number): string => "₹" + n.toLocaleString("en-IN");
