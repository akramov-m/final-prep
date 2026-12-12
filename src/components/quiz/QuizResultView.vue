<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaseButton, BaseCard, BaseRing, BaseSegmented, BaseStat } from '@/components/base'
import { formatDuration } from '@/utils/array'
import QuestionCard from './QuestionCard.vue'
import { isCorrect, type QuizResult } from './types'

const props = defineProps<{ result: QuizResult }>()
const emit = defineEmits<{ retry: []; retryWrong: []; close: [] }>()

const filter = ref<'all' | 'wrong'>('wrong')

const verdict = computed(() => {
  const s = props.result.score
  if (s >= 90) return { title: 'Excellent!', text: 'You know this material very well.', color: 'var(--success)' }
  if (s >= 75) return { title: 'Good job', text: 'Solid result — review the mistakes below to lock it in.', color: 'var(--success)' }
  if (s >= 50) return { title: 'Getting there', text: 'Re-read the notes for the topics you missed, then try again.', color: 'var(--warning)' }
  return { title: 'Keep studying', text: 'Go back to the notes and key terms before the next attempt.', color: 'var(--danger)' }
})

const wrongCount = computed(() => props.result.total - props.result.correct)
const reviewed = computed(() =>
  props.result.items
    .map((item, i) => ({ item, answer: props.result.answers[i], i }))
    .filter(({ item, answer }) => filter.value === 'all' || !isCorrect(item.question, answer)),
)
</script>

<template>
  <div class="result">
    <BaseCard padding="lg" class="result__summary">
      <BaseRing :value="result.score" :size="120" :thickness="10" :color="verdict.color">
        <span class="result__score">{{ result.score }}%</span>
      </BaseRing>
      <div class="result__text">
        <h2>{{ verdict.title }}</h2>
        <p class="muted">{{ verdict.text }}</p>
        <div class="result__stats">
          <BaseStat icon="check-circle" :value="result.correct" label="Correct" />
          <BaseStat icon="x-circle" :value="wrongCount" label="Wrong" />
          <BaseStat icon="clock" :value="formatDuration(result.seconds)" label="Time" />
        </div>
        <div class="result__actions">
          <BaseButton variant="primary" icon="rotate" @click="emit('retry')">Try again</BaseButton>
          <BaseButton v-if="wrongCount" variant="soft" icon="target" @click="emit('retryWrong')">Retry {{ wrongCount }} wrong</BaseButton>
          <BaseButton variant="ghost" @click="emit('close')">Done</BaseButton>
        </div>
      </div>
    </BaseCard>

    <div class="result__review-header">
      <h3>Review answers</h3>
      <BaseSegmented
        v-model="filter"
        :options="[
          { value: 'wrong', label: `Mistakes (${wrongCount})` },
          { value: 'all', label: `All (${result.total})` },
        ]"
      />
    </div>

    <div class="result__review">
      <BaseCard v-for="r in reviewed" :key="r.i" padding="lg">
        <QuestionCard
          :question="r.item.question"
          :answer="r.answer"
          revealed
          :index="r.i"
          :total="result.total"
          :topic-title="r.item.topicTitle"
        />
      </BaseCard>
      <p v-if="!reviewed.length" class="muted result__none">No mistakes — perfect score! 🎉</p>
    </div>
  </div>
</template>

<style scoped>
.result {
  max-width: 820px;
  margin: 0 auto;
}
.result__summary {
  display: flex;
  align-items: center;
  gap: var(--space-8);
}
.result__score {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
}
.result__text h2 {
  font-size: var(--text-2xl);
}
.result__stats {
  display: flex;
  gap: var(--space-6);
  margin-top: var(--space-5);
  flex-wrap: wrap;
}
.result__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-6);
}
.result__review-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: var(--space-10) 0 var(--space-4);
}
.result__review {
  display: grid;
  gap: var(--space-4);
}
.result__none {
  text-align: center;
  padding: var(--space-8);
}
@media (max-width: 640px) {
  .result__summary {
    flex-direction: column;
    text-align: center;
  }
  .result__stats,
  .result__actions {
    justify-content: center;
  }
}
</style>
