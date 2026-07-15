import { destinations } from "../data/destinations";
import DestinationCard from "./DestinationCard";

export default function PopularDestinations({ onSelect }) {
  return (
    <section id="popular" className="max-w-6xl mx-auto px-6 py-24">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">
            Popular destinations
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-ink">
            Five plans, ready to go
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {destinations.map((d) => (
          <DestinationCard key={d.id} destination={d} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}
