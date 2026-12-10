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
- Every outbound link (Calendly, Upwork, OnlineJobs.ph, LinkedIn) opens in a new tab with `target="_blank"` and `rel="noopener noreferrer"`, and carries a screen-reader-only "(opens in a new tab)" note. Internal anchors, the mailto link and the PDF download stay in the same tab. All URLs still come from the constants in `portfolioData.ts`.
- All six systems, diagram images, guardrails and modeled benchmarks live in `projects` in `portfolioData.ts`. The `images` array lists each diagram page with its own tab label. Page numbers can skip (Lumina has no page 3), so every entry names its page.
- `npm run build` passes (tsc + vite).

## Next exact step
Publish the site, then proofread the copy on the live page.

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
