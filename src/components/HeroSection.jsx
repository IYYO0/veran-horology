import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AnalogClock from '../features/clock/AnalogClock'
import FadeAwayText from './FadeAwayText'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const wrapperRef = useRef(null)
  const heroRef = useRef(null)
  const topControlsRef = useRef(null)
  const bottomControlsRef = useRef(null)
  const [currentHour] = useState(() => new Date().getHours())
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMotionChange = (e) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handleMotionChange)

    if (mediaQuery.matches) return

    const ctx = gsap.context(() => {
      gsap.set(wrapperRef.current, { '--p': 0 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })

      tl.to(
        wrapperRef.current,
        {
          '--p': 1,
          ease: 'none',
          duration: 1,
        },
        0
      )
        .to(
          heroRef.current,
          {
            backgroundColor: '#202426',
            '--scroll-progress': 1,
            ease: 'none',
            duration: 1,
          },
          0
        )
        .fromTo(
          [topControlsRef.current, bottomControlsRef.current],
          { opacity: 1 },
          {
            opacity: 0,
            ease: 'power1.in',
            duration: 0.15,
          },
          0.7
        )
    }, wrapperRef)

    return () => {
      ctx.revert()
      mediaQuery.removeEventListener('change', handleMotionChange)
    }
  }, [prefersReducedMotion])

  return (
    <div
      ref={wrapperRef}
      className={prefersReducedMotion ? 'relative w-full' : 'relative w-full h-[200vh]'}
    >
      <section
        ref={heroRef}
        className={
          prefersReducedMotion
            ? 'relative w-full min-h-[calc(100vh-6rem)] pt-8 pb-12'
            : 'sticky top-0 h-dvh max-h-screen w-full pt-8 pb-12 overflow-hidden transition-colors duration-100'
        }
      >
        {/* Giant Hour Number in Background behind clock and left area */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
          <span
            className="font-serif text-[24rem] sm:text-[34rem] lg:text-[46rem] text-bone select-none"
            style={{
              opacity: 'calc(var(--scroll-progress, 0) * 0.14)',
              lineHeight: 0.8,
            }}
          >
            {String(currentHour).padStart(2, '0')}
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full h-full flex flex-col justify-between relative z-10">
          {/* 12-Column Asymmetrical Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-16 items-center my-auto py-6 sm:py-10">
            {/* Mobile: Order 2 | Desktop: Order 1 (7 columns) - Editorial Text Column */}
            <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start justify-center w-full">
              {/* Technical Section Eyebrow */}
              <div ref={topControlsRef} className="w-full">
                <div className="flex items-center gap-3 mb-6 sm:mb-8">
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-silver">
                    01 // THE FIRST SECOND
                  </span>
                  <span className="w-8 h-px bg-silver/30" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                    ATELIER GENÈVE
                  </span>
                </div>
              </div>

              {/* Section Headline with FadeAwayText */}
              <FadeAwayText
                text="BEYOND TIME."
                seed={7}
                start={0.1}
                end={0.85}
                spread={0.12}
                className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.5rem] tracking-tight text-bone font-normal leading-[0.92] mb-8 block"
              />

              {/* Section Subtitle with FadeAwayText */}
              <FadeAwayText
                text="Time does not wait. Craftsmanship does. Handcrafted mechanical movements engineered to outlast the ephemeral, forged at the boundary of micromechanics and industrial architecture."
                seed={21}
                start={0.2}
                end={0.85}
                spread={0.12}
                className="font-sans text-base sm:text-lg text-silver max-w-xl leading-relaxed mb-10 font-normal block"
              />

              {/* Dual CTAs */}
              <div ref={bottomControlsRef} className="w-full">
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
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                SCROLL TO EXPLORE
              </span>
              <div className="w-8 h-px bg-silver/30" />
              <span className="font-mono text-[11px] text-silver tracking-[0.1em]">
                01 / 09
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
