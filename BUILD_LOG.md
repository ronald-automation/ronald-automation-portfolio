# Build Log — AI Automation Specialist Portfolio

## Last updated
December 11, 2026 — Content-accuracy pass on two drawer texts (AI Receptionist Call Results step, HR rejection wording). `npm run build` passes, and the new text is live on the new Freebuff Sites URL `https://ronald-automation-portfolio-dstmz9.freebuff.site/`. The Vercel deploy is still open and needs the owner's Vercel account.

## Status
- [x] Prompt 1 — Foundation, Theme & Positioning
- [x] Prompt 2 — Project Grid + Drawer (6 case studies, filters)
- [x] Prompt 3 — Services, Process, About, FAQ, Contact
- [x] Image assets, full PDF deck and headshot in place
- [x] Site metadata (title, description, favicon, share image, Open Graph + Twitter tags)
- [x] Published on Freebuff Sites and proofread
- [x] Layout refinement round (width step, two-column Approach, About, hero run-log card, FAQ booking card)
- [x] Hero dot-grid scan sweep (decorative, reduced-motion aware)
- [x] Sweep on all dot-grid sections, scroll reveals on white sections, margin accent lines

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

### Motion round: sweep on every dot-grid section, white-section reveals, margin lines
- Sections that use the dot grid, from `docs/BLUEPRINT.md` Section 1: `#hero`, `#projects`, `#process`. All three now render the same shared `DotGridLayer` component (`src/components/DotGridLayer.tsx`): one static grid, plus the masked darker copy that the soft 190px diagonal band reveals. Band travels bottom-right to top-left over 8s, linear, endless. One implementation, used three times.
- The solid-white reading sections stay animation-free in the background: `#approach`, `#services`, `#about`, `#faq`. They no longer carry the `dot-grid` class, so no dots and no sweep there. The contact footer is navy and also has no sweep.
- Hero-only parallax is unchanged and still hero-only: the `parallax` prop on `DotGridLayer` adds the 80px overhang and the 0.5x, 70px-capped scroll shift. The other two sections draw a flat, stationary grid.
- Sweeps pause while their section is off-screen: one IntersectionObserver per section sets `animation-play-state`. At the top only the hero sweep runs; at `#process` only that one runs.
- Scroll reveals (`src/hooks/useScrollReveal.ts`): every `[data-reveal]` element inside a white section fades and rises 20px into place, once, when about 20% of it enters the viewport. Elements taller than 80% of the viewport reveal on first contact. Each element is unobserved after its reveal, so scrolling up and back down never replays it. Stagger: 60-120ms for heading and lead, 90-100ms between comparison cards, the three service cards and the five FAQ rows, and 280ms for the FAQ booking card. The reveal is a CSS animation, not a transition, so the service card hover lift keeps its own 150ms timing after the reveal ends.
- Margin accent lines (`src/components/MarginLines.tsx`): one 2px ember line per side gutter of each white section, placed 20px outside the shell so it never crosses the content, and shown only from 1400px wide where the gutter exists. The line sits at 20% ember opacity at rest. An 88px soft ember pulse travels top to bottom every 5s, clipped to the line, with the right line offset half a cycle so the two sides do not flash together. The pulse moves by `transform` on a full-height wrapper, so it stays on the compositor and does not repaint the section.
- Reduced motion: `display: none` on every `.sweep-dots` and every `.margin-line-pulse`, and `[data-reveal]` is forced to `opacity: 1` with no animation. Content shows in its final state at once.
- All three effects live on `pointer-events: none`, `aria-hidden="true"` layers, or on decorative opacity only, so no interactive element, click target or layout box changes.

### Readability round: text that sat straight on the dots
- Exposed text found in the three sweep sections. `#hero`: the kicker line, the `h1`, the subheadline, and the `TOOLING` label of the capability row (the chips beside it were already white boxes). `#projects`: the `04 / Systems` eyebrow, the `h2`, the lead paragraph, and the `Showing N of 6 systems` caption. `#process`: the `05 / PROCESS` eyebrow, the `How I Work` heading, the lead paragraph, and every step title and description, which floated under the numbered box.
- Backing style reused, not new: the 1px `ink` border on a white fill that the service cards, project cards and hero chips already use. No shadow, no new radius, no new colour.
- `#process` steps: the numbered box is now the header strip of one card per step. Each card is a single `border border-ink bg-white` box with a `border-b border-grid` divider, the number in its old bordered white square, a `/ STEP` mono label, then the title and description inside the same card. The connector lines between numbers are gone, because they cannot cross card borders. Grid stays 5 columns from 768px and one column below it.
- Header text: each dot-grid section opens with one white `border border-ink` plate that holds its eyebrow, heading and lead. Hero plate and the hero capability label chip use the same border as the run-log panel; project and process plates use the same border as their own cards.
- The dots and the sweep still run behind all of this. Nothing was removed; a white surface now sits between the text and the moving dots.

