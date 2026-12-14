<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { BaseButton, BaseCard, BaseIcon, BaseKbd, BaseProgress } from '@/components/base'
import { isTyping } from '@/composables/useCommandPalette'
import { formatDuration } from '@/utils/array'
import QuestionCard from './QuestionCard.vue'
import { buildResult, isAnswered, isCorrect, type Answer, type QuizItem, type QuizResult } from './types'

/**
 * Runs a list of questions.
 * - practice: feedback right after each answer
 * - exam: no feedback until the end, optional time limit
 */
const props = withDefaults(
  defineProps<{
    items: QuizItem[]
    mode?: 'practice' | 'exam'
    /** Seconds; exam mode only. */
    timeLimit?: number
    showTopic?: boolean
  }>(),
  { mode: 'practice' },
)
const emit = defineEmits<{ finish: [result: QuizResult]; quit: [] }>()

const current = ref(0)
const answers = ref<(Answer | undefined)[]>(props.items.map(() => undefined))
const revealed = ref<boolean[]>(props.items.map(() => false))
const elapsed = ref(0)
let timer: number | undefined

const item = computed(() => props.items[current.value]!)
const isLast = computed(() => current.value === props.items.length - 1)
const answeredCount = computed(() => answers.value.filter(isAnswered).length)
const currentAnswered = computed(() => isAnswered(answers.value[current.value]))

/** Index ranges of each exam part, for the navigator. */
const partGroups = computed(() => {
  const groups: { title: string; indexes: number[] }[] = []
  props.items.forEach((it, i) => {
    const title = it.part?.title ?? ''
    const last = groups[groups.length - 1]
    if (last && last.title === title) last.indexes.push(i)
    else groups.push({ title, indexes: [i] })
  })
  return groups
})
const remaining = computed(() => (props.timeLimit ? Math.max(0, props.timeLimit - elapsed.value) : undefined))
const liveCorrect = computed(() => props.items.filter((it, i) => revealed.value[i] && isCorrect(it.question, answers.value[i])).length)

function answer(value: Answer) {
  if (revealed.value[current.value]) return
  // Exam mode: choosing the selected option again clears it (skip a question that has a penalty).
  const same = props.mode === 'exam' && item.value.question.type !== 'fill' && answers.value[current.value] === value
  answers.value[current.value] = same ? undefined : value
  if (props.mode === 'practice' && isAnswered(value)) revealed.value[current.value] = true
}

/** Enter inside a fill-in input: in exam mode move on. */
function onEnter() {
  if (props.mode === 'exam') next()
}

function next() {
  if (isLast.value) finish()
  else current.value++
}

function prev() {
  if (current.value > 0) current.value--
}

function finish() {
  window.clearInterval(timer)
  emit('finish', buildResult(props.items, answers.value, elapsed.value))
}

function onKey(e: KeyboardEvent) {
  if (isTyping(e.target) || e.ctrlKey || e.metaKey) return
  const q = item.value.question
  const key = e.key.toLowerCase()
  if (q.type === 'mcq' && /^[1-9a-h]$/.test(key)) {
    const idx = /\d/.test(key) ? Number(key) - 1 : key.charCodeAt(0) - 97
    if (idx < q.options.length) answer(idx)
  } else if (q.type === 'tf' && (key === 't' || key === 'f')) {
    answer(key === 't')
  } else if (key === 'enter' || key === 'arrowright') {
    if (currentAnswered.value || props.mode === 'exam') next()
  } else if (key === 'arrowleft') {
    prev()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  timer = window.setInterval(() => {
    elapsed.value++
    if (remaining.value === 0) finish()
  }, 1000)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.clearInterval(timer)
})
</script>

