import AnalogClock from '../features/clock/AnalogClock'

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100vh-6rem)] flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-8 pb-12 max-w-7xl mx-auto">
      {/* 12-Column Asymmetrical Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-16 items-center my-auto py-6 sm:py-10">
        {/* Mobile: Order 2 | Desktop: Order 1 (7 columns) - Editorial Text Column */}
        <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start justify-center">
          {/* Technical Section Eyebrow */}
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-silver">
              01 // THE FIRST SECOND
            </span>
            <span className="w-8 h-px bg-silver/30" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver/70">
              ATELIER GENÈVE
            </span>
          </div>

          {/* Section Headline */}
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.5rem] tracking-tight text-bone font-normal leading-[0.92] mb-8">
            BEYOND TIME.
          </h1>

          {/* Section Subtitle */}
          <p className="font-sans text-base sm:text-lg text-silver max-w-xl leading-relaxed mb-10 font-normal">
            Time does not wait. Craftsmanship does. Handcrafted mechanical movements engineered to outlast the ephemeral, forged at the boundary of micromechanics and industrial architecture.
          </p>

          {/* Dual CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 w-full sm:w-auto">
            <a
              href="/collections"
              className="px-8 py-4 border border-copper text-bone font-mono text-xs uppercase tracking-[0.12em] hover:bg-copper hover:text-navy transition-colors duration-300 text-center"
            >
              Explore Collections
            </a>
            <a
              href="/craftsmanship"
              className="py-4 text-bone font-mono text-xs uppercase tracking-[0.12em] hover:text-copper transition-colors duration-300 border-b border-silver/40 hover:border-copper text-center sm:text-left"
            >
              The Calibres
            </a>
          </div>
        </div>

        {/* Mobile: Order 1 (Top) | Desktop: Order 2 (5 columns) - Analog Clock Column */}
        <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col items-center justify-center w-full">
          <AnalogClock />
        </div>
      </div>

      {/* Scroll Indicator & Section Telemetry */}
      <div className="w-full pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-silver/15">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 bg-copper" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
            CHRONOMETRIC ARCHIVE // SUISSE
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver/70">
            SCROLL TO EXPLORE
          </span>
          <div className="w-8 h-px bg-silver/30" />
          <span className="font-mono text-[11px] text-silver/50 tracking-[0.1em]">
            01 / 09
          </span>
        </div>
      </div>
    </section>
  )
}
