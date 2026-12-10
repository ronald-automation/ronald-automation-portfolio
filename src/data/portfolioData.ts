export const CALENDLY_URL = 'https://calendly.com/ronaldjames-montebon-va/discoverycall'
export const UPWORK_URL = 'https://www.upwork.com/freelancers/~011fafc5bcee22906e'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/ronald-james-montebona1776a331'
export const ONLINEJOBS_URL = 'https://www.onlinejobs.ph/jobseekers/info/5429997'
export const EMAIL_ADDRESS = 'ronaldjames.montebon.va@gmail.com'

export const site = {
  monogram: 'RJM',
  name: 'Ronald James Montebon',
  role: 'AI Automation Specialist',
  email: EMAIL_ADDRESS,
  bookingHref: CALENDLY_URL,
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
  primaryCta: { label: 'Book a Discovery Call', href: CALENDLY_URL },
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
  eyebrow: '08 / CONTACT',
  heading: 'Have a process that feels slower or messier than it should be?',
  body: 'Send a quick overview or book a 20-minute discovery call—no pressure, just a practical conversation about whether automation fits.',
  ctaLabel: 'Book a Discovery Call',
  ctaHref: CALENDLY_URL,
  profiles: [
    { label: 'Upwork', href: UPWORK_URL },
    { label: 'OnlineJobs.ph', href: ONLINEJOBS_URL },
    { label: 'LinkedIn', href: LINKEDIN_URL },
    { label: 'Gmail', href: `mailto:${EMAIL_ADDRESS}` },
  ],
  email: EMAIL_ADDRESS,
}

export interface Service {
  number: string
  title: string
  summary: string
  includes: string[]
  ctaLabel: string
  ctaHref: string
}

export const services = {
  eyebrow: '03 / SERVICES',
  heading: 'Three Ways to Work Together',
  lead: 'Start with a clear map, a single build, or a full operations system. Every model fixes the scope before the build starts, so there are no surprise changes.',
  items: [
    {
      number: '01',
      title: 'Workflow & Bottleneck Audit',
      summary: 'Map how work moves today and find the exact steps that cost time or invite errors.',
      includes: [
        'Process mapping',
        'Edge-case audit',
        'Tool stack plan',
        'Fixed-scope blueprint',
      ],
      ctaLabel: 'Book an Audit Call',
      ctaHref: CALENDLY_URL,
    },
    {
      number: '02',
      title: 'Single-Process Automation Build',
      summary:
        'End-to-end build in n8n, Make.com, Zapier, or GoHighLevel with approval gates, stress testing, and documentation.',
      includes: [
        'Approval gates on risky steps',
        'Stress testing with edge cases',
        'Written documentation',
        'Recorded handoff walkthrough',
      ],
      ctaLabel: 'Scope a Build',
      ctaHref: CALENDLY_URL,
    },
    {
      number: '03',
      title: 'Multi-System Operations Architecture',
      summary:
        'Full backend integration across CRM, payments, fulfillment, databases, and AI agents with Slack exception alerts and team training.',
      includes: [
        'CRM, payments, fulfillment and database sync',
        'AI agents with rule-bound limits',
        'Slack exception alerts',
        'Team training and runbooks',
      ],
      ctaLabel: 'Plan a System',
      ctaHref: CALENDLY_URL,
    },
  ] as Service[],
}

export interface ProcessStep {
  number: string
  title: string
  detail: string
}

export const process = {
  eyebrow: '05 / PROCESS',
  heading: 'How I Work',
  lead: 'Five steps from first call to a system your team can run without me.',
  steps: [
    {
      number: '01',
      title: 'Discovery & Rules Mapping',
      detail: 'We walk through the current process, the tools and the rules that live in people’s heads.',
    },
    {
      number: '02',
      title: 'Confirmed Blueprint',
      detail: 'You get the trigger, the steps, the approval points and the fixed scope in writing before the build.',
    },
    {
      number: '03',
      title: 'Jargon-Free Updates',
      detail: 'Short progress notes in plain language, with what works, what is next and what needs your call.',
    },
    {
      number: '04',
      title: 'Edge-Case Stress Testing',
      detail: 'I run bad data, missing fields, duplicates and odd replies through the flow before it goes live.',
    },
    {
      number: '05',
      title: 'Documentation & Team Handoff',
      detail: 'A written runbook, recordings and a walkthrough, so your team owns the system after launch.',
    },
  ] as ProcessStep[],
}

