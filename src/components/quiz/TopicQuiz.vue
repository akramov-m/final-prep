<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaseButton, BaseCard, BaseIcon, BaseSegmented } from '@/components/base'
import { useProgress } from '@/composables/useProgress'
import type { QuestionType, Topic } from '@/types/content'
import { shuffle } from '@/utils/array'
import QuizResultView from './QuizResultView.vue'
import QuizRunner from './QuizRunner.vue'
import { isCorrect, QUESTION_TYPE_LABEL, type QuizItem, type QuizResult } from './types'

/** Self-contained quiz for one topic: setup → runner → result. */
const props = defineProps<{ topic: Topic; subjectId: string }>()
const progress = useProgress()

type TypeFilter = 'all' | QuestionType

const phase = ref<'intro' | 'running' | 'result'>('intro')
const items = ref<QuizItem[]>([])
const result = ref<QuizResult>()
const runKey = ref(0)
const typeFilter = ref<TypeFilter>('all')
const count = ref(20)

const record = computed(() => progress.quizRecord(props.subjectId, props.topic.id))
const allItems = computed<QuizItem[]>(() =>
  props.topic.quiz.map((question) => ({ question, topicId: props.topic.id, topicTitle: props.topic.title })),
)
const filtered = computed(() => allItems.value.filter((it) => typeFilter.value === 'all' || it.question.type === typeFilter.value))
const actualCount = computed(() => (count.value === 0 ? filtered.value.length : Math.min(count.value, filtered.value.length)))

const typeOptions = computed(() => {
  const counts = new Map<QuestionType, number>()
  props.topic.quiz.forEach((q) => counts.set(q.type, (counts.get(q.type) ?? 0) + 1))
  return [
    { value: 'all' as TypeFilter, label: `All (${props.topic.quiz.length})` },
    ...(['tf', 'fill', 'mcq'] as const)
      .filter((t) => counts.has(t))
      .map((t) => ({ value: t as TypeFilter, label: `${QUESTION_TYPE_LABEL[t]} (${counts.get(t)})` })),
  ]
})
const showTypeFilter = computed(() => typeOptions.value.length > 2)
const showCount = computed(() => filtered.value.length > 10)

function start(list?: QuizItem[]) {
  items.value = list ?? shuffle(filtered.value).slice(0, actualCount.value)
  if (!items.value.length) return
  runKey.value++
  phase.value = 'running'
}

function onFinish(r: QuizResult) {
  result.value = r
  r.items.forEach((item, i) => progress.recordAnswer(props.subjectId, item.question.id, isCorrect(item.question, r.answers[i])))
  // Runs of at least 10 questions count towards the topic score.
  if (r.total >= Math.min(10, allItems.value.length)) progress.recordQuiz(props.subjectId, props.topic.id, r.score)
  phase.value = 'result'
}

function retryWrong() {
  const r = result.value
  if (r) start(shuffle(r.items.filter((item, i) => !isCorrect(item.question, r.answers[i]))))
}
</script>

<template>
  <div>
    <BaseCard v-if="phase === 'intro'" padding="lg" class="intro">
      <div class="intro__icon"><BaseIcon name="target" :size="26" /></div>
      <h2>Check your understanding</h2>
      <p class="muted">
        {{ topic.quiz.length }} questions on “{{ topic.title }}”, with instant feedback and an explanation after each answer.
      </p>
      <div v-if="record" class="intro__record">
        Best <strong>{{ record.best }}%</strong> · Last <strong>{{ record.last }}%</strong> · {{ record.attempts }}
        attempt{{ record.attempts === 1 ? '' : 's' }}
      </div>

      <div v-if="showTypeFilter || showCount" class="intro__options">
        <div v-if="showTypeFilter" class="intro__field">
          <span>Question type</span>
          <BaseSegmented v-model="typeFilter" :options="typeOptions" class="intro__scroll" />
        </div>
        <div v-if="showCount" class="intro__field">
          <span>How many?</span>
          <BaseSegmented
            v-model="count"
            :options="[
              { value: 10, label: '10' },
              { value: 20, label: '20' },
              { value: 0, label: `All (${filtered.length})` },
            ]"
          />
        </div>
      </div>

      <BaseButton variant="primary" size="lg" icon="play" :disabled="!actualCount" @click="start()">
        Start {{ actualCount }} questions
      </BaseButton>
    </BaseCard>

    <QuizRunner v-else-if="phase === 'running'" :key="runKey" :items="items" @finish="onFinish" @quit="phase = 'intro'" />

    <QuizResultView v-else-if="result" :result="result" @retry="start()" @retry-wrong="retryWrong" @close="phase = 'intro'" />
  </div>
</template>

<style scoped>
.intro {
  text-align: center;
  max-width: 640px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
}
.intro__icon {
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  border-radius: var(--radius-lg);
  background: var(--accent-soft);
  color: var(--accent-strong);
  margin-bottom: var(--space-2);
}
.intro h2 {
  font-size: var(--text-2xl);
}
.intro__record {
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-full);
  background: var(--bg-subtle);
  font-size: var(--text-sm);
}
.intro__options {
  display: grid;
  gap: var(--space-4);
  width: 100%;
  margin: var(--space-3) 0;
  padding: var(--space-4) 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}
.intro__field {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
}
.intro__field > span {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-muted);
}
.intro__scroll {
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
}
.intro .btn {
  margin-top: var(--space-2);
}
</style>
