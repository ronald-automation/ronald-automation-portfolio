export const site = {
  monogram: 'RJM',
  name: 'Ronald James Montebon',
  role: 'AI Automation Specialist',
  email: 'ronaldjames.montebon.va@gmail.com',
  bookingHref: '#contact',
}

export interface NavItem {
  label: string
  href: string
}

export const navItems: NavItem[] = [
  { label: 'Systems', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
]

export interface HeroRunStep {
  number: string
  label: string
  detail: string
  mode: 'AUTO' | 'HUMAN'
}

export const hero = {
  kicker: 'AI AUTOMATION SPECIALIST • WORKFLOWS, AI AGENTS & CRM OPS',
  headline:
    "Your business doesn't need more tools. It needs the work you already do to run itself—accurately.",
  subheadline:
    'Virtual Assistants are essential, but repetitive, compounding admin still invites human error and pulls founders away from revenue and key relationships. I combine deterministic automations with rule-bound AI agents to eliminate controllable mistakes—complete with human-in-the-loop approvals so edge cases never break your operations.',
  primaryCta: { label: 'Book a Discovery Call', href: '#contact' },
  secondaryCta: { label: 'Explore 6 Automated Systems →', href: '#projects' },
  capabilityLabel: 'TOOLING',
  capabilities: ['n8n', 'Make.com', 'Zapier', 'GoHighLevel & APIs'],
  runLog: {
    title: 'RUN LOG / INVOICE INTAKE',
    steps: [
      {
        number: '01',
        label: 'Trigger',
        detail: 'Invoice email lands in the ops inbox',
        mode: 'AUTO',
      },
      {
        number: '02',
        label: 'Extract',
        detail: 'Parser reads fields, schema check passes',
        mode: 'AUTO',
      },
      {
        number: '03',
        label: 'Judge',
        detail: 'Agent flags a PO mismatch for review',
        mode: 'HUMAN',
      },
      {
        number: '04',
        label: 'Write',
        detail: 'Approved record syncs to the CRM',
        mode: 'AUTO',
      },
    ] as HeroRunStep[],
    footer: 'HUMAN APPROVAL: 1 STEP BEFORE WRITE',
  },
}

export type ApproachKey = 'manual' | 'bot' | 'engineered'

export interface ApproachColumn {
  key: ApproachKey
  number: string
  title: string
  summary: string
  recommended?: boolean
}

export interface ApproachRow {
  label: string
  values: Record<ApproachKey, string>
}

export const approach = {
  eyebrow: '02 / POSITIONING',
  heading: 'Why Most Business Automations Break on a Busy Tuesday',
  lead: 'You have access to AI, yet running a business leaves zero time to engineer prompts, handle API edge cases, or babysit brittle workflows. Reliable operations require dividing the work properly: deterministic code handles trigger-to-action execution with zero guesswork, while AI acts as the judgment layer—reading, classifying, and drafting strictly within your company rules.',
  columns: [
    {
      key: 'manual',
      number: '01',
      title: 'Manual & VA-Only Admin',
      summary: 'Humans do the execution, the checking and the remembering.',
    },
    {
      key: 'bot',
      number: '02',
      title: 'Unchecked AI Bots',
      summary: 'The model is given the steering wheel and trusted to stay on the road.',
    },
    {
      key: 'engineered',
      number: '03',
      title: 'Deterministic + Guardrailed AI',
      summary: 'Code runs the steps. AI only judges inside your rules.',
      recommended: true,
    },
  ] as ApproachColumn[],
  rows: [
    {
      label: 'Execution',
      values: {
        manual: 'A person triggers every step, moves data between tools and remembers the follow-up.',
        bot: 'The model decides the next step, including whether to act at all.',
        engineered: 'Fixed trigger-to-action paths in n8n, Make or Zapier. No guesswork at runtime.',
      },
    },
    {
      label: 'Accuracy',
      values: {
        manual: 'One skipped step on a busy day lands as an error in a client inbox.',
        bot: 'Confident output with no rule ceiling. A small prompt change moves the result.',
        engineered: 'Schemas, validation and retries on every run. Output must match the rule set.',
      },
    },
    {
      label: 'Edge cases',
      values: {
        manual: 'Judgement lives in one person’s head, and leaves when they do.',
        bot: 'Fails silently, then writes something plausible and wrong.',
        engineered:
          'AI classifies and drafts inside your rules. Risky actions wait for human approval.',
      },
    },
    {
      label: 'Throughput',
      values: {
        manual: 'Cost and delay grow with every new task or client.',
        bot: 'Fast to build, expensive to review and impossible to trust at volume.',
        engineered: 'Runs in minutes at volume. Headcount stays flat as the work grows.',
      },
    },
    {
      label: 'Traceability',
      values: {
        manual: 'Scattered across inboxes, spreadsheets and chat threads.',
        bot: 'No reliable log of why a decision was made.',
        engineered: 'Every step logged with its input, output and approval state.',
      },
    },
  ] as ApproachRow[],
}

export const contact = {
  eyebrow: 'CONTACT',
  heading: 'Book a Discovery Call',
  body: 'Bring one workflow that keeps breaking. We will map the trigger, the rules and the exact point where a human must approve.',
  ctaLabel: 'Book a Discovery Call',
  note: 'Reply within one business day.',
}
