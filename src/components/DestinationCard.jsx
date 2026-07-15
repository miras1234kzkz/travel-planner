export default function DestinationCard({ destination, onSelect }) {
  return (
    <button
      onClick={() => onSelect(destination.id)}
      className="group text-left rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.city}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
          {destination.country}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg text-ink">{destination.city}</h3>
        <p className="mt-1 text-sm text-slate-500">{destination.tagline}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400">
            {destination.types.join(" · ")}
          </span>
          <span className="text-sm font-semibold text-brand group-hover:translate-x-0.5 transition-transform">
            Plan trip →
          </span>
        </div>
      </div>
    </button>
  );
}
