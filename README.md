# Cursor Feedback

Cursor Feedback is a front-end prototype that explores how long-running coding agents can feel more understandable and trustworthy.

The demo reproduces a Cursor-like workspace and simulates a full agent lifecycle: prompt typing, planning, phased execution, and completion. The focus is the user experience around plan visibility, progress tracking, and navigation between plan and execution states.

## Concept

This project introduces a plan-to-execution UX pattern for autonomous coding flows:

- Show a structured plan before execution starts.
- Surface live progress phase by phase while work runs.
- Keep state truthful (pending, active, done) with live runtime and change metrics.
- Let users jump between plan context and execution detail quickly.

The goal is to reduce "black box" behavior during long runs and improve confidence when reviewing autonomous output.

## Features

- Animated demo lifecycle: empty -> prompting -> thinking -> plan reveal -> build -> complete.
- Interactive plan and progress panels with phase-level status, timings, and change counters.
- Mobile-oriented layout with fixed app bars and bottom composer.
- Responsive navigation for chat, plan, and progress views.
- Vercel Analytics integration for deployed usage tracking.

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Next.js + Tailwind (design system in `/web`)
- Vercel (deployment and analytics)

## Run Locally

No build step is required for local preview.

```bash
python3 -m http.server 4173
```

Then open:

`http://127.0.0.1:4173`

## Web App (Design System)

The Next.js app in `/web` contains the Tailwind design system extracted from the prototype.

```bash
npm install
npm run dev:web
```

Then open:

- `http://localhost:3000` — landing page
- `http://localhost:3000/design-system` — component showcase

Build for production:

```bash
npm run build:web
```

## Deploy

Deploy with Vercel CLI:

```bash
npx vercel build --prod
npx vercel deploy --prebuilt --prod
```

## Project Structure

- `index.html`: App shell, templates, and static markup.
- `styles.css`: Theme, component styling, responsive/mobile behavior.
- `app.js`: State machine, rendering, animations, and interaction logic.
- `web/`: Next.js app with Tailwind tokens and UI components.

## Security and Sensitive Data

- Do not commit secrets, tokens, API keys, or local environment files.
- `.vercel` is intentionally ignored and should remain local-only.
- Keep generated and machine-local files out of commits.

Recommended pre-publish checklist:

```bash
git status
git ls-files
git log --oneline -n 5
```

Review tracked files and recent commits before making the repository public.

## Open-Source Notes

- This is an independent prototype for UX exploration.
- It is not an official Cursor product or repository.
