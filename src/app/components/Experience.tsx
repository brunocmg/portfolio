import { useLanguage } from "../i18n/LanguageProvider";
import { SectionHead } from "./SectionHead";

type Item = {
  title: string;
  company: string;
  kind?: string;
  period: string;
  description: string;
  highlights?: string[];
  badge?: string;
};

export function Experience() {
  const { t } = useLanguage();
  const items: Item[] = t.experience.items;

  return (
    <section id="experience" className="px-6 py-20 md:py-24">
      <div className="max-w-[1120px] mx-auto">
        <SectionHead path={t.experience.path} title={t.experience.title} />
        <div className="space-y-3.5">
          {items.map((item) => (
            <article
              key={item.company}
              className="grid gap-2 md:gap-6 md:grid-cols-[170px_1fr_auto] bg-card border border-line rounded-lg p-5 md:p-6"
            >
              <p className="font-mono text-[13px] text-muted pt-1">{item.period}</p>
              <div>
                <h3 className="text-[19px] font-semibold">{item.title}</h3>
                <p className="text-accent text-[15px]">
                  {item.company}
                  {item.kind && <span className="text-muted text-[13px] ml-2">{item.kind}</span>}
                </p>
                <p className="text-muted text-[15px] mt-2.5">{item.description}</p>
                {item.highlights && (
                  <ul className="mt-2 space-y-1 text-muted text-[15px]">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="text-accent">—</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {item.badge ? (
                <span className="h-fit w-fit whitespace-nowrap text-xs px-2.5 py-0.5 rounded-full border border-get text-get">
                  {item.badge}
                </span>
              ) : (
                <span className="hidden md:block" />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
