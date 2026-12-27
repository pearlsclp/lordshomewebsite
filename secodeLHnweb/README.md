# Lord's Home Nepal — Website

A warm, responsive, donation-focused single-page website for **Lord's Home Nepal** (Dharan-17, Sunsari, Koshi Province, Nepal).

Built with plain HTML5, CSS3, and vanilla JavaScript. **No build step, no npm, no framework.**

---

## Open it

Double-click `index.html`, or drag it into any browser. That's it.

To preview with live-reload-like behavior, you can run a tiny local server if you like (optional):

```powershell
# from this folder, if Python is installed
python -m http.server 8080
# then visit http://localhost:8080
```

## Deploy it (free options)

This is a static site, so any static host works:

- **Netlify** — drag this whole folder onto app.netlify.com/drop
- **GitHub Pages** — set Settings → Pages → Source to "GitHub Actions", then run **Publish site** from the Actions tab (`.github/workflows/pages.yml`). Run it again after each change. The link-preview tags in `index.html` use `https://pearlsclp.github.io/lordshomewebsite/`; change them if the address changes.
- **Cloudflare Pages** — connect the repo, no build command, output = root
- **Vercel** — import the folder, framework = "Other"

---

## File structure

```
index.html          All page sections and content
css/style.css       Design tokens, layout, components, responsive
js/main.js          Nav, dropdowns, mobile menu, lightbox, modals, forms
assets/             All photos and the logo (copied + renamed from the source resources)
docs/               Design doc + implementation plan
```

## Page sections

1. Utility bar (contact, Facebook, YouTube, quick links)
2. Sticky navigation (logo + dropdown menus + Donate)
3. Hero
4. Mission + impact stats
5. Who We Are / About
6. What We Do (4 pillars)
7. Life at the Home gallery (with lightbox)
8. News & Updates (with "Read more" modals)
9. Donation hub (NPR amounts + eSewa / Khalti / Bank Transfer)
10. Footer (contact, newsletter, cost breakdown, trust marks)

## Editing content

- **Text and sections:** edit `index.html`. Each section has a clear comment (`<!-- HERO -->`, `<!-- DONATE -->`, etc.).
- **Colors and fonts:** edit the `:root` tokens at the top of `css/style.css`.
- **Photos:** replace files in `assets/` (keep the same filenames or update the `src` in `index.html`).

---

## Things to swap in later (placeholders)

These are intentionally easy to update:

- [ ] **Full postal street address** — currently "Dharan-17, Sunsari / Koshi Province, Nepal".
- [ ] **Number of children in care** — the hero stats currently show `18` (placeholder).
- [ ] **Operational cost percentages** — footer donut shows 92 / 5 / 3 (placeholder split).
- [ ] **Registration / charity number** — add to the footer legal line.
- [ ] **Real giving channel** — the donation form is a demo and does **not** process payments. Add your eSewa ID / Khalti / bank details (or a payment link) and update the note in the Donate section.
- [ ] **Instagram** — not supplied, so it is omitted. Add the link + icon if you have one.
- [ ] **Exact founding year / milestones** if you want more detail.

## Contact wired in

- Email: `lordshomenepal585@gmail.com`
- Phone / WhatsApp: `+977 9851041095`
- Facebook: https://www.facebook.com/lordshomenepal
- YouTube: https://www.youtube.com/@lordshomenepalchildren

> **Privacy note:** per the brief, children are **not named** anywhere on the site, the award photo is cropped so no readable name appears, and all image alt text stays generic.

## Accessibility

- Semantic landmarks, single `h1`, logical heading order.
- Keyboard-operable nav, dropdowns, menus, lightbox, and modals; Esc closes overlays.
- Visible focus styles; `aria-expanded` / `aria-live` where needed.
- Respects `prefers-reduced-motion`.
