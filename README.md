# Spider-Man: Multiverse Door Challenge

A Spider-Man themed [Monty Hall problem](https://en.wikipedia.org/wiki/Monty_Hall_problem) simulator. Three interdimensional portals — one leads home, two lead to villain traps. The Multiverse Monitor reveals a trap, then asks: **stay or switch?**

Built with **Vue 3 (Composition API) + Vite + Pinia**.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Production build → dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Project Structure

```
spiderman-monty-hall/
├── index.html                  # App shell, Google Fonts, mount point
├── vite.config.js              # Vite + Vue plugin, @ path alias
├── package.json
│
├── src/
│   ├── main.js                 # App entry — creates Vue app + Pinia
│   ├── App.vue                 # Root component, layout orchestration
│   │
│   ├── stores/
│   │   ├── game.js             # Game state machine (Pinia)
│   │   └── stats.js            # Session stats store (Pinia)
│   │
│   ├── components/
│   │   ├── NarratorBar.vue     # Sticky narrator text bar
│   │   ├── PortalCard.vue      # Single portal — all four states
│   │   ├── ActionBar.vue       # Stay / Switch / Play Again buttons
│   │   ├── StatsPanel.vue      # Live session statistics
│   │   └── InsightPanel.vue    # Collapsible Monty Hall explanation
│   │
│   └── assets/
│       ├── main.css            # Design tokens + all global styles
│       ├── spider.svg          # Winning portal icon
│       ├── goblin.svg          # Losing portal icon (Green Goblin)
│       └── octopus.svg         # Losing portal icon (Doctor Octopus)
│
├── public/
│   └── favicon.svg
│
└── docs/
    ├── requirements.md         # Functional + non-functional requirements
    ├── design.md               # Architecture, state machine, component design
    └── tasks.md                # Milestone-based task tracker
```

---

## Game Flow

```
Player picks portal → Host reveals a losing portal → Stay or Switch → All portals open → Result shown → Play again
```

The Monty Hall math: switching wins **~67%** of the time; staying wins **~33%**. Play enough rounds and the stats panel will show this converging.

---

## Branch Strategy

| Branch                       | Purpose                          |
|------------------------------|----------------------------------|
| `main`                       | Stable, production-ready         |
| `milestone/1-project-setup`  | Vue + Vite scaffold              |
| `milestone/2-styling`        | CSS design system                |
| `milestone/3-stats-store`    | Pinia stats store                |
| `milestone/4-game-engine`    | Game state machine               |
| `milestone/5-html-shell`     | Vue components                   |
| `milestone/6-docs`           | README + CHANGELOG               |
| `milestone/7-qa`             | QA pass                          |

---

## Tech Stack

| Tool    | Version | Role                     |
|---------|---------|--------------------------|
| Vue     | ^3.4    | UI framework             |
| Pinia   | ^2.1    | State management         |
| Vite    | ^5.0    | Build tool + dev server  |

No TypeScript, no router, no test framework — keeping v1 lean and fast to ship.

---

## Accessibility

- Full keyboard navigation (Tab, Enter, Space)
- ARIA roles and labels on all interactive elements
- `aria-live` region for screen-reader phase announcements
- High contrast mode supported via `forced-colors` media query
- WCAG AA contrast ratios on all text (note: full validation requires manual testing with assistive technologies)

---

## License

MIT
