import Link from "next/link";
import Logo from "@/components/Logo";
import { FacebookIcon, HomeIcon, InstagramIcon, PinIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { tours } from "@/data/tours";
import { ADDRESS, EMAIL, NAV, PHONE, PHONE_TEL, SOCIAL, TAGLINE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-navy/10 bg-cream text-ink/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Private, small-group tours of Cape Town and the Western Cape. {TAGLINE}.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={SOCIAL.google} target="_blank" rel="noopener noreferrer" aria-label="MG Executive Travel & Tours on Google" className="rounded-full border border-navy/15 p-2 text-navy transition hover:border-gold hover:text-gold-text">
              <PinIcon className="h-4 w-4" />
            </a>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-navy/15 p-2 text-navy transition hover:border-gold hover:text-gold-text">
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-navy/15 p-2 text-navy transition hover:border-gold hover:text-gold-text">
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a href={SOCIAL.airbnb} target="_blank" rel="noopener noreferrer" aria-label="Frank's Airbnb profile and reviews" className="rounded-full border border-navy/15 p-2 text-navy transition hover:border-gold hover:text-gold-text">
              <HomeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-text">Tours</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {tours.slice(0, 7).map((t) => (
              <li key={t.slug}>
                <Link href={`/tours/${t.slug}`} className="transition hover:text-navy">
                  {t.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/tours" className="font-semibold text-navy transition hover:text-gold-text">
                All tours
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-text">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/" className="transition hover:text-navy">Home</Link></li>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-navy">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-text">Get in touch</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href="/contact#enquire" className="flex items-center gap-2.5 transition hover:text-navy">
                <WhatsAppIcon className="h-4 w-4 text-gold-text" /> Send an enquiry
              </a>
            </li>
            <li>
              <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-2.5 transition hover:text-navy">
                <PhoneIcon className="h-4 w-4 text-gold-text" /> {PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2.5 text-[13px] transition hover:text-navy">
                <MailIcon className="h-4 w-4 shrink-0 text-gold-text" /> {EMAIL}
              </a>
            </li>
            <li>
              <a href={SOCIAL.google} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 transition hover:text-navy">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" />
                <span>
                  {ADDRESS.street}, {ADDRESS.suburb}
                  <br />
                  {ADDRESS.city}, {ADDRESS.postcode}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-ink/55 lg:px-8">
          <span>© {new Date().getFullYear()} MG Executive Travel &amp; Tours. All rights reserved.</span>
          <span className="flex gap-5">
            <Link href="/privacy" className="transition hover:text-navy">Privacy policy (POPIA)</Link>
            <Link href="/terms" className="transition hover:text-navy">Terms &amp; cancellation</Link>
          </span>
          {/* Required by the photo licence (CC BY 2.0) for the Robben Island slide on the home page */}
          <span className="w-full text-[11px] text-ink/45">
            Robben Island photo:{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Robben_Island_-_Cape_Town,_South_Africa_(3883849594).jpg" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-navy hover:underline">South African Tourism</a>
            ,{" "}
            <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-navy hover:underline">CC BY 2.0</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
