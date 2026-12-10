import type { CSSProperties } from 'react'
import { about } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { MarginLines } from './MarginLines'

export function AboutSection() {
  const revealRef = useScrollReveal<HTMLDivElement>()

  return (
    <section
      id="about"
      className="relative border-b border-grid bg-white"
      aria-labelledby="about-heading"
    >
      <div ref={revealRef} className="shell relative py-16 md:py-24">
        <MarginLines />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-start lg:gap-16">
          <div data-reveal>
            <div className="relative border border-ink bg-canvas shadow-offset-ember">
              <span
                className="absolute left-0 top-0 h-3 w-3 border-b border-r border-ink bg-ember"
                aria-hidden="true"
              />
              <img
                src={about.headshotSrc}
                alt="Ronald James Montebon"
                className="block aspect-[4/5] w-full object-cover"
                width={420}
                height={525}
                loading="lazy"
              />
              <p className="mono-label border-t border-ink bg-white px-4 py-3 text-[9px] text-ink/55">
                {about.monogram} / AI AUTOMATION SPECIALIST
              </p>
            </div>
          </div>

          <div data-reveal style={{ '--reveal-delay': '120ms' } as CSSProperties}>
            <p className="mono-label text-ink/45">{about.eyebrow}</p>
            <h2
              id="about-heading"
              className="mt-4 max-w-2xl text-[1.75rem] font-extrabold leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.4rem]"
            >
              {about.heading}
            </h2>
            <p className="mt-6 max-w-2xl border-l-2 border-ember pl-5 text-base leading-[1.75] text-ink/75">
              {about.body}
            </p>

            <p className="mono-label mt-10 text-ink/45">{about.stackLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {about.stack.map((tool) => (
                <li
                  key={tool}
                  className="inline-flex items-center border border-ink bg-white px-2.5 py-1.5 font-mono text-[11px] tracking-[0.04em] text-ink"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
