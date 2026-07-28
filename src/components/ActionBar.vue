<script setup>
/**
 * ActionBar.vue
 *
 * Context-sensitive action buttons rendered below the portal grid.
 *
 * Renders:
 *   - idle phase      → nothing (portals are the CTA)
 *   - selected phase  → nothing (host reveal is automatic)
 *   - revealed phase  → [Stay] [Switch]
 *   - resolved phase  → [Play Again]
 *
 * Emits:
 *   - stay()      when the player clicks Stay
 *   - switch()    when the player clicks Switch
 *   - playAgain() when the player clicks Play Again
 */
import { PHASE } from '@/stores/game'
import { useGameStore } from '@/stores/game'

const game = useGameStore()
const emit = defineEmits(['stay', 'switch', 'playAgain'])
</script>

<template>
  <div class="action-bar" role="group" aria-label="Game actions">

    <!-- Revealed phase: offer Stay or Switch -->
    <template v-if="game.phase === PHASE.REVEALED">
      <button
        class="btn btn--primary"
        @click="emit('stay')"
        aria-describedby="action-hint"
      >
        Stay with Portal {{ (game.playerChoice ?? 0) + 1 }}
      </button>
      <button
        class="btn btn--danger"
        @click="emit('switch')"
        aria-describedby="action-hint"
      >
        Switch Portals
      </button>
      <!-- Hint for screen readers explaining the consequence -->
      <span id="action-hint" class="sr-only">
        Staying keeps your current portal. Switching moves you to the other unopened portal.
      </span>
    </template>

    <!-- Resolved phase: play again -->
    <template v-if="game.phase === PHASE.RESOLVED">
      <button
        class="btn btn--ghost"
        @click="emit('playAgain')"
        autofocus
      >
        Play Again
      </button>
    </template>

  </div>
</template>
