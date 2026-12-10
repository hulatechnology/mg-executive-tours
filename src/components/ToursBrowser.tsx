"use client";

import { useState } from "react";
import TourCard from "@/components/TourCard";
import type { Category, Tour } from "@/data/types";

const FILTERS: ("All" | Category)[] = [
  "All",
  "Half day",
  "Full day",
  "Overnight",
  "Wildlife",
  "Wine",
  "Coast & scenery",
  "Culture & history",
];

export default function ToursBrowser({ tours }: { tours: Tour[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = filter === "All" ? tours : tours.filter((t) => t.categories.includes(filter));

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tours">
        {FILTERS.filter((f) => f === "All" || tours.some((t) => t.categories.includes(f))).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === f ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-black/10 hover:ring-navy/40"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink/55">
        {shown.length} {shown.length === 1 ? "tour" : "tours"}
      </p>
      <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t, i) => (
          <TourCard key={t.slug} tour={t} priority={i < 3} />
        ))}
      </div>
    </>
  );
}
