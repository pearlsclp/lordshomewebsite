# Lord's Home Nepal Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a warm, responsive, donation-focused single-page website for Lord's Home Nepal (Dharan-17, Sunsari) using the supplied photos and the HCC reference layout, in vanilla HTML/CSS/JS with no build step.

**Architecture:** One `index.html` containing semantic sections in order. `css/style.css` holds design tokens + layout + components. `js/main.js` (IIFE, no deps) adds nav/dropdown/mobile, sticky header, count-up, scroll reveal, gallery lightbox, news modals, donation form logic, newsletter demo, back-to-top. All imagery lives in `assets/` (copied and renamed from `C:\LHN web resources`). Content is static; donation/newsletter are honest demos pointing to real email/phone.

**Tech Stack:** HTML5, CSS3 (custom properties, grid/flex, clamp), vanilla ES2018 JS, Google Fonts (Inter, Montserrat, Mukta) with system fallbacks. No npm, no framework.

**Spec:** `docs/superpowers/specs/2026-12-11-lords-home-nepal-website-design.md`

## Global Constraints

- Static site: opens directly from `index.html`; no build step, no npm, no frameworks.
- All images copied from `C:\LHN web resources` into `assets/`; no runtime dependency on that folder.
- Colors: coral `#DE4F4F`, navy `#084B7D`, sky `#9CD9E8`, ivory `#F7F6F2`, amber `#E0995E`, charcoal `#1A202C`, slate `#4A5568`, white `#FFFFFF`.
- Fonts: `Inter` (body/UI), `Montserrat` (headings), `Mukta` (Devanagari); system fallbacks.
- Currency NPR; donation methods eSewa / Khalti / Bank Transfer; no real payment processor; honest demo messaging.
- No child is named in text; award photo cropped so no readable name; alt text generic.
- Real contact: `lordshomenepal585@gmail.com`, `+977 9851041095`, `https://www.facebook.com/lordshomenepal`, `https://www.youtube.com/@lordshomenepalchildren`. Instagram omitted (not supplied).
- WCAG AA contrast, visible focus states, `aria-*` on interactive controls, alt text on all images, `prefers-reduced-motion` honored.
- No third-party logos copied; partner/trust marks are styled text chips.

## File Structure

| File | Responsibility |
|------|----------------|
| `index.html` | All page markup: utility bar, nav, hero, stats, about, what-we-do, gallery, news, donate, footer, modals |
| `css/style.css` | Tokens, reset, typography, layout, every component, responsive breakpoints, motion |
| `js/main.js` | All behavior (IIFE, no globals leaking) |
| `assets/*` | 11 optimized/renamed images (see Task 1) |
| `README.md` | How to open/deploy/edit; placeholder list |
| `docs/superpowers/...` | Design + plan (already present) |

## Review Focus (likely to bite a real user — each gets a test in its owning task)

1. **Donation amount input**: empty, `0`, negative, non-numeric, or very large values must not break the form or show nonsense; validate with a clear message.
2. **Mobile menu & dropdowns**: must be keyboard reachable, toggle `aria-expanded`, close on Esc, and not trap/collide with the hero.
3. **Gallery lightbox**: rapid clicks, wrapping next/prev, Esc/overlay close; must not leave the overlay stuck.
4. **Empty required forms** (newsletter, contact-by-email) must show inline validation, not silently do nothing.
5. **Long text / Devanagari**: Nepali script and long English strings must not overflow cards or nav on 320–375px screens.

---

### Task 1: Scaffold, copy & crop assets, README

**Files:** Create `assets/`, `css/`, `js/`, `README.md`; copy images.

**Interfaces:** Produces asset filenames used by later tasks:
`logo.png, hero-family.png, hero-portrait.png, hero-uniform.png, hero-play.png, hero-soccer.png, activity-walk.png, activity-arts.png, gallery-dental.png, gallery-award.png`.

