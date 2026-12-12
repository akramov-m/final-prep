<script setup lang="ts" generic="T extends string | number">
defineProps<{ options: { value: T; label: string }[] }>()
const model = defineModel<T>({ required: true })
</script>

<template>
  <div class="segmented" role="radiogroup">
    <button
      v-for="opt in options"
      :key="String(opt.value)"
      type="button"
      role="radio"
      class="segmented__item"
      :class="{ 'segmented__item--active': model === opt.value }"
      :aria-checked="model === opt.value"
      @click="model = opt.value"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<style scoped>
.segmented {
  display: inline-flex;
  padding: 3px;
  gap: 2px;
  border-radius: var(--radius-md);
  background: var(--bg-muted);
}
.segmented__item {
  height: 30px;
  padding: 0 var(--space-3);
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--text-muted);
  font-size: var(--text-sm);
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: all var(--duration) var(--ease);
}
.segmented__item:hover {
  color: var(--text-strong);
}
.segmented__item--active {
  background: var(--bg-elevated);
  color: var(--text-strong);
  box-shadow: var(--shadow-sm);
}
@media (max-width: 380px) {
  .segmented__item {
    padding: 0 var(--space-2);
    font-size: var(--text-xs);
  }
}
</style>
