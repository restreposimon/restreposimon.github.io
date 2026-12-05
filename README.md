# Simón Restrepo: Personal Portfolio

Personal portfolio website for Simón Restrepo, web designer and developer and founder of Streamline ©. Final project for COP3835 Designing Web Pages at Florida International University, Fall 2026.

- GitHub Repository URL: https://github.com/restreposimon/restreposimon.github.io
- Published Website URL: https://restreposimon.github.io/

## Overview

A single-page, mobile-first portfolio with five sections: Home, About Me, Skills, Projects and Contact. The visual style follows the Streamline studio brand: warm off-white surfaces, the Geist typeface, square corners and large headlines.

## Technologies

- HTML5 (semantic landmarks: header, nav, main, section, footer)
- CSS3 in one external file (`style.css`): custom properties, Flexbox, CSS Grid, mobile-first `min-width` media queries
- JavaScript in one external file (`script.js`): DOM manipulation, event listeners, localStorage with JSON
- Git and GitHub Pages for version control and hosting

## Features

- Responsive dropdown navigation: a Menu button on phones that opens a panel over the page (`aria-expanded`, `aria-controls`, closes with Escape or after picking a link) and a horizontal bar on tablet and desktop
- Dark and light theme toggle, saved with `JSON.stringify()` and restored with `JSON.parse()`
- Projects gallery rendered with a loop from an array of objects, with filter buttons (All, Websites, Software)
- Skills table with caption, column headers and row headers
- Contact form with HTML5 validation attributes (`required`, `minlength`, `maxlength`, `pattern`) and JavaScript validation with text error messages and a success message. No data is sent anywhere.
- Accessibility: skip link, logical headings, alt text on every image, visible focus outlines, 44px touch targets, `prefers-reduced-motion` support
- Performance: JPG images resized and compressed (9.7 MB of source images down to 236 KB), lazy-loaded project images, one CSS file and one deferred script, no frameworks

## File structure

```
restreposimon.github.io/
├── index.html
├── style.css
├── script.js
├── README.md
├── github_links.txt
├── fonts/            Geist (Medium, Black)
├── images/           profile.jpg, project1.jpg to project4.jpg
├── wireframes/       low_fidelity.jpg, high_fidelity.jpg
└── documentation/    performance_report.pdf, usability_testing.pdf
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Credits

Project images are from client work by Streamline (streamline-sys.com). Geist typeface by Vercel, used under the SIL Open Font License.