### Ember accent on the new plates
- Accent reused, not new: the existing `shadow-offset-ember` class from `tailwind.config.js` (`box-shadow: 4px 4px 0 0 #D9531E`), the same one on the project cards, the hero run-log panel, the About frame and the FAQ booking card. No new colour, size, offset or variant.
- Applied to: the 5 `#process` step cards, the `#hero` intro plate, the `#hero` `TOOLING` chip, the `#projects` header plate, and the `Showing N of 6 systems` caption chip. The `#process` header plate got it too, so both dot-grid header plates match.
- Borders, white fill, copy, padding, grid columns and breakpoints are unchanged from the readability round. The offset is a `box-shadow`, so it takes no layout space and the sweep layers behind the panels stay as they were.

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
- Motion round checks at 1440px on the live site (deployment `dep-3eae524b-motion-round-20261210-3`): three `.dot-grid-layer` elements exist, for `#hero`, `#projects` and `#process`, and none in the four white sections. Stills of `#projects` 2s apart show the lit band at the top-left corner, then centre-right.
- Reveal checks: at page load 0 of 22 revealed elements are visible (opacity 0); after scrolling, all 22 are at opacity 1. An `animationstart` counter recorded exactly one start per element (22 total) across a full scroll down, back to the top and down again, so nothing replays.
- Margin line checks: three stills of the `#services` left gutter 1.4s apart put the pulse at 666px, 155px and 508px down an 815px line. The lines are hidden below 1400px wide (`display: none` at 390px), and the page has no sideways scroll at 390px.
- Reduced motion emulated across all three effects: 3 sweep layers `display: none`, 8 pulses `display: none`, all 22 reveal elements at opacity 1, and `document.getAnimations().length` is 0. The hero grid layer stays at `transform: none` after scrolling.
- Parallax unchanged: `matrix(1, 0, 0, 1, 0, 60)` at 120px of scroll. No console errors and no failed requests during a full load, scroll to `#faq` and back. Cumulative layout shift recorded 0.0001.
- Frame timing: 16.7ms per frame with all animations paused, 23-31ms while scrolling with the sweep and pulses running in this cloud browser. The numbers vary run to run on the shared VM, and no CSS change (layer promotion, containment, `will-change`) moved them.
- Readability round checks on the live site (deployment `dep-3eae524b-process-cards-20261210-1`): stills of `#process` before and after at 1440px, plus after at 768px and 390px. All 5 step cards read `0.8px` (1 CSS px at this zoom) `rgb(15, 30, 54)` border on `rgb(255, 255, 255)` fill, all 202px tall at 1440px, so the titles and descriptions now sit on white. Header plates exist in `#hero`, `#projects` and `#process`. Three `.sweep-dots` layers still run, one `running` and two `paused` off-screen. Layout shift at load is 0, no console errors, no sideways scroll at 390px or 768px, and no element in the three sections crosses the viewport edge at those widths. Hero plate measures 350px inside a 390px viewport.
- Ember accent checks on the live site (deployment `dep-3eae524b-ember-accent-20261210-1`): all 5 `#process` step cards, the `#process` and `#projects` header plates, the `#hero` intro plate, the `TOOLING` chip and the `Showing 6 of 6 systems` chip read the same computed shadow as the reference project card and hero run-log panel: `rgb(217, 83, 30) 4px 4px 0px 0px`. Stills of `#process` and `#hero` at 1440px show the accent on the right and bottom edges. Three `.sweep-dots` layers still present, layout shift at load 0, no console errors, and no sideways scroll or element past the viewport edge at 390px or 768px.
- Sweep checks at 1440px on the live site: four stills taken at 0, 2, 4 and 6 seconds of the 8-second loop show the lit band at the top-left corner, then the left/centre, then centre-right, then the bottom-right corner. `mask-position` read 86%, 65%, 40% and 15% at those shots. No console errors, no failed requests, hero height 914.9px before and after, about 16.8ms per frame while scrolling. Parallax still reads `translate3d(0, 60px, 0)` at 120px of scroll. With reduced motion emulated the sweep layer is `display: none`, 0 running animations, and the grid layer keeps `transform: none` after scrolling.

