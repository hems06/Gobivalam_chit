import { Link } from "react-router-dom";
import { useDocumentMeta } from "../lib/hooks";
import { Logo } from "../components/ui";

export default function NotFound() {
  useDocumentMeta("Page not found | Shri SR Gobivalam Chits Pvt Ltd");
  return (
    <section className="bg-paper py-24 text-center">
      <div className="container-x max-w-xl">
        <Logo size={96} className="mx-auto" />
        <p className="mt-8 font-display text-8xl font-bold text-gold">404</p>
        <h1 className="mt-2 text-4xl font-semibold">We couldn't find that page</h1>
        <p className="lead mt-4">The page may have moved or the address may be incorrect.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn btn-green">
            Back to Home
          </Link>
          <Link to="/#schemes" className="btn btn-outline">
            View Chit Schemes
          </Link>
        </div>
      </div>
    </section>
  );
}
