/**
 * @file game.js
 * @description Pinia store — Monty Hall game state machine.
 *
 * Manages the full game lifecycle:
 *   idle → selected → revealed → resolved → idle (new round)
 *
 * Villain pool is randomized each round so the two losing portals
 * always show a fresh villain assignment.
 *
 * Usage:
 *   import { useGameStore } from '@/stores/game'
 *   const game = useGameStore()
 *   game.initRound()
 *   game.selectPortal(1)
 *   game.resolve('switch')
 */

import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useStatsStore } from './stats'

// ── Constants ────────────────────────────────────────────────────────────────

/**
 * All possible game phases.
 * @enum {string}
 */
export const PHASE = {
  IDLE:     'idle',
  SELECTED: 'selected',
  REVEALED: 'revealed',
  RESOLVED: 'resolved',
}

/**
 * Villain pool — picked randomly each round for the two losing portals.
 * @type {Array<{id: string, label: string, icon: string}>}
 */
const VILLAINS = [
  { id: 'goblin',  label: 'Green Goblin',    icon: 'goblin.svg'  },
  { id: 'octopus', label: 'Doctor Octopus',  icon: 'octopus.svg' },
]

/** The winning portal metadata */
const HERO = { id: 'spider', label: 'Spider-Man', icon: 'spider.svg' }

/**
 * Narrator lines keyed by game phase / outcome.
 * Portal references (e.g., [HOST_REVEAL], [VILLAIN]) are substituted at runtime.
 */
export const NARRATOR = {
  idle:     "Three portals. One leads home. Choose wisely, Spider-Man.",
  selected: (portalNum) =>
    `Interesting choice… Portal ${portalNum} it is. Let me show you what's behind one of the others.`,
  revealed: (revealedNum, villain, remainingNum, chosenNum) =>
    `Portal ${revealedNum} leads straight to ${villain}! You chose Portal ${chosenNum}. Portal ${remainingNum} is your other option. Do you stay or switch?`,
  win:  "You found the right dimension! Spider-Man is home. The multiverse smiles on you.",
  lose: "You walked into a villain's trap. The multiverse is cruel.",
}

// ── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Returns a random integer in [min, max] inclusive.
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * Picks n unique items from an array in random order (Fisher-Yates partial shuffle).
 * @template T
 * @param {T[]} array
 * @param {number} n
 * @returns {T[]}
 */
