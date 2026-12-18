import Image from "next/image";
import Link from "next/link";
import TourCard from "@/components/TourCard";
import ReviewCard from "@/components/ReviewCard";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { ArrowIcon, AwardIcon, CheckIcon, InstagramIcon, PinIcon, ShieldIcon, UsersIcon, WhatsAppIcon } from "@/components/Icons";
import { tours } from "@/data/tours";
import { reviews } from "@/data/reviews";
import { faqs } from "@/data/faqs";
import { instagramPosts, instaUrl } from "@/data/instagram";
import { faqSchema } from "@/lib/schema";
import { SOCIAL } from "@/lib/site";

export const metadata = {
  alternates: { canonical: "/" },
};

const TRUST = [
  { icon: AwardIcon, title: "27 years in Cape Town", text: "Local knowledge you can't read in a guidebook" },
  { icon: ShieldIcon, title: "Registered tour operator", text: "An experienced, registered guide" },
  { icon: UsersIcon, title: "Private & small groups", text: "Never more than 6 guests per vehicle" },
  { icon: PinIcon, title: "Hotel pickup", text: "From your door in and around Cape Town" },
];

const homeFaqs = faqs.slice(0, 4);

export default function Home() {
  const featured = tours.filter((t) => t.featured);

  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* 1. Banner */}
      <section className="relative isolate flex h-[92svh] max-h-[880px] min-h-[600px] items-end overflow-hidden bg-navy">
        <Image
          src="/images/site/table-mountain-sunset-bloubergstrand.webp"
          alt="Table Mountain at sunset, seen across the bay from Bloubergstrand"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="-z-10 object-cover object-[50%_60%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/45 to-navy/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/70 via-transparent to-transparent" />

        <div className="mx-auto w-full max-w-7xl px-5 pb-28 pt-36 lg:px-8 lg:pb-36">
          <p className="eyebrow on-dark">Private tours · Cape Town &amp; the Western Cape</p>
          <h1 className="mt-5 max-w-3xl text-[2.6rem] font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            Private Cape Town tours, curated for you
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Table Mountain to the Winelands, safaris to the sea. Small groups of up to six, pickup from your hotel, and a
            guide who has called Cape Town home for 27 years.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/tours"
              className="flex items-center justify-center gap-2 rounded-full bg-gold-btn px-8 py-4 text-sm font-semibold text-navy transition hover:bg-gold-btn-hover"
            >
              Explore our tours <ArrowIcon />
            </Link>
            <a
              href="/contact#enquire"
              className="flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white ring-1 ring-white/40 backdrop-blur-sm transition hover:bg-white/10"
            >
              <WhatsAppIcon /> Send an enquiry
            </a>
          </div>
        </div>
      </section>

      {/* 2. Why guests choose us */}
      <section className="relative z-10 -mt-14 px-5 lg:px-8">
        <ul className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-2xl bg-black/5 shadow-[0_24px_60px_-30px_rgba(14,34,64,0.45)] ring-1 ring-black/5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4 bg-white p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-gold-text">
                <Icon />
              </span>
              <span>
                <span className="block font-semibold text-navy">{title}</span>
                <span className="mt-0.5 block text-sm text-ink/60">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Popular tours */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Our tours</p>
            <h2 className="mt-3 text-4xl font-semibold text-navy sm:text-5xl">Popular tours</h2>
            <p className="mt-4 max-w-xl text-ink/65">
              Every tour is private, with pickup from your accommodation. A light lunch is included on our City and Cape
              Peninsula tours.
            </p>
          </div>
          <Link href="/tours" className="flex shrink-0 items-center gap-2 text-sm font-semibold text-navy hover:text-gold-text">
            See all {tours.length} tours <ArrowIcon />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <TourCard key={t.slug} tour={t} />
          ))}
        </div>
      </section>

      {/* 4. Meet Frank */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
              <Image
                src="/images/site/frank-dube-game-drive.webp"
                alt="Frank Dube on a game drive, with elephants behind him"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 right-4 max-w-[260px] rounded-2xl bg-navy p-5 text-white shadow-xl sm:right-8">
              <p className="font-display text-lg leading-snug">&ldquo;By the end of the tour he was like family to us.&rdquo;</p>
              <p className="mt-2 text-xs text-white/60">Josie Marsh, 2 Day Safari</p>
            </div>
          </div>
          <div className="pt-6 lg:pt-0">
            <p className="eyebrow">Meet your guide</p>
            <h2 className="mt-3 text-4xl font-semibold text-navy sm:text-5xl">Hi, I&apos;m Frank</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/75">
              <p>
                I arrived in Cape Town from Johannesburg 27 years ago, and I&apos;ve been showing people this beautiful
                part of the world ever since. What started as everyday work became a calling, and in 2024 I registered
                MG Executive Travel &amp; Tours.
              </p>
              <p>
                Every trip is private. I take you at your pace, share the stories behind each place, and make sure you
                feel safe and looked after from pickup to drop-off.
              </p>
            </div>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Air-conditioned German vehicles", "Private tours at couple prices", "Bigger groups on request", "Custom itineraries"].map((x) => (
                <li key={x} className="flex items-center gap-2.5 text-sm font-medium text-navy">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-btn text-navy">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <Link href="/about" className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold-text">
              More about Frank <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Custom tours */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl bg-navy lg:grid-cols-5">
          <div className="relative min-h-[280px] lg:col-span-2">
            <Image
              src="/images/site/sunrise-lions-head.webp"
              alt="Two hikers watching the sunrise above the clouds near Table Mountain"
              fill
              sizes="(min-width: 1024px) 500px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-8 sm:p-12 lg:col-span-3">
            <p className="eyebrow on-dark">Custom tours</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Your trip, planned around you</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/75">
              One day or a whole week, two people or a team of twelve. Tell Frank what you love and he&apos;ll put
              together the days, the places and the people.
            </p>
            <blockquote className="mt-7 border-l-2 border-gold pl-5 text-white/90">
              <p className="font-display text-lg leading-snug">
                &ldquo;He curated custom tours with fantastic guides and prepared incredible one-off experiences wherever we
                went. Over 6 days he made us feel like family.&rdquo;
              </p>
              <footer className="mt-2 text-sm text-white/55">Dan Grady, team of 12</footer>
            </blockquote>
            <Link
              href="/custom-tours"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold-btn px-7 py-3.5 text-sm font-semibold text-navy transition hover:bg-gold-btn-hover"
            >
              Plan a custom tour <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Reviews */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <div className="text-center">
            <p className="eyebrow">Guest reviews</p>
            <h2 className="mt-3 text-4xl font-semibold text-navy sm:text-5xl">What our guests say</h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {reviews.map((r) => (
              <ReviewCard key={r.name} review={r} />
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-ink/60">
            <a href={SOCIAL.google} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline underline-offset-4 hover:text-gold-text">
              Find us on Google
            </a>
            <span className="mx-2">·</span>
            More reviews on{" "}
            <a href={SOCIAL.airbnb} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline underline-offset-4 hover:text-gold-text">
              Frank&apos;s Airbnb profile
            </a>
          </p>
        </div>
      </section>

      {/* 6b. Instagram */}
      <section className="bg-navy">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow on-dark">Follow along</p>
              <h2 className="mt-3 text-4xl font-semibold text-white">@mgexecutivetravel</h2>
              <p className="mt-3 text-white/70">Moments from across the Western Cape.</p>
            </div>
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-gold-btn px-5 py-3 text-sm font-semibold text-navy transition hover:brightness-105"
            >
              <InstagramIcon className="h-4 w-4" /> Follow on Instagram
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {instagramPosts.map((post) => (
              <a
                key={post.code}
                href={instaUrl(post)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={post.reel ? "Watch this reel on Instagram" : "View this post on Instagram"}
                className="group relative block aspect-square overflow-hidden rounded-xl"
              >
                <Image
                  src={`/images/instagram/${post.code}.webp`}
                  alt={post.alt}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-navy/0 text-white opacity-0 transition group-hover:bg-navy/40 group-hover:opacity-100">
                  <InstagramIcon className="h-7 w-7" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="eyebrow">Good to know</p>
          <h2 className="mt-3 text-4xl font-semibold text-navy">Questions before you book</h2>
          <p className="mt-4 text-ink/65">Pickups, prices, group sizes and more.</p>
          <Link href="/faq" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold-text">
            All questions <ArrowIcon />
          </Link>
        </div>
        <div className="lg:col-span-2">
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
