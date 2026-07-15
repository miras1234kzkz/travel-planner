import { useLanguage } from "../context/LanguageContext";

export default function Itinerary({ destination, days }) {
  const { t } = useLanguage();
  const plan = destination.itinerary.slice(0, days);

  return (
    <div>
      <h3 className="font-bold text-lg text-ink">{t.result.itineraryTitle}</h3>
      <ol className="mt-4 relative border-l-2 border-slate-100 pl-6 space-y-8">
        {plan.map((item) => (
          <li key={item.day} className="relative">
            <span className="absolute -left-[31px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white font-mono">
              {item.day}
            </span>
            <h4 className="font-semibold text-ink">{item.title}</h4>
            <p className="mt-1 text-sm text-slate-500">{item.plan}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
