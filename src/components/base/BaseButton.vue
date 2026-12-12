<script setup lang="ts">
import { computed } from 'vue'
import type { RouteLocationRaw } from 'vue-router'
import { RouterLink } from 'vue-router'
import BaseIcon from './BaseIcon.vue'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'soft' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    icon?: string
    iconRight?: string
    to?: RouteLocationRaw
    href?: string
    block?: boolean
    disabled?: boolean
    /** Square icon-only button. */
    square?: boolean
    type?: 'button' | 'submit'
  }>(),
  { variant: 'secondary', size: 'md', type: 'button' },
)

const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'))
const iconSize = computed(() => ({ sm: 15, md: 17, lg: 19 })[props.size])
</script>

<template>
  <component
    :is="tag"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'btn--block': block, 'btn--square': square }]"
    :to="to"
    :href="href"
    :target="href ? '_blank' : undefined"
    :rel="href ? 'noopener' : undefined"
    :type="tag === 'button' ? type : undefined"
    :disabled="tag === 'button' ? disabled : undefined"
    :aria-disabled="disabled || undefined"
  >
    <BaseIcon v-if="icon" :name="icon" :size="iconSize" />
    <span v-if="$slots.default" class="btn__label"><slot /></span>
    <BaseIcon v-if="iconRight" :name="iconRight" :size="iconSize" />
  </component>
</template>

<style scoped>
.btn {
  --h: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  height: var(--h);
  padding: 0 var(--space-4);
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  font-size: var(--text-sm);
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition:
    background-color var(--duration) var(--ease),
    border-color var(--duration) var(--ease),
    color var(--duration) var(--ease),
    transform 80ms var(--ease),
    box-shadow var(--duration) var(--ease);
}
.btn:active:not(:disabled) {
  transform: translateY(1px);
}
.btn:disabled,
.btn[aria-disabled='true'] {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

.btn--sm {
  --h: 32px;
  padding: 0 var(--space-3);
  font-size: var(--text-xs);
  border-radius: var(--radius-sm);
}
.btn--lg {
  --h: 46px;
  padding: 0 var(--space-6);
  font-size: var(--text-md);
}
.btn--block {
  width: 100%;
}
.btn--square {
  width: var(--h);
  padding: 0;
}

.btn--primary {
  background: var(--accent);
  color: var(--on-accent);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.1), inset 0 1px 0 rgb(255 255 255 / 0.15);
}
.btn--primary:hover {
  background: color-mix(in srgb, var(--accent) 88%, black);
}

.btn--secondary {
  background: var(--bg-elevated);
  border-color: var(--border);
  color: var(--text-strong);
  box-shadow: var(--shadow-sm);
}
.btn--secondary:hover {
  border-color: var(--border-strong);
  background: var(--bg-subtle);
}

.btn--ghost {
  background: transparent;
  color: var(--text);
}
.btn--ghost:hover {
  background: var(--bg-subtle);
  color: var(--text-strong);
}

.btn--soft {
  background: var(--accent-soft);
  color: var(--accent-strong);
}
.btn--soft:hover {
  background: color-mix(in srgb, var(--accent) 18%, transparent);
}

.btn--danger {
  background: var(--danger-soft);
  color: var(--danger);
}
.btn--danger:hover {
  background: color-mix(in srgb, var(--danger) 20%, transparent);
}
</style>
