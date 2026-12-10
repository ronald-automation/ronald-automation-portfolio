import { useEffect, useRef } from 'react'
import { hero } from '../data/portfolioData'

// Scattered dots that slowly pulse over the static dot-grid. Decorative only.
const pulseDots = [
  { x: 4, y: 14, duration: 19, delay: 3 },
  { x: 11, y: 62, duration: 23, delay: 11 },
  { x: 15, y: 91, duration: 26, delay: 15 },
  { x: 20, y: 34, duration: 18, delay: 6 },
  { x: 23, y: 68, duration: 17, delay: 9 },
  { x: 29, y: 8, duration: 21, delay: 1 },
  { x: 34, y: 22, duration: 17, delay: 7 },
  { x: 38, y: 78, duration: 24, delay: 13 },
  { x: 43, y: 46, duration: 20, delay: 4 },
  { x: 47, y: 82, duration: 21, delay: 1 },
  { x: 52, y: 18, duration: 16, delay: 10 },
  { x: 56, y: 56, duration: 25, delay: 14 },
  { x: 61, y: 90, duration: 22, delay: 5 },
  { x: 65, y: 30, duration: 19, delay: 2 },
  { x: 71, y: 58, duration: 22, delay: 5 },
  { x: 76, y: 12, duration: 18, delay: 12 },
  { x: 79, y: 88, duration: 20, delay: 12 },
  { x: 84, y: 40, duration: 23, delay: 7 },
  { x: 88, y: 70, duration: 17, delay: 15 },
  { x: 92, y: 24, duration: 24, delay: 2 },
  { x: 95, y: 58, duration: 16, delay: 8 },
  { x: 68, y: 79, duration: 18, delay: 6 },
]

export function HeroSection() {
  const gridLayerRef = useRef<HTMLDivElement>(null)

  // Shift the hero grid slower than the page as it scrolls past. Runs only on
  // scroll, one rAF per scroll burst, and not at all with reduced motion.
  useEffect(() => {
    const layer = gridLayerRef.current
    if (!layer) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const offset = Math.max(-70, Math.min(70, window.scrollY * 0.5))
      layer.style.transform = `translate3d(0, ${offset}px, 0)`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-ink/15 bg-canvas"
      aria-labelledby="hero-heading"
    >
      <div ref={gridLayerRef} className="dot-grid-layer" aria-hidden="true" />

      <div className="pulse-layer z-0" aria-hidden="true">
        {pulseDots.map((dot) => (
          <span
            key={`${dot.x}-${dot.y}`}
            className="pulse-dot"
            style={{
              left: `${dot.x}%`,
              top: `${dot.y}%`,
              animationDuration: `${dot.duration}s`,
              animationDelay: `-${dot.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="shell relative z-10 py-16 md:py-24 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-center lg:gap-14 min-[1680px]:grid-cols-[minmax(0,1fr)_460px]">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-2.5 w-2.5 shrink-0 bg-ember" aria-hidden="true" />
              <p className="mono-label text-ink/65">{hero.kicker}</p>
            </div>

            <h1
              id="hero-heading"
              className="max-w-3xl text-[2.05rem] font-extrabold leading-[1.14] tracking-[-0.02em] text-ink sm:text-[2.75rem] lg:text-[3.25rem]"
            >
              {hero.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-[1.7] text-ink/75 md:text-[17px]">
              {hero.subheadline}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={hero.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {hero.primaryCta.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={hero.secondaryCta.href} className="btn-secondary">
                {hero.secondaryCta.label}
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-3 border-t border-ink/20 pt-6">
              <span className="mono-label mr-1 text-ink/45">{hero.capabilityLabel}</span>
              {hero.capabilities.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center border border-ink bg-white px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-ink"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <aside className="hidden lg:block" aria-label="Example automation run">
            <div className="border border-ink bg-white shadow-offset-ember">
              <div className="flex items-center justify-between gap-3 border-b border-ink px-4 py-3 lg:px-5 lg:py-4">
                <span className="mono-label text-[10px] text-ink/70 lg:text-[11px]">
                  {hero.runLog.title}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.14em] text-ember lg:gap-2 lg:text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember lg:h-2 lg:w-2" aria-hidden="true" />
                  LIVE
                </span>
              </div>

              <ol className="divide-y divide-grid">
                {hero.runLog.steps.map((step) => (
                  <li key={step.number} className="flex items-start gap-3 px-4 py-3.5 lg:gap-4 lg:px-5 lg:py-[18px]">
                    <span className="mt-0.5 font-mono text-[10px] text-ink/40 lg:text-[11px]">
                      {step.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-bold leading-tight text-ink lg:text-[14px]">
                        {step.label}
                      </p>
                      <p className="mt-1 text-[12px] leading-snug text-ink/60 lg:text-[13px]">
                        {step.detail}
                      </p>
                    </div>
                    <span
                      className={`mt-0.5 border px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] lg:px-2 lg:py-1 lg:text-[10px] ${
                        step.mode === 'HUMAN'
                          ? 'border-ember bg-ember text-white'
                          : 'border-ink/25 bg-canvas text-ink/60'
                      }`}
                    >
                      {step.mode}
                    </span>
                  </li>
                ))}
              </ol>

              <p className="mono-label border-t border-ink bg-canvas px-4 py-3 text-[9px] text-ink/55 lg:px-5 lg:py-3.5 lg:text-[10px]">
                {hero.runLog.footer}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
