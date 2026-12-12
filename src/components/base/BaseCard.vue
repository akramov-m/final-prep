<script setup lang="ts">
import { computed } from 'vue'
import type { RouteLocationRaw } from 'vue-router'
import { RouterLink } from 'vue-router'

const props = withDefaults(
  defineProps<{
    to?: RouteLocationRaw
    padding?: 'none' | 'sm' | 'md' | 'lg'
    interactive?: boolean
    tone?: 'default' | 'subtle' | 'accent'
  }>(),
  { padding: 'md', tone: 'default' },
)

const tag = computed(() => (props.to ? RouterLink : 'div'))
</script>

<template>
  <component
    :is="tag"
    :to="to"
    class="card"
    :class="[`card--p-${padding}`, `card--${tone}`, { 'card--interactive': interactive || !!to }]"
  >
    <header v-if="$slots.header" class="card__header"><slot name="header" /></header>
    <slot />
    <footer v-if="$slots.footer" class="card__footer"><slot name="footer" /></footer>
  </component>
</template>

<style scoped>
.card {
  display: block;
  position: relative;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition:
    border-color var(--duration) var(--ease),
    box-shadow var(--duration) var(--ease),
    transform var(--duration) var(--ease);
}
.card--subtle {
  background: var(--bg-subtle);
  box-shadow: none;
}
.card--accent {
  background: linear-gradient(135deg, var(--accent-soft), var(--accent-softer));
  border-color: var(--accent-border);
}
.card--interactive {
  cursor: pointer;
}
.card--interactive:hover {
  border-color: var(--accent-border);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.card--p-none {
  padding: 0;
}
.card--p-sm {
  padding: var(--space-4);
}
.card--p-md {
  padding: var(--space-5);
}
.card--p-lg {
  padding: var(--space-8);
}

.card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}
.card__footer {
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border);
}
@media (max-width: 560px) {
  .card--p-lg {
    padding: var(--space-5);
  }
  .card--p-md {
    padding: var(--space-4);
  }
}
</style>
