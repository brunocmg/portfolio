import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { Method } from "./SectionHead";

export function Hero() {
  const { t } = useLanguage();
  const j = t.hero.json;

  const str = (value: string) => <span className="text-str">"{value}"</span>;
  const key = (name: string) => <span className="text-muted">"{name}"</span>;
  const list = (values: string[]) => (
    <>
      [
      {values.map((v, i) => (
        <span key={v}>
          {str(v)}
          {i < values.length - 1 && ", "}
        </span>
      ))}
      ]
    </>
  );

  const fields: [string, ReactNode][] = [
    ["name", str("Bruno Gomes")],
    ["role", str(j.role)],
    ["stack", list(["Node.js", "TypeScript", "AWS"])],
    ["education", str(j.education)],
    ["location", str(j.location)],
    ["open_to", list(j.openTo)],
  ];

  return (
    <section id="top" className="px-6 pt-24 pb-20 md:pt-32 md:pb-24">
      <div className="max-w-[1120px] mx-auto grid gap-14 md:grid-cols-[1.3fr_1fr] items-center">
        <div>
          <p className="font-mono text-[13px] text-muted mb-4">
            <Method />
            {t.hero.path}
          </p>
          <h1 className="text-[clamp(2.75rem,6.5vw,4.5rem)] font-semibold tracking-tight leading-[1.02]">
            Bruno Gomes
          </h1>
          <p className="text-xl text-muted mt-3">{t.hero.role}</p>
          <p className="text-[17px] mt-5 max-w-[46ch]">{t.hero.tagline}</p>

          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-accent text-on-accent font-medium text-[15px] hover:opacity-90 transition-opacity"
            >
              {t.hero.cta}
            </a>
            <a
              href={t.hero.cvFile}
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-line font-medium text-[15px] hover:border-accent transition-colors"
            >
              <ArrowDown size={16} />
              {t.hero.cv}
            </a>
          </div>

          <div className="flex gap-5 mt-7 text-sm text-muted">
            <a href="https://github.com/brunocmg" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
              GitHub <ArrowUpRight size={14} />
            </a>
            <a href="https://www.linkedin.com/in/brunocmgomes/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
              LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="bg-card border border-line rounded-lg overflow-hidden" aria-hidden="true">
          <div className="flex justify-between px-4 py-2 border-b border-line font-mono text-xs text-muted">
            <span>{t.hero.response}</span>
            <span className="text-get">200 OK</span>
          </div>
          <pre className="p-4 font-mono text-[13px] leading-[1.75] whitespace-pre-wrap">
            {"{\n"}
            {fields.map(([name, value], i) => (
              <span key={name}>
                {"  "}
                {key(name)}: {value}
                {i < fields.length - 1 ? ",\n" : "\n"}
              </span>
            ))}
            {"}"}
          </pre>
        </div>
      </div>
    </section>
  );
}
