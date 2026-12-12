<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { BaseEmptyState, BaseIcon } from '@/components/base'
import SlideViewer from '@/components/study/SlideViewer.vue'
import { useCurrentSubject } from '@/composables/useCurrentSubject'

const { subject: maybeSubject } = useCurrentSubject()
const subject = computed(() => maybeSubject.value!)
const route = useRoute()
const router = useRouter()

const active = computed(() => {
  const file = route.query.file
  return subject.value.slides.find((s) => s.name === file) ?? subject.value.slides[0]
})

function select(name: string) {
  router.replace({ query: { file: name } })
}

const ICON = { pdf: 'file', image: 'image', document: 'file' } as const
</script>

<template>
  <div class="page slides">
    <header class="page-header">
      <div>
        <div class="eyebrow">Library</div>
        <h1 class="page-title">Slides</h1>
        <p class="page-subtitle">
          Original lecture files from <code>public/{{ subject.folder }}</code>. New files dropped into that folder appear here automatically.
        </p>
      </div>
    </header>

    <div v-if="subject.slides.length" class="slides__layout">
      <nav class="slides__list">
        <button
          v-for="s in subject.slides"
          :key="s.name"
          type="button"
          class="slide-item"
          :class="{ 'slide-item--active': active?.name === s.name }"
          @click="select(s.name)"
        >
          <span class="slide-item__icon"><BaseIcon :name="ICON[s.kind]" :size="16" /></span>
          <span class="slide-item__text">
            <span class="slide-item__label">{{ s.label }}</span>
            <span class="slide-item__meta">{{ s.number ? `Lecture ${s.number} · ` : '' }}{{ s.ext.toUpperCase() }}</span>
          </span>
          <RouterLink
            v-if="s.topicId"
            :to="{ name: 'topic', params: { subjectId: subject.id, topicId: s.topicId } }"
            class="slide-item__notes"
            title="Open study notes"
            @click.stop
          >
            <BaseIcon name="book" :size="14" />
          </RouterLink>
        </button>
      </nav>

      <SlideViewer :slide="active" height="calc(100vh - 220px)" />
    </div>

    <BaseEmptyState v-else icon="folder" title="No slide files" :description="`Add PDFs or images to public/${subject.id}-slides/.`" />
  </div>
</template>

<style scoped>
.slides {
  max-width: 1400px;
}
.page-subtitle code {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--bg-muted);
}
.slides__layout {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: var(--space-4);
  align-items: start;
}
.slides__list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  position: sticky;
  top: calc(var(--topbar-height) + var(--space-4));
  max-height: calc(100vh - 120px);
  overflow: auto;
}
.slide-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: none;
  text-align: left;
  cursor: pointer;
}
.slide-item:hover {
  background: var(--bg-subtle);
}
.slide-item--active {
  background: var(--bg-elevated);
  border-color: var(--accent-border);
  box-shadow: var(--shadow-sm);
}
.slide-item__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background: var(--bg-muted);
  color: var(--text-muted);
}
.slide-item--active .slide-item__icon {
  background: var(--accent-soft);
  color: var(--accent-strong);
}
.slide-item__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}
.slide-item__label {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--text-strong);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.slide-item__meta {
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.slide-item__notes {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  color: var(--text-muted);
}
.slide-item__notes:hover {
  background: var(--accent-soft);
  color: var(--accent-strong);
}
@media (max-width: 960px) {
  .slides__layout {
    grid-template-columns: 1fr;
  }
  .slides__list {
    position: static;
    max-height: 260px;
  }
}
</style>
