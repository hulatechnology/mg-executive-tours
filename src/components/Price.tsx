import { formatRand } from "@/lib/price";
import type { Tour } from "@/data/types";

// "From R6,950", or for a special: "Special R2,500" with the usual price struck through.
export default function Price({ tour, size = "md" }: { tour: Tour; size?: "md" | "lg" }) {
  const big = size === "lg" ? "text-3xl" : "text-xl";
  if (tour.specialZAR) {
    return (
      <div className="leading-tight">
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-gold-text">Special</span>
        <span className={`${big} font-semibold text-navy`}>{formatRand(tour.specialZAR)}</span>
        <span className="ml-2 text-sm text-ink/45 line-through">{formatRand(tour.fromZAR)}</span>
      </div>
    );
  }
  return (
    <div className="leading-tight">
      <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink/50">From</span>
      <span className={`${big} font-semibold text-navy`}>{formatRand(tour.fromZAR)}</span>
    </div>
  );
}
