<script setup lang="ts">
import { computed } from 'vue'
import { BaseBadge, BaseButton, BaseCard, BaseIcon } from '@/components/base'
import { partPool } from '@/content/exam'
import type { Subject } from '@/types/subject'
import { QUESTION_TYPE_LABEL } from './types'

/** The official exam format with bank sizes; emits which parts to start. */
const props = withDefaults(defineProps<{ subject: Subject; compact?: boolean }>(), { compact: false })
const emit = defineEmits<{ start: [partIds?: string[]] }>()

const exam = computed(() => props.subject.exam!)
const parts = computed(() =>
  exam.value.parts.map((p) => ({
    ...p,
    bank: partPool(props.subject, p).length,
    lectures: props.subject.topics.filter((t) => p.topicIds.includes(t.id)),
  })),
)
const totalPoints = computed(() => exam.value.parts.reduce((n, p) => n + p.count * p.points, 0))
const totalQuestions = computed(() => exam.value.parts.reduce((n, p) => n + p.count, 0))

function num(order: number) {
  return Number.isInteger(order) ? String(order) : order.toFixed(1)
}
</script>

<template>
  <BaseCard tone="accent" padding="lg" class="exam">
    <div class="exam__head">
      <div class="exam__icon"><BaseIcon name="cap" :size="22" /></div>
      <div class="exam__intro">
        <div class="eyebrow">Official format</div>
        <h2 class="exam__title">{{ exam.title }}</h2>
        <p class="exam__desc">{{ exam.description }}</p>
      </div>
      <div class="exam__total">
        <strong>{{ totalPoints }}</strong>
        <span>points · {{ totalQuestions }} questions</span>
      </div>
    </div>

    <div class="exam__parts">
      <div v-for="p in parts" :key="p.id" class="part">
        <div class="part__top">
          <h3>{{ p.title }}</h3>
          <span class="part__badges">
            <BaseBadge tone="accent" size="sm">{{ p.count }} × {{ p.points }} pt</BaseBadge>
            <BaseBadge v-if="p.penalty" tone="danger" size="sm">−{{ p.penalty }} if wrong</BaseBadge>
          </span>
        </div>
        <p class="part__desc">{{ p.description }}</p>
        <div v-if="!compact" class="part__lectures">
          <span v-for="t in p.lectures" :key="t.id" class="part__lecture">{{ num(t.order) }}</span>
        </div>
        <div class="part__foot">
          <span class="part__bank" :class="{ 'part__bank--low': p.bank < p.count }">
            <BaseIcon name="layers" :size="13" />
            {{ p.bank }} {{ QUESTION_TYPE_LABEL[p.type].toLowerCase() }} questions in bank
          </span>
          <BaseButton v-if="!compact" size="sm" variant="ghost" icon-right="arrow-right" :disabled="!p.bank" @click="emit('start', [p.id])">
            Drill this part
          </BaseButton>
        </div>
      </div>
    </div>

    <div class="exam__actions">
      <slot name="actions">
        <BaseButton variant="primary" size="lg" icon="play" @click="emit('start')">Simulate the final</BaseButton>
      </slot>
    </div>
  </BaseCard>
</template>

<style scoped>
.exam__head {
  display: flex;
  align-items: flex-start;
  gap: var(--space-4);
}
.exam__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lg);
  background: var(--accent);
  color: var(--on-accent);
  box-shadow: 0 10px 24px -10px var(--accent);
}
.exam__intro {
  flex: 1;
  min-width: 0;
}
.exam__title {
  font-size: var(--text-2xl);
  margin-top: 2px;
}
.exam__desc {
  margin-top: var(--space-1);
  color: var(--text-muted);
  font-size: var(--text-sm);
  max-width: 60ch;
}
.exam__total {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
}
.exam__total strong {
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  line-height: 1;
  color: var(--accent-strong);
}
.exam__total span {
  font-size: var(--text-xs);
  color: var(--text-muted);
  margin-top: 4px;
}
.exam__parts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: var(--space-3);
  margin-top: var(--space-6);
}
.part {
  display: flex;
  flex-direction: column;
  padding: var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
}
.part__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}
.part__badges {
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}
.part__top h3 {
  font-size: var(--text-md);
}
.part__desc {
  margin-top: var(--space-1);
  font-size: var(--text-sm);
  color: var(--text-muted);
  flex: 1;
}
.part__lectures {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: var(--space-3);
}
.part__lecture {
  display: grid;
  place-items: center;
  min-width: 30px;
  height: 22px;
  padding: 0 6px;
  border-radius: 6px;
  background: var(--accent-soft);
  color: var(--accent-strong);
  font-size: 0.6875rem;
  font-weight: 700;
}
.part__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-top: var(--space-3);
  min-height: 32px;
}
.part__bank {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.part__bank--low {
  color: var(--warning);
}
.exam__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-6);
}
@media (max-width: 560px) {
  .exam__head {
    flex-wrap: wrap;
  }
  .exam__total {
    flex-direction: row;
    align-items: baseline;
    gap: var(--space-2);
    width: 100%;
  }
  .exam__total strong {
    font-size: var(--text-2xl);
  }
  .exam__title {
    font-size: var(--text-xl);
  }
  .exam__actions > :deep(*) {
    flex: 1;
  }
}
</style>
