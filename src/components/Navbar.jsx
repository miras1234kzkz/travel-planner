import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-bg/90 backdrop-blur border-b border-slate-200">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2 font-extrabold text-lg tracking-tight text-ink shrink-0">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white text-sm">
            ✈
          </span>
          <span className="hidden sm:inline">
            Travel<span className="text-brand">Planner</span>
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#search" className="hover:text-brand transition-colors">{t.nav.planTrip}</a>
          <a href="#popular" className="hover:text-brand transition-colors">{t.nav.destinations}</a>
          <a href="#why" className="hover:text-brand transition-colors">{t.nav.whyUs}</a>
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <a
            href="#search"
            className="hidden sm:inline-block rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
          >
            {t.nav.getStarted}
          </a>
        </div>
      </nav>
    </header>
  );
}
