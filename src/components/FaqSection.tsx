import { useState } from 'react'
import { faq } from '../data/portfolioData'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="border-b border-grid bg-white"
      aria-labelledby="faq-heading"
    >
      <div className="shell py-16 md:py-24">
        <p className="mono-label text-ink/45">{faq.eyebrow}</p>

        <h2
          id="faq-heading"
          className="mt-4 max-w-3xl text-[1.75rem] font-extrabold leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.4rem]"
        >
          {faq.heading}
        </h2>

        <div className="mt-10 max-w-3xl border-t border-ink/20">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`

            return (
              <div key={item.question} className="border-b border-grid">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-[15px] font-bold leading-snug text-ink md:text-[16px]">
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
                    <p className="text-[14.5px] leading-[1.7] text-ink/70">{item.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
