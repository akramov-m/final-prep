<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaseIcon } from '@/components/base'
import type { KeyTerm } from '@/types/content'
import RichText from './RichText.vue'

const props = defineProps<{ terms: KeyTerm[] }>()
const filter = ref('')

const filtered = computed(() => {
  const q = filter.value.toLowerCase().trim()
  const list = [...props.terms].sort((a, b) => a.term.localeCompare(b.term))
  return q ? list.filter((t) => `${t.term} ${t.definition}`.toLowerCase().includes(q)) : list
})
</script>

<template>
  <div class="terms">
    <label class="terms__filter">
      <BaseIcon name="search" :size="16" />
      <input v-model="filter" placeholder="Filter terms…" />
      <span class="muted">{{ filtered.length }} / {{ terms.length }}</span>
    </label>

    <dl class="terms__list">
      <div v-for="t in filtered" :key="t.term" class="term">
        <dt class="term__name">{{ t.term }}</dt>
        <dd class="term__def">
          <RichText :text="t.definition" inline />
          <div v-if="t.example" class="term__example"><span>e.g.</span> <RichText :text="t.example" inline /></div>
        </dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.terms__filter {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 40px;
  padding: 0 var(--space-3);
  margin-bottom: var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  color: var(--text-muted);
  font-size: var(--text-sm);
}
.terms__filter input {
  flex: 1;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  color: var(--text-strong);
}
.terms__list {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
  gap: var(--space-3);
}
.term {
  padding: var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
}
.term__name {
  font-weight: 700;
  color: var(--text-strong);
  margin-bottom: var(--space-1);
}
.term__def {
  margin: 0;
  font-size: var(--text-sm);
  line-height: 1.6;
}
.term__example {
  margin-top: var(--space-2);
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.term__example span {
  font-weight: 700;
  color: var(--accent-strong);
}
</style>
