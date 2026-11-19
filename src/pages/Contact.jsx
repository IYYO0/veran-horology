export default function Contact() {
  return (
    <div className="min-h-[70vh] px-6 py-20 max-w-4xl mx-auto">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-silver mb-2">
        06 — PRIVATE ACQUISITION
      </p>
      <h1 className="font-serif text-5xl md:text-7xl text-bone mb-6">
        Inquire with the Atelier
      </h1>
      <p className="font-sans text-silver mb-12 leading-relaxed">
        Private viewings and bespoke commissions are arranged strictly by appointment in Geneva, London, and New York.
      </p>
      <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
        <div>
          <label className="font-mono text-xs uppercase tracking-[0.12em] text-silver block mb-2">FULL NAME</label>
          <input
            type="text"
            className="w-full bg-transparent border-b border-silver/30 py-3 text-bone font-sans focus:border-copper focus:outline-none transition-colors"
            placeholder="e.g. Alexander Vance"
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-[0.12em] text-silver block mb-2">EMAIL ADDRESS</label>
          <input
            type="email"
            className="w-full bg-transparent border-b border-silver/30 py-3 text-bone font-sans focus:border-copper focus:outline-none transition-colors"
            placeholder="e.g. alexander@vance.com"
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-[0.12em] text-silver block mb-2">INQUIRY / PIECE OF INTEREST</label>
          <textarea
            rows={4}
            className="w-full bg-transparent border-b border-silver/30 py-3 text-bone font-sans focus:border-copper focus:outline-none transition-colors resize-none"
            placeholder="Describe your commissioning interest..."
          ></textarea>
        </div>
        <button
          type="submit"
          className="px-8 py-4 border border-copper text-bone font-mono text-xs uppercase tracking-[0.12em] hover:bg-copper hover:text-navy transition-all duration-300"
        >
          Submit Private Inquiry
        </button>
      </form>
    </div>
  )
}
