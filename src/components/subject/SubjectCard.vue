<script setup lang="ts">
import { computed } from 'vue'
import { BaseBadge, BaseCard, BaseIcon, BaseProgress } from '@/components/base'
import { useProgress } from '@/composables/useProgress'
import type { Subject } from '@/types/subject'
import { plainText } from '@/utils/text'

const props = defineProps<{ subject: Subject }>()
const progress = useProgress()

const mastery = computed(() => progress.subjectMastery(props.subject))
const stats = computed(() => {
  const topics = props.subject.topics
  return [
    { icon: 'book', value: topics.length || props.subject.slides.length, label: topics.length ? 'lectures' : 'files' },
    { icon: 'bookmark', value: topics.reduce((n, t) => n + t.keyTerms.length, 0), label: 'terms' },
    { icon: 'help-circle', value: topics.reduce((n, t) => n + t.quiz.length, 0), label: 'questions' },
  ].filter((s) => s.value > 0)
})
</script>

<template>
  <BaseCard :to="{ name: 'subject', params: { subjectId: subject.id } }" padding="none" class="subject-card" :style="{ '--accent': subject.color }">
    <div class="subject-card__cover">
      <div class="subject-card__icon"><BaseIcon :name="subject.icon" :size="26" /></div>
      <BaseBadge v-if="!subject.hasContent" tone="warning" size="sm">Slides only</BaseBadge>
      <BaseBadge v-else-if="mastery >= 80" tone="success" size="sm" icon="check">Ready</BaseBadge>
    </div>

    <div class="subject-card__body">
      <div class="subject-card__eyebrow">{{ subject.shortTitle ?? subject.id }}</div>
      <h3 class="subject-card__title">{{ subject.title }}</h3>
      <p class="subject-card__desc">{{ plainText(subject.description) }}</p>

      <ul class="subject-card__stats">
        <li v-for="s in stats" :key="s.label">
          <BaseIcon :name="s.icon" :size="14" />
          <strong>{{ s.value }}</strong> {{ s.label }}
        </li>
      </ul>
    </div>

    <div class="subject-card__footer">
      <template v-if="subject.hasContent">
        <div class="subject-card__progress-row">
          <span>Readiness</span>
          <strong>{{ mastery }}%</strong>
        </div>
        <BaseProgress :value="mastery" size="xs" />
      </template>
      <div class="subject-card__cta">
        {{ mastery > 0 ? 'Continue studying' : 'Start studying' }}
        <BaseIcon name="arrow-right" :size="16" />
      </div>
    </div>
  </BaseCard>
</template>

<style scoped>
.subject-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.subject-card__cover {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  height: 112px;
  padding: var(--space-5);
  background:
    radial-gradient(circle at 85% 20%, color-mix(in srgb, var(--accent) 35%, transparent), transparent 55%),
    linear-gradient(135deg, color-mix(in srgb, var(--accent) 22%, transparent), var(--accent-softer));
  border-bottom: 1px solid var(--border);
}
.subject-card__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: var(--radius-lg);
  background: var(--accent);
  color: var(--on-accent);
  box-shadow: 0 10px 24px -10px var(--accent);
}
.subject-card__body {
  padding: var(--space-5) var(--space-5) 0;
  flex: 1;
}
.subject-card__eyebrow {
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent-strong);
}
.subject-card__title {
  margin-top: var(--space-1);
  font-size: var(--text-xl);
}
.subject-card__desc {
  margin-top: var(--space-2);
  color: var(--text-muted);
  font-size: var(--text-sm);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.subject-card__stats {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  margin-top: var(--space-4);
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.subject-card__stats li {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.subject-card__footer {
  padding: var(--space-5);
}
.subject-card__progress-row {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-xs);
  color: var(--text-muted);
  margin-bottom: var(--space-2);
}
.subject-card__cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--space-4);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--accent-strong);
}
.subject-card:hover .subject-card__cta :deep(svg) {
  transform: translateX(3px);
}
.subject-card__cta :deep(svg) {
  transition: transform var(--duration) var(--ease);
}
</style>
