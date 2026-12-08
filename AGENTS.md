# Portfolio Repository Guidelines

This is a public GitHub Pages repository (`Zurichhh.github.io`) serving a personal portfolio and link hub directly from `main`.

## Tech Stack & Architecture
- **Plain static site only**: Use semantic HTML, CSS, and vanilla JavaScript. Do not introduce frameworks, package managers, bundlers, or build steps.
- **Root portfolio**: `index.html` and `style.css` at the repository root.
- **Link hub**: `links/index.html` renders `LINK_BUNDLES` from `links/data.js` using `../style.css`. Keep link data inside `links/data.js` rather than hardcoding cards in HTML.

## Design & Styling Rules
- Keep visual consistency across `index.html` and `links/index.html` by reusing the tokens and classes in `style.css`.
- Preserve the existing typography (`Instrument Serif`, `Inter`, `JetBrains Mono`) and automatic dark/light theme support (`@media (prefers-color-scheme: light)` + CSS custom properties in `:root`).
- Maintain mobile responsiveness (`@media (max-width: 560px)`) and clean semantic landmarks/accessibility attributes (`aria-labelledby`, `aria-label`, `rel="noopener noreferrer"` on external `target="_blank"` links).

## Repo Hygiene & Privacy
- **Public repository**: Never place secrets, private notes, API tokens, or sensitive personal data in any file (including `AGENTS.md` or `.agents/`).
- Keep `.DS_Store` and editor files untracked via `.gitignore`.
- Always verify modified pages in a browser (desktop and mobile widths, dark and light color schemes, and link targets) before committing or pushing to `main`.
