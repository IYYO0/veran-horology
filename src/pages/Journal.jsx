export default function Journal() {
  return (
    <div className="min-h-[70vh] px-6 py-20 max-w-7xl mx-auto">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-silver mb-2">
        05 — EDITORIAL JOURNAL
      </p>
      <h1 className="font-serif text-5xl md:text-7xl text-bone mb-6">
        Notes on Time & Matter
      </h1>
      <p className="font-sans text-silver max-w-2xl mb-12 leading-relaxed">
        Dispatches on mechanical architecture, metallurgy, and the philosophy of independent watchmaking.
      </p>
      <div className="space-y-8">
        {[
          { date: 'NOV 12, 2026', title: 'The Physics of Black Polishing: Why Steel Requires Light to Remember' },
          { date: 'OCT 28, 2026', title: 'Silence in the Escapement: Reducing Friction in High-Frequency Calibers' },
        ].map((post, idx) => (
          <article key={idx} className="border-b border-silver/20 pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-silver block mb-2">{post.date}</span>
              <h3 className="font-serif text-2xl md:text-3xl text-bone hover:text-copper transition-colors cursor-pointer">
                {post.title}
              </h3>
            </div>
            <span className="font-mono text-xs text-copper tracking-[0.12em] uppercase">READ ESSAY →</span>
          </article>
        ))}
      </div>
    </div>
  )
}
