# Lord's Home Nepal — Website

A warm, responsive, single-page website for **Lord's Home Nepal** (Dharan-17, Sunsari, Koshi Province, Nepal).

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
- **GitHub Pages** — push the folder to a repo, enable Pages on the main branch
- **Cloudflare Pages** — connect the repo, no build command, output = root
- **Vercel** — import the folder, framework = "Other"

---

## File structure

```
index.html          All page sections and content
css/style.css       Design tokens, layout, components, responsive
js/main.js          Mobile menu, lightbox, pop-ups
assets/             All photos and the logo (copied + renamed from the source resources)
docs/               Design doc + implementation plan
```

## Page sections

1. Sticky header (logo, links, Get involved)
2. Hero (headline and photo)
3. The home at a glance (four facts)
4. About us
5. Our work (four areas of care)
6. News from the home (with "Read the story" pop-ups)
7. Life at the home (photo grid with lightbox)
8. Get involved (phone, email, Facebook, YouTube)
9. Footer (contact, community, policies)

The site does not take donations or collect sign-ups.

---

## Editing content

- **Text and sections:** edit `index.html`. Each section has a clear comment (`<!-- HERO -->`, `<!-- GET INVOLVED -->`, etc.).
- **Colors and fonts:** edit the `:root` tokens at the top of `css/style.css`.
- **Photos:** replace files in `assets/` (keep the same filenames or update the `src` in `index.html`).

---

## Things to swap in later (placeholders)

These are intentionally easy to update:

- [ ] **Full postal street address** — currently "Dharan-17, Sunsari / Koshi Province, Nepal".
- [ ] **Number of children in care** — the "at a glance" band currently shows `18` (placeholder).
- [ ] **Registration / charity number** — add to the footer.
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
- Keyboard-operable menu, lightbox and pop-ups; Esc closes overlays.
- Visible focus styles; `aria-expanded` / `aria-live` where needed.
- Respects `prefers-reduced-motion`.
