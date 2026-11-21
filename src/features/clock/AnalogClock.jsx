import { useState, useEffect, useMemo, useRef, useSyncExternalStore } from 'react'

function subscribeReducedMotion(callback) {
  if (typeof window === 'undefined') return () => {}
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  mediaQuery.addEventListener('change', callback)
  return () => mediaQuery.removeEventListener('change', callback)
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getReducedMotionServerSnapshot() {
  return false
}

export default function AnalogClock({ className = '' }) {
  const [time, setTime] = useState(() => new Date())
  const [secondDegree, setSecondDegree] = useState(() => new Date().getSeconds() * 6)
  const prevDegreeRef = useRef(null)

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  )

  // Visitor timezone and time formatting
  const timeZone = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
    } catch {
      return 'UTC'
    }
  }, [])

  const formattedUtcOffset = useMemo(() => {
    const offsetMin = -time.getTimezoneOffset()
    const sign = offsetMin >= 0 ? '+' : '-'
    const hrs = String(Math.floor(Math.abs(offsetMin) / 60)).padStart(2, '0')
    const mins = String(Math.abs(offsetMin) % 60).padStart(2, '0')
    return `UTC${sign}${hrs}:${mins}`
  }, [time])

  const digitalTime = useMemo(() => {
    return time.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }, [time])

  // Live timer synchronized to exact second boundaries
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now)

      // Calculate monotonically increasing rotation for crisp mechanical ticking
      const targetDegreeMod = now.getSeconds() * 6
      if (prevDegreeRef.current === null) {
        prevDegreeRef.current = targetDegreeMod
      }
      const currentPrev = prevDegreeRef.current
      let nextDegree = currentPrev + (targetDegreeMod - (currentPrev % 360))
      if (nextDegree < currentPrev) {
        nextDegree += 360
      }
      prevDegreeRef.current = nextDegree
      setSecondDegree(nextDegree)
    }

    const now = new Date()
    const msUntilNextSecond = 1000 - now.getMilliseconds()
    let intervalId

    const timeoutId = setTimeout(() => {
      updateTime()
      intervalId = setInterval(updateTime, 1000)
    }, msUntilNextSecond)

    return () => {
      clearTimeout(timeoutId)
      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [])

  // Calculate hand angles
  const minutes = time.getMinutes()
  const seconds = time.getSeconds()
  const hours = time.getHours()

  const minuteAngle = (minutes + seconds / 60) * 6
  const hourAngle = ((hours % 12) + minutes / 60 + seconds / 3600) * 30

  // 60 Dial tick marks
  const ticks = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => {
      const isHour = i % 5 === 0
      const isCardinal = i % 15 === 0
      const is12 = i === 0
      return {
        index: i,
        angle: i * 6,
        isHour,
        isCardinal,
        is12,
      }
    })
  }, [])

  return (
    <div className={`relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] flex flex-col items-center select-none ${className}`}>
      {/* Top Technical Telemetry */}
      <div className="w-full flex items-center justify-between mb-3 px-1">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-charcoal/70 border border-silver/20">
          <span
            className={`w-1.5 h-1.5 rounded-full bg-copper ${
              prefersReducedMotion ? '' : 'animate-pulse'
            }`}
          />
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-bone font-medium">
            LIVE
          </span>
        </div>

        <div className="flex items-center gap-2 text-silver font-mono text-[11px] tracking-[0.12em] uppercase">
        <span className="text-silver">{timeZone.replace('_', ' ')}</span>
        <span className="text-silver/80">•</span>
        <span className="text-bone">{formattedUtcOffset}</span>
        </div>
      </div>

      {/* Clock Instrument Housing */}
      <div className="relative w-full aspect-square p-3 sm:p-4 border border-silver/20 bg-charcoal/40 backdrop-blur-xs flex items-center justify-center overflow-hidden">
        {/* Architectural registration marks at the 4 corners */}
        <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-silver/40" />
        <span className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-silver/40" />
        <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-silver/40" />
        <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-silver/40" />

        {/* SVG Dial */}
        <svg
          viewBox="0 0 400 400"
          className="relative z-10 w-full h-full drop-shadow-none"
          role="img"
          aria-label={`Analog clock showing current time ${digitalTime} in ${timeZone}`}
        >
          {/* Dial Base & Concentric Case Rings */}
          <circle
            cx="200"
            cy="200"
            r="194"
            fill="#101B25"
            stroke="#526777"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <circle
            cx="200"
            cy="200"
            r="185"
            fill="#16222C"
            stroke="#202426"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="174"
            fill="#121D27"
            stroke="#AEB7BA"
            strokeWidth="1"
            strokeOpacity="0.25"
          />

          {/* Chapter Ring Tracks */}
          <circle
            cx="200"
            cy="200"
            r="156"
            fill="none"
            stroke="#AEB7BA"
            strokeWidth="1"
            strokeOpacity="0.2"
          />
          <circle
            cx="200"
            cy="200"
            r="115"
            fill="none"
            stroke="#526777"
            strokeWidth="1"
            strokeOpacity="0.3"
          />
          <circle
            cx="200"
            cy="200"
            r="75"
            fill="none"
            stroke="#526777"
            strokeWidth="0.75"
            strokeOpacity="0.25"
            strokeDasharray="2 4"
          />

          {/* Subtle Sector Crosshair Lines */}
          <line
            x1="90"
            y1="200"
            x2="160"
            y2="200"
            stroke="#526777"
            strokeWidth="0.75"
            strokeOpacity="0.35"
          />
          <line
            x1="240"
            y1="200"
            x2="310"
            y2="200"
            stroke="#526777"
            strokeWidth="0.75"
            strokeOpacity="0.35"
          />
          <line
            x1="200"
            y1="90"
            x2="200"
            y2="160"
            stroke="#526777"
            strokeWidth="0.75"
            strokeOpacity="0.35"
          />
          <line
            x1="200"
            y1="240"
            x2="200"
            y2="310"
            stroke="#526777"
            strokeWidth="0.75"
            strokeOpacity="0.35"
          />

          {/* 60 Tick Marks */}
          <g>
            {ticks.map(({ index, angle, isHour, isCardinal, is12 }) => {
              if (is12) {
                // Double baton at 12 o'clock (Haute Horlogerie signature)
                return (
                  <g key={index} transform={`rotate(${angle} 200 200)`}>
                    <line
                      x1="197"
                      y1="28"
                      x2="197"
                      y2="44"
                      stroke="#EAE7DF"
                      strokeWidth="2"
                      strokeLinecap="square"
                    />
                    <line
                      x1="203"
                      y1="28"
                      x2="203"
                      y2="44"
                      stroke="#EAE7DF"
                      strokeWidth="2"
                      strokeLinecap="square"
                    />
                  </g>
                )
              }
              if (isCardinal) {
                // 3, 6, 9 o'clock
                return (
                  <line
                    key={index}
                    x1="200"
                    y1="28"
                    x2="200"
                    y2="44"
                    stroke="#EAE7DF"
                    strokeWidth="2.5"
                    strokeLinecap="square"
                    transform={`rotate(${angle} 200 200)`}
                  />
                )
              }
              if (isHour) {
                // 1, 2, 4, 5, 7, 8, 10, 11
                return (
                  <line
                    key={index}
                    x1="200"
                    y1="30"
                    x2="200"
                    y2="44"
                    stroke="#AEB7BA"
                    strokeWidth="1.75"
                    strokeLinecap="square"
                    transform={`rotate(${angle} 200 200)`}
                  />
                )
              }
              // Minute tick
              return (
                <line
                  key={index}
                  x1="200"
                  y1="36"
                  x2="200"
                  y2="44"
                  stroke="#526777"
                  strokeWidth="1"
                  strokeOpacity="0.7"
                  transform={`rotate(${angle} 200 200)`}
                />
              )
            })}
          </g>

          {/* Horological Typography on Dial Face */}
          <text
            x="200"
            y="144"
            textAnchor="middle"
            fill="#EAE7DF"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '17px',
              letterSpacing: '0.16em',
            }}
          >
            VÉRAN
          </text>
          <text
            x="200"
            y="156"
            textAnchor="middle"
            fill="#AEB7BA"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '6.5px',
              letterSpacing: '0.24em',
            }}
          >
            GENÈVE
          </text>

          <text
            x="200"
            y="262"
            textAnchor="middle"
            fill="#EAE7DF"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '8px',
              letterSpacing: '0.2em',
            }}
          >
            CHRONOMÈTRE
          </text>
          <text
            x="200"
            y="273"
            textAnchor="middle"
            fill="#AEB7BA"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '7px',
              letterSpacing: '0.16em',
            }}
          >
            OFFICIALLY CERTIFIED
          </text>
          <text
            x="200"
            y="346"
            textAnchor="middle"
            fill="#AEB7BA"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '6.5px',
              letterSpacing: '0.2em',
            }}
          >
            SWISS MADE
          </text>

          {/* Hour Hand (Faceted Baton) */}
          <g
            style={{
              transform: `rotate(calc(${hourAngle}deg + var(--scroll-progress, 0) * 30deg))`,
              transformOrigin: '200px 200px',
              transition: 'none',
            }}
          >
            <polygon
              points="196.5,200 197.5,124 200,114 202.5,124 203.5,200 202,220 198,220"
              fill="#EAE7DF"
              stroke="#101B25"
              strokeWidth="0.5"
            />
            <line
              x1="200"
              y1="116"
              x2="200"
              y2="218"
              stroke="#AEB7BA"
              strokeWidth="0.75"
            />
          </g>

          {/* Minute Hand (Slender Faceted Baton) */}
          <g
            style={{
              transform: `rotate(calc(${minuteAngle}deg + var(--scroll-progress, 0) * 360deg))`,
              transformOrigin: '200px 200px',
              transition: 'none',
            }}
          >
            <polygon
              points="197.5,200 198.5,84 200,72 201.5,84 202.5,200 201.5,224 198.5,224"
              fill="#EAE7DF"
              stroke="#101B25"
              strokeWidth="0.5"
            />
            <line
              x1="200"
              y1="74"
              x2="200"
              y2="222"
              stroke="#AEB7BA"
              strokeWidth="0.5"
            />
          </g>

          {/* Second Hand (Needle with Dead-Beat Mechanical Ticking) */}
          <g
            style={{
              transform: `rotate(calc(${secondDegree}deg + var(--scroll-progress, 0) * 180deg))`,
              transformOrigin: '200px 200px',
              transition: prefersReducedMotion
                ? 'none'
                : 'transform 0.14s cubic-bezier(0.2, 1.25, 0.4, 1)',
            }}
          >
            {/* Needle shaft in copper */}
            <line
              x1="200"
              y1="44"
              x2="200"
              y2="242"
              stroke="#A66F4F"
              strokeWidth="1.25"
            />
            {/* Counterweight circular balance */}
            <circle
              cx="200"
              cy="228"
              r="4.5"
              fill="#121D27"
              stroke="#A66F4F"
              strokeWidth="1.2"
            />
          </g>

          {/* Center Pinion / Boss */}
          <circle
            cx="200"
            cy="200"
            r="7.5"
            fill="#202426"
            stroke="#526777"
            strokeWidth="1"
          />
          <circle cx="200" cy="200" r="4" fill="#A66F4F" />
          <circle cx="200" cy="200" r="1.5" fill="#101B25" />
        </svg>
      </div>

      {/* Bottom Technical Readout */}
      <div className="w-full mt-3 flex items-center justify-between px-1 text-silver font-mono text-[11px] tracking-[0.12em]">
        <div className="flex items-center gap-2">
          <span className="text-silver uppercase text-[10px]">TIME</span>
          <span className="tabular-nums text-bone text-xs">{digitalTime}</span>
        </div>
        <span className="text-silver text-[10px] uppercase tracking-[0.15em]">
          CAL. VRN-01 • 4HZ
        </span>
      </div>
    </div>
  )
}
