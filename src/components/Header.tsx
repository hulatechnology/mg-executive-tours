"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { WhatsAppIcon } from "@/components/Icons";
import { NAV } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overHero = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`${pathname === "/" ? "fixed" : "sticky"} inset-x-0 top-0 z-40 transition-colors duration-300 ${
        overHero ? "bg-transparent" : "border-b border-black/5 bg-white/95 shadow-sm backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Logo light={overHero} />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((n) => {
            const active = pathname === n.href || pathname.startsWith(n.href + "/");
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`text-sm font-medium transition ${
                  overHero ? "text-white/85 hover:text-white" : active ? "text-navy" : "text-ink/70 hover:text-navy"
                } ${active ? "underline decoration-gold decoration-2 underline-offset-8" : ""}`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/contact#enquire"
            className="hidden items-center gap-2 rounded-full bg-gold-btn px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-gold-btn-hover sm:flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Enquire now
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${overHero ? "text-white" : "text-navy"}`}
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-black/5 bg-white px-5 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="block border-b border-black/5 py-3.5 text-base font-medium text-navy">
              {n.label}
            </Link>
          ))}
          <a
            href="/contact#enquire"
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-gold-btn px-5 py-3 text-sm font-semibold text-navy"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Send an enquiry
          </a>
        </nav>
      )}
    </header>
  );
}
