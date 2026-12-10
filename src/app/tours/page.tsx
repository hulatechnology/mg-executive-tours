import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ToursBrowser from "@/components/ToursBrowser";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { tours } from "@/data/tours";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Private Day Tours from Cape Town",
  description:
    "All our private tours from Cape Town: Cape Peninsula and Cape Point, the city, the Winelands, Hermanus whales, Aquila and Garden Route safaris, Langa and the West Coast.",
  alternates: { canonical: "/tours" },
};

export default function ToursPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Tours", path: "/tours" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: tours.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/tours/${t.slug}`, name: t.name })),
        }}
      />
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Tours" }]}
        eyebrow="Our tours"
        title="Private day tours from Cape Town"
        intro="Every tour is private or small-group, with no more than 6 guests per vehicle and pickup from your accommodation. Don't see exactly what you want? We'll build a custom tour."
      />
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <ToursBrowser tours={tours} />
      </section>
      <CtaBand title="Not sure which tour to pick?" text="Tell Frank how many days you have and what you enjoy, and he'll suggest the right mix." />
    </>
  );
}
