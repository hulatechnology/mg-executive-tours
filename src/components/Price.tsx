import { formatRand, formatUsd } from "@/lib/price";
import type { Tour } from "@/data/types";

// "From R6,950 ≈ US$395", or for a special: "Special R2,500" with the usual price struck through.
export default function Price({ tour, size = "md" }: { tour: Tour; size?: "md" | "lg" }) {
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
      {tour.singleZAR && (
        <span className="mt-1.5 block text-xs font-medium text-ink/70">
          Travelling alone: {formatRand(tour.singleZAR)} ≈ {formatUsd(tour.singleZAR)}
        </span>
      )}
    </div>
  );
}
