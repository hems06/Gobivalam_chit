import { useDocumentMeta } from "../lib/hooks";
import About from "../components/About";
import Contact from "../components/Contact";
import Faq from "../components/Faq";
import Features from "../components/Features";
import Hero from "../components/Hero";
import Highlights from "../components/Highlights";
import HowItWorks from "../components/HowItWorks";
import LiveAuction from "../components/LiveAuction";
import Schemes from "../components/Schemes";
import WhyChooseUs from "../components/WhyChooseUs";

export default function Home() {
  useDocumentMeta(
    "Shri SR Gobivalam Chits Pvt Ltd | Chit Fund Schemes in Gobichettipalayam",
    "Explore transparent chit schemes from ₹1 Lakh to ₹25 Lakhs with 20 members and a 20-month duration in Gobichettipalayam, Erode District. Save Today | Grow Tomorrow.",
  );
  return (
    <>
      <Hero />
      <Highlights />
      <About />
      <Schemes />
      <HowItWorks />
      <WhyChooseUs />
      <Features />
      <LiveAuction />
      <Faq />
      <Contact />
    </>
  );
}
