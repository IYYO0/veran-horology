export default function ProductDetail() {
  return (
    <div className="min-h-[70vh] px-6 py-20 max-w-7xl mx-auto">
      <div className="mb-8">
        <a href="/collections" className="font-mono text-xs uppercase tracking-[0.12em] text-silver hover:text-copper transition-colors">
          ← Back to Collections
        </a>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="border border-silver/20 h-[500px] flex items-center justify-center bg-charcoal/20">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-silver">[ Timepiece Kinetic Render ]</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-silver mb-2">REF. VR-01 — CHRONOMÈTRE SOUVERAIN</p>
          <h1 className="font-serif text-5xl md:text-6xl text-bone mb-6">Chronomètre Souverain</h1>
          <p className="font-sans text-silver mb-8 leading-relaxed">
            Featuring our proprietary dual-barrel caliber with 72-hour power reserve. Hand-beveled bridges, black-polished steel components, and enamel dial.
          </p>
          <div className="border-t border-b border-silver/20 py-6 my-6 grid grid-cols-2 gap-4 font-mono text-xs">
            <div>
              <span className="text-silver block mb-1">CASE MATERIAL</span>
              <span className="text-bone">Grade 5 Titanium / 18K Rose Gold</span>
            </div>
            <div>
              <span className="text-silver block mb-1">DIAMETER</span>
              <span className="text-bone">39.5 MM</span>
            </div>
          </div>
          <div className="flex items-center justify-between mt-8">
            <span className="font-mono text-2xl text-bone">$48,000</span>
            <a
              href="/contact"
              className="px-8 py-4 border border-copper text-bone font-mono text-xs uppercase tracking-[0.12em] hover:bg-copper hover:text-navy transition-all duration-300"
            >
              Inquire for Acquisition
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
