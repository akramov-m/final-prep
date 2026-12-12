<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaseIcon } from '@/components/base'
import type { Topic } from '@/types/content'

/** Multi-select of topics rendered as toggle chips. */
const props = defineProps<{ topics: Topic[]; countOf?: (t: Topic) => number }>()
const selected = defineModel<string[]>({ required: true })

/** On phones the chip list collapses behind a summary row. */
const expanded = ref(false)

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
  <button type="button" class="picker__summary" :aria-expanded="expanded" @click="expanded = !expanded">
    <BaseIcon name="list" :size="16" />
    <span>
      <strong>{{ allSelected ? 'All lectures' : `${selected.length} of ${topics.length} lectures` }}</strong>
      selected
    </span>
    <BaseIcon class="picker__chevron" :class="{ 'picker__chevron--open': expanded }" name="chevron-down" :size="16" />
  </button>
  <div class="picker" :class="{ 'picker--expanded': expanded }">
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
.picker__summary {
  display: none;
}
.picker {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 34px;
  padding: 4px var(--space-3) 4px 5px;
  border: 1px solid var(--border);
  border-radius: 17px;
  text-align: left;
  line-height: 1.3;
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
@media (max-width: 560px) {
  .chip {
    font-size: var(--text-xs);
  }
  .picker__summary {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    width: 100%;
    height: 42px;
    padding: 0 var(--space-3);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    background: var(--bg-subtle);
    font-size: var(--text-sm);
    color: var(--text-muted);
    cursor: pointer;
  }
  .picker__summary strong {
    color: var(--text-strong);
  }
  .picker__chevron {
    margin-left: auto;
    transition: transform var(--duration) var(--ease);
  }
  .picker__chevron--open {
    transform: rotate(180deg);
  }
  .picker {
    display: none;
  }
  .picker--expanded {
    display: flex;
    margin-top: var(--space-3);
  }
}
</style>
