<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { BaseButton, BaseCard, BaseEmptyState, BaseKbd, BaseProgress, BaseSegmented } from '@/components/base'
import FlashCard from '@/components/flashcards/FlashCard.vue'
import TopicPicker from '@/components/study/TopicPicker.vue'
import { isTyping } from '@/composables/useCommandPalette'
import { useCurrentSubject } from '@/composables/useCurrentSubject'
import { useProgress, type CardState } from '@/composables/useProgress'
import type { KeyTerm } from '@/types/content'
import { shuffle } from '@/utils/array'

interface Card {
  term: KeyTerm
  topicId: string
  topicTitle: string
}

const { subject: maybeSubject } = useCurrentSubject()
const subject = computed(() => maybeSubject.value!)
const route = useRoute()
const progress = useProgress()

const initialTopics = typeof route.query.topics === 'string' ? route.query.topics.split(',') : subject.value.topics.map((t) => t.id)
const selected = ref<string[]>(initialTopics)
const filter = ref<'all' | 'learning'>('all')
const deck = ref<Card[]>([])
const index = ref(0)
const flipped = ref(false)

const stateOf = (c: Card) => progress.cardState(subject.value.id, c.topicId, c.term.term)

function buildDeck(random = false) {
  const cards = subject.value.topics
    .filter((t) => selected.value.includes(t.id))
    .flatMap((t) => t.keyTerms.map((term) => ({ term, topicId: t.id, topicTitle: t.title })))
    .filter((c) => filter.value === 'all' || stateOf(c) !== 'known')
  deck.value = random ? shuffle(cards) : cards
  index.value = 0
  flipped.value = false
}

watch([selected, filter], () => buildDeck(), { immediate: true })

const card = computed(() => deck.value[index.value])
const knownCount = computed(() => deck.value.filter((c) => stateOf(c) === 'known').length)
const finished = computed(() => deck.value.length > 0 && index.value >= deck.value.length)

function go(delta: number) {
  const next = index.value + delta
  if (next < 0 || next > deck.value.length) return
  flipped.value = false
  index.value = next
}

function mark(state: CardState) {
  if (!card.value) return
  progress.setCard(subject.value.id, card.value.topicId, card.value.term.term, state)
  go(1)
}

function onKey(e: KeyboardEvent) {
  if (isTyping(e.target) || !card.value) return
  if (e.key === ' ') {
    e.preventDefault()
    flipped.value = !flipped.value
  } else if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
  else if (e.key === '1') mark('learning')
  else if (e.key === '2') mark('known')
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

function termCount(t: { keyTerms: unknown[] }) {
  return t.keyTerms.length
}
</script>

<template>
  <div class="page">
    <header class="page-header">
      <div>
        <div class="eyebrow">Memorize</div>
        <h1 class="page-title">Flashcards</h1>
        <p class="page-subtitle">Say the definition out loud, flip, and be honest. Cards you mark as known are skipped in “Still learning”.</p>
      </div>
    </header>

    <BaseCard class="controls">
      <TopicPicker v-model="selected" :topics="subject.topics" :count-of="termCount" />
      <div class="controls__row">
        <BaseSegmented
          v-model="filter"
          :options="[
            { value: 'all', label: 'All cards' },
            { value: 'learning', label: 'Still learning' },
          ]"
        />
        <BaseButton size="sm" variant="ghost" icon="shuffle" @click="buildDeck(true)">Shuffle</BaseButton>
      </div>
    </BaseCard>

    <div v-if="deck.length" class="study">
      <div class="study__progress">
        <span>{{ Math.min(index + 1, deck.length) }} / {{ deck.length }}</span>
        <BaseProgress :value="index" :max="deck.length" />
        <span class="study__known">{{ knownCount }} known</span>
      </div>

      <template v-if="card">
        <FlashCard v-model:flipped="flipped" :term="card.term" :topic-title="card.topicTitle" />

        <div class="study__actions">
          <BaseButton square variant="ghost" icon="chevron-left" aria-label="Previous" :disabled="index === 0" @click="go(-1)" />
          <BaseButton size="lg" variant="danger" icon="rotate" @click="mark('learning')">Still learning</BaseButton>
          <BaseButton size="lg" variant="primary" icon="check" @click="mark('known')">I know it</BaseButton>
          <BaseButton square variant="ghost" icon="chevron-right" aria-label="Next" @click="go(1)" />
        </div>
        <p class="study__hint kbd-hint">
          <BaseKbd>Space</BaseKbd> flip · <BaseKbd>1</BaseKbd> still learning · <BaseKbd>2</BaseKbd> know it · <BaseKbd>←</BaseKbd><BaseKbd>→</BaseKbd> navigate
        </p>
      </template>

      <BaseEmptyState v-else-if="finished" icon="trophy" title="Deck complete!" :description="`You know ${knownCount} of ${deck.length} cards in this deck.`">
        <BaseButton variant="primary" icon="rotate" @click="buildDeck(true)">Study again</BaseButton>
        <BaseButton v-if="filter === 'all'" variant="soft" @click="filter = 'learning'">Only still learning</BaseButton>
      </BaseEmptyState>
    </div>

    <BaseEmptyState
      v-else
      icon="cards"
      :title="filter === 'learning' ? 'Nothing left to learn here 🎉' : 'No cards selected'"
      :description="filter === 'learning' ? 'You marked every card in these lectures as known.' : 'Pick at least one lecture above.'"
    />
  </div>
</template>

<style scoped>
.controls {
  display: grid;
  gap: var(--space-4);
  margin-bottom: var(--space-8);
}
.controls__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.study {
  max-width: 720px;
  margin: 0 auto;
}
.study__progress {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
  font-size: var(--text-sm);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.study__known {
  color: var(--success);
}
.study__actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-6);
}
.study__hint {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: var(--space-4);
  font-size: var(--text-xs);
  color: var(--text-faint);
}
@media (max-width: 560px) {
  .controls {
    margin-bottom: var(--space-5);
  }
  .study__actions {
    gap: var(--space-2);
  }
  .study__actions > :not(.btn--square) {
    flex: 1;
    padding: 0 var(--space-3);
  }
  .study__actions .btn--square {
    display: none;
  }
}
</style>
