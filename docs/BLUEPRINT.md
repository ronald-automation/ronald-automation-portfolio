# AI Automation Specialist Portfolio — Streamlined Blueprint (v2)

Name: Ronald James Montebon. Monogram initials: RJM (header, monogram badge, About section).

Updated December 10, 2026. This version matches the current build and the v13 case-study deck. It replaces the earlier blueprint.

**What changed in v2**

- Project complexity tiers are removed everywhere (table column, card badge, drawer header, tier notes). Do not add them back. Card order is the order below, chosen for sequence, not ranking.
- PDF page ranges now match the v13 deck (39 pages).
- Drawer tabs use named labels per page, not "Workflow N". Image files are JPGs named by project slug.
- Resolved items (HR workflow split, Trello and HubSpot roles, headshot, PDF link) are folded into the sections where they belong.
- The stale "All Inputs Confirmed" section is replaced by a build status and open items list at the end.

## 1. Design System (Single Source of Truth)

| Token | Value | Use |
| --- | --- | --- |
| Canvas | #F8FAFC with dot grid (#CBD5E1, 1px dots, 20px spacing) | Hero and case-study surfaces; solid #FFFFFF on reading sections |
| Primary Navy | #0F1E36 | Headings, nav accents, tool tags, card borders, dark CTA and footer bands |
| Burnt Orange Accent | #D9531E | Primary CTAs, active tabs, step numbers (01–05), 4px bottom-right card accent |
| Body Slate | #475569 | Body prose, captions |
| Divider Slate | #E2E8F0 | Dividers, table borders, drawer frames |
| Typography | Plus Jakarta Sans (headings and body, 16px base, 1.6 line-height) and JetBrains Mono (tool badges, step indices, tags) |  |
| Borders | Crisp 1px #0F1E36 or #CBD5E1, no heavy drop shadows, 4px #D9531E bottom-right offset accent |  |

## 2. Site Structure and Navigation

