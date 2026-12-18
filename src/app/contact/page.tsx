import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";
import JsonLd from "@/components/JsonLd";
import { FacebookIcon, HomeIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { breadcrumbSchema } from "@/lib/schema";
import { EMAIL, OWNER, PHONE, PHONE_TEL, SOCIAL, ADDRESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us & Book a Tour",
  description: "Book a private Cape Town tour with Frank Dube. Send an enquiry on WhatsApp, call +27 73 899 5182, or email info@mgexecutivetravelandtours.co.za.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        eyebrow="Contact"
        title="Let's plan your trip"
        intro={`Talk to ${OWNER} directly. Fill in the form and your enquiry arrives on his WhatsApp with all the details.`}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_1.3fr] lg:px-8">
        <div className="space-y-5">
          <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-5 rounded-2xl bg-cream p-6 text-navy transition hover:bg-cream/70">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-gold-text"><PhoneIcon /></span>
            <span>
              <span className="block text-xl font-semibold">Call Frank</span>
              <span className="text-sm text-ink/65">{PHONE}</span>
            </span>
          </a>
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-5 rounded-2xl bg-cream p-6 text-navy transition hover:bg-cream/70">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-gold-text"><MailIcon /></span>
            <span>
              <span className="block text-xl font-semibold">Email</span>
              <span className="break-all text-sm text-ink/65">{EMAIL}</span>
            </span>
          </a>
          <a href={SOCIAL.google} target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 rounded-2xl bg-cream p-6 text-navy transition hover:bg-cream/70">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-gold-text"><PinIcon /></span>
            <span>
              <span className="block text-xl font-semibold">Find us</span>
              <span className="text-sm text-ink/65">
                {ADDRESS.street}, {ADDRESS.suburb}, {ADDRESS.city}, {ADDRESS.postcode}
              </span>
            </span>
          </a>
          <p className="pt-4 text-ink/70">
            We pick you up from your accommodation anywhere in and around Cape Town. Browse our <Link href="/tours" className="font-semibold text-navy underline underline-offset-4">tours</Link> or plan a{" "}
            <Link href="/custom-tours" className="font-semibold text-navy underline underline-offset-4">custom trip</Link>.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={SOCIAL.google} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-navy ring-1 ring-black/10 hover:ring-navy/40">
              <PinIcon className="h-4 w-4" /> Find us on Google
            </a>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-navy ring-1 ring-black/10 hover:ring-navy/40">
              <InstagramIcon className="h-4 w-4" /> Instagram
            </a>
            <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-navy ring-1 ring-black/10 hover:ring-navy/40">
              <FacebookIcon className="h-4 w-4" /> Facebook
            </a>
            <a href={SOCIAL.airbnb} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-navy ring-1 ring-black/10 hover:ring-navy/40">
              <HomeIcon className="h-4 w-4" /> Airbnb reviews
            </a>
          </div>
        </div>
        <EnquiryForm />
      </section>
    </>
  );
}
