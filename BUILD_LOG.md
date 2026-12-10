# Build Log — AI Automation Specialist Portfolio

## Last updated
December 10, 2026 — Hero dot-grid pulse replaced by a directional scan sweep; build log consolidated to match the live site.

## Status
- [x] Prompt 1 — Foundation, Theme & Positioning
- [x] Prompt 2 — Project Grid + Drawer (6 case studies, filters)
- [x] Prompt 3 — Services, Process, About, FAQ, Contact
- [x] Image assets, full PDF deck and headshot in place
- [x] Site metadata (title, description, favicon, share image, Open Graph + Twitter tags)
- [x] Published on Freebuff Sites and proofread
- [x] Layout refinement round (width step, two-column Approach, About, hero run-log card, FAQ booking card)
- [x] Hero dot-grid scan sweep (decorative, reduced-motion aware)

## Stack and structure
- Vite + React 18 + TypeScript + Tailwind 3, one page at `/`.
- Design tokens in `tailwind.config.js`: canvas `#F8FAFC`, ink `#0F1E36`, ember `#D9531E`, grid `#CBD5E1`. Dot grid is 20px spacing, 1px dots.
- Fonts: Plus Jakarta Sans (headings/body) and JetBrains Mono (labels, badges, step numbers) from Google Fonts.
- All copy lives in `src/data/portfolioData.ts`. All external URLs are constants at the top of that file (`CALENDLY_URL`, `UPWORK_URL`, `LINKEDIN_URL`, `ONLINEJOBS_URL`, `EMAIL_ADDRESS`); no URL is typed inside a component.
- Components: `Header.tsx`, `HeroSection.tsx`, `ApproachSection.tsx`, `ProjectsSection.tsx` + `ProjectCard.tsx` + `ProjectDrawer.tsx`, `ServicesSection.tsx`, `ProcessSection.tsx`, `AboutSection.tsx`, `FaqSection.tsx`, `SiteFooter.tsx`.

## What is done on the live site
### Layout and shell
- Container width steps from 1360px to 1560px at 1680px and wider, so side margins stay under about 10%. `.shell` in `src/index.css`.
- Approach section is two-column on desktop: heading and lead sit side by side.
- Services cards are equal height, and each card button sits at the bottom of its card.

### Copy
- Hero subheadline, Projects intro and Services lead were revised. `docs/BLUEPRINT.md` Sections 3 and 9 were kept in sync.
- All 6 project "What it does" blurbs now end with a scalability clause. `docs/BLUEPRINT.md` Section 4 matches.
- Lumina drawer: steps 5 and 7 corrected, and the guardrails bullet now matches the actual build behavior.
- Drawer tab rows show left/right arrows, on all 6 drawers.

### Sections
- `#hero`: kicker, headline, subheadline, 2 CTAs, tool strip, and the example run-log card (steps 01–04, AUTO/HUMAN badges, HUMAN APPROVAL footer, LIVE indicator).
- `#projects`: 6 cards on the dot grid, 6 filter pills, slide-over drawer (full screen on mobile) with stack tabs, workflow diagram images and a click-to-zoom lightbox.
- `#services`: 3 numbered engagement cards.
- `#process`: 5-step tracker, horizontal on desktop and vertical on mobile.
- `#about`: two-column. Headshot in a bordered ember frame with the "RJM / AI AUTOMATION SPECIALIST" caption at 4:5; Core Stack badges sit in the right column, under the paragraph.
- `#faq`: 5-item accordion (one open at a time). A compact "Still Have Questions?" card sits beside the accordion on desktop and stacks below it on tablet and mobile. Its button uses `CALENDLY_URL` from `portfolioData.ts`.
- `#contact`: navy band with the Calendly CTA and the Upwork, OnlineJobs.ph, LinkedIn and Gmail links.
- Nav order: Systems, Services, Process, About, FAQ. `docs/BLUEPRINT.md` Sections 2 and 9 match.

### Hero run-log card
- The card fills its column at 1440px (400px) and at 1680/1920px (460px), up from a fixed 340px. Header, row padding, step numbers, labels, detail text, badges and footer scale up with it on desktop only. Content and styling are unchanged.

