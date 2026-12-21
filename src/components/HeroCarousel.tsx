"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Photo } from "@/data/types";

// Banner photos that fade from one to the next every few seconds. Dots let guests pick one.
export default function HeroCarousel({ slides, interval = 3000 }: { slides: (Photo & { position?: string })[]; interval?: number }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), interval);
    return () => clearInterval(id);
  }, [slides.length, interval, active]);

  return (
    <>
      {slides.map((s, i) => (
        <Image
          key={s.src}
          src={s.src}
          alt={s.alt}
          fill
          priority={i === 0}
          sizes="100vw"
          quality={90}
          aria-hidden={i !== active}
          className={`-z-10 object-cover transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
          style={{ objectPosition: s.position ?? "50% 50%" }}
        />
      ))}
      {slides.length > 1 && (
        <div className="absolute bottom-20 right-5 z-10 flex gap-2 lg:bottom-24 lg:right-8">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${slides.length}`}
              aria-current={i === active}
              className={`h-2 rounded-full transition-all ${i === active ? "w-7 bg-gold-btn" : "w-2 bg-white/60 hover:bg-white"}`}
            />
          ))}
        </div>
      )}
    </>
  );
}
