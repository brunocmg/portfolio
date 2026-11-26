import { useLanguage } from "../i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="px-6 py-8 border-t border-line text-[13px] text-muted">
      <div className="max-w-[1120px] mx-auto flex flex-wrap justify-between gap-2">
        <span>Bruno Gomes</span>
        <span>{t.footer.location}</span>
      </div>
    </footer>
  );
}
