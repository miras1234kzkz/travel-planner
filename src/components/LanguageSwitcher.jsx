import { useLanguage } from "../context/LanguageContext";
import { localeList } from "../i18n";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-full bg-slate-100 p-1 text-xs font-semibold">
      {localeList.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className={`px-3 py-1.5 rounded-full transition-colors ${
            lang === l.code ? "bg-white text-brand shadow-sm" : "text-slate-500 hover:text-ink"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