<template>
  <div class="runner">
    <div class="runner__status">
      <div class="runner__progress">
        <BaseProgress :value="current + 1" :max="items.length" size="sm" />
      </div>
      <div class="runner__chips">
        <span v-if="mode === 'practice'" class="chip chip--ok"><BaseIcon name="check" :size="13" /> {{ liveCorrect }}</span>
        <span class="chip" :class="{ 'chip--warn': remaining !== undefined && remaining < 60 }">
          <BaseIcon name="clock" :size="13" />
          {{ remaining !== undefined ? formatDuration(remaining) : formatDuration(elapsed) }}
        </span>
        <BaseButton size="sm" variant="ghost" icon="x" @click="emit('quit')">Quit</BaseButton>
      </div>
    </div>

    <BaseCard padding="lg" class="runner__card">
      <Transition name="fade" mode="out-in">
        <QuestionCard
          :key="current"
          :question="item.question"
          :answer="answers[current]"
          :revealed="revealed[current]"
          :index="current"
          :total="items.length"
          :topic-title="showTopic ? item.topicTitle : undefined"
          :part-title="item.part?.title"
          :commit="mode === 'exam' ? 'input' : 'submit'"
          @answer="answer"
          @enter="onEnter"
        />
      </Transition>
    </BaseCard>

    <div class="runner__nav">
      <BaseButton variant="ghost" icon="arrow-left" :disabled="current === 0" @click="prev">Previous</BaseButton>
      <span class="runner__hint kbd-hint">
        <template v-if="item.question.type === 'mcq'"><BaseKbd>A</BaseKbd>–<BaseKbd>D</BaseKbd> answer</template>
        <template v-else-if="item.question.type === 'tf'"><BaseKbd>T</BaseKbd> / <BaseKbd>F</BaseKbd> answer</template>
        <template v-else>type the answer</template>
        · <BaseKbd>↵</BaseKbd> next
      </span>
      <BaseButton
        v-if="!isLast"
        variant="primary"
        icon-right="arrow-right"
        :disabled="mode === 'practice' && !currentAnswered"
        @click="next"
      >
        Next
      </BaseButton>
      <BaseButton v-else variant="primary" icon-right="check" @click="finish">
        Finish{{ mode === 'exam' ? ` (${answeredCount}/${items.length})` : '' }}
      </BaseButton>
    </div>

    <div v-if="mode === 'exam'" class="runner__nav-grid">
      <div v-for="group in partGroups" :key="group.title" class="runner__group">
        <div v-if="group.title" class="runner__group-title">{{ group.title }}</div>
        <div class="runner__dots">
          <button
            v-for="i in group.indexes"
            :key="i"
            type="button"
            class="dot"
            :class="{ 'dot--done': isAnswered(answers[i]), 'dot--current': i === current }"
            :aria-label="`Go to question ${i + 1}`"
            @click="current = i"
          >
            {{ i + 1 }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.runner {
  max-width: 760px;
  margin: 0 auto;
}
.runner__status {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}
.runner__progress {
  flex: 1;
}
.runner__chips {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 var(--space-3);
  border-radius: var(--radius-full);
  background: var(--bg-muted);
  font-size: var(--text-xs);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.chip--ok {
  background: var(--success-soft);
  color: var(--success);
}
.chip--warn {
  background: var(--danger-soft);
  color: var(--danger);
}
.runner__nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-top: var(--space-4);
}
.runner__hint {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-xs);
  color: var(--text-faint);
}
.runner__nav-grid {
  display: grid;
  gap: var(--space-4);
  margin-top: var(--space-6);
}
.runner__group-title {
  margin-bottom: var(--space-2);
  text-align: center;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}
.runner__dots {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: center;
}
.dot {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-muted);
  cursor: pointer;
}
.dot--done {
  background: var(--accent-soft);
  border-color: var(--accent-border);
  color: var(--accent-strong);
}
.dot--current {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
@media (max-width: 640px) {
  .runner__hint {
    display: none;
  }
  .runner__status {
    gap: var(--space-3);
  }
  .runner__nav > * {
    flex: 1;
  }
  .runner__nav > span {
    display: none;
  }
}
</style>
