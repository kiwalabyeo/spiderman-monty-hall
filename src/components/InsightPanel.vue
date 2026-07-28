<script setup>
/**
 * InsightPanel.vue
 *
 * Collapsible panel that explains the Monty Hall problem mathematics.
 * Toggled via a button that is always accessible via keyboard.
 *
 * Uses a simple v-show for the body so the content stays in the DOM
 * (better for screen readers) but is visually hidden when collapsed.
 */
import { ref } from 'vue'

const isOpen = ref(false)

function toggle() {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <section
    class="insight-panel"
    :class="{ 'insight-panel--open': isOpen }"
    aria-label="The Monty Hall problem explained"
  >
    <!-- Toggle button -->
    <button
      class="insight-panel__toggle"
      :aria-expanded="isOpen"
      aria-controls="insight-body"
      @click="toggle"
    >
      <span>Why switching wins more often</span>
      <span class="insight-panel__toggle-icon" aria-hidden="true">▼</span>
    </button>

    <!-- Collapsible body -->
    <div
      v-show="isOpen"
      id="insight-body"
      class="insight-panel__body"
    >
      <p>
        When you first pick a portal, you have a <strong>1 in 3 chance</strong> of
        being right. That means there's a <strong>2 in 3 chance</strong> the winning
        portal is one of the other two.
      </p>
      <p>
        When the Multiverse Monitor reveals a losing portal, all that 2/3 probability
        collapses onto the one remaining unopened portal. Switching hands you that 2/3
        advantage.
      </p>

      <table class="insight-table" aria-label="Probability comparison">
        <thead>
          <tr>
            <th scope="col">Strategy</th>
            <th scope="col">Win probability</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Stay</td>
            <td>1 / 3 ≈ 33%</td>
          </tr>
          <tr>
            <td>Switch</td>
            <td>2 / 3 ≈ 67%</td>
          </tr>
        </tbody>
      </table>

      <p style="margin-top: 1rem; font-size: 0.8rem;">
        Play enough rounds and your session stats should converge toward these numbers.
      </p>
    </div>
  </section>
</template>
