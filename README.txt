Marine Collagen Biologicals — Website
=====================================

A self-contained static website. No build step, no server-side code —
just HTML, CSS, JS and images. Open index.html in any browser to preview.


FOLDER STRUCTURE
----------------
MCB-website/
├── index.html              Main page
├── css/
│   └── styles.css          All styling (responsive: desktop / tablet / phone)
├── js/
│   └── main.js             Sticky-nav scroll effect + mobile menu toggle
├── assets/
│   └── images/             All images and SVG logos
└── README.txt              This file


HOW TO UPLOAD VIA FTP
---------------------
1. Connect to your web host with an FTP client (FileZilla, Cyberduck, etc.)
   using the host, username, and password from your hosting provider.

2. Go to the public web folder on the server. It is usually named one of:
   public_html  /  www  /  htdocs  /  httpdocs

3. Upload the CONTENTS of this MCB-website folder into that web folder
   (i.e. index.html, the css, js and assets folders) — not the
   MCB-website folder itself, unless you want the site to live at
   yourdomain.com/MCB-website/.

4. Keep the folder structure exactly as-is. The paths are relative and
   case-sensitive, so do not rename files or change their letter casing.

5. Visit your domain. index.html loads automatically as the home page.


BEFORE GOING LIVE
-----------------
- In index.html, replace the placeholder address
  "https://www.marinecollagenbiologicals.com/" in the canonical link and
  the Open Graph / Twitter tags with your real domain. This controls the
  preview shown when the page is shared on social media and search.

- The "Add to cart", search box, and footer links are placeholders. Hook
  them up to your store/checkout and real page URLs when ready.

- The fonts load from Google Fonts (Barlow Condensed). This needs an
  internet connection; it is already linked in index.html.


EDITING
-------
- Text and structure:        index.html
- Colors, sizes, layout:     css/styles.css
  (brand colors live at the top in the :root { } block)
- Menu / scroll behavior:    js/main.js