## Session note — December 11, 2026 (new Freebuff account)
- Workspace was 16 commits behind `origin/main`; synced by fast-forward to `1220f26`. No branch held unmerged work.
- `npm ci` and `npm run build` pass.
- Re-checked on the dev build: the three `.sweep-dots` layers exist only in `#hero`, `#projects` and `#process` (hero running, the other two paused while off-screen); 22 `[data-reveal]` elements start hidden; 8 margin lines exist and are hidden below 1400px; the 5 `#process` step cards carry `shadow-offset-ember`; no sideways scroll at a 432px viewport.
- `CALENDLY_URL` (`.../discovery-call`) loads the live 20-minute Discovery Call page. The old `.../discoverycall` path returns a Calendly 404.
- Deploy blocked: this workspace has no `VERCEL_TOKEN`, no Netlify token and no Vercel CLI. The Vercel import must be started from the owner's Vercel account (see next step).

## Session note — December 11, 2026 (content-accuracy fix)
- AI Receptionist drawer, step 5 "Log the outcome" (the Call Results step): the detail now reads "After the call, the session's information and summary are saved in Airtable for further review." The step that the brief quoted ("During every call, unresponsive callers are reminded right away...") does not exist anywhere in the repo; step 5 is the Call Results step and was the only match in intent.
- HR drawer: step 3 is now "Shortlist or flag for review", with the note that candidates below the line are marked rejected in Airtable but no rejection email is sent automatically. The guardrails bullet now says the rejected status is recorded internally and no automated rejection message reaches a candidate.
- The HR "Full Workflow" diagram confirms the behavior: the false branch of "Applicant a Potential Hire?" goes to an Airtable `Rejected` (update: record) node, and that branch has no email node.
- No other copy implied that rejection never happens. The HR summary and benchmark only mention shortlisted candidates and recruiter review, which stays true.
- `docs/BLUEPRINT.md` Section 4 gained the two canonical lines: the Call Results copy, and a rejection-wording rule that bans "never reject" / "no automated rejection is sent" / "the system never sends a rejection".
- Re-published on Freebuff Sites under the new account. The old site `ronald-automation-portfolio-7njshi.freebuff.site` belongs to the previous account and cannot be updated from here, so the live URL is now `https://ronald-automation-portfolio-dstmz9.freebuff.site/`. `freebuff/worker.js` + `freebuff/manifest.json` are the static-asset deploy helper for Sites.
- Checked on that live URL in a browser: both drawers show the new text, the three old phrases are absent, the PDF returns 200, and no console errors fired.

## Session note — December 11, 2026 (diagram image corrections)
- Replaced `2-ai-receptionist-voice-booking_page-0002.jpg` ("Checking Availability") and `_page-0006.jpg` ("Call Results") with the corrected diagrams from the owner: new node labels on 0002, and 0006 now reads "Saving the call results" with the Airtable summary line.

## Next exact step
Deploy to Vercel. Owner action first: sign in at vercel.com with GitHub, choose "Add New → Project", import `ronald-automation/ronald-automation-portfolio`, and confirm these settings: Framework preset Vite, Build command `npm run build`, Output directory `dist`, Install command `npm ci`, Node.js 20.x, no environment variables, no SPA rewrite. Then paste the live `*.vercel.app` URL here, re-run the Section 12 link and mobile checks on that URL, and replace the Freebuff live URL in this file.

## Known issues / open items
- `docs/BLUEPRINT.md` Section 8 still lists the old `CALENDLY_URL` value (`.../discoverycall`), which returns a Calendly 404. The code constant (`.../discovery-call`) is the working one. The blueprint line needs correcting so the "matches Section 8" check stays true.
- Freebuff plan's exact session/usage limits: not documented anywhere — track manually per account.
- Doc share link for the Reference section: still blank, not yet inserted.

## Reference
Full spec: "AI Automation Portfolio — Streamlined Blueprint" — [Insert Doc Link]
