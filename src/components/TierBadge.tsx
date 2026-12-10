import type { ProjectTier } from '../data/portfolioData'

const tierStyles: Record<ProjectTier, string> = {
  Low: 'border-grid bg-white text-ink/60',
  Medium: 'border-ink/30 bg-white text-ink/75',
  'Medium-High': 'border-ink bg-canvas text-ink',
  High: 'border-ember bg-white text-ember',
  Highest: 'border-ember bg-ember text-white',
}

export function TierBadge({ tier, className = '' }: { tier: ProjectTier; className?: string }) {
  return (
    <span
      className={`mono-label inline-flex items-center whitespace-nowrap border px-2 py-1 text-[9px] ${tierStyles[tier]} ${className}`}
    >
      Tier / {tier}
    </span>
  )
}
