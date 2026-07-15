export default function Footer() {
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
          <p className="mt-3 text-sm text-slate-400 max-w-xs">
            A static, portfolio-quality trip planner. No backend, no accounts —
            just ready-made itineraries.
          </p>
        </div>

        <div>
          <p className="font-semibold text-white text-sm">Destinations</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li>Turkey</li>
            <li>Thailand</li>
            <li>UAE</li>
            <li>Italy</li>
            <li>Japan</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white text-sm">Coming later</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li>AI-generated itineraries</li>
            <li>Weather integration</li>
            <li>Interactive map</li>
            <li>Currency converter</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-6xl mx-auto px-6 py-5 text-xs text-slate-500">
          Built with React, Vite & Tailwind CSS — demo project, prices are illustrative.
        </p>
      </div>
    </footer>
  );
}
