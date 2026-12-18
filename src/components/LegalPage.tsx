import type { ReactNode } from "react";
import PageHeader from "@/components/PageHeader";

export interface LegalSection {
  heading: string;
  paras?: ReactNode[];
  list?: ReactNode[];
}

export default function LegalPage({
  crumb,
  title,
  effective,
  intro,
  sections,
}: {
  crumb: string;
  title: string;
  effective: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHeader crumbs={[{ name: "Home", href: "/" }, { name: crumb }]} eyebrow="Legal" title={title} />
      <section className="mx-auto max-w-3xl px-5 py-16 leading-relaxed text-ink/80 lg:px-8">
        <p className="text-sm text-ink/55">Effective date: {effective}</p>
        <p className="mt-6">{intro}</p>
        {sections.map((s, i) => (
          <div key={s.heading} className="mt-10">
            <h2 className="text-xl font-semibold text-navy">
              {i + 1}. {s.heading}
            </h2>
            {s.paras?.map((p, j) => (
              <p key={j} className="mt-3">{p}</p>
            ))}
            {s.list && (
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {s.list.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>
    </>
  );
}
