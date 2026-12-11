export const CALENDLY_URL = 'https://calendly.com/ronaldjames-montebon-va/discovery-call'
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
  { label: 'About', href: '#about' },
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
    'Every hour spent catching admin errors is an hour not spent growing the business. I combine deterministic automations with rule-bound AI agents to eliminate controllable mistakes—complete with human-in-the-loop approvals so edge cases never break your operations—so your time and attention go toward the relationships and revenue that actually move things forward.',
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
  lead: 'Start with a clear map, a single build, or a full operations system — each one designed to scale as your needs grow, with no surprise changes to the scope you agreed to.',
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
  ctaCard: {
    heading: 'Still Have Questions?',
    body: 'Book a 20-minute discovery call — no pressure, just a practical conversation about whether automation fits.',
    ctaLabel: 'Book a Discovery Call',
    ctaHref: CALENDLY_URL,
  },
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

export interface ProjectImage {
  src: string
  label: string
}

type ImagePage = [page: number, label: string, ext?: 'jpg' | 'png']

export const projectImages = (slug: string, pages: ImagePage[]): ProjectImage[] =>
  pages.map(([page, label, ext]) => ({
    src: `/images/projects/${slug}_page-${String(page).padStart(4, '0')}.${ext ?? 'jpg'}`,
    label,
  }))

export interface Project {
  id: string
  number: string
  name: string
  demo?: string
  filters: string[]
  stack: string[]
  images: ProjectImage[]
  summary: string
  benchmark: string
  problem: string
  howItWorks: { title: string; detail: string }[]
  guardrails: string[]
}

export const projectFilters = ['All', 'n8n', 'Make.com', 'Zapier', 'Customer Ops', 'Back-Office'] as const

export const benchmarkDisclaimer =
  'Modeled scope benchmark — a sandbox-tested estimate, not a measured live-production metric.'

