import type { Project } from '../data/portfolioData'
import { TierBadge } from './TierBadge'

interface ProjectCardProps {
  project: Project
  onOpen: () => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const visibleStack = project.stack.slice(0, 4)
  const extraStack = project.stack.length - visibleStack.length

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group flex h-full w-full flex-col border border-ink bg-white p-5 text-left shadow-offset-ember transition-transform duration-150 hover:-translate-y-1 sm:p-6"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="mono-label text-[10px] text-ink/45">System {project.number}</span>
        <TierBadge tier={project.tier} />
      </span>

      <span className="mt-4 block text-[19px] font-bold leading-snug text-ink">{project.name}</span>
      {project.demo && (
        <span className="mono-label mt-1.5 block text-[9px] text-ink/40">{project.demo}</span>
      )}

      <span className="mt-4 flex flex-wrap gap-1.5">
        {visibleStack.map((tool) => (
          <span
            key={tool}
            className="border border-grid px-2 py-1 font-mono text-[10px] leading-none text-ink/65"
          >
            {tool}
          </span>
        ))}
        {extraStack > 0 && (
          <span className="px-1 py-1 font-mono text-[10px] leading-none text-ink/45">
            +{extraStack}
          </span>
        )}
      </span>

      <span className="mt-4 block text-sm leading-[1.65] text-ink/70">{project.summary}</span>

      <span className="mt-5 block border-l-[3px] border-ember bg-canvas px-3.5 py-3">
        <span className="mono-label block text-[9px] text-ink/40">Modeled benchmark</span>
        <span className="mt-1.5 block text-[13px] font-medium leading-snug text-ink">
          {project.benchmark}
        </span>
      </span>

      <span className="mt-6 flex items-center justify-between gap-3 border-t border-grid pt-4 text-sm font-semibold text-ink transition-colors group-hover:text-ember">
        View Architecture &amp; Workflows <span aria-hidden="true">→</span>
      </span>
    </button>
  )
}
