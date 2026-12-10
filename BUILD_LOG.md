# Build Log — AI Automation Specialist Portfolio

## Last updated
December 10, 2026 — Pre-publish self-check passed; site published. Account: Freebuff, denciotigs@gmail.com.

## Status
- [x] Prompt 1 — Foundation, Theme & Positioning (header, hero, approach)
- [x] Prompt 2 — Project Grid + Drawer (6 case studies, filters)
- [x] Prompt 3 — Services, Process, About, FAQ, Contact
- [x] Image assets exported and placed in public/images/projects/
- [x] Full PDF deck placed at public/Automation_Portfolio.pdf
- [x] Headshot added (optional, later)
- [x] Pre-publish self-check passed (Section 12: links, filters, benchmark labels, mobile)
- [x] Site metadata added (page title, meta description, RJM favicon, 1200×630 share image, Open Graph + Twitter tags)
- [x] Published and proofread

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
- Self-check on December 10, 2026 passed, with no fixes needed: filters return the exact Section 12 counts; all 9 external links open a new tab with the right `target`/`rel`; anchors and both `mailto:` links stay in the same tab; all 6 drawers open and close, and their tab labels match Section 4; every tab image loads; the lightbox opens and closes; every drawer shows the modeled-estimate label; the PDF and headshot return 200; no console errors; no sideways scroll at 390px or 768px; Lumina's 13 tabs scroll on mobile; the headshot and all copy were checked.
- Site metadata in `index.html`: title and description per Section 12, `<link rel="icon" href="/favicon.svg">`, `og:type`, `og:title`, `og:description`, `og:image`, `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`, `twitter:image`. Assets: `public/favicon.svg` (RJM on navy with an ember accent square) and `public/share-image.png` (1200×630, navy dot grid, RJM badge, hero headline in Plus Jakarta Sans; built from SVG with only the design tokens). `og:image` and `twitter:image` are absolute and point at the live domain.
- Deployed on December 10, 2026 at 09:00 UTC to Freebuff Sites (commit `893fcc5`, production, published). Live URL: https://ronald-automation-portfolio-7njshi.freebuff.site. The live site confirms the Calendly fix (`/ronaldjames-montebon-va/discovery-call`), the wider 1360px desktop layout, and the new page title, favicon, share image and Open Graph/Twitter tags.
- Published on Freebuff Sites. Live URL: https://ronald-automation-portfolio-7njshi.freebuff.site (preview: https://ronald-automation-portfolio-7njshi-preview.freebuff.site). Probing the live URL shows 200, 6 cards, all drawer images and the PDF loading, and no console errors. The 22 MB PDF is served as a static asset.

## Next exact step
Publish via Vercel or Netlify (connect the GitHub repo), since Freebuff's own Publish button isn't the final destination.

## Known issues / half-finished bits
- Nav links `#services`, `#process`, `#faq` now point at real sections.
- The drawer's "Download Full Case Study PDF" points at `/Automation_Portfolio.pdf`, which is now in `public/`.
- FAQ questions and answers use the exact blueprint wording supplied for Prompt 3.
- Contact is the navy band in `SiteFooter.tsx`, with a Calendly CTA and four profile links.
- RESOLVED: filter tag assignment per project is now fixed per BLUEPRINT.md Section 4, and the live filters match it (All 6, n8n 4, Make.com 1, Zapier 1, Customer Ops 4, Back-Office 3).
- RESOLVED: for the HR Evaluation & Screening Assistant, interview scheduling and screening-question generation share one workflow, shown together under the "Screening & Booking" tab, per BLUEPRINT.md Section 4.
- Freebuff plan's exact session/usage limits: not documented anywhere — track manually per account.
- Doc link for the Reference section below: not yet inserted.

## Reference
Full spec: "AI Automation Portfolio — Streamlined Blueprint" — [Insert Doc Link]
