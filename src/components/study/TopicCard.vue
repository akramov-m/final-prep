<script setup lang="ts">
import { computed } from 'vue'
import { BaseBadge, BaseCard, BaseIcon, BaseProgress } from '@/components/base'
import { useProgress } from '@/composables/useProgress'
import type { Topic } from '@/types/content'
import { plainText } from '@/utils/text'

const props = defineProps<{ topic: Topic; subjectId: string }>()
const progress = useProgress()

const mastery = computed(() => progress.topicMastery(props.subjectId, props.topic))
const done = computed(() => progress.isCompleted(props.subjectId, props.topic.id))
const quiz = computed(() => progress.quizRecord(props.subjectId, props.topic.id))
const number = computed(() => (Number.isInteger(props.topic.order) ? String(props.topic.order) : props.topic.order.toFixed(1)))
</script>

<template>
  <BaseCard :to="{ name: 'topic', params: { subjectId, topicId: topic.id } }" class="topic-card">
    <div class="topic-card__top">
      <span class="topic-card__num">Lecture {{ number }}</span>
      <BaseBadge v-if="done" tone="success" size="sm" icon="check">Read</BaseBadge>
      <BaseBadge v-else-if="quiz" tone="accent" size="sm">Quiz {{ quiz.best }}%</BaseBadge>
    </div>
    <h3 class="topic-card__title">{{ topic.title }}</h3>
    <p class="topic-card__summary">{{ plainText(topic.summary) }}</p>

    <div class="topic-card__meta">
      <span v-if="topic.minutes"><BaseIcon name="clock" :size="13" /> {{ topic.minutes }} min</span>
      <span><BaseIcon name="bookmark" :size="13" /> {{ topic.keyTerms.length }}</span>
      <span><BaseIcon name="help-circle" :size="13" /> {{ topic.quiz.length }}</span>
      <span class="topic-card__mastery">{{ mastery }}%</span>
    </div>
    <BaseProgress :value="mastery" size="xs" tone="auto" />
  </BaseCard>
</template>

<style scoped>
.topic-card {
  display: flex;
  flex-direction: column;
}
.topic-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 22px;
}
.topic-card__num {
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent-strong);
}
.topic-card__title {
  margin-top: var(--space-2);
  font-size: var(--text-lg);
}
.topic-card__summary {
  margin-top: var(--space-2);
  font-size: var(--text-sm);
  color: var(--text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}
.topic-card__meta {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin: var(--space-4) 0 var(--space-2);
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.topic-card__meta span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.topic-card__mastery {
  margin-left: auto;
  font-weight: 700;
  color: var(--text-strong);
}
</style>
