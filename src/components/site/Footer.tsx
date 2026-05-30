import { Link } from "react-router-dom";
import { company } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-900">
      <div className="mx-auto w-full max-w-[1180px] px-6 py-14 md:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden>
                <path d="M5 22 L16 7 L27 22" fill="none" stroke="#E8A33D" strokeWidth="2.4" strokeLinejoin="round" />
                <line x1="5" y1="26" x2="27" y2="26" stroke="#6B7A8A" strokeWidth="2" />
              </svg>
              <span className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-offwhite">
                {company.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-steel-light">{company.tagline}.</p>
            <p className="mt-3 label-mono text-steel">{company.basedIn}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <div className="label-mono text-steel">Navigate</div>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link to="/#services" className="text-steel-light hover:text-offwhite">What we do</Link></li>
                <li><Link to="/#sectors" className="text-steel-light hover:text-offwhite">Sectors</Link></li>
                <li><Link to="/#track-record" className="text-steel-light hover:text-offwhite">Track record</Link></li>
                <li><Link to="/equipment" className="text-amber hover:text-amber">Equipment</Link></li>
              </ul>
            </div>
            <div>
              <div className="label-mono text-steel">Contact</div>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href={`mailto:${company.contact.email}`} className="text-steel-light hover:text-offwhite">{company.contact.email}</a></li>
                <li><a href={`tel:${company.contact.phone.replace(/\s|\(|\)/g, "")}`} className="text-steel-light hover:text-offwhite">{company.contact.phone}</a></li>
                <li><a href={company.contact.linkedin} target="_blank" rel="noreferrer" className="text-steel-light hover:text-offwhite">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-steel sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
          <span className="font-mono">Mobilising worldwide · DP2 / DP3</span>
        </div>
      </div>
    </footer>
  );
}
