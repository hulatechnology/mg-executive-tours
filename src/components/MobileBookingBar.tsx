"use client";

import { useEffect, useState } from "react";
import Price from "@/components/Price";
import type { Tour } from "@/data/types";

// Phones only: a bar fixed to the bottom with the price and a Book button. Hides while the booking box is on screen.
export default function MobileBookingBar({ tour }: { tour: Tour }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("book");
    if (!target) return;
    const obs = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.1 });
    obs.observe(target);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <div aria-hidden className="h-20 lg:hidden" />
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-white/95 px-5 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur transition-transform duration-300 lg:hidden ${
          hidden ? "translate-y-full" : ""
        }`}
      >
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <Price tour={tour} single={false} />
          <a href="#book" className="rounded-full bg-gold-btn px-7 py-3 text-sm font-bold text-navy transition hover:bg-gold-btn-hover">
            Book now
          </a>
        </div>
      </div>
    </>
  );
}
