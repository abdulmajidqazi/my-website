# Abdul Majid Qazi — Portfolio

Personal portfolio website of **Abdul Majid Qazi**, BS Artificial Intelligence student at the University of Balochistan, Python developer and AI enthusiast.

**Live site:** [abdulmajidqazi.com](https://abdulmajidqazi.com)

<!--
Add a screenshot of the homepage here:
1. Take a screenshot of your live site and save it as screenshot.png in this repo.
2. Delete this comment and uncomment the line below.

![Portfolio screenshot](screenshot.png)
-->

## About

A fast, single-page portfolio showing my projects, skills, education and certificates. It is built with plain HTML, CSS and JavaScript, with no frameworks and no build step.

## Features

- Dark and light themes that follow the visitor's system setting, with a toggle that remembers their choice
- Fully responsive layout for phones, tablets and desktops
- Selected projects with links to their GitHub repositories
- Certificates list with an image preview and a verification link for each one
- Smooth scrolling, scroll-progress bar and active section highlighting in the navigation
- Keyboard-accessible menu and preview, and reduced-motion support

## Built with

- HTML5
- CSS3 (custom properties, grid, flexbox)
- Vanilla JavaScript
- [Google Fonts](https://fonts.google.com/) — Fraunces, DM Sans and JetBrains Mono
- Deployed with GitHub Pages

## Project structure

```
├── index.html          # page content
├── style.css           # design tokens, layout and themes
├── script.js           # theme, menu, preview and scroll behaviour
├── favicon.svg / .ico  # site icon
├── apple-touch-icon.png
├── main-picture.jpeg   # portrait
├── *.png               # skill icons, project screenshots, certificates
└── .github/workflows/  # GitHub Pages deployment
```

## Run locally

No installation is needed. Clone the repo and open `index.html` in your browser:

```bash
git clone https://github.com/abdulmajidqazi/my-website.git
cd my-website
```

For a local server instead, run `python -m http.server` in the folder and open `http://localhost:8000`.

## Deployment

Every push to the `main` branch is deployed automatically to GitHub Pages by the workflow in `.github/workflows/static.yml`.

## Contact

- GitHub: [@abdulmajidqazi](https://github.com/abdulmajidqazi)
- LinkedIn: [abdulmajidqazi](https://www.linkedin.com/in/abdulmajidqazi/)
