import { useLanguage } from "../context/LanguageContext";
import BudgetCard from "./BudgetCard";
import Itinerary from "./Itinerary";

export default function ResultView({ destination, params }) {
  const { t } = useLanguage();
  const r = t.result;
  const { days, travelers, typeLabel } = params;
  const travelersLabel = travelers === 1 ? r.traveler : r.travelersMany;

  return (
    <section id="result" className="max-w-6xl mx-auto px-6 py-20">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand">{r.yourPlan}</p>
        <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-ink">
          {destination.city}, {destination.country}
        </h2>
        <p className="mt-2 text-slate-500">
          {days} {r.day} · {travelers} {travelersLabel} · {typeLabel} {r.trip}
        </p>
      </div>

      <div className="rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-900/5 overflow-hidden md:grid md:grid-cols-5">
        <div className="relative h-56 md:h-auto md:col-span-2">
          <img
            src={destination.image}
            alt={destination.city}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="md:col-span-3 p-6 md:p-8">
          <p className="text-slate-600 leading-relaxed">{destination.description}</p>

          <div className="mt-6 rounded-xl bg-bg border border-slate-100 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              {r.recommendedHotel}
            </p>
            <div className="mt-2 flex items-center justify-between">
              <div>
                <p className="font-bold text-ink">{destination.hotel.name}</p>
                <p className="text-sm text-slate-500">{destination.hotel.area}</p>
              </div>
              <div className="text-right">
                <p className="font-mono font-bold text-brand">
                  ${destination.hotel.pricePerNight}
                  <span className="text-xs text-slate-400 font-sans">{r.perNight}</span>
                </p>
                <p className="text-xs text-slate-400">★ {destination.hotel.rating}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {r.attractions}
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                {destination.attractions.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span className="text-accent">◆</span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {r.food}
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                {destination.food.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-accent">◆</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 rounded-3xl bg-white border border-slate-100 shadow-sm p-6 md:p-8">
          <Itinerary destination={destination} days={days} />
        </div>
        <div className="lg:col-span-2 ticket-notch rounded-3xl bg-white border border-slate-100 shadow-sm p-6 md:p-8">
          <BudgetCard destination={destination} days={days} travelers={travelers} />
        </div>
      </div>
    </section>
  );
}
