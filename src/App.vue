<script setup>
/**
 * App.vue — Root component
 *
 * Orchestrates the full game layout:
 *   ┌──────────────────────────────────────────┐
 *   │             NarratorBar                  │
 *   ├─────────────────────┬────────────────────┤
 *   │  game area          │  sidebar           │
 *   │  PortalGrid         │  StatsPanel        │
 *   │  ResultBanner       │  InsightPanel      │
 *   │  ActionBar          │                    │
 *   └─────────────────────┴────────────────────┘
 *
 * Wires the game store actions to component events.
 */
import { onMounted } from 'vue'
import { useGameStore, PHASE } from '@/stores/game'
import { useStatsStore } from '@/stores/stats'

import NarratorBar   from '@/components/NarratorBar.vue'
import PortalCard    from '@/components/PortalCard.vue'
import ActionBar     from '@/components/ActionBar.vue'
import StatsPanel    from '@/components/StatsPanel.vue'
import InsightPanel  from '@/components/InsightPanel.vue'

const game  = useGameStore()
const stats = useStatsStore()

// Kick off the first round and reset stats on mount
onMounted(() => {
  stats.reset()
  game.initRound()
})

// ── Event handlers ──────────────────────────────────────────────

function onPortalSelect(portalId) {
  game.selectPortal(portalId)
}

function onStay() {
  game.resolve('stay')
}

function onSwitch() {
  game.resolve('switch')
}

function onPlayAgain() {
  game.initRound()
}
</script>

<template>
  <div class="app-wrapper">

    <!-- Sticky narrator bar -->
    <NarratorBar />

    <!-- ── Main game area ─────────────────────────── -->
    <main class="game-area" id="main-content">

      <h1 class="game-area__title">Multiverse Door Challenge</h1>

      <!-- Portal grid -->
      <div
        class="portal-grid"
        role="group"
        aria-label="Choose a portal"
      >
        <PortalCard
          v-for="portal in game.portals"
          :key="portal.id"
          :portal-id="portal.id"
          :is-winner="portal.isWinner"
          :is-revealed="portal.isRevealed"
          :is-selected="portal.isSelected"
          :is-resolved="game.isResolved"
          :character="portal.character"
          :clickable="game.canSelect"
          @select="onPortalSelect"
        />
      </div>

      <!-- Result banner — only visible after resolution -->
      <div
        v-if="game.phase === PHASE.RESOLVED"
        class="result-banner"
        :class="game.outcome === 'win' ? 'result-banner--win' : 'result-banner--lose'"
        role="alert"
        aria-live="assertive"
      >
        {{ game.outcome === 'win'
            ? '🕷 You found the right dimension!'
            : '💀 You walked into a villain\'s trap!' }}
      </div>

      <!-- Action bar: Stay / Switch / Play Again -->
      <ActionBar
        @stay="onStay"
        @switch="onSwitch"
        @play-again="onPlayAgain"
      />

    </main>

    <!-- ── Sidebar ─────────────────────────────────── -->
    <aside class="sidebar" aria-label="Stats and info">
      <StatsPanel />
      <InsightPanel />
    </aside>

    <!-- ── Footer ─────────────────────────────────── -->
    <footer class="app-footer">
      Spider-Man: Multiverse Door Challenge — a Monty Hall problem simulator
    </footer>

  </div>
</template>