### Hero dot-grid scan sweep and parallax
- Decorative layers inside `#hero` only. The dot pattern and its 20px spacing are unchanged. The earlier 22 scattered pulsing dots were removed: isolated random flickers did not read as motion.
- Sweep, CSS only: a second copy of the dot grid sits inside the grid layer, with darker 1.7px dots. A soft 190px diagonal band in `mask-image` (fade in, solid centre, fade out) reveals only the dots under it, so the dots light up in sequence as the band passes. `mask-position` animates from bottom-right to top-left over 8s, linear and endless. No JS runs per frame.
- Parallax, unchanged: the grid sits on its own layer with an 80px overhang top and bottom. A passive scroll listener, one rAF per scroll burst, sets `translate3d(0, scrollY * 0.5, 0)` capped at 70px. The layer is composited, so scrolling stays smooth, and nothing runs while the page is idle. The sweep lives inside this layer, so the lit dots stay on the same grid when the page scrolls.
- Mask-only animation on a `pointer-events: none`, `aria-hidden` layer, so no layout shift, no pointer interference and minimal repaint.
- `prefers-reduced-motion: reduce` sets `display: none` on the sweep layer, so the hero shows the plain static grid, the grid layer is forced to `transform: none`, and the scroll listener is skipped.

### Links and behavior
- New-tab links carry `target="_blank"`, `rel="noopener noreferrer"` and an `sr-only` "(opens in a new tab)" note: header CTA (desktop and mobile menu), hero primary CTA, 3 Services buttons, the FAQ booking button, the footer CTA and the Upwork, OnlineJobs.ph and LinkedIn buttons.
- Same-tab on purpose: `#hero`, `#projects`, `#services`, `#process`, `#about`, `#faq` anchors, both `mailto:` links, and the drawer's "Download Full Case Study PDF" (it has `download`).
- No code uses `window.open` or `window.location` for links.

### Metadata and hosting
- `index.html`: title, description, `favicon.svg`, `og:type`, `og:title`, `og:description`, `og:image`, `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`, `twitter:image`. Share image is 1200×630 at `public/share-image.png`.
- Live: https://ronald-automation-portfolio-7njshi.freebuff.site (Freebuff Sites, production, published). Preview: https://ronald-automation-portfolio-7njshi-preview.freebuff.site.
- In-repo docs: `docs/BLUEPRINT.md` (full spec). The PDF deck is at `public/Automation_Portfolio.pdf` and is served as a static asset.

## Checks run
- `npm run build` (tsc + vite) passes.
- Live checks: filters match the blueprint counts; all external links open a new tab with the right `target`/`rel`; anchors and both `mailto:` links stay in the same tab; all 6 drawers open, close, and their tab labels match Section 4; every tab image loads; the lightbox opens and closes; the modeled-estimate label shows in every drawer; the PDF and headshot return 200; no console errors; no sideways scroll at 390px or 768px.
- About, nav and hero-card checks: at 390/768/1440/1680/1920 the Core Stack sits in the right column under the paragraph; the headshot renders 418×523 at 1440/1680/1920; the run-log card fills its column with 0px gaps; "About" scrolls to `#about` on desktop and in the mobile menu.
- FAQ card checks: beside the accordion at 1440 and 1920, below it at 768 and 390; button opens `https://calendly.com/ronaldjames-montebon-va/discovery-call` in a new tab.
- Sweep checks at 1440px on the live site: four stills taken at 0, 2, 4 and 6 seconds of the 8-second loop show the lit band at the top-left corner, then the left/centre, then centre-right, then the bottom-right corner. `mask-position` read 86%, 65%, 40% and 15% at those shots. No console errors, no failed requests, hero height 914.9px before and after, about 16.8ms per frame while scrolling. Parallax still reads `translate3d(0, 60px, 0)` at 120px of scroll. With reduced motion emulated the sweep layer is `display: none`, 0 running animations, and the grid layer keeps `transform: none` after scrolling.

## Next exact step
Publish via Vercel or Netlify (connect the GitHub repo), since Freebuff's own Publish button isn't the final destination. Repo: https://github.com/ronald-automation/ronald-automation-portfolio.

## Known issues / open items
- Freebuff plan's exact session/usage limits: not documented anywhere — track manually per account.
- Doc share link for the Reference section: still blank, not yet inserted.

## Reference
Full spec: "AI Automation Portfolio — Streamlined Blueprint" — [Insert Doc Link]
