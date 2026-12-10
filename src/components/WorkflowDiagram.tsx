import type { DiagramStep } from '../data/portfolioData'

const stepStyles: Record<DiagramStep['type'], string> = {
  trigger: 'border-ink bg-ink text-white',
  action: 'border-ink bg-white text-ink',
  ai: 'border-ember bg-white text-ember',
  human: 'border-ink border-dashed bg-canvas text-ink',
  data: 'border-grid bg-canvas text-ink/75',
}

const stepLabels: Record<DiagramStep['type'], string> = {
  trigger: 'Trigger',
  action: 'Action',
  ai: 'AI',
  human: 'Human',
  data: 'Data',
}

interface WorkflowDiagramProps {
  steps: DiagramStep[]
  large?: boolean
}

export function WorkflowDiagram({ steps, large = false }: WorkflowDiagramProps) {
  return (
    <ol className={large ? 'space-y-2.5' : 'space-y-2'}>
      {steps.map((step, index) => (
        <li key={`${step.label}-${index}`} className="relative flex gap-3">
          <div className="flex w-8 shrink-0 flex-col items-center">
            <span
              className={`flex h-8 w-8 items-center justify-center border border-ink bg-white font-mono text-[10px] text-ink/60 ${
                large ? 'h-9 w-9 text-[11px]' : ''
              }`}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            {index < steps.length - 1 && (
              <span className="w-px flex-1 bg-ink/20" aria-hidden="true" />
            )}
          </div>
          <div
            className={`mb-1 flex flex-1 flex-wrap items-center justify-between gap-2 border px-3 ${
              large ? 'py-3' : 'py-2.5'
            } ${stepStyles[step.type]}`}
          >
            <span className={`font-semibold leading-snug ${large ? 'text-sm' : 'text-[13px]'}`}>
              {step.label}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] opacity-70">
              {stepLabels[step.type]}
            </span>
          </div>
        </li>
      ))}
    </ol>
  )
}
