import { useEffect, useState } from 'react'
import { navItems, site } from '../data/portfolioData'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState<string | null>(null)

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-white/95 backdrop-blur">
      <div className="shell flex h-16 items-center justify-between gap-4 md:h-20 md:gap-6">
        <a href="#hero" className="flex min-w-0 items-center gap-3" aria-label={`${site.name} — home`}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink bg-ink font-mono text-[11px] font-semibold tracking-[0.1em] text-white shadow-offset-ember">
            {site.monogram}
          </span>
          <span className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
            <span className="truncate text-[15px] font-bold leading-tight text-ink">{site.name}</span>
            <span className="hidden h-3 w-px bg-grid sm:block" aria-hidden="true" />
            <span className="mono-label truncate text-[10px] text-ink/60">{site.role}</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeHref === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-ink' : 'text-ink/65 hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3 -bottom-[1px] h-[3px] ${
                    isActive ? 'bg-ember' : 'bg-transparent'
                  }`}
                  aria-hidden="true"
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.bookingHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden px-5 py-3 text-[13px] md:inline-flex"
          >
            Book a Discovery Call
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center border border-ink bg-white lg:hidden"
          >
            <span className="relative block h-3 w-4" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-4 bg-ink transition-transform ${
                  isMenuOpen ? 'translate-y-[5.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[5px] h-[1.5px] w-4 bg-ink transition-opacity ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[10px] h-[1.5px] w-4 bg-ink transition-transform ${
                  isMenuOpen ? '-translate-y-[4.5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div id="mobile-nav" className="border-t border-ink bg-white lg:hidden">
          <nav aria-label="Mobile" className="shell flex flex-col py-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveHref(item.href)
                  setIsMenuOpen(false)
                }}
                className="border-b border-grid py-3 text-sm font-semibold text-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="btn-primary mt-4 w-full"
            >
              Book a Discovery Call
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