export const about = {
  eyebrow: '06 / ABOUT',
  heading: 'Built by Someone Who Has Managed Real Operations Under Pressure',
  body: 'Before building end-to-end automation systems in n8n, Make.com, and Zapier, I spent 2 years and 7 months in customer service—advancing to Subject Matter Expert (SME) and Shift Lead. Managing live queues taught me where operational handoffs quietly fail: missing form fields, duplicate customer replies, mismatched records, and customers stuck in edge cases nobody mapped. Today, I design every workflow around those exact failure points before a single live customer touches it.',
  monogram: 'RJM',
  headshotSrc: '/images/headshot.webp',
  stackLabel: 'CORE STACK',
  stack: [
    'n8n',
    'Make.com',
    'Zapier',
    'GoHighLevel',
    'HubSpot',
    'Airtable',
    'Supabase',
    'Google Apps Script',
    'Vapi',
    'APIs/Webhooks',
  ],
}

export interface FaqItem {
  question: string
  answer: string
}

export const faq = {
  eyebrow: '07 / FAQ',
  heading: 'Questions Before a Discovery Call',
  items: [
    {
      question: 'Are these live client systems or sandbox builds?',
      answer:
        'All six case studies are complete, end-to-end architectures tested in sandbox/staging environments (e.g. QuickBooks, Square, EasyPost sandboxes) using realistic business rules and edge cases.',
    },
    {
      question: 'How do you prevent AI hallucination or wrong messages to customers?',
      answer:
        'Every AI step is constrained by business rules, structured JSON validation, and human-in-the-loop checkpoints — confidence thresholds (≥80% for invoices), Gmail draft-only modes, Slack escalation for sensitive cases.',
    },
    {
      question: 'Who owns the workflows, API keys, and accounts?',
      answer:
        'You retain 100% ownership, built in your own n8n/Make/Zapier/GHL workspace with your credentials, with documentation so your team is never locked in.',
    },
    {
      question: 'Does this work with GoHighLevel even though the case studies use HubSpot/Airtable?',
      answer:
        'Yes — CRM logic (dedup, pipeline stages, webhook triggers, follow-ups) transfers via native triggers, custom webhooks, and API calls.',
    },
    {
      question: 'What happens if a workflow breaks or an API changes?',
      answer:
        "Error-handling branches plus Slack/email failure alerts, so issues don't fail silently. Optional post-handoff maintenance retainers available.",
    },
  ] as FaqItem[],
}

export type StepType = 'trigger' | 'action' | 'ai' | 'human' | 'data'

export interface DiagramStep {
  label: string
  type: StepType
}

export interface Workflow {
  id: string
  name: string
  summary: string
  steps: DiagramStep[]
}

export type ProjectTier = 'Low' | 'Medium' | 'Medium-High' | 'High' | 'Highest'

export interface Project {
  id: string
  number: string
  name: string
  demo?: string
  tier: ProjectTier
  tierNote: string
  filters: string[]
  stack: string[]
  summary: string
  benchmark: string
  problem: string
  howItWorks: { title: string; detail: string }[]
  guardrails: string[]
  overview: DiagramStep[]
  workflows: Workflow[]
}

export const projectFilters = ['All', 'n8n', 'Make.com', 'Zapier', 'Customer Ops', 'Back-Office'] as const

export const benchmarkDisclaimer =
  'Modeled scope benchmark — a sandbox-tested estimate, not a measured live-production metric.'

