import { useState } from 'react'
import { projectFilters, projects } from '../data/portfolioData'
import { ProjectCard } from './ProjectCard'
import { ProjectDrawer } from './ProjectDrawer'
import { DotGridLayer } from './DotGridLayer'

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<string>('All')
  const [openProjectId, setOpenProjectId] = useState<string | null>(null)

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.filters.includes(activeFilter))

  const openProject = projects.find((project) => project.id === openProjectId) ?? null

  const filterLabel = (filter: string) => (filter === 'All' ? `All (${projects.length})` : filter)

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-grid bg-canvas"
      aria-labelledby="projects-heading"
    >
      <DotGridLayer />

      <div className="shell relative z-10 py-16 md:py-24">
        {/* White plate keeps the header text off the moving dots. Same 1px ink
            border and white fill as the project cards. */}
        <div className="max-w-3xl border border-ink bg-white p-5 shadow-offset-ember sm:p-7">
          <p className="mono-label text-ink/45">04 / Systems</p>

          <h2
            id="projects-heading"
            className="mt-4 text-[1.75rem] font-extrabold leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.4rem]"
          >
            Production-Style Automation Systems
          </h2>

          <p className="mt-5 text-base leading-[1.7] text-ink/70">
            Six builds, from a single-page FAQ agent to a guarded twelve-scenario order system —
            each one built to scale with you as volume and complexity grow. Open a card to inspect
            the architecture, the guardrails and the modeled scope.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter systems">
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`border px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                  isActive
                    ? 'border-ember bg-ember text-white'
                    : 'border-ink bg-white text-ink/70 hover:bg-white hover:text-ink'
                }`}
              >
                {filterLabel(filter)}
              </button>
            )
          })}
        </div>

        <p
          className="mono-label mt-5 inline-flex w-fit border border-ink bg-white px-2.5 py-1.5 text-[9px] text-ink/45 shadow-offset-ember"
          aria-live="polite"
        >
          Showing {filteredProjects.length} of {projects.length} systems
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={() => setOpenProjectId(project.id)}
            />
          ))}
        </div>
      </div>

      {openProject && (
        <ProjectDrawer
          key={openProject.id}
          project={openProject}
          onClose={() => setOpenProjectId(null)}
        />
      )}
    </section>
  )
}
