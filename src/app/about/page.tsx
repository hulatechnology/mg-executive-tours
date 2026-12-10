import Image from "next/image";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { CheckIcon } from "@/components/Icons";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Frank Dube, Your Cape Town Guide",
  description:
    "Meet Frank Khethani Dube, founder of MG Executive Travel & Tours: 27 years in Cape Town, a registered tour operator, and private tours in air-conditioned German vehicles.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About Frank", path: "/about" }])} />
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "About Frank" }]}
        eyebrow="About us"
        title="27 years of sharing Cape Town"
      />
      <section className="mx-auto grid max-w-7xl items-start gap-14 px-5 py-16 lg:grid-cols-2 lg:px-8">
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
          <Image src="/images/site/frank-dube-game-drive.webp" alt="Frank Dube, founder of MG Executive Travel & Tours, on a game drive" fill priority sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink/75">
          <h2 className="text-3xl font-semibold text-navy">Frank Khethani Dube, founder and guide</h2>
          <p>
            MG Executive Travel &amp; Tours began 27 years ago, when Frank arrived in Cape Town from Johannesburg. What
            started as everyday work that brought him into contact with visitors slowly became a calling.
          </p>
          <p>
            After years of watching people fall in love with Cape Town, Frank followed that pull into tourism, and in
            2024 he officially registered MG Executive Travel &amp; Tours.
          </p>
          <p>
            His guiding style is personal. He shares the history and the stories behind every place, takes you at your
            own pace, and makes sure you feel safe and looked after. Many guests say that by the end of the day, he felt
            like family.
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8">
          <div className="order-2 lg:order-1">
            <p className="eyebrow">Getting around</p>
            <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">Comfortable, private transport</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              All our vehicles are air-conditioned, and we use German-built vehicles on our private tours, with options
              from mid-range to luxury. Because we specialise in private tours, our prices are competitive for couples
              and pairs. Bigger group tours can be arranged with advance notice.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Air-conditioned vehicles", "German engineering", "Private tours", "Competitive couple prices"].map((x) => (
                <li key={x} className="flex items-center gap-2.5 font-medium text-navy">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-btn text-navy">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative order-1 aspect-[16/10] overflow-hidden rounded-2xl lg:order-2">
            <Image src="/images/site/german-vehicle.webp" alt="A black German-built SUV used for private tours" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
