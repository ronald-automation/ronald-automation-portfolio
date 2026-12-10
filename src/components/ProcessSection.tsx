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
        <p className="mono-label text-ink/45">{process.eyebrow}</p>

        <h2
          id="process-heading"
          className="mt-4 max-w-3xl text-[1.75rem] font-extrabold leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.4rem]"
        >
          {process.heading}
        </h2>

        <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink/70">{process.lead}</p>

        <ol className="mt-12 grid gap-0 md:grid-cols-5">
          {process.steps.map((step, index) => (
            <li key={step.number} className="relative flex gap-4 md:block">
              <div className="flex flex-col items-center md:w-full md:flex-row" aria-hidden="true">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink bg-white font-mono text-[12px] font-semibold text-ink md:shadow-offset-ember">
                  {step.number}
                </span>
                {index < process.steps.length - 1 && (
                  <span className="w-px flex-1 bg-ink/25 md:ml-3 md:h-px md:w-auto md:flex-1 md:bg-ink/20" />
                )}
              </div>

              <div className="pb-8 md:pb-0 md:pr-4 md:pt-5">
                <h3 className="text-[15px] font-bold leading-snug text-ink">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-ink/65">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
