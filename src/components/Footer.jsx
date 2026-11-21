export default function Footer() {
  return (
    <footer className="border-t border-silver/25 bg-navy text-bone pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-4 md:col-span-2">
          <span className="font-serif text-3xl tracking-wide text-bone">VÉRAN HOROLOGY</span>
          <p className="font-sans text-silver text-sm max-w-sm leading-relaxed">
            Independent Swiss watchmaking dedicated to mechanical permanence and uncompromising editorial design.
          </p>
          <p className="font-mono text-xs text-silver tracking-[0.12em] uppercase">
            Beyond Time. Crafted to Last.
          </p>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-silver mb-4">ATELIER</h4>
          <ul className="space-y-2 font-sans text-sm text-bone">
            <li><a href="/collections" className="hover:text-copper transition-colors">Collections</a></li>
            <li><a href="/craftsmanship" className="hover:text-copper transition-colors">Craftsmanship</a></li>
            <li><a href="/story" className="hover:text-copper transition-colors">Our Story</a></li>
            <li><a href="/journal" className="hover:text-copper transition-colors">Journal</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-silver mb-4">ACQUISITION</h4>
          <ul className="space-y-2 font-sans text-sm text-bone">
            <li><a href="/contact" className="hover:text-copper transition-colors">Private Inquiries</a></li>
            <li><a href="/design-system" className="hover:text-copper transition-colors">Design System</a></li>
            <li className="font-mono text-xs text-silver pt-2">Geneva · Le Locle · London</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-silver/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-xs text-silver">
          © 2026 VÉRAN HOROLOGY SA. ALL RIGHTS RESERVED.
        </p>
        <p className="font-mono text-xs text-silver tracking-[0.12em] uppercase">
          TIME DOES NOT WAIT. CRAFTSMANSHIP DOES.
        </p>
      </div>
    </footer>
  )
}
