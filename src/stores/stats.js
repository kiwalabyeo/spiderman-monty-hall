/**
 * @file stats.js
 * @description Pinia store for session-scoped game statistics.
 *
 * Tracks wins and losses per strategy (stay vs switch) and exposes
 * computed win rates. All data is in-memory only — resets on page reload.
 *
 * Usage:
 *   import { useStatsStore } from '@/stores/stats'
 *   const stats = useStatsStore()
 *   stats.record('switch', 'win')
 *   console.log(stats.snapshot)
 */

import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useStatsStore = defineStore('stats', () => {
  // ── State ─────────────────────────────────────────────────────

  /** Total number of rounds completed this session */
  const totalRounds = ref(0)

  /** Wins recorded while using the "stay" strategy */
  const stayWins = ref(0)

  /** Losses recorded while using the "stay" strategy */
  const stayLosses = ref(0)

  /** Wins recorded while using the "switch" strategy */
  const switchWins = ref(0)

  /** Losses recorded while using the "switch" strategy */
  const switchLosses = ref(0)

  // ── Computed / Getters ────────────────────────────────────────

  /**
   * Win rate (0–100) for the stay strategy.
   * Returns 0 if no stay rounds have been played.
   */
  const stayWinRate = computed(() => {
    const total = stayWins.value + stayLosses.value
    return total === 0 ? 0 : Math.round((stayWins.value / total) * 100)
  })

  /**
   * Win rate (0–100) for the switch strategy.
   * Returns 0 if no switch rounds have been played.
   */
  const switchWinRate = computed(() => {
    const total = switchWins.value + switchLosses.value
    return total === 0 ? 0 : Math.round((switchWins.value / total) * 100)
  })

  /**
   * Convenience snapshot object for binding directly to the StatsPanel.
   * @returns {{ totalRounds, stayWins, stayLosses, stayWinRate, switchWins, switchLosses, switchWinRate }}
   */
  const snapshot = computed(() => ({
    totalRounds: totalRounds.value,
    stayWins: stayWins.value,
    stayLosses: stayLosses.value,
    stayWinRate: stayWinRate.value,
    switchWins: switchWins.value,
    switchLosses: switchLosses.value,
    switchWinRate: switchWinRate.value,
  }))

  // ── Actions ───────────────────────────────────────────────────

  /**
   * Record the outcome of a completed round.
   *
   * @param {'stay' | 'switch'} strategy - The strategy the player used.
   * @param {'win' | 'lose'}    outcome  - The round outcome.
   * @throws Will log a warning if invalid arguments are provided.
   */
  function record(strategy, outcome) {
    if (!['stay', 'switch'].includes(strategy)) {
      console.warn(`[StatsStore] Unknown strategy: "${strategy}"`)
      return
    }
    if (!['win', 'lose'].includes(outcome)) {
      console.warn(`[StatsStore] Unknown outcome: "${outcome}"`)
      return
    }

    totalRounds.value++

    if (strategy === 'stay') {
      outcome === 'win' ? stayWins.value++ : stayLosses.value++
    } else {
      outcome === 'win' ? switchWins.value++ : switchLosses.value++
    }
  }

  /**
   * Reset all stats to zero.
   * Called once at app mount — not between rounds.
   */
  function reset() {
    totalRounds.value = 0
    stayWins.value = 0
    stayLosses.value = 0
    switchWins.value = 0
    switchLosses.value = 0
  }

  return {
    // State
    totalRounds,
    stayWins,
    stayLosses,
    switchWins,
    switchLosses,
    // Getters
    stayWinRate,
    switchWinRate,
    snapshot,
    // Actions
    record,
    reset,
  }
})
