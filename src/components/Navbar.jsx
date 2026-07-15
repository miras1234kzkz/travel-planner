export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-bg/90 backdrop-blur border-b border-slate-200">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-extrabold text-lg tracking-tight text-ink">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white text-sm">
            ✈
          </span>
          Travel<span className="text-brand">Planner</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#search" className="hover:text-brand transition-colors">Plan a trip</a>
          <a href="#popular" className="hover:text-brand transition-colors">Destinations</a>
          <a href="#why" className="hover:text-brand transition-colors">Why us</a>
        </div>
        <a
          href="#search"
          className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
        >
          Get started
        </a>
      </nav>
    </header>
  );
}
