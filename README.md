# Aidin Yaseri — portfolio

Live at https://aidinyaseri.github.io. Plain HTML, CSS and JavaScript modules: no framework, no build step.

## Run locally
    npx http-server . -p 5199

(or `python3 -m http.server 5199`). Open http://localhost:5199. It has to be served over HTTP, because ES modules don't load from `file://`.

## Files
| File | What it is |
|---|---|
| `index.html`, `main.js`, `style.css` | Home page: hero, "who am I" timeline and spec sheet, terminal, contact, command palette |
| `project.html`, `project.js`, `chapters.js`, `chapters.css` | Projects page. `project.html` lists every project, `project.html?p=<id>` opens one (`battery`, `tracky`, `obd`, `adopt`, `fin`, `side`) |
| `shared.js` | Used by every page: WebGL shader background, custom cursor, mobile menu |
| `404.html` | GitHub Pages "not found" page |

## Features
- WebGL fragment shader background (domain-warped fbm with contour lines) that reacts to the pointer and scroll speed
- OBD-II handshake boot sequence, shown once per visit (any key or tap skips it)
- Scroll-linked tachometer, text scramble on the name, scroll-driven reveal animations
- Each project is a playable "case file" with a short explanation, then a small demo: drain a 5% battery, a launch-reaction 0–100 timer, an OBD code decoder, a request trace through a .NET stack, a mini budget tracker, flip cards. Finishing a demo unlocks a "secret" about the project. Progress is saved in localStorage
- Under each project: "Explore these together", "If you liked this, you'll also like" and "Your browsing history"
- Working terminal (`help`, `ls`, `open 1`, `repos` (live from the GitHub API), `obd`, ...)
- Ctrl/Cmd+K command palette with fuzzy search
- EN/FR toggle (View Transitions API), remembered across pages
- Dropdown menu on phones
- Konami code: ↑↑↓↓←→←→BA turns on redline mode
- Respects `prefers-reduced-motion`

## Editing
- Home page text: `index.html`. French copy is in the `FR` object at the top of `main.js`
- Project text (EN and FR): the `CH` array at the top of `chapters.js`
- Projects in the terminal and command palette: `PROJECTS` in `main.js`
- Colours: CSS variables at the top of `style.css`