- [ ] **Step 1:** Create folders `assets`, `css`, `js`.
- [ ] **Step 2:** Copy and rename: `Hero Section\Logo.png→assets\logo.png`; `Herosecimg2.png→hero-family.png`; `Hero Sectionimg.png→hero-portrait.png`; `herosectionimg3.png→hero-uniform.png`; `Herosectionimg1.png→hero-play.png`; `ChildrenPlaying.png→hero-soccer.png`; `children activity\childrenplaying 2.png→activity-walk.png`; `creativeactivity.png→activity-arts.png`; `gallery\award.png→gallery-dental.png`.
- [ ] **Step 3:** Crop `gallery\award2.jpg → assets\gallery-award.png` so the child's face + trophy remain but the certificate/trophy name text is outside the frame (crop to left ~65% width, top ~70% height). Use PowerShell System.Drawing.
- [ ] **Step 4:** Verify all 10 files exist and `gallery-award.png` has no readable name area (report dimensions). Run `Get-ChildItem assets | Select Name,Length`.
- [ ] **Step 5:** Create `README.md` skeleton listing "how to open", "how to deploy", and the placeholder checklist.
- [ ] **Step 6:** `git init` + first commit `chore: scaffold assets`.

---

### Task 2: Design tokens, reset, typography, base components

**Files:** Create `css/style.css`.

**Interfaces:** Produces CSS custom properties and base classes used everywhere:
`--coral, --navy, --sky, --ivory, --amber, --ink, --slate, --white, --radius, --shadow, --container`; classes `.container`, `.btn`, `.btn--primary`, `.btn--amber`, `.btn--ghost`, `.section`, `.eyebrow`, `.section-title`, `.visually-hidden`.

- [ ] **Step 1:** `:root` tokens (Global Constraints values) + `--container: 1200px`, spacing scale, radii, shadows, transitions.
- [ ] **Step 2:** Modern reset (`box-sizing`, margin 0, `img{max-width:100%;display:block}`, `:focus-visible` ring).
- [ ] **Step 3:** Base typography: `body{font-family:Inter,...;color:var(--ink);line-height:1.65}`; headings `Montserrat`; fluid `h1/h2` with `clamp()`; `.section{padding-block:clamp(3rem,7vw,6rem)}`.
- [ ] **Step 4:** Buttons: `.btn` base + primary(coral)/amber/ghost variants with hover/focus/active; `.visually-hidden`; `.eyebrow` (uppercase coral, tracked).
- [ ] **Step 5:** Add `@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}`.
- [ ] **Step 6:** Verify by opening a temporary HTML that imports the CSS and renders one `.btn` and an `h1`; no console errors. Commit `feat: design tokens and base styles`.

---

### Task 3: Header — utility bar, sticky nav, dropdowns, mobile menu

**Files:** Modify `index.html` (header), `css/style.css`, create `js/main.js`.

**Interfaces:** Produces DOM ids/hooks: `#siteHeader`, `#navToggle`, `#primaryNav`, `[data-dropdown]`, `.nav-link[aria-expanded]`. JS exports nothing; runs on `DOMContentLoaded`.

- [ ] **Step 1:** Markup: `.utility-bar` (social FB/YouTube links, email `mailto:`, phone `tel:+9779851041095`, links News & Updates / Get Involved / Contact). `.main-nav` with logo (`assets/logo.png` + wordmark "LORD'S HOME / NEPAL"), `<nav id="primaryNav">` with 4 `[data-dropdown]` buttons (Who We Are/What We Do/Why Nepal/How To Help) + submenus (anchor links to sections), coral `DONATE` button. Hamburger `#navToggle` with `aria-controls`/`aria-expanded`.
- [ ] **Step 2:** CSS: utility bar sky background small text; nav white sticky, shadow after scroll (`.is-scrolled`), logo sizing, dropdown absolute panels, `DONATE` pill; `<900px` hide desktop menu, show hamburger, mobile panel slide-down with accordion sub-items.
- [ ] **Step 3:** JS: sticky scroll class; dropdown open/close on click + `aria-expanded`, close on outside click and Esc; mobile toggle open/close + body scroll lock + Esc; accordion submenus on mobile.
- [ ] **Step 4:** Test (browser): at 375px open menu, expand a submenu, Esc closes; at 1280px click a dropdown, outside-click closes; keyboard Tab reaches all controls. Use `browser` tools; check console has no errors.
- [ ] **Step 5:** Commit `feat: header, nav, dropdowns, mobile menu`.

