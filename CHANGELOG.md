# Changelog

All notable changes to this project are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

---

## [0.1.0] — 2026-07-28

### Added
- Initial project scaffold — Vue 3 (Composition API) + Vite + Pinia
- `game.js` Pinia store implementing the full Monty Hall state machine:
  - Phases: `idle → selected → revealed → resolved`
  - `initRound()` — randomizes winning portal and villain assignments
  - `selectPortal(index)` — records player's initial pick, triggers host reveal
  - `_hostReveal()` — auto-selects and reveals a non-winning, non-selected portal
  - `resolve(strategy)` — applies stay/switch logic, computes outcome
- `stats.js` Pinia store for session-scoped statistics:
  - Tracks wins/losses per strategy (stay vs switch)
  - Computes live win rates
  - `record()`, `getSnapshot()`, `reset()` actions
- `App.vue` — root layout component wiring all child components
- `NarratorBar.vue` — sticky narrator with `aria-live` screen-reader region
- `PortalCard.vue` — single portal with four visual states (closed, selected, revealed, open)
- `ActionBar.vue` — context-sensitive Stay / Switch / Play Again buttons
- `StatsPanel.vue` — live session statistics panel
- `InsightPanel.vue` — collapsible Monty Hall probability explanation
- `main.css` — full design system:
  - CSS custom properties (color tokens, spacing scale, typography)
  - Portal swirl animation (`@keyframes portal-spin`)
  - Result banner with entrance animation
  - Responsive breakpoints (1024px, 600px)
  - `forced-colors` high contrast mode support
- SVG assets: `spider.svg`, `goblin.svg`, `octopus.svg` (illustrative, license-safe)
- `index.html` shell with Google Fonts (Bangers + Inter)
- `README.md` with setup instructions, project structure, and branch guide
- `docs/requirements.md`, `docs/design.md`, `docs/tasks.md`
