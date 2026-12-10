import Image from "next/image";
import { MailIcon, WhatsAppIcon } from "@/components/Icons";
import { EMAIL } from "@/lib/site";

export default function CtaBand({
  title = "Ready to plan your Cape Town days?",
  text = "Tell Frank what you'd like to see and when. He'll reply personally with ideas and a price.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <Image
        src="/images/site/va-waterfront-table-mountain.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-25"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/50" />
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-20 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/75">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="/contact#enquire"
            className="flex items-center justify-center gap-2 rounded-full bg-gold-btn px-7 py-3.5 text-sm font-semibold text-navy transition hover:bg-gold-btn-hover"
          >
            <WhatsAppIcon /> Send an enquiry
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/10"
          >
            <MailIcon className="h-4 w-4" /> Send an email
          </a>
        </div>
      </div>
    </section>
  );
}
