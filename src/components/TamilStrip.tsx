import { COMPANY } from "../data/company";

function Ornament({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 12"
      preserveAspectRatio="xMaxYMid slice"
      className={`h-3 min-w-[2rem] flex-1 max-w-[3.5rem] text-gold sm:max-w-[8rem] ${flip ? "-scale-x-100" : ""}`}
      aria-hidden="true"
      fill="none"
    >
      <line x1="0" y1="6" x2="96" y2="6" stroke="currentColor" strokeWidth="1" opacity=".7" />
      <path d="M104 6 l5 -4.5 l5 4.5 l-5 4.5 z" fill="currentColor" />
      <circle cx="94" cy="6" r="1.6" fill="currentColor" />
    </svg>
  );
}

/** Slim traditional-branding strip shown above the navigation on every page. */
export default function TamilStrip() {
  return (
    <div className="border-b border-gold/40 bg-ivory">
      <div className="container-x flex items-center justify-center gap-2.5 py-1.5 sm:gap-5">
        <Ornament />
        <p
          lang="ta"
          className="shrink-0 whitespace-nowrap font-tamil text-[15px] font-semibold leading-snug tracking-wide text-forest min-[375px]:text-[17px] sm:text-xl"
        >
          {COMPANY.tamilBrand}
        </p>
        <Ornament flip />
      </div>
    </div>
  );
}
