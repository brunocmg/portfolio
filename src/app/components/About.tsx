import { useLanguage } from "../i18n/LanguageProvider";
import { SectionHead } from "./SectionHead";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="px-6 py-20 md:py-24">
      <div className="max-w-[1120px] mx-auto">
        <SectionHead path={t.about.path} title={t.about.title} />
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4 text-[17px]">
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="border-y border-line divide-y divide-line text-[15px]">
            {t.about.facts.map((f) => (
              <div key={f.label} className="flex justify-between gap-4 py-3">
                <dt className="font-mono text-[13px] text-muted pt-0.5">{f.label}</dt>
                <dd className="text-right">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
