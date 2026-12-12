<script setup lang="ts">
import { computed } from 'vue'
import { BaseBadge, BaseIcon } from '@/components/base'
import RichText from '@/components/study/RichText.vue'
import type { Question } from '@/types/content'
import FillAnswer from './FillAnswer.vue'
import { isAnswered, isCorrect, QUESTION_TYPE_LABEL, type Answer } from './types'

const props = withDefaults(
  defineProps<{
    question: Question
    answer?: Answer
    /** Show correctness + explanation. */
    revealed?: boolean
    /** Fill-in: send each keystroke (exam) or only on submit (practice). */
    commit?: 'submit' | 'input'
    topicTitle?: string
    index?: number
    total?: number
    partTitle?: string
  }>(),
  { revealed: false, commit: 'submit' },
)
const emit = defineEmits<{ answer: [value: Answer]; enter: [] }>()

const options = computed<{ value: Answer; label: string }[]>(() => {
  const q = props.question
  if (q.type === 'mcq') return q.options.map((label, i) => ({ value: i, label }))
  if (q.type === 'tf')
    return [
      { value: true, label: 'True' },
      { value: false, label: 'False' },
    ]
  return []
})

const correct = computed(() => isCorrect(props.question, props.answer))
const answered = computed(() => isAnswered(props.answer))

function state(value: Answer): 'correct' | 'wrong' | 'selected' | 'idle' {
  if (props.revealed) {
    if (value === props.question.answer) return 'correct'
    if (value === props.answer) return 'wrong'
    return 'idle'
  }
  return value === props.answer ? 'selected' : 'idle'
}

const LETTERS = 'ABCDEFGH'
</script>

<template>
  <div class="question">
    <div class="question__meta">
      <span v-if="index !== undefined && total" class="question__count">Question {{ index + 1 }} of {{ total }}</span>
      <BaseBadge v-if="partTitle" size="sm" tone="accent">{{ partTitle }}</BaseBadge>
      <BaseBadge v-if="question.type !== 'mcq'" size="sm">{{ QUESTION_TYPE_LABEL[question.type] }}</BaseBadge>
      <BaseBadge v-if="question.difficulty === 'hard'" size="sm" tone="danger">Hard</BaseBadge>
      <span v-if="topicTitle" class="question__topic">{{ topicTitle }}</span>
    </div>

    <FillAnswer
      v-if="question.type === 'fill'"
      :question="question"
      :answer="typeof answer === 'string' ? answer : undefined"
      :revealed="revealed"
      :commit="commit"
      @answer="emit('answer', $event)"
      @enter="emit('enter')"
    />

    <template v-else>
      <h3 class="question__text"><RichText :text="question.question" inline /></h3>

      <div class="question__options" :class="{ 'question__options--tf': question.type === 'tf' }">
        <button
          v-for="(opt, i) in options"
          :key="String(opt.value)"
          type="button"
          class="option"
          :class="`option--${state(opt.value)}`"
          :disabled="revealed"
          @click="emit('answer', opt.value)"
        >
          <span class="option__key">
            <BaseIcon v-if="state(opt.value) === 'correct'" name="check" :size="14" :stroke-width="3" />
            <BaseIcon v-else-if="state(opt.value) === 'wrong'" name="x" :size="14" :stroke-width="3" />
            <template v-else>{{ question.type === 'mcq' ? LETTERS[i] : opt.label[0] }}</template>
          </span>
          <span class="option__label">{{ opt.label }}</span>
        </button>
      </div>
    </template>

    <Transition name="fade">
      <div v-if="revealed" class="explanation" :class="correct ? 'explanation--ok' : 'explanation--bad'">
        <div class="explanation__title">
          <BaseIcon :name="correct ? 'check-circle' : answered ? 'x-circle' : 'help-circle'" :size="17" />
          {{ correct ? 'Correct!' : answered ? 'Not quite' : 'Not answered' }}
        </div>
        <RichText :text="question.explanation" />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.question__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}
.question__count {
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent-strong);
}
.question__topic {
  margin-left: auto;
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.question__text {
  font-size: var(--text-xl);
  line-height: 1.4;
  font-weight: 650;
}
.question__options {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-6);
}
.question__options--tf {
  grid-template-columns: 1fr 1fr;
}
.option {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  min-height: 52px;
  padding: var(--space-3) var(--space-4);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  text-align: left;
  font-size: var(--text-md);
  cursor: pointer;
  transition: all var(--duration) var(--ease);
}
.option:hover:not(:disabled) {
  border-color: var(--accent-border);
  background: var(--accent-softer);
}
.option:disabled {
  cursor: default;
}
.option__key {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--bg-muted);
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--text-muted);
}
.option__label {
  color: var(--text-strong);
  line-height: 1.45;
}
.option--selected {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.option--selected .option__key {
  background: var(--accent);
  color: var(--on-accent);
}
.option--correct {
  border-color: var(--success);
  background: var(--success-soft);
}
.option--correct .option__key {
  background: var(--success);
  color: #fff;
}
.option--wrong {
  border-color: var(--danger);
  background: var(--danger-soft);
}
.option--wrong .option__key {
  background: var(--danger);
  color: #fff;
}
.option--idle:disabled {
  opacity: 0.6;
}
.explanation {
  margin-top: var(--space-5);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  line-height: 1.65;
  border: 1px solid;
}
.explanation--ok {
  background: var(--success-soft);
  border-color: color-mix(in srgb, var(--success) 30%, transparent);
}
.explanation--bad {
  background: var(--danger-soft);
  border-color: color-mix(in srgb, var(--danger) 30%, transparent);
}
.explanation__title {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-weight: 700;
  margin-bottom: var(--space-1);
  color: var(--text-strong);
}
.explanation--ok .explanation__title :deep(svg) {
  color: var(--success);
}
.explanation--bad .explanation__title :deep(svg) {
  color: var(--danger);
}
@media (max-width: 560px) {
  .question__options--tf {
    grid-template-columns: 1fr;
  }
  .question__text {
    font-size: var(--text-lg);
  }
  .question__options {
    margin-top: var(--space-5);
  }
  .option {
    font-size: var(--text-sm);
    padding: var(--space-3);
  }
  .question__topic {
    margin-left: 0;
    width: 100%;
  }
}
</style>
