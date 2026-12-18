import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { tours, getTour, STANDARD_INCLUDED, STANDARD_NOT_INCLUDED } from "@/data/tours";
import TourBooking from "@/components/TourBooking";
import TourCard from "@/components/TourCard";
import Gallery from "@/components/Gallery";
import MobileBookingBar from "@/components/MobileBookingBar";
import JsonLd from "@/components/JsonLd";
import FaqList from "@/components/FaqList";
import { tourFaqs } from "@/data/tourFaqs";
import { CheckIcon, ClockIcon, CrossIcon, LunchIcon, PinIcon, UsersIcon } from "@/components/Icons";
import { breadcrumbSchema, faqSchema, tourSchema } from "@/lib/schema";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tours/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) return {};
  return {
    title: { absolute: tour.seoTitle },
    description: tour.seoDescription,
    alternates: { canonical: `/tours/${tour.slug}` },
    openGraph: { title: tour.seoTitle, description: tour.seoDescription, images: [{ url: tour.image.src }] },
  };
}

export default async function TourPage({ params }: PageProps<"/tours/[slug]">) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) notFound();

  const questions = tourFaqs(tour);
  const included = [...STANDARD_INCLUDED, ...(tour.included ?? [])];
  const facts = [
    { icon: ClockIcon, label: "Duration", value: tour.duration },
    { icon: UsersIcon, label: "Group size", value: "Private, up to 6" },
    { icon: PinIcon, label: "Pickup", value: "Your accommodation" },
    ...(tour.lunch ? [{ icon: LunchIcon, label: "Lunch", value: "Light lunch included" }] : []),
  ];
  const related = tours.filter((t) => t.slug !== tour.slug && t.categories.some((c) => tour.categories.includes(c) && c !== "Full day")).slice(0, 3);
  const more = related.length >= 3 ? related : [...related, ...tours.filter((t) => t.slug !== tour.slug && !related.includes(t))].slice(0, 3);

  return (
    <>
      <JsonLd data={tourSchema(tour)} />
      <JsonLd data={faqSchema(questions)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Tours", path: "/tours" },
          { name: tour.name, path: `/tours/${tour.slug}` },
        ])}
      />

      {/* Header */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-8 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-ink/55">
              <Link href="/" className="hover:text-navy">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/tours" className="hover:text-navy">Tours</Link>
              <span className="mx-2">/</span>
              <span className="text-ink/80">{tour.name}</span>
            </nav>
            <p className="eyebrow mt-8">{tour.categories.filter((c) => !["Full day", "Half day", "Overnight"].includes(c)).join(" · ") || "Tour"}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-navy sm:text-5xl">{tour.name}</h1>
            <p className="mt-4 font-display text-xl italic text-ink/70">{tour.tagline}</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-gold-text ring-1 ring-black/5">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink/50">{label}</dt>
                    <dd className="text-sm font-medium text-navy">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(14,34,64,0.5)]">
            <Image src={tour.image.src} alt={tour.image.alt} fill priority sizes="(min-width: 1024px) 600px, 100vw" quality={90} className="object-cover" />
          </div>
        </div>
      </section>

      {/* Body + booking */}
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_380px] lg:px-8">
        <div className="min-w-0 space-y-14">
          <section>
            <h2 className="text-3xl font-semibold text-navy">About this tour</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/75">
              {tour.intro.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            {tour.note && (
              <p className="mt-6 rounded-xl border-l-4 border-gold bg-cream px-5 py-4 text-sm leading-relaxed text-ink/80">{tour.note}</p>
            )}
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-navy">Highlights</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {tour.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-xl bg-cream/70 px-4 py-3.5 text-ink/85">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-btn text-navy">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </section>

          {tour.itinerary && (
            <section>
              <h2 className="text-3xl font-semibold text-navy">Day by day</h2>
              <ol className="mt-6 space-y-4">
                {tour.itinerary.map((d, i) => (
                  <li key={d.title} className="flex gap-4 rounded-xl ring-1 ring-black/10 p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-display text-gold-btn">{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-navy">{d.title}</h3>
                      <p className="mt-1 text-sm text-ink/70">Meals: {d.meals}</p>
                      <p className="text-sm text-ink/70">Stay: {d.stay}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section>
            <h2 className="text-3xl font-semibold text-navy">Photos</h2>
            <div className="mt-6">
              <Gallery photos={tour.gallery} />
            </div>
          </section>

          <section className="grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold text-navy">What&apos;s included</h2>
              <ul className="mt-4 space-y-2.5">
                {included.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-ink/80">
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-emerald-600" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-navy">Not included</h2>
              <ul className="mt-4 space-y-2.5">
                {STANDARD_NOT_INCLUDED.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-ink/80">
                    <CrossIcon className="mt-1 h-4 w-4 shrink-0 text-ink/40" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {tour.extras && (
            <section>
              <h2 className="text-2xl font-semibold text-navy">Optional extras</h2>
              <ul className="mt-4 space-y-2.5">
                {tour.extras.map((x) => (
                  <li key={x} className="rounded-xl bg-cream/70 px-4 py-3 text-ink/80">{x}</li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="text-2xl font-semibold text-navy">Questions about this tour</h2>
            <div className="mt-5">
              <FaqList items={questions} />
            </div>
          </section>
        </div>

        <aside id="book" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
          <TourBooking tour={tour} />
        </aside>
      </div>

      {/* More tours */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">You might also like</h2>
            <Link href="/tours" className="text-sm font-semibold text-navy hover:text-gold-text">All tours</Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((t) => (
              <TourCard key={t.slug} tour={t} />
            ))}
          </div>
        </div>
      </section>

      <MobileBookingBar tour={tour} />
    </>
  );
}
