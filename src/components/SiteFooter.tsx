import { contact, site } from '../data/portfolioData'

export function SiteFooter() {
  return (
    <footer id="contact" className="dot-grid border-t border-ink bg-canvas">
      <div className="shell py-14 md:py-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-xl">
            <p className="mono-label text-ink/45">{contact.eyebrow}</p>
            <h2 className="mt-3 text-[1.75rem] font-extrabold leading-tight tracking-[-0.015em] text-ink md:text-[2.1rem]">
              {contact.heading}
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-ink/70">{contact.body}</p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <a href={`mailto:${site.email}`} className="btn-primary">
              {contact.ctaLabel}
            </a>
            <p className="font-mono text-[11px] tracking-[0.06em] text-ink/55">
              {site.email} • {contact.note}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ink/20 pt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}</p>
          <p>Workflows • AI Agents • CRM Ops</p>
        </div>
      </div>
    </footer>
  )
}
