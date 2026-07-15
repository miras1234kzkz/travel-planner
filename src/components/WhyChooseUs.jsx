const reasons = [
  {
    icon: "🗺️",
    title: "Ready-made itineraries",
    text: "Every destination comes with a full day-by-day plan — no blank-page planning.",
  },
  {
    icon: "💸",
    title: "Transparent budgets",
    text: "See exactly where each dollar goes: stay, food, transport, and activities.",
  },
  {
    icon: "🏨",
    title: "Handpicked stays",
    text: "One well-located hotel pick per trip, matched to the vacation style.",
  },
  {
    icon: "⚡",
    title: "Instant results",
    text: "No sign-up, no waiting — your plan appears the moment you search.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="bg-white border-y border-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand">Why choose us</p>
        <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-ink max-w-lg">
          Planning a trip shouldn't feel like a second job
        </h2>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r) => (
            <div key={r.title}>
              <div className="h-12 w-12 rounded-xl bg-brand/10 flex items-center justify-center text-2xl">
                {r.icon}
              </div>
              <h3 className="mt-4 font-bold text-ink">{r.title}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
