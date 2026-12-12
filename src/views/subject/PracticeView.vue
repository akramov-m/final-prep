<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { BaseButton, BaseCard, BaseIcon, BaseSegmented } from '@/components/base'
import ExamFormatCard from '@/components/quiz/ExamFormatCard.vue'
import QuizResultView from '@/components/quiz/QuizResultView.vue'
import QuizRunner from '@/components/quiz/QuizRunner.vue'
import { isCorrect, QUESTION_TYPE_LABEL, type QuizItem, type QuizResult } from '@/components/quiz/types'
import TopicPicker from '@/components/study/TopicPicker.vue'
import { buildExamPaper, pickBalanced, topicPool } from '@/content/exam'
import { useCurrentSubject } from '@/composables/useCurrentSubject'
import { useProgress } from '@/composables/useProgress'
import type { QuestionType, Topic } from '@/types/content'
import { shuffle } from '@/utils/array'

const { subject: maybeSubject } = useCurrentSubject()
const subject = computed(() => maybeSubject.value!)
const progress = useProgress()
const route = useRoute()

type Mode = 'practice' | 'exam'
type TypeFilter = 'all' | QuestionType

/* ---------- Session state ---------- */
const phase = ref<'setup' | 'running' | 'result'>('setup')
const items = ref<QuizItem[]>([])
const result = ref<QuizResult>()
const runMode = ref<Mode>('exam')
const runKey = ref(0)
const lastStart = ref<() => QuizItem[]>(() => [])

/* ---------- Official exam ---------- */
const examFeedback = ref<Mode>('exam')

function startExam(partIds?: string[]) {
  run(() => buildExamPaper(subject.value, partIds), examFeedback.value)
}

/* ---------- Custom practice ---------- */
const selected = ref<string[]>(subject.value.topics.map((t) => t.id))
const typeFilter = ref<TypeFilter>('all')
const onlyMistakes = ref(false)
const customMode = ref<Mode>('practice')
const count = ref<number>(20)
const SECONDS_PER_QUESTION = 60

const mistakes = computed(() => progress.mistakeIds(subject.value.id))
const customPools = computed(() =>
  topicPool(subject.value, selected.value, typeFilter.value === 'all' ? undefined : typeFilter.value).map((pool) =>
    onlyMistakes.value ? pool.filter((it) => mistakes.value.has(it.question.id)) : pool,
  ),
)
const customAvailable = computed(() => customPools.value.reduce((n, p) => n + p.length, 0))
const customCount = computed(() => (count.value === 0 ? customAvailable.value : Math.min(count.value, customAvailable.value)))

const typeOptions = computed(() => {
  const types = new Set(subject.value.topics.flatMap((t) => t.quiz.map((q) => q.type)))
  return [
    { value: 'all' as TypeFilter, label: 'All types' },
    ...(['tf', 'fill', 'mcq'] as const).filter((t) => types.has(t)).map((t) => ({ value: t as TypeFilter, label: QUESTION_TYPE_LABEL[t] })),
  ]
})

const countOptions = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 40, label: '40' },
  { value: 0, label: 'All' },
]

function startCustom() {
  run(() => pickBalanced(customPools.value, customCount.value), customMode.value)
}

/* ---------- Runner ---------- */
const timeLimit = computed(() => {
  if (runMode.value !== 'exam') return undefined
  const minutes = items.value.some((i) => i.part) ? subject.value.exam?.minutes : undefined
  if (minutes) return minutes * 60
  return items.value.some((i) => i.part) ? undefined : items.value.length * SECONDS_PER_QUESTION
})

function run(build: () => QuizItem[], mode: Mode) {
  const list = build()
  if (!list.length) return
  lastStart.value = build
  items.value = list
  runMode.value = mode
  runKey.value++
  phase.value = 'running'
  window.scrollTo({ top: 0 })
}

function onFinish(r: QuizResult) {
  result.value = r
  r.items.forEach((item, i) => progress.recordAnswer(subject.value.id, item.question.id, isCorrect(item.question, r.answers[i])))
  phase.value = 'result'
  window.scrollTo({ top: 0 })
}

function retry() {
  run(lastStart.value, runMode.value)
}

function retryWrong() {
  const r = result.value
  if (!r) return
  const wrong = r.items.filter((item, i) => !isCorrect(item.question, r.answers[i])).map(({ part: _part, ...rest }) => rest)
  run(() => shuffle(wrong), 'practice')
}

function topicQuestions(t: Topic) {
  return t.quiz.filter((q) => typeFilter.value === 'all' || q.type === typeFilter.value).length
}

