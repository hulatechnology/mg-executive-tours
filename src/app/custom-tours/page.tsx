import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CustomTourForm from "@/components/CustomTourForm";
import ReviewCard from "@/components/ReviewCard";
import JsonLd from "@/components/JsonLd";
import { reviews } from "@/data/reviews";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Custom & Multi-Day Private Tours of Cape Town",
  description:
    "Plan a custom private tour of Cape Town and the Western Cape, from one day to a week, for couples, families or groups. Frank builds the itinerary around you.",
  alternates: { canonical: "/custom-tours" },
};

const STEPS = [
  { t: "Tell us what you'd like", d: "The places, the pace, how many days and how many people." },
  { t: "Get your plan and price", d: "Frank sends a day-by-day plan and a written price." },
  { t: "Enjoy your trip", d: "We pick you up and look after everything on the road." },
];

export default function CustomToursPage() {
  const customReviews = reviews.filter((r) => /custom|private/i.test(r.tour));
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Custom tours", path: "/custom-tours" }])} />
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Custom tours" }]}
        eyebrow="Custom tours"
        title="A Cape Town trip planned around you"
        intro="Our set tours are a starting point. Mix and match them, add a night away, or plan a whole week for your family or team. For groups bigger than six, we arrange extra vehicles."
      />
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-16 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        <div>
          <h2 className="text-3xl font-semibold text-navy">How it works</h2>
          <ol className="mt-8 space-y-7">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy font-display text-lg text-gold-btn">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold text-navy">{s.t}</h3>
                  <p className="mt-1 text-ink/70">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 space-y-5">
            {customReviews.map((r) => (
              <ReviewCard key={r.name} review={r} />
            ))}
          </div>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <CustomTourForm />
        </div>
      </section>
    </>
  );
}
