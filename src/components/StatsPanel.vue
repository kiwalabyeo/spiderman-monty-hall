<script setup>
/**
 * StatsPanel.vue
 *
 * Displays running session statistics pulled from the stats store.
 * Updates reactively after every resolved round.
 *
 * Shows:
 *   - Total rounds played
 *   - Stay strategy: wins, losses, win rate %
 *   - Switch strategy: wins, losses, win rate %
 */
import { useStatsStore } from '@/stores/stats'

const stats = useStatsStore()
</script>

<template>
  <section class="stats-panel" aria-label="Session statistics">
    <h2 class="stats-panel__title">Your Stats</h2>

    <!-- Total rounds -->
    <div class="stats-panel__row">
      <span>Rounds played</span>
      <strong>{{ stats.snapshot.totalRounds }}</strong>
    </div>

    <!-- Stay strategy -->
    <div class="stats-panel__section">
      <p class="stats-panel__section-label">Stay strategy</p>
      <div class="stats-panel__row">
        <span>Wins</span>
        <strong>{{ stats.snapshot.stayWins }}</strong>
      </div>
      <div class="stats-panel__row">
        <span>Losses</span>
        <strong>{{ stats.snapshot.stayLosses }}</strong>
      </div>
      <div class="stats-panel__row">
        <span>Win rate</span>
        <strong
          class="stats-panel__win-rate"
          :class="stats.snapshot.stayWinRate >= 50
            ? 'stats-panel__win-rate--good'
            : 'stats-panel__win-rate--bad'"
        >
          {{ stats.snapshot.stayWinRate }}%
        </strong>
      </div>
    </div>

    <!-- Switch strategy -->
    <div class="stats-panel__section">
      <p class="stats-panel__section-label">Switch strategy</p>
      <div class="stats-panel__row">
        <span>Wins</span>
        <strong>{{ stats.snapshot.switchWins }}</strong>
      </div>
      <div class="stats-panel__row">
        <span>Losses</span>
        <strong>{{ stats.snapshot.switchLosses }}</strong>
      </div>
      <div class="stats-panel__row">
        <span>Win rate</span>
        <strong
          class="stats-panel__win-rate"
          :class="stats.snapshot.switchWinRate >= 50
            ? 'stats-panel__win-rate--good'
            : 'stats-panel__win-rate--bad'"
        >
          {{ stats.snapshot.switchWinRate }}%
        </strong>
      </div>
    </div>
  </section>
</template>
