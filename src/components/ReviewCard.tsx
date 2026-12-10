import { StarIcon } from "@/components/Icons";
import type { Review } from "@/data/reviews";

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-7 ring-1 ring-black/5">
      <div className="flex gap-0.5 text-gold" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon key={i} />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 leading-relaxed text-ink/80">&ldquo;{review.text}&rdquo;</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-black/5 pt-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-display text-sm text-gold-btn">
          {review.name
            .split(" ")
            .map((w) => w[0])
            .join("")}
        </span>
        <span className="text-sm">
          <span className="block font-semibold text-navy">{review.name}</span>
          <span className="text-ink/55">
            {review.tour} · {review.date}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
