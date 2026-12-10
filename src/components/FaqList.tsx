import type { Faq } from "@/data/faqs";

export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-black/10 rounded-2xl bg-white ring-1 ring-black/5">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-medium text-navy">
            {f.q}
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full ring-1 ring-gold/60 transition group-open:rotate-45">
              <svg className="h-3.5 w-3.5 text-gold-text" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </summary>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
