import { useState } from "react";
import { destinations, vacationTypes } from "../data/destinations";

const budgets = [
  { id: "low", label: "Budget", hint: "< $60/day" },
  { id: "mid", label: "Mid-range", hint: "$60–$100/day" },
  { id: "high", label: "Premium", hint: "$100+/day" },
];

export default function SearchForm({ onSearch }) {
  const [country, setCountry] = useState(destinations[0].id);
  const [budget, setBudget] = useState("mid");
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(2);
  const [type, setType] = useState(vacationTypes[0]);

  function handleSubmit(e) {
    e.preventDefault();
    onSearch({ country, budget, days, travelers, type });
  }

  return (
    <section id="search" className="max-w-6xl mx-auto px-6 -mt-14 relative z-10">
      <form
        onSubmit={handleSubmit}
        className="ticket-notch bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-100 p-6 md:p-8 grid grid-cols-1 md:grid-cols-5 gap-5"
      >
        <label className="flex flex-col gap-2 md:col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Destination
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
            Budget
          </span>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-brand"
          >
            {budgets.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label} ({b.hint})
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 md:col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Days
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
            Travelers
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
            Vacation type
          </span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-brand"
          >
            {vacationTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="md:col-span-5 mt-2 rounded-xl bg-brand text-white font-semibold py-3 hover:bg-brand-dark transition-colors"
        >
          Build my itinerary
        </button>
      </form>
    </section>
  );
}
