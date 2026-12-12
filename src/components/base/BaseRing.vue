<script setup lang="ts">
import { computed } from 'vue'

/** Circular progress indicator. */
const props = withDefaults(
  defineProps<{
    value: number
    size?: number
    thickness?: number
    color?: string
  }>(),
  { size: 64, thickness: 6, color: 'var(--accent)' },
)

const radius = computed(() => (props.size - props.thickness) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const offset = computed(() => circumference.value * (1 - Math.min(100, Math.max(0, props.value)) / 100))
</script>

<template>
  <div class="ring" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`">
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        stroke="var(--bg-muted)"
        :stroke-width="thickness"
      />
      <circle
        class="ring__value"
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke="color"
        :stroke-width="thickness"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="offset"
      />
    </svg>
    <div class="ring__label">
      <slot>{{ Math.round(value) }}%</slot>
    </div>
  </div>
</template>

<style scoped>
.ring {
  position: relative;
  flex-shrink: 0;
}
.ring svg {
  transform: rotate(-90deg);
}
.ring__value {
  transition: stroke-dashoffset 700ms var(--ease);
}
.ring__label {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: var(--text-sm);
  color: var(--text-strong);
  font-variant-numeric: tabular-nums;
}
</style>
