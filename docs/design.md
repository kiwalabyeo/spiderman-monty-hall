# Design: Spider-Man Multiverse Door Challenge

## 1. Architecture Overview

The game is a single-page application (SPA) with no backend. All logic, state, and rendering live in the browser.

```
┌─────────────────────────────────────────────────┐
│                   Browser                        │
│                                                  │
│  ┌──────────┐   ┌──────────┐   ┌─────────────┐  │
│  │   UI     │◄──│  Game    │◄──│   Stats     │  │
│  │ (HTML/   │   │  Engine  │   │   Store     │  │
│  │  CSS)    │──►│  (JS)    │──►│   (JS obj)  │  │
│  └──────────┘   └──────────┘   └─────────────┘  │
└─────────────────────────────────────────────────┘
```

**Technology stack:**
- HTML5 + CSS3 (no framework required for v1)
- Vanilla JavaScript (ES6+)
- No build tools required — single `index.html` deliverable is acceptable for prototype

---

## 2. Game State Machine

The game progresses through a linear sequence of states. Only valid transitions are allowed.

```
      ┌─────────┐
      │  IDLE   │  ← New round starts here
      └────┬────┘
           │ player clicks a portal
           ▼
    ┌──────────────┐
    │   SELECTED   │  ← Portal highlighted, host not yet revealed
    └──────┬───────┘
           │ host automatically reveals a losing portal
           ▼
    ┌──────────────┐
    │   REVEALED   │  ← Player prompted to Stay or Switch
    └──────┬───────┘
           │ player chooses Stay or Switch
           ▼
    ┌──────────────┐
    │   RESOLVED   │  ← All portals open, result shown
    └──────┬───────┘
           │ player clicks "Play Again"
           ▼
      ┌─────────┐
      │  IDLE   │
      └─────────┘
```

**State object shape:**
```js
{
  phase: 'idle' | 'selected' | 'revealed' | 'resolved',
  portals: [
    { id: 0, isWinner: bool, isRevealed: bool, isSelected: bool },
    { id: 1, isWinner: bool, isRevealed: bool, isSelected: bool },
    { id: 2, isWinner: bool, isRevealed: bool, isSelected: bool },
  ],
  playerChoice: null | 0 | 1 | 2,       // index of initially selected portal
  hostReveal:   null | 0 | 1 | 2,       // index of portal revealed by host
  finalChoice:  null | 0 | 1 | 2,       // index after stay/switch decision
  strategy:     null | 'stay' | 'switch',
  outcome:      null | 'win' | 'lose',
}
```

---

## 3. Core Logic

### 3.1 Round Initialization
```
function initRound():
  pick winnerIndex = random integer in [0, 2]
  set portals[winnerIndex].isWinner = true
  reset all other portal fields to false / null
  set phase = 'idle'
```

### 3.2 Host Reveal Algorithm
After the player selects portal `p`:
```
function hostReveal(playerChoice):
  candidates = portals where:
    - index != playerChoice
    - isWinner == false
  pick one candidate at random → hostRevealIndex
  set portals[hostRevealIndex].isRevealed = true
  set phase = 'revealed'
```

### 3.3 Stay / Switch Resolution
```
function resolve(strategy):
  if strategy == 'stay':
    finalChoice = playerChoice
  else:
    finalChoice = portal index that is:
      - not playerChoice
      - not hostRevealIndex

  outcome = portals[finalChoice].isWinner ? 'win' : 'lose'
  open all portals
  update stats
  set phase = 'resolved'
```

---

## 4. Component Breakdown

### 4.1 Portal Card
Renders one of the three doors. Has four visual states:

| State      | Visual                                      |
|------------|---------------------------------------------|
| Closed     | Glowing portal swirl, no content visible    |
| Selected   | Glowing portal with blue highlight ring     |
| Revealed   | Opens to show villain trap (losing portal)  |
| Open (win) | Opens to show Spider-Man homecoming scene   |
| Open (lose)| Opens to show villain trap scene            |

Each portal card exposes:
- `data-portal-id` attribute for JS targeting
- ARIA `role="button"` when clickable, `role="img"` when revealed
- `aria-label` describing current state

### 4.2 Narrator Bar (Multiverse Monitor)
A fixed bar at the top or bottom of the game area. Displays contextual narrative text that updates with each phase transition:

| Phase      | Narrative text                                                                 |
|------------|--------------------------------------------------------------------------------|
| idle       | "Three portals. One leads home. Choose wisely, Spider-Man."                   |
| selected   | "Interesting choice. Let me show you what's behind portal [X]…"               |
| revealed   | "Portal [X] leads straight to [villain]. Do you stay with [Y], or switch to [Z]?" |
| win        | "You found the right dimension! Spider-Man is home."                           |
| lose       | "You walked into a villain's trap. The multiverse is cruel."                   |

