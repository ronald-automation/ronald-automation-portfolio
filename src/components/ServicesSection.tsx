import { services } from '../data/portfolioData'

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-grid bg-white"
      aria-labelledby="services-heading"
    >
      <div className="shell py-16 md:py-24">
        <p className="mono-label text-ink/45">{services.eyebrow}</p>

        <h2
          id="services-heading"
          className="mt-4 max-w-3xl text-[1.75rem] font-extrabold leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.4rem]"
        >
          {services.heading}
        </h2>

        <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink/70">{services.lead}</p>

        <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-4">
          {services.items.map((service) => (
            <article
              key={service.number}
              className="flex flex-col border border-ink bg-white transition-transform hover:-translate-y-0.5"
            >
              <header className="flex items-baseline gap-3 border-b border-grid px-5 py-5">
                <span className="font-mono text-[22px] font-semibold leading-none text-ember">
                  {service.number}
                </span>
                <span className="mono-label text-[10px] text-ink/40">/ SERVICE</span>
              </header>

              <div className="flex flex-1 flex-col px-5 py-5">
                <h3 className="text-[17px] font-bold leading-snug text-ink">{service.title}</h3>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-ink/70">{service.summary}</p>

                <ul className="mb-6 mt-5 flex flex-col gap-2 border-t border-grid pt-4">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] text-ink/80">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-ember" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={service.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary mt-auto w-full py-3 text-[13px]"
                >
                  {service.ctaLabel} →
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
