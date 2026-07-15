import { useLanguage } from "../context/LanguageContext";
import { getDestinations } from "../i18n";

export default function Footer() {
  const { lang, t } = useLanguage();
  const destinations = getDestinations(lang);

  return (
    <footer className="bg-ink text-slate-300">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="flex items-center gap-2 font-extrabold text-lg text-white">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white text-sm">
              ✈
            </span>
            Travel<span className="text-accent">Planner</span>
          </p>
          <p className="mt-3 text-sm text-slate-400 max-w-xs">{t.footer.tagline}</p>
        </div>

        <div>
          <p className="font-semibold text-white text-sm">{t.footer.destinationsHeading}</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            {destinations.map((d) => (
              <li key={d.id}>{d.country}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white text-sm">{t.footer.comingLaterHeading}</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            {t.footer.comingLater.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-6xl mx-auto px-6 py-5 text-xs text-slate-500">{t.footer.builtWith}</p>
      </div>
    </footer>
  );
}
