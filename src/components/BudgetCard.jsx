import { useLanguage } from "../context/LanguageContext";

export default function BudgetCard({ destination, days, travelers }) {
  const { t } = useLanguage();
  const r = t.result;
  const { accommodation, food, transport, activities } = destination.dailyBudget;
  const perPersonPerDay = accommodation + food + transport + activities;
  const perPersonTotal = perPersonPerDay * days;
  const hotelTotal = destination.hotel.pricePerNight * days;

  const rows = [
    { label: r.categories.accommodation, perDay: accommodation },
    { label: r.categories.food, perDay: food },
    { label: r.categories.transport, perDay: transport },
    { label: r.categories.activities, perDay: activities },
  ];

  return (
    <div className="font-mono">
      <div className="flex items-baseline justify-between">
        <h3 className="font-sans font-bold text-lg text-ink">{r.budgetTitle}</h3>
        <span className="text-xs text-slate-400">{r.perPersonPerDay}</span>
      </div>

      <div className="mt-4 divide-y divide-slate-100">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between py-2.5 text-sm">
            <span className="text-slate-500">{row.label}</span>
            <span className="font-semibold text-ink">${row.perDay}</span>
          </div>
        ))}
        <div className="flex items-center justify-between py-2.5 text-sm">
          <span className="text-slate-500">
            {r.hotelNights} ({destination.hotel.name}, {days} {r.nights})
          </span>
          <span className="font-semibold text-ink">${hotelTotal}</span>
        </div>
      </div>

      <div className="mt-4 border-t-2 border-dashed border-slate-200" />

      <div className="mt-4 flex items-center justify-between">
        <span className="font-sans text-sm font-semibold text-slate-500">
          {r.perPerson} · {days} {r.day}
        </span>
        <span className="text-xl font-bold text-brand">${perPersonTotal + hotelTotal}</span>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="font-sans text-sm font-semibold text-slate-500">
          {r.total} · {travelers} {travelers === 1 ? r.traveler : r.travelersMany}
        </span>
        <span className="text-2xl font-extrabold text-ink">
          ${(perPersonTotal + hotelTotal) * travelers}
        </span>
      </div>
    </div>
  );
}
