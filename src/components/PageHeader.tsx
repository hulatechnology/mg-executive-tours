import Link from "next/link";

export default function PageHeader({
  eyebrow,
  title,
  intro,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  crumbs: { name: string; href?: string }[];
}) {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-ink/55">
          {crumbs.map((c, i) => (
            <span key={c.name}>
              {i > 0 && <span className="mx-2">/</span>}
              {c.href ? <Link href={c.href} className="hover:text-navy">{c.name}</Link> : <span className="text-ink/80">{c.name}</span>}
            </span>
          ))}
        </nav>
        <p className="eyebrow mt-8">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-navy sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">{intro}</p>}
      </div>
    </section>
  );
}