### 4.3 Action Bar
Renders context-sensitive buttons:

| Phase      | Buttons shown                  |
|------------|--------------------------------|
| idle       | None (portals are the CTAs)    |
| selected   | None (host reveal is automatic)|
| revealed   | [Stay] [Switch]                |
| resolved   | [Play Again]                   |

### 4.4 Stats Panel
Always-visible sidebar or collapsible bottom panel:

```
┌──────────────────────────────┐
│        Your Stats            │
│ Rounds played:    12         │
│                              │
│ Stay strategy                │
│   Wins:  2  Losses: 4        │
│   Win rate: 33%              │
│                              │
│ Switch strategy              │
│   Wins:  5  Losses: 1        │
│   Win rate: 83%              │
└──────────────────────────────┘
```

### 4.5 Insight Panel
Collapsible section, toggled by a "?" button. Contains:
- Plain-language explanation of the Monty Hall problem
- Probability breakdown table (Stay: 1/3, Switch: 2/3)
- Short note on why switching is mathematically optimal

---

## 5. Layout & Responsive Design

### Desktop (≥1024px)
```
┌─────────────────────────────────────────────────────┐
│              MULTIVERSE MONITOR BAR                  │
├───────────────────────────┬─────────────────────────┤
│                           │                         │
│   [Portal 0] [Portal 1]   │      Stats Panel        │
│        [Portal 2]         │                         │
│                           │   [? Insight Toggle]    │
│      [ Stay ] [Switch ]   │                         │
│                           │                         │
└───────────────────────────┴─────────────────────────┘
```

### Tablet (768px)
- Stats panel moves below the portal area.
- Portals remain in a single row.

### Mobile (375px)
- Portals stack vertically.
- Stats panel is collapsed by default, expandable via toggle.
- Action buttons are full-width.

---

## 6. Visual Design System

### Color Palette
| Token              | Value       | Usage                        |
|--------------------|-------------|------------------------------|
| `--color-primary`  | `#E53E3E`   | Spider-Man red, CTAs         |
| `--color-secondary`| `#2B6CB0`   | Portal blue highlights       |
| `--color-bg`       | `#0D0D1A`   | Deep space background        |
| `--color-surface`  | `#1A1A2E`   | Card / panel backgrounds     |
| `--color-web`      | `#C0C0C0`   | Web-silver accents           |
| `--color-glow`     | `#9F7AEA`   | Portal glow / multiverse aura|
| `--color-text`     | `#F7FAFC`   | Primary text                 |
| `--color-muted`    | `#A0AEC0`   | Secondary / hint text        |

### Typography
- Headings: `"Bangers"` (Google Fonts) — bold, comic-book feel
- Body / UI: `"Inter"` or system-ui — clean and readable

### Portal Iconography
- Closed portal: animated CSS swirl using conic-gradient + rotation
- Win portal: Spider-Man web icon (SVG)
- Lose portals: villain icons — pumpkin bomb (Green Goblin), mechanical tentacle (Doc Ock)

---

## 7. File Structure

```
/
├── index.html          # Shell, layout structure
├── style.css           # All styles, CSS custom properties, responsive rules
├── game.js             # State machine, core logic, event wiring
├── stats.js            # Stats store (read/write session state)
└── assets/
    ├── spider.svg      # Spider-Man icon
    ├── goblin.svg      # Green Goblin icon
    └── octopus.svg     # Doctor Octopus icon
```

---

## 8. Accessibility Design

- Portal cards use `role="button"` and `tabindex="0"` when interactive; keyboard `Enter`/`Space` triggers selection.
- Revealed and open portals switch to `role="img"` with descriptive `aria-label`.
- Phase transitions announce narrative changes via a visually hidden `aria-live="polite"` region.
- Focus is programmatically moved to the Stay/Switch buttons after host reveal.
- High contrast mode support via `@media (forced-colors: active)`.

---

## 9. Stats Data Model

Stored in a plain JS object (session-scoped, no localStorage in v1):

```js
const stats = {
  totalRounds: 0,
  stay:   { wins: 0, losses: 0 },
  switch: { wins: 0, losses: 0 },
}

// Derived
stayWinRate   = stay.wins / (stay.wins + stay.losses) || 0
switchWinRate = switch.wins / (switch.wins + switch.losses) || 0
```

---

## 10. Key Design Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Vanilla JS | Zero dependencies keeps the prototype fast to ship and easy to hand off |
| Host reveal timing | Automatic (no click needed) | Keeps the flow snappy; one fewer interaction step |
| Stats persistence | Session-only | Avoids localStorage permission concerns; resets feel natural for a simulator |
| Asset style | SVG icons / illustrative | Sidesteps copyright issues with photographic character art |
| Villain assignment | Randomized each round | Keeps the losing portals feel fresh and unpredictable |
