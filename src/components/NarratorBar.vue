<script setup>
/**
 * NarratorBar.vue
 *
 * Sticky top bar that displays the Multiverse Monitor's narration.
 * Text is driven reactively by the game store's narratorText ref.
 *
 * Also hosts a visually-hidden aria-live region so screen readers
 * announce each phase change without disrupting reading flow.
 */
import { useGameStore } from '@/stores/game'

const game = useGameStore()
</script>

<template>
  <header class="narrator-bar" role="banner">
    <p class="narrator-bar__label" aria-hidden="true">— Multiverse Monitor —</p>

    <!-- Visible narrator text -->
    <p class="narrator-bar__text">{{ game.narratorText }}</p>

    <!--
      Screen-reader live region.
      aria-live="polite" waits for the user to finish reading before
      announcing the update. aria-atomic ensures the full sentence is read.
    -->
    <p
      class="sr-only"
      aria-live="polite"
      aria-atomic="true"
    >
      {{ game.narratorText }}
    </p>
  </header>
</template>
