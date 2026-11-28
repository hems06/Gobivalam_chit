import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { EnquiryProvider } from "./EnquiryContext";
import Footer from "./Footer";
import Navbar from "./Navbar";
import TamilStrip from "./TamilStrip";
import WhatsAppFab from "./WhatsAppFab";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  // Don't let the browser restore a mid-page scroll position on refresh: the site opens on Home.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // wait a tick so the target page has rendered
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  return (
    <EnquiryProvider>
      <a
        href="#main"
        className="sr-only z-[70] rounded-md bg-forest px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollManager />
      <TamilStrip />
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </EnquiryProvider>
  );
}
