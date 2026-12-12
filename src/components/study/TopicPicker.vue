<script setup lang="ts">
import { computed } from 'vue'
import { BaseIcon } from '@/components/base'
import type { Topic } from '@/types/content'

/** Multi-select of topics rendered as toggle chips. */
const props = defineProps<{ topics: Topic[]; countOf?: (t: Topic) => number }>()
const selected = defineModel<string[]>({ required: true })

const allSelected = computed(() => selected.value.length === props.topics.length)

function toggle(id: string) {
  selected.value = selected.value.includes(id) ? selected.value.filter((x) => x !== id) : [...selected.value, id]
}

function toggleAll() {
  selected.value = allSelected.value ? [] : props.topics.map((t) => t.id)
}

function num(t: Topic) {
  return Number.isInteger(t.order) ? String(t.order) : t.order.toFixed(1)
}
</script>

<template>
  <div class="picker">
    <button type="button" class="chip chip--all" :class="{ 'chip--on': allSelected }" @click="toggleAll">
      <BaseIcon :name="allSelected ? 'check' : 'list'" :size="14" />
      {{ allSelected ? 'All selected' : 'Select all' }}
    </button>
    <button
      v-for="t in topics"
      :key="t.id"
      type="button"
      class="chip"
      :class="{ 'chip--on': selected.includes(t.id) }"
      @click="toggle(t.id)"
    >
      <span class="chip__num">{{ num(t) }}</span>
      {{ t.title }}
      <span v-if="countOf" class="chip__count">{{ countOf(t) }}</span>
    </button>
  </div>
</template>

<style scoped>
.picker {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  height: 34px;
  padding: 0 var(--space-3) 0 6px;
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  background: var(--bg-elevated);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text);
  cursor: pointer;
  transition: all var(--duration) var(--ease);
}
.chip:hover {
  border-color: var(--border-strong);
}
.chip--all {
  padding-left: var(--space-3);
  font-weight: 600;
}
.chip--on {
  border-color: var(--accent-border);
  background: var(--accent-soft);
  color: var(--accent-strong);
}
.chip__num {
  display: grid;
  place-items: center;
  min-width: 24px;
  height: 24px;
  padding: 0 4px;
  border-radius: var(--radius-full);
  background: var(--bg-muted);
  font-size: 0.6875rem;
  font-weight: 700;
}
.chip--on .chip__num {
  background: var(--accent);
  color: var(--on-accent);
}
.chip__count {
  font-size: var(--text-xs);
  color: var(--text-faint);
}
</style>
