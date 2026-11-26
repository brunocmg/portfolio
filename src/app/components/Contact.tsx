import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { SectionHead } from "./SectionHead";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/brunocmgomes/" },
  { label: "GitHub", href: "https://github.com/brunocmg" },
  { label: "Instagram", href: "https://instagram.com/brunocgomes_" },
];

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="px-6 py-20 md:py-24">
      <div className="max-w-[1120px] mx-auto">
        <SectionHead path={t.contact.path} title={t.contact.title} subtitle={t.contact.subtitle} />
        <a
          href="mailto:brunocmg2006@gmail.com"
          className="inline-block text-[clamp(1.4rem,4.4vw,2.6rem)] font-medium border-b border-accent hover:text-accent transition-colors break-all"
        >
          brunocmg2006@gmail.com
        </a>
        <div className="flex flex-wrap gap-3 mt-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-line text-[15px] hover:border-accent transition-colors"
            >
              {link.label}
              <ArrowUpRight size={15} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