Nav order follows the actual page order: Sticky header → Systems (#projects) → Services (#services) → Process (#process) → About (#about) → FAQ (#faq).

Hero (#hero), Approach (#approach) and Contact (#contact) have no direct nav link. They are reached by scrolling or through the header CTA (→ #contact).

| # | Section | Anchor | Goal |
| --- | --- | --- | --- |
| 1 | Sticky Header | #top | Persistent nav and booking CTA |
| 2 | Hero and Positioning | #hero | Credibility, differentiation |
| 3 | Why Automation Fails (3-column comparison: Manual/VA-only, Unchecked AI Bots, Deterministic + Guardrailed AI) | #approach | Educate on architecture |
| 4 | 6 Production Systems (filterable grid and drawer) | #projects | Prove engineering depth |
| 5 | Engagement Models (3 packages) | #services | Self-service entry point |
| 6 | How I Work (5-step process) | #process | Remove black-box anxiety |
| 7 | About and Ops Background | #about | Customer service and SME background as an edge |
| 8 | FAQ, Booking and Profile Links | #faq / #contact | Resolve objections, capture leads |

## 3. Copy Blocks

### Hero

**Kicker:** AI AUTOMATION SPECIALIST • WORKFLOWS, AI AGENTS & CRM OPS

**Headline:** "Your business doesn't need more tools. It needs the work you already do to run itself—accurately."

**Subheadline:** "Every hour spent catching admin errors is an hour not spent growing the business. I combine deterministic automations with rule-bound AI agents to eliminate controllable mistakes—complete with human-in-the-loop approvals so edge cases never break your operations—so your time and attention go toward the relationships and revenue that actually move things forward."

**Primary CTA:** Book a Discovery Call

**Secondary CTA:** Explore 6 Automated Systems → (use this exact wording everywhere)

**Capability strip:** n8n • Make.com • Zapier — demonstrated in the 6 systems below — plus GoHighLevel & API integration (compatible via native triggers and webhooks; not yet one of the 6 case studies)

### Approach (#approach)

**Heading:** "Why Most Business Automations Break on a Busy Tuesday"

**Lead:** "You have access to AI, yet running a business leaves zero time to engineer prompts, handle API edge cases, or babysit brittle workflows. Reliable operations require dividing the work properly: deterministic code handles trigger-to-action execution with zero guesswork, while AI acts as the judgment layer—reading, classifying, and drafting strictly within your company rules."

### About (#about)

**Heading:** "Built by Someone Who Has Managed Real Operations Under Pressure"

**Body:** "Before building end-to-end automation systems in n8n, Make.com, and Zapier, I spent 2 years and 7 months in customer service—advancing to Subject Matter Expert (SME) and Shift Lead. Managing live queues taught me where operational handoffs quietly fail: missing form fields, duplicate customer replies, mismatched records, and customers stuck in edge cases nobody mapped. Today, I design every workflow around those exact failure points before a single live customer touches it."

**Stack badges:** n8n, Make.com, Zapier, GoHighLevel, HubSpot, Airtable, Supabase, Google Apps Script, Vapi, APIs/Webhooks

**Headshot:** live at public/images/headshot.webp, shown in the monogram frame (4:5, object-cover). The monogram fallback is removed.

## 4. Case Studies — Canonical Specs

There are no complexity tiers. Cards carry the stack tags, filter tags and one benchmark highlight only.

**Filter pills:** All (6) · n8n · Make.com · Zapier · Customer Ops · Back-Office. A card can match more than one pill (tool and function are two separate axes).

| # | Project | Stack | Filter tags |
| --- | --- | --- | --- |
| 1 | Facebook Page Chat Agent | n8n, Messenger, Google Docs, Gemini | n8n, Customer Ops |
| 2 | AI Receptionist (Voice Booking) | n8n, Vapi, Google Calendar, Airtable | n8n, Customer Ops |
| 3 | HR Evaluation and Screening Assistant | n8n, Airtable, Gmail, Google Calendar, Gemini, OpenAI, Claude | n8n, Back-Office |
| 4 | Invoice-to-QuickBooks Automation | Zapier, Gmail, Google Drive, Gemini, QuickBooks, Google Sheets, Slack | Zapier, Back-Office |
| 5 | Custom Order Processing System (Demo: Lumina Crafts) | Make.com, Google Forms, Apps Script, Google Sheets, Square, EasyPost, HubSpot, Trello, Gmail, Slack, Make AI Toolkit | Make.com, Customer Ops, Back-Office |
| 6 | Customer Support Triage Automation (Demo: Saltmarrow Chartworks) | n8n, Gmail, Forms, Supabase Vector Search, Gemini, Google Sheets, Slack | n8n, Customer Ops |

Card order is fixed as above. Benchmarks are modeled, sandbox-tested estimates, not live-production metrics; label them that way in the table header and in each drawer.

### 1. Facebook Page Chat Agent

- **What it does:** Validates webhook authenticity, filters non-text events, pulls FAQ and policy from one Google Doc, and replies instantly in Messenger — the same FAQ logic scales to new channels or a larger FAQ library without a rebuild.
- **Benchmark:** Sub-5-second 24/7 response; zero workflow rebuilds when updating FAQs.
- **Scope (reference only, not shown on site):** 1 workflow with 2 branches (request validation, reply).

### 2. AI Receptionist (Voice Booking)

- **What it does:** Live phone calls: checks slots, books, reschedules, cancels, looks up existing appointments, and logs outcomes — built to handle more lines and a busier calendar without changing the call flow.
- **Benchmark:** Zero double-bookings via live calendar validation; handles concurrent calls outside staffed hours. Keep the qualified wording, never plain "24/7".
- **Call Results copy (drawer step: "Log the outcome"):** "After the call, the session's information and summary are saved in Airtable for further review."
- **Scope (reference only):** 5 tool-call workflows: GetSlots, BookSlots, UpdateSlots, CancelSlots, Call Results.

### 3. HR Evaluation and Screening Assistant

- **What it does:** Parses resumes, scores fit, emails tailored questionnaires to shortlisted candidates, schedules interviews, and generates screening questions — scales from a handful of applicants to high-volume hiring seasons without adding manual review steps.
- **Benchmark:** 100% standardized first-pass scoring; recruiter review reserved for shortlisted candidates, humans keep final hiring control.
- **Rejection wording (must stay accurate):** candidates below the fit line are marked rejected in Airtable, but no rejection email is ever sent automatically. Any candidate outreach is a person's decision. Never write "never reject", "no automated rejection is sent" or "the system never sends a rejection".
- **Scope (reference only):** 3 workflows. Interview scheduling and screening-question generation share Workflow 3.

### 4. Invoice-to-QuickBooks Automation

- **What it does:** Captures PDF invoices from email and Drive, extracts line items and tax with a confidence score, auto-creates bills at 80% confidence or higher, flags uncertain reads to Slack, and logs to Sheets — handles a growing vendor list and invoice volume without extra setup per vendor.
- **Benchmark:** Under 60 seconds per invoice; eliminates duplicate vendor creation; blocks low-confidence reads from corrupting the ledger.
- **Scope (reference only):** 2 Zaps (14-step processor).

### 5. Custom Order Processing System (Demo: Lumina Crafts)

- **What it does:** Order lifecycle: form intake, Square deposit links, craftsman queue assignment, multi-parcel EasyPost shipping calculation, proactive tracking emails, rule-based refunds and cancellations, and daily archiving — built to absorb more craftsmen, more order types and higher volume without re-architecting the flow.
- **Trello:** one board with a list per order status, and a card per order, so every staff member can see which craftsman is assigned to which order and what to track.
- **HubSpot:** contact sync (customer added or updated on each order; updated again on shipping-detail changes).
- **Benchmark:** Eliminates manual status handoffs across 12 stages; enforces uniform refund and cancellation rules; routes bulk and mid-craft exceptions to Slack.
- **Scope (reference only):** 12 event-driven Make scenarios.

### 6. Customer Support Triage Automation (Demo: Saltmarrow Chartworks)

- **What it does:** Merges email, form and follow-up inquiries; enforces an unoverridable safety urgency floor; searches SOPs and past tickets via vector similarity; drafts HTML Gmail replies (never auto-sent); caps follow-ups at 2 rounds per 48 hours (weekdays only); audits sent resolutions into Supabase — scales from a handful of tickets a day to high inbound volume, since the SOP search and vector archive grow with you.
- **Benchmark:** 100% human-reviewed outbound drafts; prevents infinite follow-up loops; builds a self-updating vector ticket archive.
- **Scope (reference only):** 3 workflows plus vector RAG.

### Drawer contents (per card)

Project header and full stack tags → "Download Full Case Study PDF" button (/Automation\_Portfolio.pdf) → tabbed diagram viewer with click-to-zoom lightbox → Operational Problem / How It Works / Guardrails and Edge-Case Handling / Modeled Scope Benchmark. No complexity tier anywhere in the drawer.

### Image files and tab labels

Files live in public/images/projects/ as `<slug>_page-000N.jpg`. Match each project by slug, never by number prefix (the file prefixes differ from card order). Tab labels are fixed as follows, in this order. Never use "Workflow N" labels and never assume page-0002 is Workflow 1.

**1-facebook-page-chat-agent** (PDF pages 1–4)

0001 Overview · 0002 Full Workflow · 0003 Validating the Request · 0004 Replying to the Customer

**2-ai-receptionist-voice-booking** (PDF pages 5–10)

0001 Overview · 0002 Checking Availability · 0003 Confirming the Booking · 0004 Rescheduling · 0005 Canceling · 0006 Call Results

**3-hr-evaluation-screening-assistant** (PDF pages 11–15)

0001 Overview · 0002 Full Workflow · 0003 Receiving & Scoring · 0004 Building the Questionnaire · 0005 Screening & Booking

**5-invoice-to-quickbooks** (PDF pages 22–25)

0001 Overview · 0002 System Map · 0003 Zap 1: Collect Invoices · 0004 Zap 2: Read, Check & Book

**6-lumina-crafts-order-processing** (PDF pages 26–39)

0001 Overview · 0002 All 12 Scenarios · 0004 Placing the Order · 0005 Special Orders · 0006 Assigning a Craftsman · 0007 Craftsman Progress · 0008 Finishing & Billing the Balance · 0009 Paying & Shipping · 0010 Tracking Delivery · 0011 Changing Shipping Details · 0012 Cancellations & Refunds · 0013 Trello Board Sync · 0014 Archiving Delivered Orders

Page-0003 (a decorative collage) is deleted from the images folder and has no tab. Do not renumber the remaining files. Lumina has 13 tabs.

**4-customer-support-triage-saltmarrow** (PDF pages 16–21)

0001 Overview · 0002 System Map · 0003 Main: Triage & Draft · 0004 Main: Follow-Up · 0005 Resolution Check & Ticket Save · 0006 Saving Escalated Tickets

Note: the file prefixes are 3 = HR, 4 = Triage, 5 = Invoice, 6 = Lumina, which differ from card order (4 = Invoice, 5 = Lumina, 6 = Triage). The slug picks the files; card order stays as listed in the table above.

Tab row requirements: horizontal scroll with no wrapping (Lumina's 13 tabs must work on mobile); only the active tab's image loads (lazy); the label is the image alt text and the lightbox caption.

## 5. Engagement Models (#services)

These are three service packages. They are not project complexity tiers and stay on the site.

| # | Package | Best for | Includes | CTA |
| --- | --- | --- | --- | --- |
| 01 | Workflow & Bottleneck Audit | Unsure which process to fix first | Process mapping, edge-case and failure-point audit, tool-stack recommendation, fixed-scope blueprint | Book an Audit Call |
| 02 | Single-Process Automation Build | One high-friction bottleneck (lead intake, invoicing, booking, triage) | End-to-end build in n8n, Make, Zapier or GHL; confidence and approval guardrails; real-scenario testing; SOP docs | Scope a Build |
| 03 | Multi-System Operations Architecture | Teams connecting CRM, payments, fulfillment, databases and AI agents | Multi-workflow architecture, custom webhooks and Apps Script, vector KB setup, Slack exception alerts, team handoff training | Plan a System |

## 6. How I Work — 5-Step Process (#process)

01 Discovery & Rules Mapping → 02 Confirmed Blueprint → 03 Jargon-Free Updates → 04 Edge-Case Stress Testing → 05 Documentation & Team Handoff

## 7. FAQ (#faq)

**Are these live client systems or sandbox builds?** All six case studies are complete, end-to-end architectures tested in sandbox or staging environments (for example QuickBooks, Square and EasyPost sandboxes) using realistic business rules and edge cases.

**How do you prevent AI hallucination or wrong messages to customers?** Every AI step is constrained by business rules, structured JSON validation and human-in-the-loop checkpoints: confidence thresholds (80% or higher for invoices), Gmail draft-only modes, and Slack escalation for sensitive cases.

**Who owns the workflows, API keys, and accounts?** You retain 100% ownership, built in your own n8n, Make, Zapier or GHL workspace with your credentials, with documentation so your team is never locked in.

**Does this work with GoHighLevel even though the case studies use HubSpot and Airtable?** Yes. CRM logic (dedup, pipeline stages, webhook triggers, follow-ups) transfers via native triggers, custom webhooks and API calls.

**What happens if a workflow breaks or an API changes?** Error-handling branches plus Slack and email failure alerts, so issues don't fail silently. Optional post-handoff maintenance retainers are available.

Benchmarks are modeled estimates from sandbox and staging testing, not measured live-production metrics, flagged as such in the table header and in each project's drawer.

## 8. Contact Footer (#contact)

Deep Navy band. **Headline:** "Have a process that feels slower or messier than it should be?" **Subtext:** "Send a quick overview or book a 20-minute discovery call—no pressure, just a practical conversation about whether automation fits." A burnt-orange Book a Discovery Call button plus profile buttons, wired to these constants in src/data/portfolioData.ts:

- CALENDLY\_URL = https://calendly.com/ronaldjames-montebon-va/discoverycall
- UPWORK\_URL = https://www.upwork.com/freelancers/\~011fafc5bcee22906e?mp\_source=share
- LINKEDIN\_URL = https://www.linkedin.com/in/ronald-james-montebona1776a331
- ONLINEJOBS\_URL = https://www.onlinejobs.ph/jobseekers/info/5429997
- EMAIL\_ADDRESS = ronaldjames.montebon.va@gmail.com

These were copied from the previous blueprint, where two long URLs were line-wrapped. Test every link from the live site before publishing, especially LinkedIn and Calendly. All external links open in a new tab (see Section 12).

## 9. Build Plan and Status (Freebuff, 3 prompts)

**Prompt 1 — Foundation, Theme and Positioning:** design system (Section 1), sticky header with nav order Systems → Services → Process → About → FAQ, Hero (#hero), Approach (#approach). Data stays modular in src/data/portfolioData.ts; components are named predictably (HeroSection.tsx, ApproachSection.tsx).

**Prompt 2 — Interactive 6-Project Grid and Drawer (#projects):** filter pills All (6), n8n, Make.com, Zapier, Customer Ops, Back-Office, using the tags in Section 4. 2-column grid, 1px navy border and 4px orange bottom-right accent, stack tags, one benchmark highlight (no complexity badge), "View Architecture & Workflows →" trigger opening a slide-over drawer (modal on mobile) per the drawer contents in Section 4.

**Prompt 3 — Services, Process, About, FAQ, Contact:** Sections 5–8, including the per-package CTAs (Book an Audit Call / Scope a Build / Plan a System).

**Status as of December 10, 2026 (as reported by Freebuff):**

- Prompts 1–3 complete.
- Headshot live in About.
- "Download Full Case Study PDF" verified (public/Automation\_Portfolio.pdf, 39 pages, about 23 MB).
- Real diagram images wired into all 6 drawers with named tab labels; Lumina page-0003 removed; lightbox working; changes merged to main and pushed.
- Tier removal from cards and drawers: complete, merged to main. New-tab external links: complete, merged to main. The Section 12 self-check is the remaining build step.

## 10. Asset and Credit Management

1. **Images:** workflow diagrams are JPGs in public/images/projects/, named `<n>-<slug>_page-000N.jpg`, referenced by slug and page number in portfolioData.ts. No spaces in file names.
2. **Full deck:** public/Automation\_Portfolio.pdf (v13, 39 pages), linked from each drawer's download button.
3. **Hitting the free-tier cap:** enable GitHub Sync, clone locally (or use Codespaces, VS Code or Cursor). All copy, links and image paths live in src/data/portfolioData.ts and can be edited with zero credits.
4. **UI polish without credits:** use accessible Drawer, Accordion and Lightbox components from shadcn/ui, Tailwind UI or Radix Primitives in src/components/ui/.

## 11. Multi-Account Build Continuation Protocol (Freebuff → Lovable)

**Primary tool:** Freebuff, with sessions connected to a GitHub repo so work can resume on a different account or device. **Fallback:** Lovable, using the same GitHub-sync approach.

**Rotation when you hit a session or credit limit:** Freebuff Account 1 → Freebuff Account 2 → Freebuff Account 3 → Lovable Account 1 → Lovable Account 2.

The constant across every account and tool is one GitHub repo (https://github.com/ronald-automation/ronald-automation-portfolio.git). Never end a session without updating BUILD\_LOG.md and pushing.

### BUILD\_LOG.md template (repo root)

```
# Build Log — AI Automation Specialist Portfolio
## Last updated
[date, time, which account/tool]
## Status
- [x] Prompt 1 — Foundation, Theme & Positioning
- [x] Prompt 2 — Project Grid + Drawer (6 case studies, filters)
- [x] Prompt 3 — Services, Process, About, FAQ, Contact
- [x] Image assets exported and placed in public/images/projects/
- [x] Full PDF deck placed at public/Automation_Portfolio.pdf
- [x] Headshot added
- [x] Tier/complexity removal confirmed
- [x] External links open in a new tab
- [ ] Pre-publish self-check passed (Section 12: links, filters, benchmark labels, mobile)
- [ ] Site metadata added (title, description, favicon, share image)
- [ ] Published and proofread
## What's actually done right now
[Concrete bullet list]
## Next exact step
[One specific instruction]
## Known issues / half-finished bits
[Anything mid-edit or placeholder]
## Reference
Full spec: this Streamlined Blueprint (v2) doc — [Insert Doc Link]
```

### Resume prompt (paste into any new Freebuff or Lovable session)

```
I'm continuing an existing project, not starting a new one. This repo already has code in it.
1. Open BUILD_LOG.md at the repo root and read it fully before doing anything else.
2. Treat "Next exact step" in that file as your only instruction for this session. Do not re-build or restructure anything marked done.
3. Full design/content spec (if needed) is the Streamlined Blueprint (v2) doc: [Insert Doc Link]. Follow its design tokens (#0F1E36 navy, #D9531E burnt orange, #F8FAFC canvas, Plus Jakarta Sans + JetBrains Mono) exactly. Do not introduce a new palette or font. The site has NO project complexity tiers or badges; do not add them. Keep project card order and drawer tab labels exactly as the spec lists them. All external links open in a new tab (target="_blank" rel="noopener noreferrer").
4. Work only on the next step. When you stop (credit limit, end of session, or task done), update BUILD_LOG.md yourself: tick off what you finished, write the new "Next exact step", and note today's date and which account you were on.
5. Commit and push before you stop, so the next session picks up from git, not from this chat.
```

Freebuff threads run in the cloud and connect to a GitHub repo, so switching accounts only means authenticating the new account against the same repo. Track per-account usage yourself, since there is no fixed public limit. Lovable follows the same BUILD\_LOG.md convention.

## 12. Pre-Publish Checklist and Site Metadata

The site is ready to publish once the checks below pass. Run the self-check prompt in Freebuff first (report only), then fix whatever it flags.

### Link behavior (site-wide rule)

- Every external https link opens in a new tab with target="\_blank" and rel="noopener noreferrer": header CTA, hero CTA, package CTAs, contact footer and profile buttons.
- Each external link carries a visually hidden "(opens in a new tab)" label for screen readers. The visible design does not change.
- Internal anchors (#top, #projects, #services, #process, #faq, #contact) and the mailto link stay in the same tab. The PDF download button keeps its download behavior; if it has no download attribute, it opens in a new tab.
- All URLs come from the constants in src/data/portfolioData.ts. No URL is hard-coded in a component.

### Self-check (report only, no changes)

- [ ] Filter pills: All shows 6 cards; n8n shows Facebook, AI Receptionist, HR and Triage; Make.com shows Lumina; Zapier shows Invoice; Customer Ops shows Facebook, AI Receptionist, Lumina and Triage; Back-Office shows HR, Invoice and Lumina.
- [ ] Benchmark wording: the "modeled estimates" label is visible in the table header and in every drawer. The AI Receptionist says "outside staffed hours" and never a plain "24/7" (the Facebook agent's "sub-5-second 24/7 response" is correct as written).
- [ ] Contact links: all five open the right page in a new tab, and each URL matches the constants in Section 8.
- [ ] Mobile (390px) and tablet (768px): nav, drawer as a modal, lightbox open and close, Lumina's 13 tabs scroll, and the page never scrolls sideways.
- [ ] Live URL: the PDF download works, and the page loads with no console errors or 404s.
- [ ] Proofread the live copy once.

### Site metadata (proposed, edit freely)

| Item | Value |
| --- | --- |
| Page title | Ronald James Montebon — AI Automation Specialist (n8n, Make.com, Zapier) |
| Meta description | AI automation specialist building n8n, Make.com and Zapier workflows with guardrailed AI agents. Explore 6 systems and book a discovery call. |
| Favicon | RJM monogram in navy #0F1E36 with an orange #D9531E accent |
| Share image | 1200×630: navy band, RJM monogram, the hero headline, design-system tokens only. Add og:title, og:description, og:image and twitter:card tags. |

### Optional polish

- [ ] Add an "About" link to the nav, between Process and FAQ, and update the nav order in Section 2.
- [ ] Fix the typos inside the diagrams ("Repsonse" in Facebook, "Donwload" in HR): correct the node names in n8n, re-export the pages, and replace the JPGs under the same file names.
- [ ] Remove the decorative collage slide (page 28) from the downloadable PDF. The PDF drops to 38 pages and Lumina's range becomes 26–38; update the ranges in Section 4 if you do this.
- [ ] Compress the PDF (currently about 23 MB) if download speed is a concern.

## 13. Open Items

**Still blank**

- This doc's share link, for the resume prompt: \[Insert Doc Link\]
- Freebuff plan limits: \[Confirm\]
