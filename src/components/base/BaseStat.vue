<script setup lang="ts">
import BaseIcon from './BaseIcon.vue'

defineProps<{ label: string; value: string | number; icon?: string; hint?: string }>()
</script>

<template>
  <div class="stat">
    <div v-if="icon" class="stat__icon"><BaseIcon :name="icon" :size="18" /></div>
    <div class="stat__body">
      <div class="stat__value">{{ value }}</div>
      <div class="stat__label">{{ label }}</div>
      <div v-if="hint" class="stat__hint">{{ hint }}</div>
    </div>
  </div>
</template>

<style scoped>
.stat {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
.stat__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background: var(--accent-soft);
  color: var(--accent-strong);
}
.stat__value {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--text-strong);
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}
.stat__label {
  font-size: var(--text-xs);
  color: var(--text-muted);
  font-weight: 500;
}
.stat__hint {
  font-size: var(--text-xs);
  color: var(--text-faint);
}
</style>
