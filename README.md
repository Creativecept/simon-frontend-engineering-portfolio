# Simon Salawu — Frontend Engineer Portfolio

A responsive, project-first portfolio for a frontend engineer intern. Plain HTML, CSS and JavaScript, no external dependencies, no API keys, no backend or build tooling required. Project illustrations are original schematic visualisations, not actual screenshots. Frontend Lab contains a working CSS Grid viewport demonstration and clearly labelled learning goals. User value statements are intended outcomes, not measured results.

## Run locally

Open `index.html` in a browser, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Deploy on Render via GitHub

1. Create a new GitHub repository under Creativecept, e.g. `simon-frontend-engineering-portfolio`. Leave the AI engineering and product design portfolios untouched.
2. Upload the contents of this folder (including `assets/`) to the repository root, not the enclosing folder. Commit to `main`.
3. Sign in at https://dashboard.render.com/ using GitHub. Choose **New > Static Site** and connect the repository.
4. Use branch `main`, root directory blank, build command `echo "Static portfolio ready"`, publish directory `.`. Click Deploy Static Site.
5. Open the Render URL and test the project links, filters, case-study dialogs, viewport demonstration and mobile navigation. Future commits can automatically redeploy.

Alternatively create a Render Blueprint using the included `render.yaml`.

Official docs: https://render.com/docs/static-sites

## Files
- `index.html`: sections, metadata, accessible navigation and contact.
- `style.css`: responsive layout, visual system and motion (respects reduced motion).
- `script.js`: all 12 project entries, filtering, case-study dialogs and email copy.
- `assets/simon.webp`: supplied portrait, background removed and edge cleaned for the dark composition.
- `assets/favicon.svg`: custom S monogram.
- `render.yaml`: optional deployment blueprint.

## Before sharing publicly
- Confirm you want the listed email and location public. Phone number intentionally excluded.
- Verify all live demo links and repository links; repository paths for six projects and To-Do App are taken from the supplied resume.
- Replace illustrative cards with actual screenshots if desired; the current visuals are explicitly labelled.
- Add new framework, API integration and testing experience only after implementation. No invented outcomes or advanced skill claims are included.
- Optional: add custom domain and update social sharing metadata with its final URL.

Featured projects, in order: HexPulse Color Studio, PrivyID, and Cart Abandonment Dashboard. Customer Support Ticketing remains in the Workflows project gallery. PrivyID is included as a deployed project link in Workflows. Project description is informed by the public documentation at https://github.com/PrivyID-app/privyid; no individual contribution or production security claims are asserted.

## Source formatting

HTML, CSS and JavaScript use four-space indentation. YAML uses two spaces. The included `.editorconfig` records these conventions for compatible editors.
