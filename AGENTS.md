# AGENTS.md

## Cursor Cloud specific instructions

This repo is a framework-free, static front-end prototype ("Cursor Feedback"). It is
just `index.html`, `styles.css`, and `app.js` (vanilla JS) — there is no build step,
no bundler, and no backend service.

### Running the app (dev)

Serve the static files and open the printed URL:

```bash
python3 -m http.server 4173
# open http://127.0.0.1:4173/
```

The page auto-runs a scripted demo lifecycle on load (empty -> prompt -> thinking ->
plan reveal -> build -> complete). No login or user input is required to see the core
flow; clicking the center `Build` button re-runs execution.

### Tests / lint / build

- There are no automated tests. `npm test` is a placeholder that intentionally exits 1.
- There is no lint config and no build step.

### Notes / gotchas

- `npm install` only pulls in the Vercel CLI and `@vercel/analytics` (used for
  deployment/analytics), not for local preview. Local preview needs only `python3`.
- Analytics loads from `/_vercel/insights/script.js`, which 404s when served locally.
  This is expected and does not affect the app.
