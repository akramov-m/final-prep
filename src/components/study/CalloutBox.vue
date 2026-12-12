<script setup lang="ts">
import { computed } from 'vue'
import { BaseIcon } from '@/components/base'
import type { Callout } from '@/types/content'
import RichText from './RichText.vue'

const props = defineProps<{ callout: Callout }>()

const META = {
  info: { icon: 'info', label: 'Note' },
  tip: { icon: 'bulb', label: 'Tip' },
  warning: { icon: 'alert', label: 'Watch out' },
  example: { icon: 'sparkles', label: 'Example' },
  quote: { icon: 'quote', label: 'Quote' },
} as const

const meta = computed(() => META[props.callout.tone])
</script>

<template>
  <aside class="callout" :class="`callout--${callout.tone}`">
    <div class="callout__icon"><BaseIcon :name="meta.icon" :size="16" /></div>
    <div class="callout__body">
      <div class="callout__title">{{ callout.title ?? meta.label }}</div>
      <RichText :text="callout.text" class="callout__text" />
    </div>
  </aside>
</template>

<style scoped>
.callout {
  --tone: var(--info);
  --tone-soft: var(--info-soft);
  display: flex;
  gap: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  background: var(--tone-soft);
  border-left: 3px solid var(--tone);
}
.callout--tip {
  --tone: var(--success);
  --tone-soft: var(--success-soft);
}
.callout--warning {
  --tone: var(--warning);
  --tone-soft: var(--warning-soft);
}
.callout--example {
  --tone: var(--accent);
  --tone-soft: var(--accent-softer);
}
.callout--quote {
  --tone: var(--text-muted);
  --tone-soft: var(--bg-subtle);
}
.callout--quote .callout__text {
  font-style: italic;
}
.callout__icon {
  color: var(--tone);
  padding-top: 2px;
}
.callout__title {
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--tone);
  margin-bottom: 2px;
}
.callout__text {
  font-size: var(--text-sm);
  color: var(--text);
}
</style>
