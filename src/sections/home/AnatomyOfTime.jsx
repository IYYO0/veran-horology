import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { anatomyParts } from '../../data/anatomy'

gsap.registerPlugin(ScrollTrigger)

export default function AnatomyOfTime() {
  const sectionRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(() => {
    if (typeof window === 'undefined') return 0
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0
  })
  const [activeId, setActiveId] = useState(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMotionChange = (e) => {
      setPrefersReducedMotion(e.matches)
      if (e.matches) setScrollProgress(1)
    }
    mediaQuery.addEventListener('change', handleMotionChange)

    if (mediaQuery.matches) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        end: 'center 40%',
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress)
        },
      })
    }, sectionRef)

    return () => {
      ctx.revert()
      mediaQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  const effectiveProgress = prefersReducedMotion ? 1 : scrollProgress
  const annotationOpacity = effectiveProgress < 0.6 ? 0 : (effectiveProgress - 0.6) / 0.4

  return (
    <section
      ref={sectionRef}
      className="w-full bg-bone text-navy py-24 sm:py-32 px-6 sm:px-10 lg:px-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Right 7 Columns on Desktop -> Top on Mobile (Diagram) */}
        <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col items-center justify-center w-full">
          <div className="w-full max-w-[500px] aspect-square bg-navy/5 border border-navy/15 p-4 sm:p-8 flex items-center justify-center relative">
            {/* Architectural registration marks */}
            <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-navy/40" />
            <span className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-navy/40" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-navy/40" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-navy/40" />

            <svg
              viewBox="0 0 400 440"
              className="w-full h-full drop-shadow-none overflow-visible"
              role="img"
              aria-label="Cross-section diagram of a VÉRAN watch showing 6 assembled and separable mechanical layers"
            >
              {anatomyParts.map((part, index) => {
                const spacing = 48
                const baseOffset = (index - 2.5) * spacing
                const currentY = effectiveProgress * baseOffset
                const isActive = activeId === part.id
                const isAnyActive = activeId !== null
                const opacityVal = isAnyActive && !isActive ? 0.35 : 1
                const strokeColor = isActive ? '#A66F4F' : '#101B25'

                return (
                  <g
                    key={part.id}
                    transform={`translate(0, ${currentY})`}
                    style={{ opacity: opacityVal, transition: 'opacity 0.3s ease, stroke 0.3s ease' }}
                    onMouseEnter={() => setActiveId(part.id)}
                    onMouseLeave={() => setActiveId(null)}
                    className="cursor-pointer group"
                  >
                    {/* Layer geometries (Side view cross-section at y = 220 center) */}
                    {index === 0 && (
                      /* 01 Sapphire Crystal */
                      <g>
                        <path
                          d="M 120 180 Q 200 160 280 180 L 275 188 Q 200 170 125 188 Z"
                          fill="#101B25"
                          fillOpacity="0.08"
                          stroke={strokeColor}
                          strokeWidth="1"
                        />
                      </g>
                    )}

                    {index === 1 && (
                      /* 02 Case */
                      <g>
                        <rect
                          x="115"
                          y="185"
                          width="170"
                          height="20"
                          rx="2"
                          fill="#101B25"
                          fillOpacity="0.05"
                          stroke={strokeColor}
                          strokeWidth="1"
                        />
                        {/* Crown on right */}
                        <path
                          d="M 285 190 h 8 v 10 h -8 z"
                          fill="#101B25"
                          fillOpacity="0.1"
                          stroke={strokeColor}
                          strokeWidth="1"
                        />
                      </g>
                    )}

                    {index === 2 && (
                      /* 03 Hands */
                      <g>
                        <line x1="200" y1="195" x2="235" y2="185" stroke={strokeColor} strokeWidth="1.5" />
                        <line x1="200" y1="195" x2="175" y2="200" stroke={strokeColor} strokeWidth="1" />
                        <circle cx="200" cy="195" r="2.5" fill={strokeColor} />
                      </g>
                    )}

                    {index === 3 && (
                      /* 04 Dial */
                      <g>
                        <line x1="130" y1="195" x2="270" y2="195" stroke={strokeColor} strokeWidth="1.5" />
                        <circle cx="140" cy="195" r="1.5" fill={strokeColor} />
                        <circle cx="260" cy="195" r="1.5" fill={strokeColor} />
                      </g>
                    )}

                    {index === 4 && (
                      /* 05 Movement */
                      <g>
                        <rect
                          x="135"
                          y="188"
                          width="130"
                          height="24"
                          rx="1"
                          fill="#101B25"
                          fillOpacity="0.07"
                          stroke={strokeColor}
                          strokeWidth="1"
                        />
                        {/* Gear wheels */}
                        <circle cx="165" cy="200" r="7" fill="none" stroke={strokeColor} strokeWidth="1" strokeDasharray="2 2" />
                        <circle cx="200" cy="200" r="9" fill="none" stroke={strokeColor} strokeWidth="1" />
                        <circle cx="235" cy="200" r="6" fill="none" stroke={strokeColor} strokeWidth="1" strokeDasharray="2 2" />
                      </g>
                    )}

                    {index === 5 && (
                      /* 06 Caseback */
                      <g>
                        <rect
                          x="120"
                          y="190"
                          width="160"
                          height="14"
                          rx="1"
                          fill="#101B25"
                          fillOpacity="0.05"
                          stroke={strokeColor}
                          strokeWidth="1"
                        />
                        {/* Sapphire window */}
                        <line x1="160" y1="197" x2="240" y2="197" stroke={strokeColor} strokeWidth="1" strokeDasharray="3 2" />
                      </g>
                    )}
                  </g>
                )
              })}

              {/* Annotation pointer lines and numbers (fading in from progress 0.6) */}
              <g style={{ opacity: annotationOpacity, transition: 'opacity 0.3s ease' }}>
                {anatomyParts.map((part, index) => {
                  const spacing = 48
                  const baseOffset = (index - 2.5) * spacing
                  const currentY = effectiveProgress * baseOffset
                  const lineY = 195 + currentY

                  return (
                    <g key={`annotation-${part.id}`}>
                      {/* Pointer line from left to center */}
                      <line
                        x1="45"
                        y1={lineY}
                        x2="115"
                        y2={lineY}
                        stroke="#A66F4F"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                      />
                      {/* Connection dot */}
                      <circle cx="115" cy={lineY} r="2" fill="#A66F4F" />
                      {/* Numbering 01-06 in font-mono 12px navy */}
                      <text
                        x="32"
                        y={lineY + 4}
                        fill="#101B25"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '12px',
                          fontWeight: '500',
                        }}
                      >
                        {part.no}
                      </text>
                    </g>
                  )
                })}
              </g>
            </svg>
          </div>
        </div>

        {/* Left 5 Columns on Desktop -> Bottom on Mobile (Text & List) */}
        <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col items-start justify-center">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-navy/70">
              02 // ANATOMY OF TIME
            </span>
            <span className="w-8 h-px bg-navy/30" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-navy font-normal leading-[1.05] mb-6">
            EVERY SECOND HAS A STRUCTURE.
          </h2>

          <p className="font-sans text-sm sm:text-base text-navy/80 leading-relaxed mb-10 font-normal">
            A VÉRAN watch is assembled from hundreds of components. Scroll to separate six of its layers and see how a second is built.
          </p>

          <div className="w-full space-y-3">
            {anatomyParts.map((part) => {
              const isActive = activeId === part.id
              const isAnyActive = activeId !== null
              const opacityVal = isAnyActive && !isActive ? 'opacity-35' : 'opacity-100'

              return (
                <button
                  key={part.id}
                  type="button"
                  onMouseEnter={() => setActiveId(part.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(part.id)}
                  onBlur={() => setActiveId(null)}
                  onClick={() => setActiveId(activeId === part.id ? null : part.id)}
                  className={`w-full text-left p-4 border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-copper bg-bone shadow-xs ring-1 ring-copper/30'
                      : 'border-navy/15 hover:border-navy/40 bg-bone/60'
                  } ${opacityVal}`}
                >
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="font-mono text-xs text-navy/70 tracking-wider">{part.no}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-copper">{part.tag}</span>
                  </div>
                  <h3 className="font-serif text-xl text-navy mb-1">{part.name}</h3>
                  <p className="font-sans text-xs text-navy/80 leading-relaxed">{part.text}</p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
