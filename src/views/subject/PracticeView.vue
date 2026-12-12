<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { BaseButton, BaseCard, BaseIcon, BaseSegmented } from '@/components/base'
import QuizResultView from '@/components/quiz/QuizResultView.vue'
import QuizRunner from '@/components/quiz/QuizRunner.vue'
import { isCorrect, type QuizItem, type QuizResult } from '@/components/quiz/types'
import TopicPicker from '@/components/study/TopicPicker.vue'
import { useCurrentSubject } from '@/composables/useCurrentSubject'
import { useProgress } from '@/composables/useProgress'
import { shuffle } from '@/utils/array'

const { subject: maybeSubject } = useCurrentSubject()
const subject = computed(() => maybeSubject.value!)
const progress = useProgress()
const router = useRouter()

type Source = 'all' | 'mistakes'
type Mode = 'practice' | 'exam'

const selected = ref<string[]>(subject.value.topics.map((t) => t.id))
const source = ref<Source>('all')
const mode = ref<Mode>('exam')
const count = ref<number>(20)
const minutesPerQuestion = 1

const phase = ref<'setup' | 'running' | 'result'>('setup')
const items = ref<QuizItem[]>([])
const result = ref<QuizResult>()
const runKey = ref(0)

const pool = computed<QuizItem[]>(() => {
  const mistakes = progress.mistakeIds(subject.value.id)
  return subject.value.topics
    .filter((t) => selected.value.includes(t.id))
    .flatMap((t) => t.quiz.map((question) => ({ question, topicId: t.id, topicTitle: t.title })))
    .filter((it) => source.value === 'all' || mistakes.has(it.question.id))
})

const mistakesTotal = computed(() => progress.mistakeIds(subject.value.id).size)
const actualCount = computed(() => (count.value === 0 ? pool.value.length : Math.min(count.value, pool.value.length)))
const timeLimit = computed(() => (mode.value === 'exam' ? actualCount.value * minutesPerQuestion * 60 : undefined))

const countOptions = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 40, label: '40' },
  { value: 0, label: 'All' },
]

function start(list?: QuizItem[]) {
  items.value = list ?? shuffle(pool.value).slice(0, actualCount.value)
  if (!items.value.length) return
  runKey.value++
  phase.value = 'running'
}

function onFinish(r: QuizResult) {
  result.value = r
  r.items.forEach((item, i) => progress.recordAnswer(subject.value.id, item.question.id, isCorrect(item.question, r.answers[i])))
  phase.value = 'result'
}

function retryWrong() {
  const r = result.value
  if (!r) return
  start(shuffle(r.items.filter((item, i) => !isCorrect(item.question, r.answers[i]))))
}

function topicQuestions(t: { quiz: unknown[] }) {
  return t.quiz.length
}
</script>

<template>
  <div class="page">
    <template v-if="phase === 'setup'">
      <header class="page-header">
        <div>
          <div class="eyebrow">Practice</div>
          <h1 class="page-title">Exam simulation</h1>
          <p class="page-subtitle">Build a mixed test from any lectures. Exam mode hides answers until the end and runs a timer.</p>
        </div>
      </header>

      <div class="setup">
        <BaseCard class="setup__block">
          <h3>1. Lectures</h3>
          <TopicPicker v-model="selected" :topics="subject.topics" :count-of="topicQuestions" />
        </BaseCard>

        <div class="setup__row">
          <BaseCard class="setup__block">
            <h3>2. Questions</h3>
            <BaseSegmented
              v-model="source"
              :options="[
                { value: 'all', label: 'All questions' },
                { value: 'mistakes', label: `My mistakes (${mistakesTotal})` },
              ]"
            />
            <div class="setup__label">How many?</div>
            <BaseSegmented v-model="count" :options="countOptions" />
          </BaseCard>

          <BaseCard class="setup__block">
            <h3>3. Mode</h3>
            <div class="modes">
              <button type="button" class="mode" :class="{ 'mode--on': mode === 'exam' }" @click="mode = 'exam'">
                <BaseIcon name="clock" :size="20" />
                <strong>Exam</strong>
                <span>Timed ({{ minutesPerQuestion }} min / question), results at the end.</span>
              </button>
              <button type="button" class="mode" :class="{ 'mode--on': mode === 'practice' }" @click="mode = 'practice'">
                <BaseIcon name="bulb" :size="20" />
                <strong>Practice</strong>
                <span>No timer, see the explanation after each answer.</span>
              </button>
            </div>
          </BaseCard>
        </div>

        <BaseCard tone="accent" class="setup__start">
          <div>
            <strong>{{ actualCount }} questions</strong>
            <span class="muted"> from {{ selected.length }} lecture{{ selected.length === 1 ? '' : 's' }}</span>
            <span v-if="timeLimit" class="muted"> · {{ Math.round(timeLimit / 60) }} min</span>
          </div>
          <BaseButton variant="primary" size="lg" icon="play" :disabled="!actualCount" @click="start()">Start</BaseButton>
        </BaseCard>
      </div>
    </template>

    <QuizRunner
      v-else-if="phase === 'running'"
      :key="runKey"
      :items="items"
      :mode="mode"
      :time-limit="timeLimit"
      show-topic
      @finish="onFinish"
      @quit="phase = 'setup'"
    />

    <QuizResultView
      v-else-if="result"
      :result="result"
      @retry="start()"
      @retry-wrong="retryWrong"
      @close="router.push({ name: 'subject', params: { subjectId: subject.id } })"
    />
  </div>
</template>

<style scoped>
.setup {
  display: grid;
  gap: var(--space-4);
}
.setup__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
}
.setup__block h3 {
  font-size: var(--text-md);
  margin-bottom: var(--space-4);
}
.setup__label {
  margin: var(--space-4) 0 var(--space-2);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-muted);
}
.modes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
}
.mode {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-1);
  padding: var(--space-4);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  text-align: left;
  cursor: pointer;
  transition: all var(--duration) var(--ease);
}
.mode :deep(svg) {
  color: var(--text-muted);
  margin-bottom: var(--space-1);
}
.mode strong {
  font-size: var(--text-sm);
}
.mode span {
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.mode--on {
  border-color: var(--accent);
  background: var(--accent-softer);
}
.mode--on :deep(svg) {
  color: var(--accent-strong);
}
.setup__start {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}
@media (max-width: 860px) {
  .setup__row,
  .modes {
    grid-template-columns: 1fr;
  }
}
</style>