export const projects: Project[] = [
  {
    id: 'facebook-chat-agent',
    images: projectImages('1-facebook-page-chat-agent', [
      [1, 'Overview'],
      [2, 'Full Workflow'],
      [3, 'Validating the Request'],
      [4, 'Replying to the Customer'],
    ]),
    number: '01',
    name: 'Facebook Page Chat Agent',
    filters: ['n8n', 'Customer Ops'],
    stack: ['n8n', 'Messenger', 'Google Docs', 'Gemini'],
    summary:
      'Validates webhook authenticity, filters non-text events, pulls FAQ and policy from one Google Doc, and replies instantly in Messenger — the same FAQ logic scales to new channels or a larger FAQ library without a rebuild.',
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
          'n8n sends the reply back in the same run. Questions the document does not answer get a short generic reply, not a human hand-off.',
      },
    ],
    guardrails: [
      'Signature verification rejects forged webhook calls.',
      'Only FAQ and policy content is in scope. Off-topic questions get a polite decline instead of a made-up answer.',
      'Unknown intents get a short generic reply. The workflow does not notify a person and does not guess.',
      'Google Docs remains the single source, so a policy change needs no workflow rebuild.',
    ],
  },
  {
    id: 'ai-receptionist',
    images: projectImages('2-ai-receptionist-voice-booking', [
      [1, 'Overview'],
      [2, 'Checking Availability'],
      [3, 'Confirming the Booking'],
      [4, 'Rescheduling'],
      [5, 'Canceling'],
      [6, 'Call Results'],
    ]),
    number: '02',
    name: 'AI Receptionist (Voice Booking)',
    filters: ['n8n', 'Customer Ops'],
    stack: ['n8n', 'Vapi', 'Google Calendar', 'Airtable'],
    summary:
      'Takes live phone calls, checks open slots, books, reschedules and cancels. It also looks up existing appointments and logs every call outcome — built to handle more lines and a busier calendar without changing the call flow.',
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
          "After the call, the session's information and summary are saved in Airtable for further review.",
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
  },
  {
    id: 'hr-screening',
    images: projectImages('3-hr-evaluation-screening-assistant', [
      [1, 'Overview'],
      [2, 'Full Workflow'],
      [3, 'Receiving & Scoring', 'png'],
      [4, 'Building the Questionnaire', 'png'],
      [5, 'Screening & Booking', 'png'],
    ]),
    number: '03',
    name: 'HR Evaluation & Screening Assistant',
    filters: ['n8n', 'Back-Office'],
    stack: ['n8n', 'Airtable', 'Gmail', 'Google Calendar', 'Gemini', 'OpenAI', 'Claude'],
    summary:
      'Parses resumes, scores fit, emails tailored questionnaires to shortlisted candidates, schedules interviews and generates screening questions — scales from a handful of applicants to high-volume hiring seasons without adding manual review steps.',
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
        title: 'Shortlist or flag for review',
        detail:
          'Candidates above the line go to Airtable for recruiter review. Candidates below the line are marked rejected in Airtable, but no rejection email is ever sent automatically — any outreach is up to the recruiter.',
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
      'Rejected status is recorded internally, but no automated rejection message ever reaches a candidate — a person decides if and how to follow up.',
      'Candidate data stays in Airtable. Chat models receive only the fields needed to score.',
      'Draft questions and scores are editable, and the recruiter sees the source text.',
    ],
  },
  {
    id: 'invoice-quickbooks',
    images: projectImages('5-invoice-to-quickbooks', [
      [1, 'Overview'],
      [2, 'System Map'],
      [3, 'Zap 1: Collect Invoices'],
      [4, 'Zap 2: Read, Check & Book'],
    ]),
    number: '04',
    name: 'Invoice-to-QuickBooks Automation',
    filters: ['Zapier', 'Back-Office'],
    stack: ['Zapier', 'Gmail', 'Google Drive', 'Gemini', 'QuickBooks', 'Google Sheets', 'Slack'],
    summary:
      'Captures PDF invoices from email or Drive, extracts line items and tax with a confidence score, creates bills at or above the threshold, flags weak reads to Slack and logs every run — handles a growing vendor list and invoice volume without extra setup per vendor.',
    benchmark: 'Under 60 seconds per invoice; eliminates duplicate vendor creation; blocks low-confidence reads from corrupting the ledger.',
    problem:
      'Invoice PDFs arrive from many vendors in many layouts. Keying them by hand is slow, and one mistyped amount or duplicate vendor corrupts the books for weeks.',
    howItWorks: [
      {
        title: 'Catch every invoice',
        detail:
          'Zap 1 watches the Gmail inbox and keeps only emails with invoice attachments, then saves the file to Google Drive. Zap 2 picks it up from Drive and processes it.',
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
  },
  {
    id: 'lumina-crafts',
    images: projectImages('6-lumina-crafts-order-processing', [
      [1, 'Overview'],
      [2, 'All 12 Scenarios'],
      [4, 'Placing the Order'],
      [5, 'Special Orders'],
      [6, 'Assigning a Craftsman'],
      [7, 'Craftsman Progress'],
      [8, 'Finishing & Billing the Balance'],
      [9, 'Paying & Shipping'],
      [10, 'Tracking Delivery'],
      [11, 'Changing Shipping Details', 'png'],
      [12, 'Cancellations & Refunds'],
      [13, 'Trello Board Sync'],
      [14, 'Archiving Delivered Orders'],
    ]),
    number: '05',
    name: 'Custom Order Processing System',
    demo: 'Demo: Lumina Crafts',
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
      'Runs the order lifecycle: form intake, Square deposit links, craftsman queue assignment, multi-parcel shipping, proactive tracking emails, rule-based refunds, daily archiving and HubSpot contact sync — built to absorb more craftsmen, more order types and higher volume without re-architecting the flow.',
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
        detail:
          'Gmail sends the confirmation, tracking and status notes at every stage, so the customer is never left wondering — no one copies details by hand.',
      },
      {
        title: 'Apply the rules',
        detail:
          'Refunds and cancellations run through one filtering and routing process. Only cancellations on completed orders with an unpaid balance and shipping fee go to Slack for manager assessment and approval.',
      },
      {
        title: 'Close the loop',
        detail: 'A daily run archives finished orders and syncs contacts to HubSpot.',
      },
    ],
    guardrails: [
      'One refund and cancellation rule table decides every case, so two customers get the same answer.',
      'Shipping-detail changes stay open only while the order waits for final payment: after crafting finishes and before the balance is paid. Once shipping is booked, a Reject Changes step blocks further edits and emails the customer. Customers never change the order itself.',
      'Cancellations follow two paths. If crafting has started but the order is still eligible to cancel, a Slack alert lets the manager assess work and materials, and the manager personally contacts the customer with the outcome — no automated email. Every other case — already in delivery and unable to cancel, a duplicate request, a deposit refund decision or an order not found — sends an automated email to the customer.',
      'Shipping rates come from EasyPost per parcel, and the label count must match the parcel count.',
      'Every status change writes to Sheets and Trello, so the board and the record cannot drift apart.',
    ],
  },
  {
    id: 'saltmarrow-triage',
    images: projectImages('4-customer-support-triage-saltmarrow', [
      [1, 'Overview'],
      [2, 'System Map'],
      [3, 'Main: Triage & Draft'],
      [4, 'Main: Follow-Up'],
      [5, 'Resolution Check & Ticket Save'],
      [6, 'Saving Escalated Tickets'],
    ]),
    number: '06',
    name: 'Customer Support Triage Automation',
    demo: 'Demo: Saltmarrow Chartworks',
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
      'Merges email, form and follow-up inquiries, enforces an un-overridable safety floor, finds SOPs and past tickets by vector search, drafts HTML replies for review, caps follow-ups and archives every resolution and escalated ticket — scales from a handful of tickets a day to high inbound volume, since the SOP search and vector archive grow with you.',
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
          'Resolved and escalated tickets are embedded and saved to Supabase, so every case ends up on record and the next search gets better.',
      },
    ],
    guardrails: [
      'The urgency floor is set by rules, and no model output can override it downward.',
      'Every outbound reply is a human-reviewed draft. The system never auto-sends.',
      'Follow-ups stop after two rounds or 48 weekday hours, whichever comes first.',
      'Drafts must draw on retrieved SOP or ticket text, and low-similarity cases go to a person.',
    ],
  },
]
