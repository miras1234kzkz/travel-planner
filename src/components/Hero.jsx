import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand/10 via-bg to-accent/10" />
      <div
        className="absolute -top-24 -right-24 -z-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32 text-center">
        <p className="inline-block rounded-full bg-white px-4 py-1 text-xs font-semibold tracking-wide text-brand shadow-sm mb-6">
          {t.hero.badge}
        </p>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-ink leading-tight">
          {t.hero.titleLine1}
          <br />
          <span className="text-brand">{t.hero.titleLine2}</span>
        </h1>
        <p className="mt-6 max-w-xl mx-auto text-slate-600 text-lg">{t.hero.subtitle}</p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href="#search"
            className="rounded-full bg-brand px-8 py-3 text-white font-semibold shadow-lg shadow-brand/25 hover:bg-brand-dark transition-colors"
          >
            {t.hero.ctaStart}
          </a>
          <a
            href="#popular"
            className="rounded-full px-8 py-3 font-semibold text-ink border border-slate-300 hover:border-brand hover:text-brand transition-colors"
          >
            {t.hero.ctaSee}
          </a>
        </div>
      </div>
    </section>
  );
}
