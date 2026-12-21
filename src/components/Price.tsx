import { formatRand, formatUsd } from "@/lib/price";
import type { Tour } from "@/data/types";

// "From R6,950 ≈ US$395", or for a special: "Special R2,500" with the usual price struck through.
// The price for someone travelling alone, in its own box so guests can't miss it.
export function SingleSupplement({ tour, className = "" }: { tour: Tour; className?: string }) {
  if (!tour.singleZAR) return null;
  return (
    <span className={`block rounded-lg bg-cream px-2.5 py-1.5 text-xs text-ink/75 ${className}`}>
      <span className="block font-semibold text-navy">Single supplement</span>
      Travelling alone: {formatRand(tour.singleZAR)} per person ≈ {formatUsd(tour.singleZAR)}
    </span>
  );
}

export default function Price({ tour, size = "md", single = true }: { tour: Tour; size?: "md" | "lg"; single?: boolean }) {
  const big = size === "lg" ? "text-3xl" : "text-xl";
  const zar = tour.specialZAR ?? tour.fromZAR;
  return (
    <div className="leading-tight">
      {tour.specialZAR ? (
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-gold-text">Special</span>
      ) : (
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink/50">From</span>
      )}
      <span className={`${big} font-semibold text-navy`}>{formatRand(zar)}</span>
      {tour.specialZAR && <span className="ml-2 text-sm text-ink/45 line-through">{formatRand(tour.fromZAR)}</span>}
      {tour.priceUnit && <span className="mt-0.5 block text-xs font-medium text-ink/70">{tour.priceUnit}</span>}
      <span className="mt-0.5 block text-xs font-medium text-ink/55">≈ {formatUsd(zar)}</span>
      {single && <SingleSupplement tour={tour} className="mt-2" />}
    </div>
  );
}