export const projects: Project[] = [
  {
    id: 'facebook-chat-agent',
    number: '01',
    name: 'Facebook Page Chat Agent',
    tier: 'Low',
    tierNote: '1 workflow, 2 branches',
    filters: ['n8n', 'Customer Ops'],
    stack: ['n8n', 'Messenger', 'Google Docs', 'Gemini'],
    summary:
      'Validates webhook authenticity, filters non-text events, pulls FAQ and policy from one Google Doc, and replies instantly in Messenger.',
    benchmark: 'Sub-5-second 24/7 response; zero workflow rebuilds when updating FAQs.',
    problem:
      'A busy page inbox fills with the same pricing, lead-time and policy questions. Staff answer them all day, and reply speed drops after hours.',
    howItWorks: [
      {
        title: 'Webhook check',
        detail:
          'Facebook sends each message event to an n8n webhook. The workflow verifies the signature before it reads the payload.',
      },
      {
        title: 'Filter the noise',
        detail:
          'Attachments, reactions and other non-text events exit the run. The reply path stays short and predictable.',
      },
      {
        title: 'Pull the answer source',
        detail:
          'The run loads the current FAQ and policy text from a single Google Doc. Staff update the doc, not the workflow.',
      },
      {
        title: 'Draft inside the rules',
        detail:
          'Gemini answers only from that source, in the page voice, and returns a short reply with no free-form policy claims.',
      },
      {
        title: 'Reply in Messenger',
        detail:
          'n8n sends the reply back in the same run. Unmatched questions take the fallback branch to a human inbox.',
      },
    ],
    guardrails: [
      'Signature verification rejects forged webhook calls.',
      'Only FAQ and policy content is in scope. Off-topic questions get a polite hand-off.',
      'Unknown intents take branch B, which notifies a human instead of guessing.',
      'Google Docs remains the single source, so a policy change needs no workflow rebuild.',
    ],
    overview: [
      { label: 'Messenger event', type: 'trigger' },
      { label: 'Verify signature', type: 'action' },
      { label: 'Text-only filter', type: 'action' },
      { label: 'Google Docs FAQ', type: 'data' },
      { label: 'Gemini reply', type: 'ai' },
      { label: 'Send in Messenger', type: 'action' },
    ],
    workflows: [
      {
        id: 'faq-reply',
        name: 'FAQ Reply Workflow',
        summary:
          'One webhook, one source document, two branches: answer from the FAQ, or hand off to a person.',
        steps: [
          { label: 'Messenger webhook', type: 'trigger' },
          { label: 'Verify signature', type: 'action' },
          { label: 'Filter text events', type: 'action' },
          { label: 'Load Google Doc', type: 'data' },
          { label: 'AI drafts from source', type: 'ai' },
          { label: 'Reply or hand off', type: 'action' },
        ],
      },
    ],
  },
  {
    id: 'ai-receptionist',
    number: '02',
    name: 'AI Receptionist (Voice Booking)',
    tier: 'Medium',
    tierNote: '5 tool-call workflows: GetSlots, BookSlots, UpdateSlots, CancelSlots, Call Results',
    filters: ['n8n', 'Customer Ops'],
    stack: ['n8n', 'Vapi', 'Google Calendar', 'Airtable'],
    summary:
      'Takes live phone calls, checks open slots, books, reschedules and cancels. It also looks up existing appointments and logs every call outcome.',
    benchmark: 'Zero double-bookings via live calendar validation; handles concurrent calls outside staffed hours.',
    problem:
      'Calls arrive while staff serve customers, and no one answers after hours. Notes on reschedules and cancellations go missing, and two people can book the same slot.',
    howItWorks: [
      {
        title: 'Answer the call',
        detail: 'Vapi answers with the practice script, greets the caller and listens for the booking intent.',
      },
      {
        title: 'Choose a tool',
        detail:
          'The agent maps the request to one of five n8n tool calls: GetSlots, BookSlots, UpdateSlots, CancelSlots or Call Results.',
      },
      {
        title: 'Read the live calendar',
        detail: 'Every slot check reads Google Calendar at call time. No cached list, no stale availability.',
      },
      {
        title: 'Confirm before writing',
        detail:
          'The caller hears the service, date and time read back. Only then does n8n create, move or remove the event.',
      },
      {
        title: 'Log the outcome',
        detail:
          'Call Results writes the summary, transcript link and disposition to Airtable, and flags anything that needs staff.',
      },
      {
        title: 'Hand off edge cases',
        detail: 'Urgent or unclear calls transfer to a person with the call context attached.',
      },
    ],
    guardrails: [
      'The slot is re-checked at write time, so a race between two calls cannot double-book.',
      'The agent must read back service, date and time and hear a yes before it books.',
      'Cancellations are matched against the Airtable record, not just the caller name.',
      'Unclear, urgent or complaint calls transfer to staff with the transcript attached.',
    ],
    overview: [
      { label: 'Inbound call', type: 'trigger' },
      { label: 'Vapi voice agent', type: 'ai' },
      { label: 'n8n tool call', type: 'action' },
      { label: 'Google Calendar', type: 'data' },
      { label: 'Airtable log', type: 'data' },
      { label: 'Staff hand-off', type: 'human' },
    ],
    workflows: [
      {
        id: 'get-slots',
        name: 'GetSlots',
        summary: 'Reads the live calendar and offers only slots that are truly open.',
        steps: [
          { label: 'Booking intent', type: 'trigger' },
          { label: 'Vapi tool call', type: 'action' },
          { label: 'Read Google Calendar', type: 'data' },
          { label: 'Filter open slots', type: 'action' },
          { label: 'Agent offers options', type: 'ai' },
        ],
      },
      {
        id: 'book-slots',
        name: 'BookSlots',
        summary: 'Re-checks availability, creates the event and records the caller.',
        steps: [
          { label: 'Caller picks a slot', type: 'trigger' },
          { label: 'Re-read the slot', type: 'data' },
          { label: 'Create calendar event', type: 'action' },
          { label: 'Read-back confirmation', type: 'ai' },
          { label: 'Write Airtable record', type: 'data' },
        ],
      },
      {
        id: 'update-slots',
        name: 'UpdateSlots',
        summary: 'Moves an appointment without leaving the old slot blocked.',
        steps: [
          { label: 'Change request', type: 'trigger' },
          { label: 'Find existing event', type: 'data' },
          { label: 'Release old slot', type: 'action' },
          { label: 'Book new slot', type: 'action' },
          { label: 'Confirm and log', type: 'data' },
        ],
      },
      {
        id: 'cancel-slots',
        name: 'CancelSlots',
        summary: 'Matches the booking, frees the calendar and logs the reason.',
        steps: [
          { label: 'Cancellation intent', type: 'trigger' },
          { label: 'Match Airtable record', type: 'data' },
          { label: 'Remove calendar event', type: 'action' },
          { label: 'Release the slot', type: 'action' },
          { label: 'Log cancellation', type: 'data' },
        ],
      },
      {
        id: 'call-results',
        name: 'Call Results',
        summary: 'Saves every outcome and routes the exceptions to staff.',
        steps: [
          { label: 'Call ends', type: 'trigger' },
          { label: 'Summary + transcript', type: 'ai' },
          { label: 'Classify outcome', type: 'action' },
          { label: 'Write Airtable record', type: 'data' },
          { label: 'Flag staff follow-up', type: 'human' },
        ],
      },
    ],
  },
  {
    id: 'hr-screening',
    number: '03',
    name: 'HR Evaluation & Screening Assistant',
    tier: 'Medium',
    tierNote: '3 workflows',
    filters: ['n8n', 'Back-Office'],
    stack: ['n8n', 'Airtable', 'Gmail', 'Google Calendar', 'Gemini', 'OpenAI', 'Claude'],
    summary:
      'Parses resumes, scores fit, emails tailored questionnaires to shortlisted candidates, schedules interviews and generates screening questions.',
    benchmark: '100% standardized first-pass scoring; recruiter review reserved for shortlisted candidates, humans keep final hiring control.',
    problem:
      'Every resume gets a different first read, depending on who opens it and when. Strong candidates wait days for a reply, and interview notes sit in separate inboxes.',
    howItWorks: [
      {
        title: 'Parse the resume',
        detail: 'A new application becomes structured fields: role history, skills, tools and years of experience.',
      },
      {
        title: 'Score against one rubric',
        detail:
          'The AI scores fit on the same fixed rubric for every candidate and writes the score with short evidence notes.',
      },
      {
        title: 'Shortlist, never reject',
        detail:
          'Candidates above the line go to Airtable for recruiter review. No automated rejection is sent.',
      },
      {
        title: 'Send the questionnaire',
        detail: 'Gmail sends a role-specific questionnaire to shortlisted candidates and tracks the reply.',
      },
      {
        title: 'Book the interview',
        detail: 'A reply triggers a slot offer, and a confirmed time becomes a Google Calendar invite.',
      },
      {
        title: 'Prepare the questions',
        detail:
          'The recruiter gets a draft set of screening questions built from the resume and score, ready to edit.',
      },
    ],
    guardrails: [
      'One scoring rubric for every candidate, with evidence notes kept for review.',
      'The system never sends a rejection. A person makes every hiring decision.',
      'Candidate data stays in Airtable. Chat models receive only the fields needed to score.',
      'Draft questions and scores are editable, and the recruiter sees the source text.',
    ],
    overview: [
      { label: 'New resume', type: 'trigger' },
      { label: 'Parse fields', type: 'action' },
      { label: 'Rubric scoring', type: 'ai' },
      { label: 'Airtable shortlist', type: 'data' },
      { label: 'Questionnaire + invite', type: 'action' },
      { label: 'Recruiter decision', type: 'human' },
    ],
    workflows: [
      {
        id: 'resume-scoring',
        name: 'Resume Scoring',
        summary: 'Parses each application and applies the same rubric to every candidate.',
        steps: [
          { label: 'Application arrives', type: 'trigger' },
          { label: 'Parse to fields', type: 'action' },
          { label: 'Score against rubric', type: 'ai' },
          { label: 'Write score + notes', type: 'data' },
          { label: 'Shortlist or archive', type: 'action' },
        ],
      },
      {
        id: 'questionnaire-scheduling',
        name: 'Questionnaire & Scheduling',
        summary: 'Sends the tailored questionnaire, then books the interview after a reply.',
        steps: [
          { label: 'Shortlist trigger', type: 'trigger' },
          { label: 'Draft tailored questions', type: 'ai' },
          { label: 'Send via Gmail', type: 'action' },
          { label: 'Track the reply', type: 'action' },
          { label: 'Offer interview slots', type: 'action' },
          { label: 'Create calendar invite', type: 'action' },
        ],
      },
      {
        id: 'screening-questions',
        name: 'Screening Question Generation',
        summary: 'Builds a draft question set from the resume and the score evidence.',
        steps: [
          { label: 'Recruiter selects', type: 'human' },
          { label: 'Pull resume + score', type: 'data' },
          { label: 'Generate questions', type: 'ai' },
          { label: 'Recruiter edits', type: 'human' },
          { label: 'Save to Airtable', type: 'data' },
        ],
      },
    ],
  },
  {
    id: 'invoice-quickbooks',
    number: '04',
    name: 'Invoice-to-QuickBooks Automation',
    tier: 'Medium-High',
    tierNote: '2 Zaps, 14-step processor',
    filters: ['Zapier', 'Back-Office'],
    stack: ['Zapier', 'Gmail', 'Google Drive', 'Gemini', 'QuickBooks', 'Google Sheets', 'Slack'],
    summary:
      'Captures PDF invoices from email or Drive, extracts line items and tax with a confidence score, creates bills above the threshold, flags weak reads to Slack and logs every run.',
    benchmark: 'Under 60 seconds per invoice; eliminates duplicate vendor creation; blocks low-confidence reads from corrupting the ledger.',
    problem:
      'Invoice PDFs arrive from many vendors in many layouts. Keying them by hand is slow, and one mistyped amount or duplicate vendor corrupts the books for weeks.',
    howItWorks: [
      {
        title: 'Catch every invoice',
        detail: 'One Zap watches a Gmail label, the other watches a Drive folder. Both send the file to one processor.',
      },
      {
        title: 'Extract with a score',
        detail:
          'Gemini reads the PDF into structured line items, tax and totals, and returns a confidence score for the read.',
      },
      {
        title: 'Validate the shape',
        detail: 'A schema check confirms amounts, dates, currency and vendor fields before any write is allowed.',
      },
      {
        title: 'Gate on confidence',
        detail:
          'At 80% or more, the processor creates the bill. Below 80%, it stops, posts to Slack and leaves the ledger untouched.',
      },
      {
        title: 'Protect the vendor list',
        detail: 'A lookup matches the existing QuickBooks vendor before creation, so near-duplicate vendors do not multiply.',
      },
      {
        title: 'Leave a trail',
        detail:
          'Every run writes a Sheets row with the score, decision and source file link, and slack sends a short summary.',
      },
    ],
    guardrails: [
      'No QuickBooks write below 80% confidence. The item waits for a person.',
      'Schema validation runs before the bill, so missing or impossible values stop the run.',
      'Vendor lookup happens before create, which blocks duplicate vendor records.',
      'The source PDF stays attached and linked in Sheets, so any bill can be traced back.',
    ],
    overview: [
      { label: 'Email or Drive PDF', type: 'trigger' },
      { label: 'Zap intake', type: 'action' },
      { label: 'Gemini extraction', type: 'ai' },
      { label: 'Confidence gate', type: 'action' },
      { label: 'QuickBooks bill', type: 'action' },
      { label: 'Sheets + Slack', type: 'data' },
    ],
    workflows: [
      {
        id: 'email-intake',
        name: 'Zap 1 — Email Intake',
        summary: 'Finds invoice PDFs in the shared inbox and hands them to the processor.',
        steps: [
          { label: 'Gmail filter match', type: 'trigger' },
          { label: 'Find PDF attachment', type: 'action' },
          { label: 'Upload to Drive', type: 'action' },
          { label: 'Trigger processor', type: 'action' },
          { label: 'Mark email processed', type: 'action' },
        ],
      },
      {
        id: 'drive-intake',
        name: 'Zap 2 — Drive Intake',
        summary: 'Watches a shared vendor folder for PDFs that arrive outside email.',
        steps: [
          { label: 'New PDF in folder', type: 'trigger' },
          { label: 'Skip duplicates', type: 'action' },
          { label: 'Filter invoice naming', type: 'action' },
          { label: 'Trigger processor', type: 'action' },
          { label: 'Write receipt row', type: 'data' },
        ],
      },
      {
        id: 'invoice-processor',
        name: '14-Step Processor',
        summary:
          'The guarded core: read, validate, score, match the vendor, then write or flag. No step can skip the gate.',
        steps: [
          { label: 'Fetch file reference', type: 'trigger' },
          { label: 'Download PDF', type: 'action' },
          { label: 'Text extraction', type: 'action' },
          { label: 'Gemini line-item parse', type: 'ai' },
          { label: 'Schema validation', type: 'action' },
          { label: 'Confidence score', type: 'ai' },
          { label: 'Vendor match', type: 'data' },
          { label: 'Duplicate bill check', type: 'action' },
          { label: '80% confidence gate', type: 'action' },
          { label: 'Create QuickBooks bill', type: 'action' },
          { label: 'Attach source PDF', type: 'action' },
          { label: 'Slack flag if weak', type: 'human' },
          { label: 'Sheets audit row', type: 'data' },
          { label: 'Slack run summary', type: 'action' },
        ],
      },
    ],
  },
  {
    id: 'lumina-crafts',
    number: '05',
    name: 'Custom Order Processing System',
    demo: 'Demo: Lumina Crafts',
    tier: 'High',
    tierNote: '12 event-driven scenarios',
    filters: ['Make.com', 'Customer Ops', 'Back-Office'],
    stack: [
      'Make.com',
      'Google Forms',
      'Apps Script',
      'Google Sheets',
      'Square',
      'EasyPost',
      'HubSpot',
      'Trello',
      'Gmail',
      'Slack',
      'Make AI Toolkit',
    ],
    summary:
      'Runs the order lifecycle: form intake, Square deposit links, craftsman queue assignment, multi-parcel shipping, proactive tracking emails, rule-based refunds, daily archiving and HubSpot contact sync.',
    benchmark:
      'Eliminates manual status handoffs across 12 stages; enforces uniform refund and cancellation rules; routes bulk and mid-craft exceptions to Slack.',
    problem:
      'Custom orders move through many hands. Status lives in someone’s memory, deposits are checked by hand, and a mid-build change quietly breaks the ship date.',
    howItWorks: [
      {
        title: 'Take the order',
        detail:
          'A Google Form captures the brief. Apps Script validates it, writes the order row and creates the Trello card for the queue.',
      },
      {
        title: 'Collect the deposit',
        detail: 'Make.com creates a Square deposit link, watches for payment and records the deposit state on the order.',
      },
      {
        title: 'Track the build',
        detail:
          'Trello lists and cards hold one status per order, so the team sees every job and its stage in one board.',
      },
      {
        title: 'Price the shipping',
        detail:
          'EasyPost returns rates for each parcel. Multi-parcel orders get labels and tracking numbers in one pass.',
      },
      {
        title: 'Send the updates',
        detail: 'Gmail sends the confirmation, tracking and status notes without anyone copying details by hand.',
      },
      {
        title: 'Apply the rules',
        detail:
          'Refunds and cancellations follow one rule table. Bulk or mid-craft exceptions post to Slack for a decision.',
      },
      {
        title: 'Close the loop',
        detail:
          'A daily run archives finished orders, syncs contacts to HubSpot and posts the day summary in Slack.',
      },
    ],
    guardrails: [
      'One refund and cancellation rule table decides every case, so two customers get the same answer.',
      'Bulk orders and mid-craft changes never auto-approve. They go to Slack with the order context.',
      'Shipping rates come from EasyPost per parcel, and the label count must match the parcel count.',
      'Every status change writes to Sheets and Trello, so the board and the record cannot drift apart.',
    ],
    overview: [
      { label: 'Google Form order', type: 'trigger' },
      { label: 'Validate + record', type: 'action' },
      { label: 'Square deposit', type: 'action' },
      { label: 'Trello build queue', type: 'data' },
      { label: 'EasyPost labels', type: 'action' },
      { label: 'HubSpot + Slack', type: 'data' },
    ],
    workflows: [
      {
        id: 'order-intake',
        name: 'Order Intake',
        summary: 'Turns a submitted brief into a validated order, a queue card and a CRM contact.',
        steps: [
          { label: 'Form submitted', type: 'trigger' },
          { label: 'Apps Script validation', type: 'action' },
          { label: 'Create sheet record', type: 'data' },
          { label: 'Trello card + status', type: 'data' },
          { label: 'HubSpot contact sync', type: 'action' },
          { label: 'Confirmation Gmail', type: 'action' },
        ],
      },
      {
        id: 'deposit-payment',
        name: 'Deposit & Payment',
        summary: 'Sends the Square deposit link and moves the order when money clears.',
        steps: [
          { label: 'Order accepted', type: 'trigger' },
          { label: 'Create Square link', type: 'action' },
          { label: 'Record deposit state', type: 'data' },
          { label: 'Trello moves to Paid', type: 'action' },
          { label: 'Reminder if unpaid', type: 'action' },
        ],
      },
      {
        id: 'production-queue',
        name: 'Production Queue',
        summary: 'Assigns the craftsman and keeps one visible status per order.',
        steps: [
          { label: 'Deposit cleared', type: 'trigger' },
          { label: 'Assign craftsman', type: 'action' },
          { label: 'Trello status update', type: 'data' },
          { label: 'Mid-craft exception', type: 'human' },
          { label: 'Customer status email', type: 'action' },
        ],
      },
      {
        id: 'shipping-tracking',
        name: 'Shipping & Tracking',
        summary: 'Prices each parcel, buys labels and emails tracking without a handoff.',
        steps: [
          { label: 'Order marked ready', type: 'trigger' },
          { label: 'EasyPost rate lookup', type: 'action' },
          { label: 'Multi-parcel labels', type: 'action' },
          { label: 'Save tracking to sheet', type: 'data' },
          { label: 'Tracking email', type: 'action' },
        ],
      },
      {
        id: 'refunds-exceptions',
        name: 'Refunds & Exceptions',
        summary: 'Applies the rule table and routes anything unusual to a person.',
        steps: [
          { label: 'Refund or cancel request', type: 'trigger' },
          { label: 'Check rule table', type: 'action' },
          { label: 'Approve or route to Slack', type: 'human' },
          { label: 'Square refund', type: 'action' },
          { label: 'Update Trello + sheet', type: 'data' },
        ],
      },
      {
        id: 'archive-crm',
        name: 'Daily Archive & CRM Sync',
        summary: 'Closes finished orders, syncs HubSpot and posts the daily summary.',
        steps: [
          { label: 'Daily schedule', type: 'trigger' },
          { label: 'Archive closed orders', type: 'data' },
          { label: 'HubSpot deal sync', type: 'action' },
          { label: 'Slack day summary', type: 'action' },
          { label: 'Clear working sheet', type: 'data' },
        ],
      },
    ],
  },
  {
    id: 'saltmarrow-triage',
    number: '06',
    name: 'Customer Support Triage Automation',
    demo: 'Demo: Saltmarrow Chartworks',
    tier: 'Highest',
    tierNote: '3 workflows + vector RAG',
    filters: ['n8n', 'Customer Ops'],
    stack: [
      'n8n',
      'Gmail',
      'Google Forms',
      'Supabase Vector Search',
      'Gemini',
      'Google Sheets',
      'Slack',
    ],
    summary:
      'Merges email, form and follow-up inquiries, enforces an un-overridable safety floor, finds SOPs and past tickets by vector search, drafts HTML replies for review, caps follow-ups and archives every resolution.',
    benchmark:
      '100% human-reviewed outbound drafts; prevents infinite follow-up loops; builds a self-updating vector ticket archive.',
    problem:
      'Support requests arrive by email and form, with follow-ups buried in old threads. Urgent safety issues wait in the same queue as billing questions, and nothing is reused.',
    howItWorks: [
      {
        title: 'Merge the channels',
        detail:
          'Gmail, Forms and follow-up replies become one ticket with a source trail, so nothing is answered twice.',
      },
      {
        title: 'Raise the safety floor',
        detail:
          'A keyword and rule scan sets a minimum urgency. The model can raise it further but can never lower it.',
      },
      {
        title: 'Search the memory',
        detail:
          'Supabase vector search finds the closest SOPs and past resolutions, and the draft must cite them.',
      },
      {
        title: 'Draft, never send',
        detail:
          'Gemini writes an HTML reply in Gmail as a draft. A person reads, edits and sends it.',
      },
      {
        title: 'Cap the follow-ups',
        detail:
          'The system stops at two rounds within 48 weekday hours, so no thread loops forever.',
      },
      {
        title: 'Archive the resolution',
        detail:
          'Sent replies are audited into Supabase, which makes the next search better.',
      },
    ],
    guardrails: [
      'The urgency floor is set by rules, and no model output can override it downward.',
      'Every outbound reply is a human-reviewed draft. The system never auto-sends.',
      'Follow-ups stop after two rounds or 48 weekday hours, whichever comes first.',
      'Drafts must draw on retrieved SOP or ticket text, and low-similarity cases go to a person.',
    ],
    overview: [
      { label: 'Email + form inquiry', type: 'trigger' },
      { label: 'Merge + dedupe', type: 'action' },
      { label: 'Safety floor', type: 'human' },
      { label: 'Supabase vector search', type: 'data' },
      { label: 'Gemini HTML draft', type: 'ai' },
      { label: 'Review + send + audit', type: 'human' },
    ],
    workflows: [
      {
        id: 'unified-intake',
        name: 'Unified Inquiry Intake',
        summary: 'Builds one ticket from every channel and raises the urgency floor by rule.',
        steps: [
          { label: 'Gmail + Form events', type: 'trigger' },
          { label: 'Merge into one ticket', type: 'action' },
          { label: 'Detect follow-up thread', type: 'action' },
          { label: 'Safety keyword scan', type: 'action' },
          { label: 'Set urgency floor', type: 'human' },
          { label: 'Queue for draft', type: 'data' },
        ],
      },
      {
        id: 'rag-draft-review',
        name: 'RAG Draft & Human Review',
        summary: 'Finds SOPs and past tickets, then leaves an editable draft for a person.',
        steps: [
          { label: 'Ticket queued', type: 'trigger' },
          { label: 'Vector search SOPs + tickets', type: 'data' },
          { label: 'Gemini HTML draft', type: 'ai' },
          { label: 'Draft in Gmail', type: 'action' },
          { label: 'Human review + edit', type: 'human' },
          { label: 'Send from Gmail', type: 'action' },
        ],
      },
      {
        id: 'followup-archive',
        name: 'Follow-Up Cap & Archive',
        summary: 'Stops runaway chase threads and grows the vector archive from sent work.',
        steps: [
          { label: 'Awaiting reply check', type: 'trigger' },
          { label: 'Round count vs 2', type: 'action' },
          { label: '48 weekday-hour timer', type: 'action' },
          { label: 'Stop or draft follow-up', type: 'human' },
          { label: 'Audit sent resolution', type: 'data' },
          { label: 'Embed into Supabase', type: 'ai' },
        ],
      },
    ],
  },
]
