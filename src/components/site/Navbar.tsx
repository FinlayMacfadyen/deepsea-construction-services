import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { company } from "@/data/content";

const navLinks = [
  { label: "What we do", href: "/#services" },
  { label: "Sectors", href: "/#sectors" },
  { label: "Track record", href: "/#track-record" },
  { label: "About", href: "/#about" },
  { label: "Equipment", href: "/equipment" },
];

function Wordmark() {
  return (
    <Link to="/" className="group flex items-center gap-3">
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden className="shrink-0">
        <path d="M5 22 L16 7 L27 22" fill="none" stroke="#E8A33D" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="5" y1="26" x2="27" y2="26" stroke="#6B7A8A" strokeWidth="2" />
      </svg>
      <span className="font-display text-[15px] font-semibold uppercase tracking-[0.16em] text-offwhite">
        {company.name}
      </span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-white/10 bg-navy/90 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between px-6 md:h-[72px] md:px-8">
        <Wordmark />

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const isEquipment = link.href === "/equipment";
            return (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-[13px] font-medium tracking-wide text-steel-light transition-colors hover:text-offwhite",
                  isEquipment && "text-amber hover:text-amber"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            to="/#contact"
            className="border border-amber px-4 py-2 text-[12px] font-semibold uppercase tracking-label text-amber transition-colors hover:bg-amber hover:text-navy"
          >
            Discuss your campaign
          </Link>
        </nav>

        <button
          className="text-offwhite lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy lg:hidden">
          <div className="mx-auto flex max-w-[1180px] flex-col px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "border-b border-white/5 py-3 text-sm text-steel-light",
                  link.href === "/equipment" && "text-amber"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/#contact"
              className="mt-4 border border-amber px-4 py-3 text-center text-[12px] font-semibold uppercase tracking-label text-amber"
            >
              Discuss your campaign
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
