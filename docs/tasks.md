# Task Breakdown: Spider-Man Multiverse Door Challenge

> Built with **Vue 3 (Composition API) + Vite**
> Status legend: `[ ]` not started · `[~]` in progress · `[x]` done
>
> Each milestone ships on its own branch and is merged to `main` via PR.

---

## Branch Strategy

| Branch                        | Milestone                        |
|-------------------------------|----------------------------------|
| `main`                        | Stable, production-ready code    |
| `milestone/1-project-setup`   | Vite + Vue scaffold, docs, assets|
| `milestone/2-styling`         | Design system, layout, portal CSS|
| `milestone/3-stats-store`     | Pinia stats store                |
| `milestone/4-game-engine`     | State machine + core logic       |
| `milestone/5-html-shell`      | App.vue shell + component layout |
| `milestone/6-docs`            | README, CHANGELOG                |
| `milestone/7-qa`              | QA pass, a11y, responsiveness    |

---

## Milestone 1 — Project Setup · `milestone/1-project-setup`

- [x] **T-01** Create project folder structure
- [x] **T-02** Move `requirements.md` and `design.md` into `docs/`
- [x] **T-03** Create illustrative SVG assets (`spider.svg`, `goblin.svg`, `octopus.svg`)
- [ ] **T-04** Scaffold Vue 3 + Vite project (`npm create vue@latest`)
- [ ] **T-05** Install Pinia for state management
- [ ] **T-06** Configure path aliases (`@/` → `src/`) in `vite.config.js`
- [ ] **T-07** Move SVG assets into `src/assets/`
- [ ] **T-08** Set up Google Fonts (Bangers, Inter) in `index.html`

---

## Milestone 2 — Styling · `milestone/2-styling`

- [ ] **T-09** Define CSS custom properties (color tokens, spacing, typography) in `src/assets/main.css`
- [ ] **T-10** Style the base layout — page shell, narrator bar, game area, sidebar
- [ ] **T-11** Create `PortalCard.vue` component with scoped styles for all four states: `closed`, `selected`, `revealed`, `open`
- [ ] **T-12** Add portal closed-state swirl animation (CSS `@keyframes`)
- [ ] **T-13** Style `ActionBar.vue` buttons (Stay / Switch / Play Again)
- [ ] **T-14** Style `StatsPanel.vue` and `InsightPanel.vue`
- [ ] **T-15** Implement responsive breakpoints (desktop 1024px, tablet 768px, mobile 375px)
- [ ] **T-16** Add `forced-colors` media query for high contrast mode support

---

## Milestone 3 — Stats Store · `milestone/3-stats-store`

- [ ] **T-17** Scaffold Pinia store at `src/stores/stats.js`
- [ ] **T-18** Implement `record(strategy, outcome)` action
- [ ] **T-19** Implement `getSnapshot()` getter — returns totals + computed win rates
- [ ] **T-20** Implement `reset()` action (called at app mount, not between rounds)
- [ ] **T-21** Write JSDoc comments on all store actions and getters

---

## Milestone 4 — Game Engine · `milestone/4-game-engine`

- [ ] **T-22** Scaffold Pinia store at `src/stores/game.js`
- [ ] **T-23** Implement `initRound()` — randomize winning portal, reset all portal state
- [ ] **T-24** Implement `selectPortal(index)` — player's initial pick, transition to `selected`
- [ ] **T-25** Implement `hostReveal()` — auto-pick and reveal a non-winning, non-selected portal, transition to `revealed`
- [ ] **T-26** Implement `resolve(strategy)` — stay/switch logic, compute outcome, transition to `resolved`
- [ ] **T-27** Call `statsStore.record()` on resolution
- [ ] **T-28** Write JSDoc comments on all store actions and state shape

---

## Milestone 5 — Component Shell · `milestone/5-html-shell`

- [ ] **T-29** Build `App.vue` — top-level layout, import all child components
- [ ] **T-30** Build `NarratorBar.vue` — reactive text keyed to game phase
- [ ] **T-31** Build `PortalCard.vue` — renders one portal, emits `select` event, handles all visual states
- [ ] **T-32** Build `ActionBar.vue` — renders Stay / Switch / Play Again contextually per phase
- [ ] **T-33** Build `StatsPanel.vue` — reads from stats store, displays live session stats
- [ ] **T-34** Build `InsightPanel.vue` — collapsible Monty Hall probability explanation
- [ ] **T-35** Add `aria-live` region in `App.vue` for screen-reader phase announcements
- [ ] **T-36** Verify keyboard navigation (Tab, Enter, Space through full game flow)

---

## Milestone 6 — Engineering Docs · `milestone/6-docs`

- [ ] **T-37** Write `README.md` — project overview, local dev setup, build command, file map, branch guide
- [ ] **T-38** Write `CHANGELOG.md` — v0.1.0 initial release entry following Keep a Changelog format

---

## Milestone 7 — QA · `milestone/7-qa`

- [ ] **T-39** Trace all four game paths manually: stay-win, stay-lose, switch-win, switch-lose
- [ ] **T-40** Verify stats accumulate correctly across 10+ rounds
- [ ] **T-41** Check responsive layout at 375px, 768px, 1280px viewport widths
- [ ] **T-42** Validate HTML output with W3C checker
- [ ] **T-43** Confirm all `aria-label` / `aria-live` announcements are descriptive and correct
- [ ] **T-44** Test in Chrome, Firefox, and Safari (or Playwright smoke test)

---

## Out of Scope (v1)

- Sound effects / background music
- Animated portal open transitions
- Leaderboard / persistent stats (localStorage or backend)
- Mobile app packaging