function pickRandom(array, n) {
  const copy = [...array]
  for (let i = copy.length - 1; i > copy.length - 1 - n; i--) {
    const j = randomInt(0, i)
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(copy.length - n)
}

// ── Store ────────────────────────────────────────────────────────────────────

export const useGameStore = defineStore('game', () => {
  const statsStore = useStatsStore()

  // ── State ──────────────────────────────────────────────────────

  /**
   * Current game phase.
   * @type {import('vue').Ref<'idle'|'selected'|'revealed'|'resolved'>}
   */
  const phase = ref(PHASE.IDLE)

  /**
   * Array of portal objects. Index = portal id (0, 1, 2).
   *
   * Portal shape:
   * {
   *   id:         number,   // 0 | 1 | 2
   *   isWinner:   boolean,  // true for the one winning portal
   *   isRevealed: boolean,  // true when host opens this portal
   *   isSelected: boolean,  // true when player has selected this portal
   *   character:  object,   // HERO or villain metadata
   * }
   */
  const portals = ref([])

  /** Index of the portal the player first clicked */
  const playerChoice = ref(null)

  /** Index of the portal the host revealed (always a loser) */
  const hostReveal = ref(null)

  /** Index of the portal the player ultimately committed to */
  const finalChoice = ref(null)

  /** Strategy used in the resolved round: 'stay' | 'switch' | null */
  const strategy = ref(null)

  /** Outcome of the resolved round: 'win' | 'lose' | null */
  const outcome = ref(null)

  /** Reactive narrator message text */
  const narratorText = ref(NARRATOR.idle)

  // ── Computed / Getters ─────────────────────────────────────────

  /** True while the portals should be clickable (idle phase only) */
  const canSelect = computed(() => phase.value === PHASE.IDLE)

  /** True while Stay / Switch buttons should show */
  const canDecide = computed(() => phase.value === PHASE.REVEALED)

  /** True when the round result is showing */
  const isResolved = computed(() => phase.value === PHASE.RESOLVED)

  // ── Actions ────────────────────────────────────────────────────

  /**
   * Initialize (or re-initialize) a round.
   * Randomizes the winning portal and assigns villains to the other two.
   */
  function initRound() {
    const winnerIndex = randomInt(0, 2)
    const [villain1, villain2] = pickRandom(VILLAINS, 2)

    portals.value = [0, 1, 2].map((id) => ({
      id,
      isWinner:   id === winnerIndex,
      isRevealed: false,
      isSelected: false,
      character:  id === winnerIndex ? HERO : (id < winnerIndex ? villain1 : villain2),
    }))

    // Assign villains properly to non-winner portals
    let villainIdx = 0
    const shuffledVillains = pickRandom(VILLAINS, 2)
    portals.value.forEach((p) => {
      if (!p.isWinner) {
        p.character = shuffledVillains[villainIdx++]
      }
    })

    playerChoice.value = null
    hostReveal.value   = null
    finalChoice.value  = null
    strategy.value     = null
    outcome.value      = null
    phase.value        = PHASE.IDLE
    narratorText.value = NARRATOR.idle
  }

  /**
   * Handle the player's initial portal selection.
   * Triggers the host reveal automatically.
   *
   * @param {number} portalIndex - 0 | 1 | 2
   */
  function selectPortal(portalIndex) {
    if (phase.value !== PHASE.IDLE) return

    playerChoice.value = portalIndex
    portals.value[portalIndex].isSelected = true
    phase.value = PHASE.SELECTED
    narratorText.value = NARRATOR.selected(portalIndex + 1)

    // Host reveal is automatic — slight delay for dramatic effect
    setTimeout(() => _hostReveal(), 800)
  }

  /**
   * Internal: host picks and reveals a non-winner, non-selected portal.
   * @private
   */
  function _hostReveal() {
    const candidates = portals.value.filter(
      (p) => !p.isWinner && p.id !== playerChoice.value,
    )

    // Pick one at random from the valid candidates
    const revealed = candidates[randomInt(0, candidates.length - 1)]
    revealed.isRevealed = true
    hostReveal.value = revealed.id

    // Find the remaining portal (not selected, not revealed)
    const remaining = portals.value.find(
      (p) => p.id !== playerChoice.value && p.id !== revealed.id,
    )

    phase.value = PHASE.REVEALED
    narratorText.value = NARRATOR.revealed(
      revealed.id + 1,
      revealed.character.label,
      remaining.id + 1,
      playerChoice.value + 1,
    )
  }

  /**
   * Resolve the round based on the player's stay/switch decision.
   *
   * @param {'stay' | 'switch'} chosenStrategy
   */
  function resolve(chosenStrategy) {
    if (phase.value !== PHASE.REVEALED) return

    strategy.value = chosenStrategy

    if (chosenStrategy === 'stay') {
      finalChoice.value = playerChoice.value
    } else {
      // Switch: the only portal that is neither the player's choice nor the host's reveal
      const switched = portals.value.find(
        (p) => p.id !== playerChoice.value && p.id !== hostReveal.value,
      )
      finalChoice.value = switched.id
    }

    outcome.value = portals.value[finalChoice.value].isWinner ? 'win' : 'lose'

    // Open all portals
    portals.value.forEach((p) => {
      p.isRevealed = true
    })

    phase.value = PHASE.RESOLVED
    narratorText.value = outcome.value === 'win' ? NARRATOR.win : NARRATOR.lose

    // Persist to stats store
    statsStore.record(chosenStrategy, outcome.value)
  }

  return {
    // State
    phase,
    portals,
    playerChoice,
    hostReveal,
    finalChoice,
    strategy,
    outcome,
    narratorText,
    // Getters
    canSelect,
    canDecide,
    isResolved,
    // Actions
    initRound,
    selectPortal,
    resolve,
  }
})
