export default function Craftsmanship() {
  return (
    <div className="min-h-[70vh] px-6 py-20 max-w-7xl mx-auto">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-silver mb-2">
        03 — THE ATELIER
      </p>
      <h1 className="font-serif text-5xl md:text-7xl text-bone mb-6">
        Anatomy of Precision
      </h1>
      <p className="font-sans text-silver max-w-2xl mb-12 leading-relaxed">
        From raw metal bar to calibrated escapement, every Véran timepiece requires over 400 hours of meticulous hand-finishing and assembly.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="border border-silver/20 p-8 bg-charcoal/30">
          <span className="font-mono text-xs text-copper block mb-2">PHASE 01</span>
          <h3 className="font-serif text-3xl text-bone mb-4">Thermal Blurring & Anglage</h3>
          <p className="font-sans text-silver text-sm leading-relaxed">
            Internal angles are hand-filed using diamond paste to a mirror polish, requiring absolute optical perfection under 20x magnification.
          </p>
        </div>
        <div className="border border-silver/20 p-8 bg-charcoal/30">
          <span className="font-mono text-xs text-copper block mb-2">PHASE 02</span>
          <h3 className="font-serif text-3xl text-bone mb-4">Isochronism Testing</h3>
          <p className="font-sans text-silver text-sm leading-relaxed">
            Each movement undergoes 28 days of testing across six positions and thermal extremes to guarantee absolute chronometric stability.
          </p>
        </div>
      </div>
    </div>
  )
}
