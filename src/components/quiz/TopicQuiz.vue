<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaseButton, BaseCard, BaseIcon } from '@/components/base'
import { useProgress } from '@/composables/useProgress'
import type { Topic } from '@/types/content'
import { shuffle } from '@/utils/array'
import QuizResultView from './QuizResultView.vue'
import QuizRunner from './QuizRunner.vue'
import { isCorrect, type QuizItem, type QuizResult } from './types'

/** Self-contained quiz for one topic: intro → runner → result. */
const props = defineProps<{ topic: Topic; subjectId: string }>()
const progress = useProgress()

const phase = ref<'intro' | 'running' | 'result'>('intro')
const items = ref<QuizItem[]>([])
const result = ref<QuizResult>()
const runKey = ref(0)

const record = computed(() => progress.quizRecord(props.subjectId, props.topic.id))
const allItems = computed<QuizItem[]>(() =>
  props.topic.quiz.map((question) => ({ question, topicId: props.topic.id, topicTitle: props.topic.title })),
)

function start(list: QuizItem[] = allItems.value) {
  items.value = shuffle(list)
  runKey.value++
  phase.value = 'running'
}

function onFinish(r: QuizResult) {
  result.value = r
  r.items.forEach((item, i) => progress.recordAnswer(props.subjectId, item.question.id, isCorrect(item.question, r.answers[i])))
  // Only full runs count towards the topic score.
  if (r.total === allItems.value.length) progress.recordQuiz(props.subjectId, props.topic.id, r.score)
  phase.value = 'result'
}

function retryWrong() {
  if (!result.value) return
  const r = result.value
  start(r.items.filter((item, i) => !isCorrect(item.question, r.answers[i])))
}
</script>

<template>
  <div>
    <BaseCard v-if="phase === 'intro'" padding="lg" class="intro">
      <div class="intro__icon"><BaseIcon name="target" :size="26" /></div>
      <h2>Check your understanding</h2>
      <p class="muted">
        {{ topic.quiz.length }} questions on “{{ topic.title }}”. You get instant feedback and an explanation after each
        answer.
      </p>
      <div v-if="record" class="intro__record">
        Best <strong>{{ record.best }}%</strong> · Last <strong>{{ record.last }}%</strong> · {{ record.attempts }}
        attempt{{ record.attempts === 1 ? '' : 's' }}
      </div>
      <BaseButton variant="primary" size="lg" icon="play" @click="start()">
        {{ record ? 'Start again' : 'Start quiz' }}
      </BaseButton>
    </BaseCard>

    <QuizRunner v-else-if="phase === 'running'" :key="runKey" :items="items" @finish="onFinish" @quit="phase = 'intro'" />

    <QuizResultView
      v-else-if="result"
      :result="result"
      @retry="start()"
      @retry-wrong="retryWrong"
      @close="phase = 'intro'"
    />
  </div>
</template>

<style scoped>
.intro {
  text-align: center;
  max-width: 560px;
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
  margin-bottom: var(--space-2);
}
.intro .btn {
  margin-top: var(--space-3);
}
</style>
