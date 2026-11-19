export default function Home() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-silver mb-4">
        01 — ATELIER VÉRAN
      </p>
      <h1 className="font-serif text-6xl md:text-8xl tracking-tight text-bone max-w-4xl mb-6">
        Beyond Time. Crafted to Last.
      </h1>
      <p className="font-sans text-lg text-silver max-w-xl mb-10 leading-relaxed">
        Mechanical engineering meets uncompromising editorial elegance. Time does not wait. Craftsmanship does.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <a
          href="/collections"
          className="px-8 py-4 border border-copper text-bone font-mono text-xs uppercase tracking-[0.12em] hover:bg-copper hover:text-navy transition-all duration-300"
        >
          Explore Collections
        </a>
        <a
          href="/design-system"
          className="px-8 py-4 border border-silver/30 text-bone font-mono text-xs uppercase tracking-[0.12em] hover:border-silver transition-all duration-300"
        >
          View Design System
        </a>
      </div>
    </div>
  )
}
