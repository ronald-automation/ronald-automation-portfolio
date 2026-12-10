# Build Log — AI Automation Specialist Portfolio

## Last updated
December 10, 2026 — Prompt 3 built (services, process, about, FAQ, contact).

## Status
- [x] Prompt 1 — Foundation, Theme & Positioning (header, hero, approach)
- [x] Prompt 2 — Project Grid + Drawer (6 case studies, filters)
- [x] Prompt 3 — Services, Process, About, FAQ, Contact
- [x] Image assets exported and placed in public/images/projects/
- [ ] Full PDF deck placed at public/Automation_Portfolio.pdf
- [ ] Headshot added (optional, later)

## What's actually done right now
- Vite + React 18 + TypeScript + Tailwind 3 scaffold, one page at `/`.
- Design tokens in `tailwind.config.js`: canvas `#F8FAFC`, ink `#0F1E36`, ember `#D9531E`, grid `#CBD5E1`. Dot grid is 20px spacing.
- Fonts: Plus Jakarta Sans (headings/body) and JetBrains Mono (labels, badges, step numbers) from Google Fonts.
- All copy lives in `src/data/portfolioData.ts`.
- Components: `Header.tsx` (sticky, monogram RJM, 4-item nav, booking CTA, mobile menu), `HeroSection.tsx` (kicker, headline, subheadline, 2 CTAs, tool strip, example run-log card), `ApproachSection.tsx` (3-column comparison table).
- `ServicesSection.tsx` (`#services`, 3 numbered engagement cards), `ProcessSection.tsx` (`#process`, 5-step tracker, horizontal on desktop and vertical on mobile), `AboutSection.tsx` (`#about`, bordered portrait frame with the headshot at `/images/headshot.webp` and stack badges), `FaqSection.tsx` (`#faq`, 5-item accordion, one item open at a time).
- `SiteFooter.tsx` (`#contact`): navy band with the Calendly CTA and the Upwork, OnlineJobs.ph, LinkedIn and Gmail profile links. All URLs live at the top of `portfolioData.ts` (`CALENDLY_URL`, `UPWORK_URL`, `LINKEDIN_URL`, `ONLINEJOBS_URL`, `EMAIL_ADDRESS`).
- `ProjectsSection.tsx` + `ProjectCard.tsx` + `ProjectDrawer.tsx`: `#projects` with 6 cards on the dot grid, 6 filter pills, and a slide-over drawer (full-screen on mobile) with stack tabs, real workflow diagram images and a click-to-zoom lightbox. The cards show the system number, stack and benchmark; the drawer shows the system number, stack, tabs and lightbox.
- External links that already carry `target="_blank"`, `rel="noopener noreferrer"` and an `sr-only` "(opens in a new tab)" note:
  - Header: "Book a Discovery Call" on desktop, and the same button in the mobile menu.
  - Hero: "Book a Discovery Call" primary CTA.
  - Services: "Book an Audit Call", "Scope a Build" and "Plan a System".
  - Footer: the navy "Book a Discovery Call" CTA, and the Upwork, OnlineJobs.ph and LinkedIn profile buttons.
  - All of these use `CALENDLY_URL`, `UPWORK_URL`, `LINKEDIN_URL` or `ONLINEJOBS_URL`; no URL is typed in a component.
- Same tab on purpose: the `#hero`, `#projects`, `#services`, `#process` and `#faq` anchors, the `mailto:` links (footer email text and the Gmail profile button), and the drawer's "Download Full Case Study PDF" (it has `download`).
- No code uses `window.open` or `window.location` for links.
- All six systems, diagram images, guardrails and modeled benchmarks live in `projects` in `portfolioData.ts`. The `images` array lists each diagram page with its own tab label. Page numbers can skip (Lumina has no page 3), so every entry names its page.
- `npm run build` passes (tsc + vite).

## Next exact step
Run the pre-publish self-check: proofread the copy, view the headshot, open the PDF, open each project drawer, click each CTA once, then publish.

## Known issues / half-finished bits
- Nav links `#services`, `#process`, `#faq` now point at real sections.
- The drawer's "Download Full Case Study PDF" points at `/Automation_Portfolio.pdf`, which is now in `public/`.
- FAQ questions and answers use the exact blueprint wording supplied for Prompt 3.
- Contact is the navy band in `SiteFooter.tsx`, with a Calendly CTA and four profile links.
- Filter tag assignment per project: still not confirmed as final.
- HR Evaluation & Screening Assistant: still needs the decision on which 2 of 4 actions share one workflow.
- Freebuff plan's exact session/usage limits: not documented anywhere — track manually per account.
- Doc link for the Reference section below: not yet inserted.

## Reference
Full spec: "AI Automation Portfolio — Streamlined Blueprint" — [Insert Doc Link]
