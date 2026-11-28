import { whatsappLink } from "../data/company";
import { WhatsAppIcon } from "./ui";

/** Permanently visible floating WhatsApp button (opens a pre-filled chat). */
export default function WhatsAppFab() {
  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_8px_22px_-4px_rgba(0,0,0,0.35)] transition duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_14px_28px_-6px_rgba(0,0,0,0.4)] sm:h-16 sm:w-16"
      >
        <WhatsAppIcon className="h-8 w-8 sm:h-9 sm:w-9" />
        <span
          role="tooltip"
          className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-lg bg-forest-900 px-3 py-2 text-[13px] font-semibold text-ivory opacity-0 shadow-lg transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
        >
          Chat with us on WhatsApp
        </span>
      </a>
    </div>
  );
}
