import { about } from '../data/portfolioData'

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-grid bg-white"
      aria-labelledby="about-heading"
    >
      <div className="shell py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start lg:gap-16">
          <div>
            <div className="relative border border-ink bg-canvas shadow-offset-ember">
              <span
                className="absolute left-0 top-0 h-3 w-3 border-b border-r border-ink bg-ember"
                aria-hidden="true"
              />
              {/* Photo slot: drop the headshot at public/images/headshot.webp, then uncomment. */}
              {/* <img
                src={about.headshotSrc}
                alt="Ronald James Montebon"
                className="block h-full w-full object-cover"
                width={320}
                height={400}
                loading="lazy"
              /> */}
              <div className="flex aspect-[4/5] items-center justify-center">
                <span className="font-mono text-[54px] font-semibold tracking-[0.08em] text-ink">
                  {about.monogram}
                </span>
              </div>
              <p className="mono-label border-t border-ink bg-white px-4 py-3 text-[9px] text-ink/55">
                {about.monogram} / AI AUTOMATION SPECIALIST
              </p>
            </div>

            <p className="mono-label mt-8 text-ink/45">{about.stackLabel}</p>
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

          <div>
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
          </div>
        </div>
      </div>
    </section>
  )
}
