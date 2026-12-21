import Image from "next/image";
import Link from "next/link";
import Price, { SingleSupplement } from "@/components/Price";
import { ArrowIcon, ClockIcon, LunchIcon } from "@/components/Icons";
import type { Tour } from "@/data/types";

export default function TourCard({ tour, priority = false }: { tour: Tour; priority?: boolean }) {
  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(14,34,64,0.06),0_8px_24px_-12px_rgba(14,34,64,0.18)] ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(14,34,64,0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={tour.image.src}
          alt={tour.image.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy">
            <ClockIcon className="h-3.5 w-3.5" /> {tour.duration}
          </span>
          {tour.lunch && (
            <span className="flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy">
              <LunchIcon className="h-3.5 w-3.5" /> Lunch
            </span>
          )}
        </div>
        {tour.specialZAR && (
          <span className="absolute right-3 top-3 rounded-full bg-gold-btn px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-navy">
            Special
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold text-navy">{tour.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{tour.summary}</p>
        <div className="mt-5 flex items-end justify-between border-t border-black/5 pt-4">
          <Price tour={tour} single={false} />
          <span className="flex items-center gap-1.5 text-sm font-semibold text-gold-text transition group-hover:gap-2.5">
            View tour <ArrowIcon />
          </span>
        </div>
        <SingleSupplement tour={tour} className="mt-3" />
      </div>
    </Link>
  );
}
