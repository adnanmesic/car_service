# CarServ - Milestone 1 (SPA)

This is a reorganized version of the original template into a Single Page Application structure.

## Structure
```
frontend/
  index.html
  partials/{header.html, footer.html}
  pages/{home.html, about.html, services.html, team.html, testimonials.html, contact.html, not-found.html}
  assets/
    css/
    js/{router.js, app.js, vendors/, main.js?}
    img/
    lib/
backend/ (reserved for later milestones)
```

## How to run
Open `frontend/index.html` in a local server (recommended) to avoid fetch CORS issues.
For example:
- Python 3: `python -m http.server` then open http://localhost:8000/frontend/
- VS Code Live Server extension

## Notes
- Navigation uses hash routes: `#/home`, `#/about`, etc.
- Global CSS/JS load once in `index.html`.
- Page fragments in `pages/*` contain only content; no `<head>`/`<script>`/`<link>` tags.
- Header and footer are loaded from `partials/*` once and reused.
```