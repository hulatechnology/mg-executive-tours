import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-32 text-center">
      <p className="eyebrow justify-center">Page not found</p>
      <h1 className="mt-4 text-4xl font-semibold text-navy">We couldn&apos;t find that page</h1>
      <p className="mt-4 text-ink/70">It may have moved. Our tours are a good place to start.</p>
      <Link href="/tours" className="mt-8 inline-block rounded-full bg-gold-btn px-7 py-3.5 text-sm font-semibold text-navy">
        See all tours
      </Link>
    </section>
  );
}
