import { useMemo } from 'react'

function createSeededRandom(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return function () {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export default function FadeAwayText({
  text,
  seed = 7,
  start = 0.1,
  end = 0.85,
  spread = 0.12,
  className = '',
}) {
  const charElements = useMemo(() => {
    const rng = createSeededRandom(seed)
    const wordsArray = text.split(' ')
    return wordsArray.map((word, wIdx) => {
      const chars = word.split('').map((char, cIdx) => {
        const randVal = rng()
        const t = start + randVal * (end - start - spread)
        const timing = { t, w: spread }
        return { char, timing, key: cIdx }
      })
      return { word, chars, key: wIdx }
    })
  }, [text, seed, start, end, spread])

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-block">
        {charElements.map(({ chars, key: wIdx }) => (
          <span
            key={wIdx}
            className="inline-block whitespace-nowrap mr-[0.25em] last:mr-0"
          >
            {chars.map(({ char, timing, key: cIdx }) => (
              <span
                key={cIdx}
                className="fade-char inline-block"
                style={{
                  '--t': timing.t,
                  '--w': timing.w,
                }}
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </span>
    </span>
  )
}
