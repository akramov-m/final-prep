<script setup lang="ts">
import BaseIcon from './BaseIcon.vue'

export interface TabItem {
  value: string
  label: string
  icon?: string
  count?: number
}

defineProps<{ items: TabItem[] }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="tabs" role="tablist">
    <button
      v-for="item in items"
      :key="item.value"
      class="tab"
      :class="{ 'tab--active': model === item.value }"
      role="tab"
      :aria-selected="model === item.value"
      type="button"
      @click="model = item.value"
    >
      <BaseIcon v-if="item.icon" :name="item.icon" :size="16" />
      <span>{{ item.label }}</span>
      <span v-if="item.count !== undefined" class="tab__count">{{ item.count }}</span>
    </button>
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  gap: var(--space-1);
  border-bottom: 1px solid var(--border);
  overflow-x: auto;
  scrollbar-width: none;
}
.tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-3);
  border: 0;
  background: none;
  color: var(--text-muted);
  font-size: var(--text-sm);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: color var(--duration) var(--ease);
}
.tab:hover {
  color: var(--text-strong);
}
.tab::after {
  content: '';
  position: absolute;
  left: var(--space-2);
  right: var(--space-2);
  bottom: -1px;
  height: 2px;
  border-radius: 2px;
  background: transparent;
  transition: background-color var(--duration) var(--ease);
}
.tab--active {
  color: var(--text-strong);
}
.tab--active::after {
  background: var(--accent);
}
.tab__count {
  min-width: 20px;
  height: 18px;
  padding: 0 6px;
  border-radius: var(--radius-full);
  background: var(--bg-muted);
  font-size: 0.6875rem;
  display: inline-grid;
  place-items: center;
}
.tab--active .tab__count {
  background: var(--accent-soft);
  color: var(--accent-strong);
}
@media (max-width: 560px) {
  .tabs {
    margin: 0 calc(var(--space-4) * -1);
    padding: 0 var(--space-2);
    mask-image: linear-gradient(90deg, transparent, #000 12px, #000 calc(100% - 24px), transparent);
  }
  .tab {
    padding: var(--space-3) var(--space-2);
  }
  .tab__count {
    display: none;
  }
}
</style>
