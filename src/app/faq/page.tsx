import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/data/faqs";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Hotel pickup, what's included, group sizes, how to book, custom tours and Hermanus whale season: answers to common questions about our Cape Town tours.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }])} />
      <PageHeader crumbs={[{ name: "Home", href: "/" }, { name: "FAQ" }]} eyebrow="Good to know" title="Frequently asked questions" />
      <section className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
        <FaqList items={faqs} />
      </section>
      <CtaBand title="Still have a question?" text="Send Frank a message on WhatsApp. It's the quickest way to get an answer." />
    </>
  );
}
