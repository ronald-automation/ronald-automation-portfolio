import { process } from '../data/portfolioData'
import { DotGridLayer } from './DotGridLayer'

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-b border-grid bg-canvas"
      aria-labelledby="process-heading"
    >
      <DotGridLayer />

      <div className="shell relative z-10 py-16 md:py-24">
        {/* White plate keeps the header text off the moving dots. Same 1px ink
            border and white fill as the service cards. */}
        <div className="max-w-3xl border border-ink bg-white p-5 shadow-offset-ember sm:p-7">
          <p className="mono-label text-ink/45">{process.eyebrow}</p>

          <h2
            id="process-heading"
            className="mt-4 text-[1.75rem] font-extrabold leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.4rem]"
          >
            {process.heading}
          </h2>

          <p className="mt-5 text-base leading-[1.7] text-ink/70">{process.lead}</p>
        </div>

        <ol className="mt-10 grid gap-3 md:grid-cols-5 md:gap-3">
          {process.steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col border border-ink bg-white shadow-offset-ember"
            >
              {/* The number box from before, now the card header. */}
              <div className="flex items-center gap-3 border-b border-grid px-4 py-3 md:px-3.5">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink bg-white font-mono text-[12px] font-semibold text-ink"
                  aria-hidden="true"
                >
                  {step.number}
                </span>
                <span className="mono-label text-[10px] text-ink/40">/ STEP</span>
              </div>

              <div className="flex flex-1 flex-col px-4 py-4 md:px-3.5">
                <h3 className="text-[15px] font-bold leading-snug text-ink">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-ink/70">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
