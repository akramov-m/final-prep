<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { BaseButton, BaseIcon } from '@/components/base'
import RichText from '@/components/study/RichText.vue'
import type { FillQuestion } from '@/types/content'
import { gradeFill, normalizeAnswer } from '@/utils/answer'

/**
 * Fill-in-the-blank: sentence with an inline blank that mirrors what is typed.
 * - commit="submit": answer is sent on Enter / "Check" (practice)
 * - commit="input":  every keystroke is sent (exam; no feedback)
 */
const props = withDefaults(
  defineProps<{
    question: FillQuestion
    answer?: string
    revealed?: boolean
    commit?: 'submit' | 'input'
    autofocus?: boolean
  }>(),
  { revealed: false, commit: 'submit', autofocus: true },
)
const emit = defineEmits<{ answer: [value: string]; enter: [] }>()

const draft = ref(props.answer ?? '')
const input = ref<HTMLInputElement>()

watch(
  () => props.answer,
  (v) => {
    if (v !== undefined && v !== draft.value) draft.value = v
  },
)

const parts = computed(() => {
  const [before, ...rest] = props.question.question.split(/_{3,}/)
  return { before: before ?? '', after: rest.join('____'), hasBlank: rest.length > 0 }
})

const grade = computed(() => gradeFill(props.answer, props.question.answer))
/** Other accepted answers, without variants that differ only in case/punctuation. */
const alternatives = computed(() => {
  const seen = new Set([normalizeAnswer(props.question.answer[0] ?? '')])
  return props.question.answer.slice(1).filter((a) => {
    const key = normalizeAnswer(a)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
})
const state = computed(() => {
  if (!props.revealed) return 'idle'
  return grade.value.correct ? 'correct' : 'wrong'
})

function onInput() {
  if (props.commit === 'input') emit('answer', draft.value)
}

function submit() {
  if (props.revealed) return
  if (draft.value.trim()) emit('answer', draft.value.trim())
  emit('enter')
}

onMounted(async () => {
  if (props.autofocus && !props.revealed) {
    await nextTick()
    input.value?.focus({ preventScroll: true })
  }
})
</script>

<template>
  <div class="fill" :class="`fill--${state}`">
    <h3 class="fill__sentence">
      <RichText :text="parts.before" inline />
      <span class="fill__blank" :class="{ 'fill__blank--filled': draft }">{{ draft || ' ' }}</span>
      <RichText v-if="parts.hasBlank" :text="parts.after" inline />
    </h3>

    <form class="fill__form" @submit.prevent="submit">
      <div class="fill__field">
        <BaseIcon name="file" :size="16" />
        <input
          ref="input"
          v-model="draft"
          class="fill__input"
          type="text"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          enterkeyhint="done"
          placeholder="Type the missing term…"
          :disabled="revealed"
          @input="onInput"
        />
        <BaseIcon v-if="state === 'correct'" name="check-circle" :size="18" class="fill__state fill__state--ok" />
        <BaseIcon v-else-if="state === 'wrong'" name="x-circle" :size="18" class="fill__state fill__state--bad" />
      </div>
      <BaseButton v-if="commit === 'submit' && !revealed" type="submit" variant="primary" :disabled="!draft.trim()">Check</BaseButton>
    </form>

    <div v-if="revealed" class="fill__answer">
      <template v-if="grade.correct && !grade.typo">Accepted answer: <strong>{{ grade.expected }}</strong></template>
      <template v-else-if="grade.typo">Accepted with a typo — correct spelling: <strong>{{ grade.expected }}</strong></template>
      <template v-else>Correct answer: <strong>{{ grade.expected }}</strong></template>
      <span v-if="alternatives.length" class="fill__alts"> (also accepted: {{ alternatives.join(', ') }})</span>
    </div>
  </div>
</template>

<style scoped>
.fill__sentence {
  font-size: var(--text-xl);
  line-height: 1.6;
  font-weight: 650;
}
.fill__blank {
  display: inline-block;
  min-width: 120px;
  margin: 0 4px;
  padding: 0 var(--space-2);
  border-bottom: 2.5px solid var(--accent);
  color: var(--accent-strong);
  text-align: center;
  line-height: 1.3;
}
.fill__blank--filled {
  background: var(--accent-softer);
  border-radius: 6px 6px 0 0;
}
.fill--correct .fill__blank {
  border-color: var(--success);
  color: var(--success);
  background: var(--success-soft);
}
.fill--wrong .fill__blank {
  border-color: var(--danger);
  color: var(--danger);
  background: var(--danger-soft);
  text-decoration: line-through;
}
.fill__form {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-6);
}
.fill__field {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 50px;
  padding: 0 var(--space-4);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  color: var(--text-muted);
  transition: border-color var(--duration) var(--ease);
}
.fill__field:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}
.fill--correct .fill__field {
  border-color: var(--success);
  background: var(--success-soft);
}
.fill--wrong .fill__field {
  border-color: var(--danger);
  background: var(--danger-soft);
}
.fill__input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--text-lg);
  color: var(--text-strong);
}
.fill__input::placeholder {
  color: var(--text-faint);
  font-size: var(--text-md);
}
.fill__form :deep(.btn) {
  height: 50px;
}
.fill__state--ok {
  color: var(--success);
}
.fill__state--bad {
  color: var(--danger);
}
.fill__answer {
  margin-top: var(--space-3);
  font-size: var(--text-sm);
  color: var(--text);
}
.fill__answer strong {
  color: var(--text-strong);
}
.fill__alts {
  color: var(--text-muted);
}
@media (max-width: 560px) {
  .fill__sentence {
    font-size: var(--text-lg);
  }
  .fill__blank {
    min-width: 80px;
  }
  .fill__input {
    font-size: 16px; /* prevents iOS zoom on focus */
  }
}
</style>
