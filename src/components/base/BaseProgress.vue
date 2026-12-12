<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    max?: number
    size?: 'xs' | 'sm' | 'md'
    tone?: 'accent' | 'success' | 'auto'
    label?: string
  }>(),
  { max: 100, size: 'sm', tone: 'accent' },
)

const percent = computed(() => Math.min(100, Math.max(0, (props.value / props.max) * 100)))
const color = computed(() => {
  if (props.tone === 'success') return 'var(--success)'
  if (props.tone === 'auto') {
    if (percent.value >= 80) return 'var(--success)'
    if (percent.value >= 50) return 'var(--accent)'
    if (percent.value > 0) return 'var(--warning)'
  }
  return 'var(--accent)'
})
</script>

<template>
  <div
    class="progress"
    :class="`progress--${size}`"
    role="progressbar"
    :aria-valuenow="Math.round(percent)"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-label="label"
  >
    <div class="progress__bar" :style="{ width: `${percent}%`, background: color }" />
  </div>
</template>

<style scoped>
.progress {
  width: 100%;
  background: var(--bg-muted);
  border-radius: var(--radius-full);
  overflow: hidden;
}
.progress--xs {
  height: 4px;
}
.progress--sm {
  height: 6px;
}
.progress--md {
  height: 10px;
}
.progress__bar {
  height: 100%;
  border-radius: inherit;
  transition: width 500ms var(--ease);
}
</style>
