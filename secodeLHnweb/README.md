# Lord's Home Nepal — Website

A warm, responsive, donation-focused multi-page website for **Lord's Home Nepal** (Dharan-04, Sunsari, Koshi Province, Nepal).

**Live site:** https://lords-home-nepal.vercel.app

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
index.html          Home — hero section + Who We Are / About section
about.html          Who We Are — impact stats, Our Story, Board & Advisors, Legal & Certifications
what-we-do.html     What We Do — the four care pillars
gallery.html        Life at the Home — photo gallery with lightbox
news.html           News & Updates — news cards with read-more modals
donate.html         How To Help — eSewa giving details
contact.html        Contact Us — email, phone, address, Facebook, YouTube, WhatsApp
css/style.css       Design tokens, layout, components, responsive
js/main.js          Nav, dropdowns, mobile menu, lightbox, modals, copy button, scroll reveal, active-page highlight
assets/             All photos, documents and the logo
docs/               Design docs + implementation plans
```

## Pages

1. **Home** (`index.html`) — utility bar, sticky navigation, hero section, Who We Are / About section, footer
2. **Who We Are** (`about.html`) — impact stats, About, Board Members & Advisors, Legal Registration & Certifications
3. **What We Do** (`what-we-do.html`) — Education, Health & Dental Care, Sports & Recreation, Arts & Scouts
4. **Life at the Home** (`gallery.html`) — photo gallery with lightbox
5. **News & Updates** (`news.html`) — latest news cards with "Read more" modals
6. **Donate** (`donate.html`) — eSewa giving number with copy button
7. **Contact Us** (`contact.html`) — email, phone, address, Facebook, YouTube and WhatsApp

The utility bar, sticky navigation, footer (contact, connect links, policy modals) and back-to-top button are shared markup on every page. Because there is no build step, each HTML file contains its own copy of that shared header and footer; update all pages when changing navigation or footer content.

## Editing content

- **Text and sections:** edit the matching HTML file (`about.html`, `gallery.html`, `donate.html`, etc.). Each section has a clear comment (`<!-- HERO -->`, `<!-- DONATE -->`, etc.).
- **Navigation or footer:** each page carries its own copy of the header and footer — apply the same change to every `.html` file.
- **Colors and fonts:** edit the `:root` tokens at the top of `css/style.css`.
- **Photos:** pages load the `.webp` copies in `assets/`. To change a photo, save the new one as `.webp` under the same name (keep a large original beside it). Keep board portraits about 600 px wide.
- **Not published:** `.vercelignore` keeps `docs/`, `.superpowers/`, test screenshots and this README off the live site.

---

## Things to swap in later (placeholders)

These are intentionally easy to update:

- [ ] **Full postal street address** — currently "Dharan-04, Sunsari / Koshi Province, Nepal".
- [ ] **Number of children in care** — the About page stats currently show `18` (placeholder).
- [ ] **Registration / charity number** — add it when available.
- [x] **Giving channel** — donations are received by **eSewa** on `+977 9707933475` (eSewa only). The site never processes a payment; update the number in the Donate section if it changes.
- [ ] **Instagram** — not supplied, so it is omitted. Add the link + icon if you have one.
- [ ] **Exact founding year / milestones** if you want more detail.

## Contact wired in

- Email: `lordshomenepal585@gmail.com`
- Phone / WhatsApp: `+977 9707933475`
- Donation eSewa number: `+977 9707933475` (eSewa only)
- Facebook: https://www.facebook.com/lordshomenepal
- YouTube: https://www.youtube.com/@lordshomenepalchildren

> **Privacy note:** per the brief, children are **not named** anywhere on the site, the award photo is cropped so no readable name appears, and all image alt text stays generic.

## Accessibility

- Semantic landmarks, single `h1`, logical heading order.
- Keyboard-operable nav, dropdowns, menus, lightbox, and modals; Esc closes overlays.
- Visible focus styles; `aria-expanded` / `aria-live` where needed.
- Respects `prefers-reduced-motion`.
