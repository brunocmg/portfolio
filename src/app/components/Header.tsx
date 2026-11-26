import { useState } from "react";
import { Menu, Monitor, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { useTheme, type ThemeMode } from "../theme/ThemeProvider";

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { mode, setMode } = useTheme();
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.contact, href: "#contact" },
  ];

  const themes: { mode: ThemeMode; icon: typeof Sun; label: string }[] = [
    { mode: "light", icon: Sun, label: t.nav.light },
    { mode: "dark", icon: Moon, label: t.nav.dark },
    { mode: "system", icon: Monitor, label: t.nav.system },
  ];

  const segment = "flex border border-line rounded-md overflow-hidden text-xs";
  const option = (active: boolean) =>
    `px-2 py-1 transition-colors ${active ? "bg-chip text-fg" : "text-muted hover:text-fg"}`;

  const toggles = (
    <div className="flex items-center gap-2">
      <div className={`${segment} font-mono`} role="group" aria-label={t.nav.language}>
        {(["pt", "en"] as const).map((l) => (
          <button key={l} className={option(lang === l)} onClick={() => setLang(l)} aria-pressed={lang === l}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <div className={segment} role="group" aria-label={t.nav.theme}>
        {themes.map(({ mode: m, icon: Icon, label }) => (
          <button
            key={m}
            className={option(mode === m)}
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            aria-label={label}
            title={label}
          >
            <Icon size={14} />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
      <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center gap-7">
        <a href="#top" className="font-semibold text-[17px] whitespace-nowrap">
          Bruno Gomes
          <span className="ml-2 font-mono text-[11px] font-normal text-muted border border-line rounded px-1.5 py-px align-[2px]">
            v2026
          </span>
        </a>

        <nav className="hidden md:flex gap-6 ml-auto text-sm text-muted">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-fg transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">{toggles}</div>

        <button
          className="md:hidden ml-auto text-muted hover:text-fg"
          onClick={() => setOpen(!open)}
          aria-label={t.nav.menu}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-line px-6 py-4 space-y-4">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-muted hover:text-fg">
                {item.label}
              </a>
            ))}
          </nav>
          {toggles}
        </div>
      )}
    </header>
  );
}
