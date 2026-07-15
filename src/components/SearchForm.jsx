import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { getDestinations, getVacationTypeOptions, getBudgetOptions } from "../i18n";

export default function SearchForm({ onSearch }) {
  const { lang, t } = useLanguage();
  const destinations = getDestinations(lang);
  const budgetOptions = getBudgetOptions(lang);
  const typeOptions = getVacationTypeOptions(lang);

  const [country, setCountry] = useState(destinations[0].id);
  const [budget, setBudget] = useState("mid");
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(2);
  const [type, setType] = useState(typeOptions[0].key);

  // Keep the selected type valid if the language (and thus label set) changes.
  useEffect(() => {
    if (!typeOptions.some((o) => o.key === type)) {
      setType(typeOptions[0].key);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  function handleSubmit(e) {
    e.preventDefault();
    onSearch({ country, budget, days, travelers, typeKey: type });
  }

  return (
    <section id="search" className="max-w-6xl mx-auto px-6 -mt-14 relative z-10">
      <form
        onSubmit={handleSubmit}
        className="ticket-notch bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-100 p-6 md:p-8 grid grid-cols-1 md:grid-cols-5 gap-5"
      >
        <label className="flex flex-col gap-2 md:col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {t.form.destination}
          </span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-brand"
          >
            {destinations.map((d) => (
              <option key={d.id} value={d.id}>
                {d.country}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 md:col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {t.form.budget}
          </span>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-brand"
          >
            {budgetOptions.map((b) => (
              <option key={b.key} value={b.key}>
                {b.label} ({b.hint})
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 md:col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {t.form.days}
          </span>
          <input
            type="number"
            min={2}
            max={7}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </label>

        <label className="flex flex-col gap-2 md:col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {t.form.travelers}
          </span>
          <input
            type="number"
            min={1}
            max={10}
            value={travelers}
            onChange={(e) => setTravelers(Number(e.target.value))}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </label>

        <label className="flex flex-col gap-2 md:col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {t.form.vacationType}
          </span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-brand"
          >
            {typeOptions.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="md:col-span-5 mt-2 rounded-xl bg-brand text-white font-semibold py-3 hover:bg-brand-dark transition-colors"
        >
          {t.form.submit}
        </button>
      </form>
    </section>
  );
}
