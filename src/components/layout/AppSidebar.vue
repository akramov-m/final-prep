<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { BaseIcon, BaseRing } from '@/components/base'
import { useProgress } from '@/composables/useProgress'
import type { Subject } from '@/types/subject'
import AppLogo from './AppLogo.vue'

const props = defineProps<{ subject: Subject }>()
const emit = defineEmits<{ navigate: [] }>()

const route = useRoute()
const progress = useProgress()

const mastery = computed(() => progress.subjectMastery(props.subject))
const params = computed(() => ({ subjectId: props.subject.id }))

const nav = computed(() => {
  const items = [
    { name: 'subject', label: 'Overview', icon: 'grid' },
    { name: 'practice', label: 'Practice exam', icon: 'target' },
    { name: 'flashcards', label: 'Flashcards', icon: 'cards' },
    { name: 'cheatsheet', label: 'Cheat sheet', icon: 'zap' },
    { name: 'slides', label: 'Slides', icon: 'slides' },
  ]
  return props.subject.hasContent ? items : items.filter((i) => i.name === 'subject' || i.name === 'slides')
})

function topicNumber(order: number) {
  return Number.isInteger(order) ? String(order) : order.toFixed(1)
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar__top">
      <AppLogo />
    </div>

    <RouterLink :to="{ name: 'subject', params }" class="sidebar__subject" @click="emit('navigate')">
      <BaseRing :value="mastery" :size="44" :thickness="4">
        <span class="sidebar__ring-label">{{ mastery }}</span>
      </BaseRing>
      <div class="sidebar__subject-text">
        <div class="sidebar__subject-title">{{ subject.title }}</div>
        <div class="sidebar__subject-meta">Exam readiness</div>
      </div>
    </RouterLink>

    <nav class="sidebar__nav">
      <RouterLink
        v-for="item in nav"
        :key="item.name"
        :to="{ name: item.name, params }"
        class="sidebar__link"
        :class="{ 'sidebar__link--active': route.name === item.name }"
        @click="emit('navigate')"
      >
        <BaseIcon :name="item.icon" :size="17" />
        {{ item.label }}
      </RouterLink>
    </nav>

    <div v-if="subject.topics.length" class="sidebar__section">
      <div class="sidebar__heading">Lectures</div>
      <nav class="sidebar__topics">
        <RouterLink
          v-for="topic in subject.topics"
          :key="topic.id"
          :to="{ name: 'topic', params: { ...params, topicId: topic.id } }"
          class="sidebar__topic"
          :class="{ 'sidebar__topic--active': route.params.topicId === topic.id }"
          @click="emit('navigate')"
        >
          <span
            class="sidebar__num"
            :class="{ 'sidebar__num--done': progress.isCompleted(subject.id, topic.id) }"
          >
            <BaseIcon v-if="progress.isCompleted(subject.id, topic.id)" name="check" :size="12" :stroke-width="3" />
            <template v-else>{{ topicNumber(topic.order) }}</template>
          </span>
          <span class="sidebar__topic-title">{{ topic.title }}</span>
        </RouterLink>
      </nav>
    </div>

    <div class="sidebar__bottom">
      <RouterLink to="/" class="sidebar__link" @click="emit('navigate')">
        <BaseIcon name="arrow-left" :size="17" />
        All subjects
      </RouterLink>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: var(--space-4) var(--space-3);
  background: var(--bg-elevated);
  border-right: 1px solid var(--border);
  overflow-y: auto;
}
.sidebar__top {
  padding: var(--space-1) var(--space-2) var(--space-5);
}
.sidebar__subject {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  margin-bottom: var(--space-4);
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--accent-soft), var(--accent-softer));
  border: 1px solid var(--accent-border);
}
.sidebar__ring-label {
  font-size: var(--text-xs);
}
.sidebar__subject-title {
  font-weight: 700;
  color: var(--text-strong);
  font-size: var(--text-sm);
  line-height: 1.3;
}
.sidebar__subject-meta {
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.sidebar__link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: 36px;
  padding: 0 var(--space-3);
  border-radius: var(--radius-md);
  color: var(--text);
  font-size: var(--text-sm);
  font-weight: 500;
  transition: background-color var(--duration) var(--ease), color var(--duration) var(--ease);
}
.sidebar__link:hover {
  background: var(--bg-subtle);
  color: var(--text-strong);
}
.sidebar__link--active {
  background: var(--accent-soft);
  color: var(--accent-strong);
  font-weight: 600;
}
.sidebar__section {
  margin-top: var(--space-6);
}
.sidebar__heading {
  padding: 0 var(--space-3) var(--space-2);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
}
.sidebar__topics {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.sidebar__topic {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: 6px var(--space-3);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  color: var(--text);
  line-height: 1.35;
}
.sidebar__topic:hover {
  background: var(--bg-subtle);
  color: var(--text-strong);
}
.sidebar__topic--active {
  background: var(--bg-subtle);
  color: var(--text-strong);
  font-weight: 600;
}
.sidebar__num {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 24px;
  height: 22px;
  border-radius: 6px;
  background: var(--bg-muted);
  font-size: 0.6875rem;
  font-weight: 700;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}
.sidebar__num--done {
  background: var(--success-soft);
  color: var(--success);
}
.sidebar__topic--active .sidebar__num:not(.sidebar__num--done) {
  background: var(--accent);
  color: var(--on-accent);
}
.sidebar__topic-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sidebar__bottom {
  margin-top: auto;
  padding-top: var(--space-4);
}
</style>
