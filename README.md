# D'VP Club and Bar — Portfolio Website

A fully responsive nightlife/bar website built entirely from scratch with **HTML, CSS, and JavaScript** — no website builder, no framework. Built as a personal portfolio project to practice real front-end development: layout systems, responsive design, interactivity, and deployment.

**🔗 Live site:** [ivanbahianit.github.io/dvp-club-bar](https://ivanbahianit.github.io/dvp-club-bar/)

> This is a self-directed portfolio/practice project inspired by a real local business (D'VP Club and Bar, Malaybalay City). It is not their official website.

---

## Screenshot

![DVP Club and Bar homepage](src/images/featured-live.png)

---

## Features

- **Fully responsive layout** — built with CSS Grid and Flexbox, tested and debugged across desktop, tablet, and mobile breakpoints
- **Custom mobile navigation** — hamburger menu with a unified dropdown (links + CTA button)
- **Video background hero** — autoplay/muted looping video with a manual mute/unmute toggle
- **Click-to-play video modal** — opens a larger video view with native controls, closable via button, outside click, or Escape key
- **Collapsible accordion menu** — bar menu organized by category (Hard Drinks, Beer, Cocktails, Soft Drinks), each expandable independently
- **Visual timeline component** — showcases the business's location history with an adaptive layout (horizontal on desktop, vertical on mobile)
- **Scroll-aware navbar** — transparent at the top of the page, gains a solid background once the user scrolls
- **SEO & social sharing meta tags** — Open Graph tags for clean link previews when shared

---

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties (CSS variables) for theming, Grid & Flexbox for layout, no framework
- **Vanilla JavaScript** — DOM interactivity, no libraries
- **Git & GitHub Pages** — version control and deployment

---

## Project Structure

```
dvp-club-bar/
├── index.html
├── src/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   ├── images/
│   └── videos/
└── README.md
```

---

## Design Notes

- Color palette and typography were derived directly from the business's logo (cyan / magenta / purple neon on near-black), using CSS custom properties so the whole site's theme can be changed from one place.
- Fonts: [Orbitron](https://fonts.google.com/specimen/Orbitron) for headings, [Inter](https://fonts.google.com/specimen/Inter) for body text — both free via Google Fonts.

---

## What I Learned

This project was my first site built entirely from scratch rather than with a website builder. Key things I practiced:

- Structuring a multi-section page with semantic HTML
- Building responsive layouts without a CSS framework
- Debugging real cross-device layout bugs (navbar overlap, mobile menu behavior) through iterative testing
- Writing vanilla JavaScript for interactive UI (modals, toggles, accordions)
- Using Git for version control and deploying a live site via GitHub Pages

---

## Author

**Libb Ivan Padayogdog Bahian**
[LinkedIn](https://linkedin.com/in/ivan-bahian-tech) · [GitHub](https://github.com/ivanbahianit) · ivanbahian.it@gmail.com
