export default function DesignSystem() {
  return (
    <div className="min-h-[70vh] px-6 py-20 max-w-7xl mx-auto space-y-24">
      {/* Header */}
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-silver mb-2">
          VÉRAN HOROLOGY — DESIGN SYSTEM
        </p>
        <h1 className="font-serif text-6xl md:text-8xl text-bone mb-6">
          Industrial Luxury
        </h1>
        <p className="font-sans text-silver max-w-2xl leading-relaxed">
          Art direction guide: mechanical engineering meets editorial precision. Built with strict restraint, 1px silver borders, zero rounded cards, and deliberate typography.
        </p>
      </div>

      {/* 1. Color Tokens */}
      <section className="space-y-8">
        <div className="border-b border-silver/20 pb-4">
          <h2 className="font-serif text-4xl text-bone">01 / Color Tokens</h2>
          <p className="font-mono text-xs text-silver mt-1 uppercase tracking-[0.12em]">Base palette & usage rules</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: 'Navy', hex: '#101B25', role: 'Primary Background' },
            { name: 'Charcoal', hex: '#202426', role: 'Alternate Dark Section' },
            { name: 'Steel', hex: '#526777', role: 'Secondary Surface / Cards' },
            { name: 'Bone', hex: '#EAE7DF', role: 'Light Section & Dark Text' },
            { name: 'Copper', hex: '#A66F4F', role: 'Accent (Headings, Lines, Hover)' },
            { name: 'Silver', hex: '#AEB7BA', role: 'Fine Borders & Secondary Text' },
          ].map((c) => (
            <div key={c.name} className="border border-silver/25 p-6 bg-charcoal/20">
              <div
                className="w-full h-24 mb-4 border border-silver/10"
                style={{ backgroundColor: c.hex }}
              ></div>
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-serif text-2xl text-bone">{c.name}</h3>
                <span className="font-mono text-xs text-copper">{c.hex}</span>
              </div>
              <p className="font-mono text-xs text-silver">{c.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Typography Scale */}
      <section className="space-y-8">
        <div className="border-b border-silver/20 pb-4">
          <h2 className="font-serif text-4xl text-bone">02 / Typography Scale</h2>
          <p className="font-mono text-xs text-silver mt-1 uppercase tracking-[0.12em]">Instrument Serif, Manrope & IBM Plex Mono</p>
        </div>
        <div className="space-y-6 border border-silver/25 p-8 bg-charcoal/20">
          <div>
            <span className="font-mono text-xs text-silver block mb-1">DISPLAY / 96PX — INSTRUMENT SERIF</span>
            <p className="font-serif text-6xl md:text-7xl text-bone">Time Does Not Wait</p>
          </div>
          <div className="border-t border-silver/10 pt-6">
            <span className="font-mono text-xs text-silver block mb-1">SECTION HEADING / 56PX — INSTRUMENT SERIF</span>
            <p className="font-serif text-4xl md:text-5xl text-bone">Anatomy of Precision</p>
          </div>
          <div className="border-t border-silver/10 pt-6">
            <span className="font-mono text-xs text-silver block mb-1">BODY / 18PX — MANROPE</span>
            <p className="font-sans text-lg text-silver max-w-2xl leading-relaxed">
              Each timepiece is an autonomous kinetic sculpture, engineered in Geneva and Le Locle without compromise.
            </p>
          </div>
          <div className="border-t border-silver/10 pt-6">
            <span className="font-mono text-xs text-silver block mb-1">TECHNICAL LABEL / 12PX — IBM PLEX MONO</span>
            <p className="font-mono text-xs text-copper tracking-[0.12em] uppercase">REF. VR-01 — CALIBER VÉRAN 09</p>
          </div>
        </div>
      </section>

      {/* 3. Button Components */}
      <section className="space-y-8">
        <div className="border-b border-silver/20 pb-4">
          <h2 className="font-serif text-4xl text-bone">03 / Button Components</h2>
          <p className="font-mono text-xs text-silver mt-1 uppercase tracking-[0.12em]">Primary & Secondary interactive states</p>
        </div>
        <div className="flex flex-wrap gap-6 items-center border border-silver/25 p-8 bg-charcoal/20">
          <div>
            <span className="font-mono text-xs text-silver block mb-3">PRIMARY BUTTON</span>
            <button
              type="button"
              className="px-8 py-4 border border-copper text-bone font-mono text-xs uppercase tracking-[0.12em] hover:bg-copper hover:text-navy transition-all duration-300"
            >
              Explore Collections
            </button>
          </div>
          <div>
            <span className="font-mono text-xs text-silver block mb-3">SECONDARY BUTTON</span>
            <button
              type="button"
              className="px-4 py-2 text-bone font-mono text-xs uppercase tracking-[0.12em] border-b border-silver hover:border-copper transition-colors"
            >
              Read Atelier Notes →
            </button>
          </div>
        </div>
      </section>

      {/* 4. Input Components */}
      <section className="space-y-8">
        <div className="border-b border-silver/20 pb-4">
          <h2 className="font-serif text-4xl text-bone">04 / Input Components</h2>
          <p className="font-mono text-xs text-silver mt-1 uppercase tracking-[0.12em]">Underline-only form fields with mono labels</p>
        </div>
        <div className="border border-silver/25 p-8 bg-charcoal/20 max-w-xl space-y-6">
          <div>
            <label className="font-mono text-xs uppercase tracking-[0.12em] text-silver block mb-2">ACQUISITION INQUIRY</label>
            <input
              type="text"
              className="w-full bg-transparent border-b border-silver/30 py-3 text-bone font-sans focus:border-copper focus:outline-none transition-colors"
              placeholder="Enter your name..."
            />
          </div>
        </div>
      </section>
    </div>
  )
}
