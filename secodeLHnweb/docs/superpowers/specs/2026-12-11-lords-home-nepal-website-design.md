# Lord's Home Nepal — Website Design

**Date:** 2026-12-11
**Status:** Draft for approval
**Owner:** None

---

## 1. Intent & Why

Build a warm, trustworthy, donation-focused website for **Lord's Home Nepal** (लर्डस् होम नेपाल), a children's home in Dharan Sub-Metropolitan City – Ward 17, Sunsari District, Koshi Province, Nepal (established 2076 B.S. / ~2019 C.E.).

The site's job: **convert visitors into donors and sponsors**, while telling the story of the boys in the home credibly and gently. Success = a visitor immediately understands who the children are, trusts the organization, sees exactly what their money does, and can start a donation in a few clicks.

A design reference was provided (screenshots of *Himalayan Children's Charities*, hccnepal.org). We copy its **structure, layout rhythm, and donation UX**, but re-skin with Lord's Home Nepal's identity, copy, and real photos.

---

## 2. Goals / Non-goals / Anti-goals

### Goals
- One polished, fully responsive single-page site that uses every supplied asset.
- Match the reference layout: utility bar → nav → hero → news → donation hub → footer, plus mission/stats, about, what-we-do, and a life gallery.
- A realistic, interactive **donation form** (amount presets, custom amount, monthly toggle, payment-method choice) that is ready to connect to a payment provider but does **not** process real payments yet.
- Warm, accessible, fast, and easy for a non-developer to edit (plain HTML/CSS/JS, no build step).

### Non-goals
- No real payment processing, backend, accounts, database, or admin panel.
- No CMS.
- No inner pages for each nav dropdown item (nav links scroll to homepage sections instead).
- No multi-language toggle (English page; Nepali appears in brand/address only).

### Anti-goals (would count as failure even if it "works")
- A cold, corporate, generic template feel that undercuts the children's story.
- Tiny, low-contrast text or inaccessible controls.
- A donation form that looks broken or silently does nothing confusing.
- Layout that breaks on mobile.

---

## 3. Constraints

- **Platform:** Static site, opens directly from `index.html`; also serveable on any static host (Netlify, GitHub Pages, Cloudflare Pages).
- **Tech:** Vanilla HTML5 + CSS3 + minimal vanilla JavaScript. No frameworks, no build tools, no npm required to run.
- **Assets:** All images provided in `C:\LHN web resources`. They must be copied into the project `assets/` folder and referenced with relative paths (no external dependency on the resources folder).
- **No external network calls required** to render (fonts may load from Google Fonts with a system-font fallback).
- **Accessibility:** WCAG AA contrast, keyboard operable nav/dropdowns/form, alt text on all imagery, `prefers-reduced-motion` respected.
- **Performance:** Lazy-load below-the-fold images; compress/optimize where practical.

---

## 4. Approaches Considered

1. **Single-page static site (CHOSEN)** — one `index.html` + CSS + JS, all sections scroll on one page. Matches the reference, uses all assets, zero build step, easiest to host and hand off. Chosen.
2. **Multi-page static site** — separate pages per nav item with shared header/footer. More future-proof but we have no inner-page copy, and layout duplicates across files. Rejected for now.
3. **Framework (Astro/Next + Tailwind)** — componentized and scalable, but adds tooling/complexity far beyond a charity landing page. Rejected.

Rationale: the delivered assets describe a homepage, the audience is non-technical, and hosting/editing simplicity matters more than scalability right now.

---

## 5. The How (decided)

### 5.1 File structure
```
secodeLHnweb/
  index.html
  css/style.css
  js/main.js
  assets/
    logo.png
    hero-family.jpg        (from Herosecimg2.png)
    hero-portrait.jpg      (from Hero Sectionimg.png)
    hero-uniform.jpg       (from herosectionimg3.png)
    hero-play.jpg          (from Herosectionimg1.png)
    hero-soccer.jpg        (from ChildrenPlaying.png)
    activity-walk.jpg      (from childrenplaying 2.png)
    activity-arts.jpg      (from creativeactivity.png)
    gallery-dental.jpg     (from award.png)
    gallery-award.jpg      (from award2.jpg, cropped to hide the readable name)
  docs/superpowers/specs/2026-12-11-lords-home-nepal-website-design.md
  README.md
```
(A helper script may copy/rename assets at build time; final site uses only `assets/`.)

### 5.2 Page sections (top → bottom)
1. **Top utility bar** — sky blue `#9CD9E8`. Left: small tagline/registration note. Right: social icons — **Facebook** (`https://www.facebook.com/lordshomenepal`), **YouTube** (`https://www.youtube.com/@lordshomenepalchildren`), plus `Contact` email (`lordshomenepal585@gmail.com`) and phone (`+977 9851041095`, tel link) — + links `News & Updates` (scrolls to news), `Get Involved` (scrolls to donate), `Contact` (scrolls to footer).
2. **Sticky main nav** — white, subtle shadow on scroll. Left: logo + wordmark ("LORD'S HOME / NEPAL"). Center/right: `Who We Are ▾`, `What We Do ▾`, `Why Nepal ▾`, `How To Help ▾` (dropdowns scroll to sections / sub-anchors), red `DONATE` button. Mobile: hamburger → slide-down panel with accordion sub-items.
3. **Hero** — full-width image (hero-family.jpg) with dark gradient overlay for text contrast. Eyebrow, headline, subhead, two CTAs (`Donate Today` amber, `Meet the Children` ghost). Small trust line ("100% of donations support the children").
4. **Mission + stats strip** — 4 stat counters (children in care, years since 2076 BS, 100% school enrollment, meals/medical). Count-up on scroll.
5. **Who We Are / About** — two-column: portrait/play imagery + mission copy ("creates paths out of poverty…quality education, mentorship, a loving family environment"). Optional founder/values cards (Safety, Education, Health, Brotherhood).
6. **What We Do** — 3–4 feature cards with icons + photos: **Education**, **Health & Dental Care**, **Sports & Recreation**, **Arts & Scouts**. Each links to donate anchor.
7. **Life at Lord's Home (gallery)** — responsive masonry/grid of the activity + hero images (walk, arts, play, uniforms, soccer, dental, award). Lightbox on click. Uses all remaining assets.
8. **News & Updates** — left rotated vertical label `NEWS FROM DHARAN`; 3 cards (image, title, date, excerpt, `READ MORE`). Content drawn from real assets:
   - *A Young Artist From Our Home Wins 1st Place at the Rotaract Club of Dharan Drawing Contest* (gallery-award, cropped so no child is identifiable by name) — 13 Sep 2026.
   - *Creative Arts & Nepal Scouts Build Confidence* (activity-arts).
   - *Routine Health & Dental Screening for Every Child* (gallery-dental).
   - `READ MORE` opens an inline modal with a short fuller paragraph (no inner pages). `Upcoming Events` is omitted until real events exist.
9. **Donation hub** — scenic sky/cloud background band. **Currency: Nepali Rupees (NPR), local donors.** Two cards side by side:
   - **Left: "Make a Donation"** — amount input (default `रू 2,500`), preset chips `रू 500 · रू 1,000 · रू 2,500 · रू 5,000 · Custom`, "Make this donation every [month]" toggle + select, payment-method radios **eSewa / Khalti / Bank Transfer** (styled text/logo chips, no external assets required), `Continue` button. On submit: validate amount, show a friendly confirmation toast ("Thank you! This demo isn't connected to payments yet — contact us to give today") and never claim a real charge. A small, clearly-labeled note explains how to give now (placeholder contact until real details are supplied).
   - **Right: "Change a Life"** — 2×2 impact grid: `रू 1,000/mo – healthcare & nutrition`, `रू 2,500/mo – school supplies & uniforms`, `रू 5,000/mo – sports & recreation`, `रू 10,000/mo – full residential care`. Each tile uses a photo and is clickable (selects that amount on the form and scrolls to it).
10. **Footer** — navy `#084B7D`. 3 columns:
    - Identity: logo/wordmark, mission sentence, address (Dharan-17, Sunsari, Koshi Province, Nepal), email `lordshomenepal585@gmail.com`, phone `+977 9851041095` (tel + WhatsApp links), Facebook + YouTube, quick links (Contact, Child Protection Policy, Privacy).
    - Stay Connected: First name, Last name, Email*, `SUBSCRIBE` (demo toast on submit).
    - Operational costs: 3-segment pie/donut (e.g. 92% programs, 5% admin, 3% fundraising) + note ("Registered charity in Nepal · Est. 2076 BS") + partner/trust badges (Rotaract Club of Dharan, Shree Shikshya Jyoti Basic School, Nepal Scouts) rendered as styled chips/marks.
    - Bottom bar: © 2026 Lord's Home Nepal. All rights reserved. + small "Made with care" line.

### 5.3 Design tokens
- **Colors:** coral `#C53F3F` (primary CTA/links; deepened from `#DE4F4F` to pass WCAG AA contrast with white text and on ivory), deep navy `#084B7D` (footer/headings), sky `#9CD9E8` (utility bar/accents), ivory `#F7F6F2` (cards/surfaces), amber `#E0995E` (hero CTA, with charcoal text for contrast), charcoal `#1A202C` (text), slate `#4A5568` (muted), white `#FFFFFF`.
- **Fonts:** `Inter` or `Open Sans` (body/UI), `Montserrat` (headings/display), `Mukta` (Devanagari). System fallback stack.
- **Type scale:** fluid `clamp()` for headings; 16px body base; comfortable line-height 1.6.
- **Shape/spacing:** 8px spacing scale, rounded corners (12–20px on cards, pill buttons), soft shadows, generous section padding.
- **Motion:** subtle fade/slide-in on scroll (IntersectionObserver), gentle hover lifts; disabled under `prefers-reduced-motion`.

### 5.4 Interactions (JS, progressive enhancement)
- Sticky nav shadow + shrink on scroll; mobile hamburger + accessible dropdown accordions (aria-expanded, Esc to close, focus trap-free but keyboard reachable).
- Smooth scroll for anchor nav with offset for sticky header.
- Stat count-up.
- Gallery lightbox (click image → overlay with prev/next, Esc closes).
- Donation form: preset/custom amount selection, monthly toggle, method radios, validation, demo confirmation toast. Selecting an impact tile sets the amount + scrolls to the form.
- Newsletter form: basic validation + demo toast.
- Back-to-top button.

### 5.5 Responsive
- Breakpoints: ≤ 480 (mobile), 481–768 (large phone/small tablet), 769–1024 (tablet), ≥ 1025 (desktop). Nav collapses < 900px; donation cards stack < 860px; grids go 3→2→1.

### 5.6 Accessibility & quality
- Semantic landmarks (`header/nav/main/section/footer`), one `h1`, logical heading order.
- Alt text for every image describing the children's activity.
- Visible focus states; controls have labels; aria attributes on toggles/dropdowns/lightbox.
- MCQ contrast checked; no color-only meaning.

### 5.7 Content approach
Builder writes warm, plain-English copy consistent with the org (education, mentorship, loving family environment, paths out of poverty). Real facts only where supplied (Dharan-17 Sunsari, est. 2076 BS, Rotaract Club of Dharan drawing contest 13 Sep 2026, Nepal Scouts). **Privacy:** photos may be used, but children are never named in text; the award photo is cropped so no readable name appears; alt text stays generic ("a student from our home"). Any figure not supplied (number of children, exact costs, registration number) is presented as clearly editable placeholder text and flagged in `README.md` for the charity to confirm. Real contact details are supplied: `lordshomenepal585@gmail.com`, `+977 9851041095`, Facebook, YouTube.

**Currency & giving:** Donation amounts are in **NPR** for local donors, with **eSewa / Khalti / Bank Transfer** shown as the methods. There is no real payment processor in v1 — the form validates and shows an honest "demo / contact us to give" message, with a placeholder giving note until real channel details are supplied.

---

## 6. What's left to the builder
- Final copy wording, exact stat numbers (placeholders flagged), badge/mark treatments, and image crops/optimization.
- Whether to add a real payment provider later (out of scope now).
- Minor layout/visual polish within the tokens above.

---

## 7. Acceptance criteria
- Opens from `index.html` with no console errors; works offline except web fonts.
- All 11 supplied images used somewhere meaningful.
- Fully responsive at 375 / 768 / 1440 px with no overflow.
- Nav, dropdowns, mobile menu, gallery lightbox, donation form, newsletter form all function as described.
- Donation amounts display in **NPR** and methods are eSewa / Khalti / Bank Transfer; no claim of a real payment — demo toasts are honest.
- No child is named in text; award photo shows no readable name; alt text generic.
- Keyboard navigable; AA contrast; reduced-motion respected.

---

## 8. Review decisions & placeholders (v1)

**Decided by builder during review (no action needed from owner):**
- `Contact` scrolls to the footer contact block; `Get Involved` scrolls to donate; `Upcoming Events` omitted until content exists.
- `READ MORE` on news cards opens an inline modal with a short fuller paragraph (no inner pages).
- `Child Protection Policy` / `Privacy` open small modals with clearly-labeled "document available on request" placeholder text.
- Badges (Rotaract Club of Dharan, Shree Shikshya Jyoti Basic School, Nepal Scouts, cost-breakdown) are rendered as respectful styled chips/marks, not copied third-party logos.
- Fonts: **Inter** (body/UI) + **Montserrat** (headings) + **Mukta** (Devanagari), with system fallbacks.

**Supplied for real (wired in):** email `lordshomenepal585@gmail.com`, phone/WhatsApp `+977 9851041095`, Facebook `https://www.facebook.com/lordshomenepal`, YouTube `https://www.youtube.com/@lordshomenepalchildren`.

**Placeholders to swap later (listed in README):**
- Full postal street address (currently "Dharan-17, Sunsari, Koshi Province, Nepal").
- Instagram (not supplied — omitted rather than faked).
- Number of children in care, exact years active, operational-cost percentages, registration number.
- Real giving channel (eSewa ID / Khalti / bank details) — until supplied, the demo note points people to the email/phone to give.
