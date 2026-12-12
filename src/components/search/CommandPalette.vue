<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { BaseIcon, BaseKbd, BaseModal } from '@/components/base'
import { useCommandPalette } from '@/composables/useCommandPalette'
import { search, type SearchEntry, type SearchKind } from '@/content/search'

const { open } = useCommandPalette()
const router = useRouter()

const query = ref('')
const active = ref(0)
const input = ref<HTMLInputElement>()
const list = ref<HTMLElement>()

const results = computed(() => search(query.value))

const KIND_META: Record<SearchKind, { icon: string; label: string }> = {
  subject: { icon: 'cap', label: 'Subject' },
  topic: { icon: 'book', label: 'Lecture' },
  section: { icon: 'file', label: 'Section' },
  term: { icon: 'bookmark', label: 'Term' },
  framework: { icon: 'layers', label: 'Model' },
  slide: { icon: 'slides', label: 'Slides' },
}

watch(open, async (value) => {
  if (!value) return
  query.value = ''
  active.value = 0
  await nextTick()
  input.value?.focus()
})

watch(query, () => (active.value = 0))

function go(entry: SearchEntry | undefined) {
  if (!entry) return
  open.value = false
  router.push(entry.to)
}

async function move(delta: number) {
  if (!results.value.length) return
  active.value = (active.value + delta + results.value.length) % results.value.length
  await nextTick()
  list.value?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
}
</script>

<template>
  <BaseModal v-model="open" width="640px" align="top">
    <div class="palette">
      <div class="palette__search">
        <BaseIcon name="search" :size="18" />
        <input
          ref="input"
          v-model="query"
          class="palette__input"
          placeholder="Search lectures, terms, models, slides…"
          @keydown.down.prevent="move(1)"
          @keydown.up.prevent="move(-1)"
          @keydown.enter.prevent="go(results[active])"
        />
        <BaseKbd>Esc</BaseKbd>
      </div>

      <ul v-if="results.length" ref="list" class="palette__list">
        <li
          v-for="(entry, i) in results"
          :key="i"
          class="palette__item"
          :data-active="i === active"
          @mousemove="active = i"
          @click="go(entry)"
        >
          <span class="palette__icon"><BaseIcon :name="KIND_META[entry.kind].icon" :size="16" /></span>
          <span class="palette__text">
            <span class="palette__title">{{ entry.title }}</span>
            <span class="palette__subtitle">{{ entry.subtitle }}</span>
          </span>
          <span class="palette__kind">{{ KIND_META[entry.kind].label }}</span>
        </li>
      </ul>

      <div v-else class="palette__empty">
        <template v-if="query">No results for “{{ query }}”.</template>
        <template v-else>Type to search across all subjects. Try “anxiety”, “outline” or “metaphor”.</template>
      </div>

      <footer class="palette__footer">
        <span><BaseKbd>↑</BaseKbd><BaseKbd>↓</BaseKbd> navigate</span>
        <span><BaseKbd>↵</BaseKbd> open</span>
        <span><BaseKbd>Ctrl</BaseKbd><BaseKbd>K</BaseKbd> toggle</span>
      </footer>
    </div>
  </BaseModal>
</template>

<style scoped>
.palette__search {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--border);
  color: var(--text-muted);
}
.palette__input {
  flex: 1;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--text-lg);
  color: var(--text-strong);
}
.palette__input::placeholder {
  color: var(--text-faint);
}
.palette__list {
  list-style: none;
  max-height: 50vh;
  overflow: auto;
  padding: var(--space-2);
}
.palette__item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  cursor: pointer;
}
.palette__item[data-active='true'] {
  background: var(--accent-soft);
}
.palette__icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background: var(--bg-subtle);
  color: var(--text-muted);
  flex-shrink: 0;
}
.palette__item[data-active='true'] .palette__icon {
  background: var(--bg-elevated);
  color: var(--accent-strong);
}
.palette__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}
.palette__title {
  color: var(--text-strong);
  font-weight: 600;
  font-size: var(--text-sm);
}
.palette__subtitle {
  color: var(--text-muted);
  font-size: var(--text-xs);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.palette__kind {
  font-size: var(--text-xs);
  color: var(--text-faint);
  flex-shrink: 0;
}
.palette__empty {
  padding: var(--space-10) var(--space-6);
  text-align: center;
  color: var(--text-muted);
  font-size: var(--text-sm);
}
.palette__footer {
  display: flex;
  gap: var(--space-5);
  padding: var(--space-3) var(--space-5);
  border-top: 1px solid var(--border);
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.palette__footer span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>
