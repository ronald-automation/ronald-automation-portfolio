import { useEffect, useRef, useState } from 'react'
import { benchmarkDisclaimer } from '../data/portfolioData'
import type { Project } from '../data/portfolioData'
import { TierBadge } from './TierBadge'
import { WorkflowDiagram } from './WorkflowDiagram'

interface ProjectDrawerProps {
  project: Project
  onClose: () => void
}

type Tab = { id: string; name: string; summary: string }

const sectionHeading =
  'mono-label flex items-center gap-2 text-[10px] text-ink/45 before:h-2 before:w-2 before:bg-ember'

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const [activeTabId, setActiveTabId] = useState('overview')
  const [isZoomed, setIsZoomed] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const isZoomedRef = useRef(false)

  useEffect(() => {
    isZoomedRef.current = isZoomed
  }, [isZoomed])

  const tabs: Tab[] = [
    { id: 'overview', name: 'System Overview', summary: project.summary },
    ...project.workflows.map((workflow) => ({
      id: workflow.id,
      name: workflow.name,
      summary: workflow.summary,
    })),
  ]
  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0]
  const activeSteps =
    activeTabId === 'overview'
      ? project.overview
      : (project.workflows.find((workflow) => workflow.id === activeTabId)?.steps ??
        project.overview)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        if (isZoomedRef.current) {
          setIsZoomed(false)
        } else {
          onClose()
        }
        return
      }

      if (isZoomedRef.current) return

      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  const moveTab = (direction: 1 | -1) => {
    const index = tabs.findIndex((tab) => tab.id === activeTabId)
    const next = tabs[(index + direction + tabs.length) % tabs.length]
    setActiveTabId(next.id)
    panelRef.current?.querySelector<HTMLElement>(`#tab-${project.id}-${next.id}`)?.focus()
  }

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-${project.id}-title`}
        className="drawer-enter absolute inset-y-0 right-0 flex w-full max-w-[1100px] flex-col border-l border-ink bg-white"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-ink px-5 py-5 md:px-8 md:py-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mono-label text-[10px] text-ink/45">
                System {project.number} / 06
              </span>
              <TierBadge tier={project.tier} />
            </div>
            <h2
              id={`project-${project.id}-title`}
              className="mt-2.5 text-xl font-extrabold leading-tight tracking-[-0.01em] text-ink md:text-2xl"
            >
              {project.name}
            </h2>
            {project.demo && <p className="mono-label mt-1.5 text-[9px] text-ink/45">{project.demo}</p>}
            <p className="mono-label mt-2 text-[9px] normal-case tracking-[0.04em] text-ink/50">
              {project.tierNote}
            </p>
          </div>

          <div className="flex shrink-0 items-start gap-2">
            <a
              href="/Automation_Portfolio.pdf"
              download
              className="btn-secondary hidden px-4 py-2.5 text-[12px] sm:inline-flex"
            >
              Download Full Case Study PDF
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink bg-white text-ink transition-colors hover:bg-canvas"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                ×
              </span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="border-b border-grid px-5 py-4 md:px-8">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tool) => (
                <span
                  key={tool}
                  className="border border-grid px-2 py-1 font-mono text-[10px] leading-none text-ink/70"
                >
                  {tool}
                </span>
              ))}
            </div>
            <a
              href="/Automation_Portfolio.pdf"
              download
              className="btn-secondary mt-3 w-full px-4 py-2.5 text-[12px] sm:hidden"
            >
              Download Full Case Study PDF
            </a>
          </div>

          <div
            role="tablist"
            aria-label={`${project.name} workflows`}
            className="no-scrollbar sticky top-0 z-10 flex gap-1 overflow-x-auto border-b border-grid bg-white px-3 md:px-6"
          >
            {tabs.map((tab) => {
              const isActive = tab.id === activeTabId
              return (
                <button
                  key={tab.id}
                  id={`tab-${project.id}-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`panel-${project.id}-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTabId(tab.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowRight') {
                      event.preventDefault()
                      moveTab(1)
                    }
                    if (event.key === 'ArrowLeft') {
                      event.preventDefault()
                      moveTab(-1)
                    }
                  }}
                  className={`relative whitespace-nowrap px-3 py-3.5 text-[12.5px] font-semibold transition-colors ${
                    isActive ? 'text-ink' : 'text-ink/50 hover:text-ink'
                  }`}
                >
                  {tab.name}
                  <span
                    className={`absolute inset-x-2 bottom-0 h-[3px] ${
                      isActive ? 'bg-ember' : 'bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>

          <div className="px-5 py-7 md:px-8 md:py-9">
            <section
              role="tabpanel"
              id={`panel-${project.id}-${activeTab.id}`}
              aria-labelledby={`tab-${project.id}-${activeTab.id}`}
              className="border border-ink bg-canvas p-4 md:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-[15px] font-bold text-ink">{activeTab.name}</h3>
                  <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-ink/65">
                    {activeTab.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsZoomed(true)}
                  className="mono-label inline-flex shrink-0 items-center gap-1.5 border border-ink bg-white px-2.5 py-2 text-[9px] text-ink transition-colors hover:bg-white/60"
                >
                  Click to zoom ↗
                </button>
              </div>

              <div className="mt-5 bg-white p-3 md:p-5">
                <WorkflowDiagram steps={activeSteps} />
              </div>

              <p className="mono-label mt-3 text-[8.5px] text-ink/40">
                Schematic view. Final diagram asset sits in the PDF case study.
              </p>
            </section>

            <section className="mt-9" aria-labelledby={`problem-${project.id}`}>
              <h3 id={`problem-${project.id}`} className={sectionHeading}>
                The Operational Problem
              </h3>
              <p className="mt-3 max-w-3xl text-[14.5px] leading-[1.75] text-ink/75">
                {project.problem}
              </p>
            </section>

            <section className="mt-8" aria-labelledby={`how-${project.id}`}>
              <h3 id={`how-${project.id}`} className={sectionHeading}>
                How It Works (Step-by-Step)
              </h3>
              <ol className="mt-4 divide-y divide-grid border-y border-grid">
                {project.howItWorks.map((step, index) => (
                  <li key={step.title} className="flex gap-4 py-3.5">
                    <span className="mt-0.5 font-mono text-[11px] text-ink/40">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-[13.5px] font-bold text-ink">{step.title}</p>
                      <p className="mt-1 text-[13.5px] leading-[1.65] text-ink/70">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-8" aria-labelledby={`guardrails-${project.id}`}>
              <h3 id={`guardrails-${project.id}`} className={sectionHeading}>
                Guardrails &amp; Edge-Case Handling
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {project.guardrails.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 border border-grid bg-white px-3.5 py-3 text-[13px] leading-[1.6] text-ink/75"
                  >
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-ember" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-8" aria-labelledby={`benchmark-${project.id}`}>
              <h3 id={`benchmark-${project.id}`} className={sectionHeading}>
                Modeled Scope Benchmark
              </h3>
              <div className="mt-4 border border-ink bg-white p-5 shadow-offset-ember md:p-6">
                <p className="mono-label text-[9px] text-ember">Modeled estimate</p>
                <p className="mt-2.5 text-[15px] font-semibold leading-[1.6] text-ink">
                  {project.benchmark}
                </p>
                <p className="mt-3 border-t border-grid pt-3 text-[12px] leading-relaxed text-ink/55">
                  {benchmarkDisclaimer}
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>

      {isZoomed && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8">
          <div
            className="absolute inset-0 bg-ink/70"
            onClick={() => setIsZoomed(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeTab.name} diagram, zoomed`}
            className="relative flex max-h-[88vh] w-full max-w-3xl flex-col border border-ink bg-white"
          >
            <div className="flex items-center justify-between gap-3 border-b border-ink px-4 py-3">
              <p className="mono-label text-[9px] text-ink/55">
                Zoom / {activeTab.name} / Schematic
              </p>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                aria-label="Close zoomed diagram"
                className="flex h-8 w-8 items-center justify-center border border-ink bg-white text-ink hover:bg-canvas"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="overflow-y-auto p-4 md:p-6">
              <WorkflowDiagram steps={activeSteps} large />
              <p className="mono-label mt-4 text-[8.5px] normal-case tracking-[0.04em] text-ink/45">
                Diagram placeholder. The annotated version is in the PDF case study.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
