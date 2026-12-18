import Link from "next/link";
import Logo from "@/components/Logo";
import { FacebookIcon, HomeIcon, InstagramIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { tours } from "@/data/tours";
import { EMAIL, NAV, PHONE, PHONE_TEL, SOCIAL, TAGLINE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Private, small-group tours of Cape Town and the Western Cape. {TAGLINE}.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-white/15 p-2 transition hover:border-gold hover:text-gold-btn">
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-white/15 p-2 transition hover:border-gold hover:text-gold-btn">
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a href={SOCIAL.airbnb} target="_blank" rel="noopener noreferrer" aria-label="Frank's Airbnb profile and reviews" className="rounded-full border border-white/15 p-2 transition hover:border-gold hover:text-gold-btn">
              <HomeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-btn">Tours</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {tours.slice(0, 7).map((t) => (
              <li key={t.slug}>
                <Link href={`/tours/${t.slug}`} className="transition hover:text-white">
                  {t.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/tours" className="font-medium text-white transition hover:text-gold-btn">
                All tours
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-btn">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/" className="transition hover:text-white">Home</Link></li>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-white">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-btn">Get in touch</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href="/contact#enquire" className="flex items-center gap-2.5 transition hover:text-white">
                <WhatsAppIcon className="h-4 w-4 text-gold-btn" /> Send an enquiry
              </a>
            </li>
            <li>
              <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-2.5 transition hover:text-white">
                <PhoneIcon className="h-4 w-4 text-gold-btn" /> {PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2.5 text-[13px] transition hover:text-white">
                <MailIcon className="h-4 w-4 shrink-0 text-gold-btn" /> {EMAIL}
              </a>
            </li>
            <li className="pt-1 text-white/55">Based in Cape Town, South Africa</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-white/50 lg:px-8">
          <span>© {new Date().getFullYear()} MG Executive Travel &amp; Tours. All rights reserved.</span>
          <span className="flex gap-5">
            <Link href="/privacy" className="transition hover:text-white">Privacy policy (POPIA)</Link>
            <Link href="/terms" className="transition hover:text-white">Terms &amp; cancellation</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
