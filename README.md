# Marine Collagen Biologicals — Website

A self-contained static website for Marine Collagen Biologicals. No build step
and no server-side code — just HTML, CSS, JavaScript, and images. Open
`index.html` in any browser to preview it.

## Project structure

```
MCB-website/
├── index.html          Single-page site (markup only)
├── css/
│   └── styles.css      All styling — responsive: desktop / tablet / phone
├── js/
│   └── main.js         Sticky-nav scroll/glass effect + mobile menu toggle
├── assets/
│   └── images/         Images and SVG logos (kebab-case, lowercase)
├── README.md           This file
└── README.txt          Plain-text upload notes
```

## Run locally

Just open the file in a browser:

```bash
open index.html
```

Or serve it (useful for testing relative paths the way a host would):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Responsive behavior

- **Desktop (> 1200px):** wordmark hero with the woman, body text on the left,
  price card and tall product bottle on the right.
- **≤ 1200px:** single centered column; nav collapses to a right-aligned
  hamburger with a centered wordmark and a dropdown menu.
- **≤ 768px / ≤ 480px:** type and spacing scale down for tablet and phone.

The sticky nav is solid at the top and transitions to a frosted-glass blur once
the hero image scrolls up to meet it.

## Deploy (FTP)

Upload the **contents** of this folder to your web host's public directory
(`public_html`, `www`, `htdocs`, …), keeping the folder structure and file
names exactly as-is (paths are relative and case-sensitive). `index.html` loads
automatically as the home page. See `README.txt` for step-by-step notes.

## Before going live

- Replace the placeholder domain in `index.html` (canonical link and the
  Open Graph / Twitter tags) with the real address.
- Wire up the **Add to cart**, search box, and footer links to real
  destinations.
- Fonts load from Google Fonts (Barlow Condensed) and require internet access.

## Editing

- Text & structure: `index.html`
- Colors, sizing, layout, breakpoints: `css/styles.css` (brand colors live in
  the `:root { }` block at the top)
- Nav scroll/menu behavior: `js/main.js`

---

© 2015 Marine Collagen Biologicals. All rights reserved.
