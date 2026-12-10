import { approach } from '../data/portfolioData'
import type { ApproachKey } from '../data/portfolioData'

const columnOrder: ApproachKey[] = ['manual', 'bot', 'engineered']

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="border-b border-grid bg-white"
      aria-labelledby="approach-heading"
    >
      <div className="shell py-16 md:py-24">
        <p className="mono-label text-ink/45">{approach.eyebrow}</p>

        <div className="mt-4 grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-16">
          <h2
            id="approach-heading"
            className="max-w-3xl text-[1.75rem] font-extrabold leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.4rem]"
          >
            {approach.heading}
          </h2>

          <p className="max-w-2xl text-base leading-[1.7] text-ink/70">{approach.lead}</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-4">
          {columnOrder.map((key) => {
            const column = approach.columns.find((item) => item.key === key)!
            return (
              <article
                key={column.key}
                className={`flex flex-col bg-white ${
                  column.recommended
                    ? 'border border-ink shadow-offset-ember'
                    : 'border border-grid'
                }`}
              >
                <header
                  className={`border-b px-5 py-5 ${
                    column.recommended ? 'border-ink/20 bg-canvas' : 'border-grid'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono-label text-[10px] text-ink/40">{column.number}</span>
                    {column.recommended && (
                      <span className="mono-label bg-ember px-2 py-1 text-[9px] text-white">
                        Recommended
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-[17px] font-bold leading-snug text-ink">{column.title}</h3>
                  <p className="mt-2 text-[13px] leading-snug text-ink/60">{column.summary}</p>
                </header>

                <dl className="divide-y divide-grid">
                  {approach.rows.map((row) => (
                    <div key={row.label} className="px-5 py-4">
                      <dt className="mono-label text-[9px] text-ink/40">{row.label}</dt>
                      <dd className="mt-1.5 text-[13.5px] leading-[1.6] text-ink/80">
                        {row.values[column.key]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
