<script setup>
/**
 * PortalCard.vue
 *
 * Renders a single interdimensional portal.
 * Handles four visual states driven by props:
 *   - closed   → swirling portal, clickable
 *   - selected → highlighted with a blue ring, still shows swirl
 *   - revealed → host opened this portal, shows villain icon
 *   - open     → round ended, shows win or lose content
 *
 * Emits:
 *   - select(portalId: number) when the player clicks a closed portal
 */
import { computed } from 'vue'

const props = defineProps({
  /** Portal index: 0 | 1 | 2 */
  portalId: {
    type: Number,
    required: true,
  },
  /** True if this is the winning (Spider-Man) portal */
  isWinner: {
    type: Boolean,
    default: false,
  },
  /** True when the host has opened this portal (always a loser) */
  isRevealed: {
    type: Boolean,
    default: false,
  },
  /** True when the player has selected this portal as their initial choice */
  isSelected: {
    type: Boolean,
    default: false,
  },
  /** True after the round is fully resolved — all portals open */
  isResolved: {
    type: Boolean,
    default: false,
  },
  /** Character metadata: { id, label, icon } */
  character: {
    type: Object,
    default: null,
  },
  /** Whether portals are currently clickable (idle phase) */
  clickable: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['select'])

// ── Computed ─────────────────────────────────────────────────────

/** True when this portal's inner content should be visible */
const isOpen = computed(() => props.isRevealed || props.isResolved)

/** CSS modifier class(es) for the current state */
const cardClasses = computed(() => ({
  'portal-card--selected':  props.isSelected && !isOpen.value,
  'portal-card--revealed':  props.isRevealed && !props.isResolved,
  'portal-card--open-win':  props.isResolved && props.isWinner,
  'portal-card--open-lose': (props.isResolved && !props.isWinner) || (props.isRevealed && !props.isResolved),
}))

/** Accessible label describing the current portal state */
const ariaLabel = computed(() => {
  const num = props.portalId + 1
  if (!isOpen.value) {
    return props.isSelected
      ? `Portal ${num} — selected, closed`
      : `Portal ${num} — closed. Click to select.`
  }
  if (props.isWinner) return `Portal ${num} — Spider-Man's dimension! You win!`
  return `Portal ${num} — ${props.character?.label ?? 'villain'} trap!`
})

/** Icon path resolved from the public asset URL */
const iconSrc = computed(() => {
  if (!props.character) return null
  return `/src/assets/${props.character.icon}`
})

// ── Handlers ─────────────────────────────────────────────────────

function handleClick() {
  if (props.clickable) {
    emit('select', props.portalId)
  }
}

function handleKeydown(event) {
  if (props.clickable && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault()
    emit('select', props.portalId)
  }
}
</script>

<template>
  <div
    class="portal-card"
    :class="cardClasses"
    :role="clickable ? 'button' : 'img'"
    :tabindex="clickable ? 0 : -1"
    :aria-label="ariaLabel"
    :aria-pressed="clickable ? isSelected : undefined"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <!-- Portal number badge -->
    <span class="portal-card__number" aria-hidden="true">
      Portal {{ portalId + 1 }}
    </span>

    <!-- Closed state: animated swirl -->
    <div v-if="!isOpen" class="portal-card__swirl" aria-hidden="true">
      <div class="portal-card__swirl-ring"></div>
    </div>

    <!-- Open state: character icon + label -->
    <div v-if="isOpen" class="portal-card__content">
      <img
        v-if="iconSrc"
        :src="iconSrc"
        :alt="character?.label ?? ''"
        class="portal-card__icon"
        draggable="false"
      />
      <span class="portal-card__label">{{ character?.label }}</span>
    </div>
  </div>
</template>
