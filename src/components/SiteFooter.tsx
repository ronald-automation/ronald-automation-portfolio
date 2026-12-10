import { contact, site } from '../data/portfolioData'

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="shell py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div className="max-w-2xl">
            <p className="mono-label text-white/50">{contact.eyebrow}</p>
            <h2 className="mt-4 text-[1.8rem] font-extrabold leading-[1.18] tracking-[-0.015em] text-white md:text-[2.5rem]">
              {contact.heading}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-white/70">{contact.body}</p>
          </div>

          <div className="flex flex-col items-start gap-4">
            <a
              href={contact.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border-ember bg-ember px-7 py-4 text-sm font-semibold text-white shadow-[4px_4px_0_0_#FFFFFF] transition hover:-translate-y-0.5 hover:bg-[#C24717] active:translate-y-0"
            >
              {contact.ctaLabel}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="font-mono text-[11px] tracking-[0.04em] text-white/60 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              {contact.email}
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6">
          <p className="mono-label text-[9px] text-white/40">DIRECT PROFILES</p>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {contact.profiles.map((profile) => (
              <li key={profile.label}>
                <a
                  href={profile.href}
                  target={profile.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={profile.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:border-ember hover:bg-ember"
                >
                  {profile.label}
                  <span aria-hidden="true">↗</span>
                  {!profile.href.startsWith('mailto:') && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}</p>
          <p>Workflows • AI Agents • CRM Ops</p>
        </div>
      </div>
    </footer>
  )
}