// Deep link: /practice?start=final
if (route.query.start === 'final' && subject.value.exam) startExam()
</script>

<template>
  <div class="page">
    <template v-if="phase === 'setup'">
      <header class="page-header">
        <div>
          <div class="eyebrow">Practice</div>
          <h1 class="page-title">Exam simulation</h1>
          <p class="page-subtitle">
            Rehearse the real final in its official format, or build your own drill from any lectures and question types.
          </p>
        </div>
      </header>

      <!-- Official format -->
      <ExamFormatCard v-if="subject.exam" :subject="subject" class="block" @start="startExam">
        <template #actions>
          <BaseButton variant="primary" size="lg" icon="play" @click="startExam()">Simulate the final</BaseButton>
          <div class="feedback">
            <span class="feedback__label">Feedback</span>
            <BaseSegmented
              v-model="examFeedback"
              :options="[
                { value: 'exam', label: 'At the end' },
                { value: 'practice', label: 'After each' },
              ]"
            />
          </div>
        </template>
      </ExamFormatCard>

      <!-- Custom drill -->
      <div class="custom">
        <h2 class="custom__title"><BaseIcon name="target" :size="20" /> Custom practice</h2>

        <BaseCard class="custom__block">
          <h3>Lectures</h3>
          <TopicPicker v-model="selected" :topics="subject.topics" :count-of="topicQuestions" />
        </BaseCard>

        <div class="custom__row">
          <BaseCard class="custom__block">
            <h3>Questions</h3>
            <div class="field">
              <span class="field__label">Type</span>
              <BaseSegmented v-model="typeFilter" :options="typeOptions" class="scroll-x" />
            </div>
            <div class="field">
              <span class="field__label">How many?</span>
              <BaseSegmented v-model="count" :options="countOptions" />
            </div>
            <label class="check">
              <input v-model="onlyMistakes" type="checkbox" />
              Only questions I got wrong before ({{ mistakes.size }})
            </label>
          </BaseCard>

          <BaseCard class="custom__block">
            <h3>Mode</h3>
            <div class="modes">
              <button type="button" class="mode" :class="{ 'mode--on': customMode === 'practice' }" @click="customMode = 'practice'">
                <BaseIcon name="bulb" :size="20" />
                <strong>Practice</strong>
                <span>No timer, explanation after each answer.</span>
              </button>
              <button type="button" class="mode" :class="{ 'mode--on': customMode === 'exam' }" @click="customMode = 'exam'">
                <BaseIcon name="clock" :size="20" />
                <strong>Timed</strong>
                <span>1 min per question, results at the end.</span>
              </button>
            </div>
          </BaseCard>
        </div>

        <BaseCard class="custom__start">
          <div>
            <strong>{{ customCount }} questions</strong>
            <span class="muted"> from {{ selected.length }} lecture{{ selected.length === 1 ? '' : 's' }}</span>
          </div>
          <BaseButton variant="primary" size="lg" icon="play" :disabled="!customCount" @click="startCustom">Start drill</BaseButton>
        </BaseCard>
      </div>
    </template>

    <QuizRunner
      v-else-if="phase === 'running'"
      :key="runKey"
      :items="items"
      :mode="runMode"
      :time-limit="timeLimit"
      show-topic
      @finish="onFinish"
      @quit="phase = 'setup'"
    />

    <QuizResultView
      v-else-if="result"
      :result="result"
      @retry="retry"
      @retry-wrong="retryWrong"
      @close="phase = 'setup'"
    />
  </div>
</template>

<style scoped>
.block {
  margin-bottom: var(--space-10);
}
.feedback {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-left: auto;
}
.feedback__label {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-muted);
}
.custom {
  display: grid;
  gap: var(--space-4);
}
.custom__title {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xl);
}
.custom__title :deep(svg) {
  color: var(--accent-strong);
}
.custom__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
}
.custom__block h3 {
  font-size: var(--text-md);
  margin-bottom: var(--space-4);
}
.field + .field {
  margin-top: var(--space-4);
}
.field__label {
  display: block;
  margin-bottom: var(--space-2);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-muted);
}
.scroll-x {
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
}
.check {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-4);
  font-size: var(--text-sm);
  cursor: pointer;
}
.check input {
  accent-color: var(--accent);
  width: 16px;
  height: 16px;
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
.custom__start {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}
@media (max-width: 860px) {
  .custom__row,
  .modes {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 560px) {
  .feedback {
    margin-left: 0;
    width: 100%;
    justify-content: space-between;
  }
  .custom__start {
    flex-direction: column;
    align-items: stretch;
    text-align: center;
  }
}
</style>