---

### Task 4: Hero section

**Files:** Modify `index.html`, `css/style.css`.

**Interfaces:** Section id `#home`. Uses `assets/hero-family.png`.

- [ ] **Step 1:** Markup: full-bleed `<section id="home" class="hero">` with `img` (or CSS bg) `hero-family.png`, gradient overlay, `.hero-inner` with eyebrow ("Dharan-17, Sunsari · Nepal"), `<h1>` headline (e.g. "A loving home and a real education for every child"), subhead, two CTAs (`Donate Today`→#donate amber, `Meet the Children`→#about ghost/outline), trust line ("Every rupee goes to the children").
- [ ] **Step 2:** CSS: min-height ~clamp(520px,80vh,760px), gradient for text contrast, left-aligned content max-width, responsive text scale, CTA row wraps on mobile.
- [ ] **Step 3:** Test: at 1440 and 375, headline legible over photo (overlay present), CTAs clickable and target sections; no horizontal scroll. Commit `feat: hero`.

---

### Task 5: Mission + stats strip (count-up)

**Files:** Modify `index.html`, `css/style.css`, `js/main.js`.

**Interfaces:** `.stats` with `[data-count-to]` spans. JS function `initCountUp()` using IntersectionObserver.

- [ ] **Step 1:** Markup: 4 stats — children in care (placeholder number, e.g. `18`), years of care (`Est. 2076 BS`), schooling (`100%`), meals/medical (`3 meals daily`). Use `<span data-count-to="18">0</span>` for numeric ones; non-numeric as text.
- [ ] **Step 2:** CSS: coral/navy band or ivory strip, 4-col grid → 2-col → stack, big Montserrat numbers.
- [ ] **Step 3:** JS: observe `.stats`, animate to target once; respect reduced motion (jump to value).
- [ ] **Step 4:** Test: scroll stats into view → numbers animate once and land exactly on targets; reduced-motion jumps. Commit `feat: mission stats count-up`.

---

### Task 6: Who We Are / About

**Files:** Modify `index.html`, `css/style.css`.

**Interfaces:** Section id `#about`. Uses `assets/hero-play.png`, `assets/hero-portrait.png`.

- [ ] **Step 1:** Markup: two-column — image collage (play + portrait) and copy: mission statement ("creates paths out of poverty for orphaned and vulnerable Nepali children… quality education, mentorship and a loving family environment"), plus 4 value chips (Safety, Education, Health, Brotherhood).
- [ ] **Step 2:** CSS: grid 2-col → stack <900px; image collage with rounded frames + offset; value chips grid.
- [ ] **Step 3:** Test: at 375 images stack above copy, no overlap/overflow; alt text present. Commit `feat: about section`.

---

### Task 7: What We Do (feature cards)

**Files:** Modify `index.html`, `css/style.css`.

**Interfaces:** Section id `#what`. Uses `activity-arts.png`, `gallery-dental.png`, `hero-soccer.png`, `hero-uniform.png`.

- [ ] **Step 1:** Markup: 4 cards (Education, Health & Dental, Sports & Recreation, Arts & Scouts) each with image, inline SVG icon, title, 1–2 sentence copy, "Support this →" link to `#donate`.
- [ ] **Step 2:** CSS: responsive grid (4→2→1), hover lift, image aspect-ratio, icon circle.
- [ ] **Step 3:** Test: 4 cards align; on 375 they stack; links scroll to donate. Commit `feat: what we do cards`.

---

### Task 8: Life gallery + lightbox

**Files:** Modify `index.html`, `css/style.css`, `js/main.js`.

**Interfaces:** `#gallery`, `.gallery-grid`, `[data-lightbox]` buttons wrapping `img`; `#lightbox` overlay with `#lbImage`, `#lbPrev`, `#lbNext`, `#lbClose`. JS `initGallery()`.

- [ ] **Step 1:** Markup: masonry-ish grid using all remaining images (walk, arts, play, uniforms, soccer, dental, award); each a `<button data-lightbox>` with `img alt`. Lightbox dialog markup with prev/next/close and `role="dialog" aria-modal="true"`.
- [ ] **Step 2:** CSS: CSS grid with varied row spans (or `columns`), rounded tiles, hover zoom; fixed overlay with backdrop, centered image, controls; hidden by default.
- [ ] **Step 3:** JS: open on click (set src/alt), next/prev wrap, close on Esc/overlay/button, focus management + restore focus, body scroll lock.
- [ ] **Step 4:** Test: open each image, next/prev wrap around, Esc and overlay close, focus returns to the tile, rapid clicking doesn't leave overlay stuck. Commit `feat: gallery lightbox`.

---

### Task 9: News & Updates + READ MORE modal

**Files:** Modify `index.html`, `css/style.css`, `js/main.js`.

**Interfaces:** `#news`, `.news-card`, `[data-news-open]`, `#newsModal` with `#newsModalTitle`, `#newsModalBody`.

- [ ] **Step 1:** Markup: rotated vertical label "NEWS FROM DHARAN"; 3 cards:
  1. "A Young Artist From Our Home Wins 1st Place at the Rotaract Drawing Contest" — 13 Sep 2026 (gallery-award).
  2. "Creative Arts & Nepal Scouts Build Confidence" (activity-arts).
  3. "Routine Health & Dental Screening for Every Child" (gallery-dental).
  Each with image, title, date, excerpt, `READ MORE` button.
- [ ] **Step 2:** CSS: rotated label on desktop (hide/replace with horizontal on mobile), 3-col grid → stack; card hover; modal styling.
- [ ] **Step 3:** JS: open modal with per-card fuller paragraph (data in `data-*` or JS map), close on Esc/overlay/button, focus trap-free but focusable, restore focus.
- [ ] **Step 4:** Test: open each card's modal, content matches card, Esc closes; rotated label doesn't cause horizontal scroll on mobile. Commit `feat: news and modals`.

---

### Task 10: Donation hub (form + impact tiles)

**Files:** Modify `index.html`, `css/style.css`, `js/main.js`.

**Interfaces:** `#donate`; form `#donateForm` with `#amount`, preset buttons `[data-amount]`, `#monthly` checkbox, `#frequency` select, method radios `name="method"`, `#donateSubmit`; `#donateMessage` (toast/inline); impact tiles `[data-impact-amount]`. JS `initDonate()`.

- [ ] **Step 1:** Markup: scenic band; left card "Make a Donation" (amount input default `2500` with `रू` prefix, preset chips 500/1000/2500/5000/Custom, monthly checkbox + frequency select, method radios eSewa/Khalti/Bank Transfer, Continue button, demo notice). Right card "Change a Life" 2×2 tiles (रू 1,000 healthcare, 2,500 school supplies, 5,000 sports, 10,000 residential care) each with photo + `data-impact-amount`.
- [ ] **Step 2:** CSS: two-card grid → stack <860px; chip selected state (coral); input styling; tile hover; toast styling.
- [ ] **Step 3:** JS: preset click sets amount + selected state; Custom reveals editable input; impact tile sets amount + scrolls to form; monthly toggles frequency select enabled/disabled; submit validates amount (`>0`, numeric, sane max e.g. ≤ 1,000,000) with inline error; on valid show honest toast "Thank you! This demo isn't connected to payments yet — email lordshomenepal585@gmail.com or call +977 9851041095 to give today." Never claim a charge.
- [ ] **Step 4:** Test: enter empty/`-5`/`abc`/`0` → inline error, no toast; valid amount → toast with real contact; impact tile updates amount; monthly toggle enables select. Commit `feat: donation hub`.

---

### Task 11: Footer (contact, newsletter, cost donut, badges, policy modals)

**Files:** Modify `index.html`, `css/style.css`, `js/main.js`.

**Interfaces:** `<footer id="contact">`; newsletter form `#newsletterForm` with `#nlFirst,#nlLast,#nlEmail`; policy links `[data-policy]` opening `#policyModal`/`#policyTitle`/`#policyBody`.

- [ ] **Step 1:** Markup: 3-column navy footer:
  - Identity: logo/wordmark, mission sentence, address (Dharan-17, Sunsari, Koshi Province, Nepal), email mailto, phone tel, FB/YouTube links, quick links (Contact, Child Protection Policy, Privacy).
  - Stay Connected: First/Last/Email* + SUBSCRIBE.
  - Operational costs: CSS conic-gradient donut 92/5/3 with legend; "Registered charity in Nepal · Est. 2076 BS"; partner chips (Rotaract Club of Dharan, Shree Shikshya Jyoti Basic School, Nepal Scouts).
  - Bottom bar: © 2026 + small line.
- [ ] **Step 2:** CSS: 3-col grid → stack; legible link colors on navy; donut via `conic-gradient`; input styling; chips.
- [ ] **Step 3:** JS: newsletter validate (email format) → inline error or honest demo toast ("Thanks! Subscription demo — email us to be added."); policy modal open/close (Esc/overlay), content "Document available on request — contact us".
- [ ] **Step 4:** Test: empty/invalid email → inline error; valid → toast; each policy link opens correct modal; Esc closes; no console errors. Commit `feat: footer, newsletter, policies`.

---

### Task 12: Polish, responsive & accessibility QA, README finalize

**Files:** Modify `index.html`, `css/style.css`, `js/main.js`, `README.md`.

- [ ] **Step 1:** Add scroll-reveal (IntersectionObserver fade/translate, reduced-motion safe) to `.section` children; back-to-top button.
- [ ] **Step 2:** Responsive pass at 320/375/768/1024/1440: fix any overflow, stacking, nav behavior; check Devanagari in logo/address renders (`Mukta`).
- [ ] **Step 3:** Accessibility pass: single `h1`, heading order, alt text everywhere, focus visible, aria on toggles/modals/lightbox, contrast check on coral-on-ivory and white-on-navy.
- [ ] **Step 4:** Visual QA: take full-page + mobile screenshots via `browser` tools; have a vision model review them against the design; fix issues.
- [ ] **Step 5:** Validate HTML (`browser` console clean, no duplicate IDs); confirm all 10 assets used.
- [ ] **Step 6:** Finalize `README.md` with open/deploy instructions and the placeholder checklist (postal address, number of children, cost %s, registration number, giving channel, Instagram).
- [ ] **Step 7:** Commit `feat: polish, responsive, a11y` and final `docs: README`.

---

## Self-Review

**Spec coverage:** Header/utility (T3), hero (T4), stats (T5), about (T6), what-we-do (T7), gallery (T8), news (T9), donation NPR/eSewa (T10), footer/contact/newsletter/donut/badges/policies (T11), responsive/a11y/motion (T12), assets (T1), tokens/fonts (T2). All design sections covered.
**Step scan:** Each step names exact files/ids/values; no "TBD"/"handle edge cases" left.
**Type/name consistency:** IDs (`#donateForm`, `#amount`, `data-impact-amount`, `#lightbox`, `#newsModal`, `#policyModal`, `#siteHeader`, `#navToggle`) defined where first produced and reused consistently.
**Review Focus:** Amount validation (T10), mobile menu keyboard/Esc (T3), lightbox rapid/wrap/Esc (T8), empty forms (T10/T11), long text/Devanagari overflow (T12/T2).
**Proportion:** Plan stays at interface/behavior level; code bodies left to implementation.
