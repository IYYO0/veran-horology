export default function Collections() {
  return (
    <div className="min-h-[70vh] px-6 py-20 max-w-7xl mx-auto">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-silver mb-2">
        02 — THE COLLECTION
      </p>
      <h1 className="font-serif text-5xl md:text-7xl text-bone mb-6">
        Horological Masterpieces
      </h1>
      <p className="font-sans text-silver max-w-xl mb-12 leading-relaxed">
        Each timepiece is an autonomous kinetic sculpture, engineered in Geneva and Le Locle without compromise.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { id: 'chronometre-souverain', name: 'Chronomètre Souverain', ref: 'REF. VR-01', price: '$48,000' },
          { id: 'tourbillon-vertical', name: 'Tourbillon Vertical', ref: 'REF. VR-02', price: '$125,000' },
          { id: 'perpetual-moon', name: 'Perpetual Moonphase', ref: 'REF. VR-03', price: '$82,000' },
        ].map((watch) => (
          <a
            key={watch.id}
            href={`/collections/${watch.id}`}
            className="group border border-silver/20 p-8 flex flex-col justify-between hover:border-copper transition-all duration-300 bg-charcoal/40"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-silver mb-2">{watch.ref}</p>
              <h3 className="font-serif text-3xl text-bone group-hover:text-copper transition-colors mb-4">
                {watch.name}
              </h3>
            </div>
            <div className="pt-8 border-t border-silver/10 flex justify-between items-center">
              <span className="font-mono text-xs text-silver">MANUAL WINDING</span>
              <span className="font-mono text-sm text-bone">{watch.price}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
