import { Link, useLocation } from "react-router-dom";
import { ScanLine } from "lucide-react";

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-paper">
            <ScanLine size={16} strokeWidth={2.5} />
          </span>
          AI Resume Analyzer
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted sm:flex">
          <a href="/#how-it-works" className="transition hover:text-ink">
            How it works
          </a>
          <a href="/#privacy" className="transition hover:text-ink">
            Privacy
          </a>
        </nav>
        <Link
          to="/analyze"
          className={`btn-primary !px-5 !py-2.5 text-sm ${
            location.pathname === "/analyze" ? "opacity-70 pointer-events-none" : ""
          }`}
        >
          Analyze my resume
        </Link>
      </div>
    </header>
  );
}
