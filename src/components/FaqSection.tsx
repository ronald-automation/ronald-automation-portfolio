import { useState } from 'react'
import type { CSSProperties } from 'react'
import { faq } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { MarginLines } from './MarginLines'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const revealRef = useScrollReveal<HTMLDivElement>()

  return (
    <section
      id="faq"
      className="relative border-b border-grid bg-white"
      aria-labelledby="faq-heading"
    >
      <div ref={revealRef} className="shell relative py-16 md:py-24">
        <MarginLines />

        <p className="mono-label text-ink/45" data-reveal>
          {faq.eyebrow}
        </p>

        <h2
          id="faq-heading"
          className="mt-4 max-w-3xl text-[1.75rem] font-extrabold leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.4rem]"
          data-reveal
          style={{ '--reveal-delay': '60ms' } as CSSProperties}
        >
          {faq.heading}
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-12">
          <div className="border-t border-ink/20">
            {faq.items.map((item, index) => {
              const isOpen = openIndex === index
              const panelId = `faq-panel-${index}`
              const buttonId = `faq-button-${index}`

              return (
                <div
                  key={item.question}
                  data-reveal
                  style={{ '--reveal-delay': `${140 + index * 90}ms` } as CSSProperties}
                  className="border-b border-grid"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-start justify-between gap-6 py-5 text-left"
                    >
                      <span className="max-w-2xl text-[15px] font-bold leading-snug text-ink md:text-[16px]">
                        {item.question}
                      </span>
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[14px] leading-none ${
                          isOpen ? 'border-ember bg-ember text-white' : 'border-ink text-ink'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div id={panelId} role="region" aria-labelledby={buttonId} className="pb-6 pr-10">
                      <p className="max-w-2xl text-[14.5px] leading-[1.7] text-ink/70">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <aside
            aria-labelledby="faq-cta-heading"
            data-reveal
            style={{ '--reveal-delay': '280ms' } as CSSProperties}
            className="border border-ink bg-white shadow-offset-ember"
          >
            <div className="px-6 py-6">
              <h3
                id="faq-cta-heading"
                className="text-[18px] font-extrabold leading-snug tracking-[-0.01em] text-ink"
              >
                {faq.ctaCard.heading}
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.65] text-ink/70">{faq.ctaCard.body}</p>
              <a
                href={faq.ctaCard.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6 w-full py-3 text-[13px]"
              >
                {faq.ctaCard.ctaLabel}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
