<script setup lang="ts">
import RichText from '@/components/study/RichText.vue'
import type { KeyTerm } from '@/types/content'

defineProps<{ term: KeyTerm; topicTitle?: string }>()
const flipped = defineModel<boolean>('flipped', { default: false })
</script>

<template>
  <button type="button" class="flashcard" :class="{ 'flashcard--flipped': flipped }" @click="flipped = !flipped">
    <div class="flashcard__inner">
      <div class="flashcard__face flashcard__front">
        <span class="flashcard__tag">Term</span>
        <div class="flashcard__term">{{ term.term }}</div>
        <span class="flashcard__hint flashcard__hint--pointer">Click or press Space to reveal</span>
        <span class="flashcard__hint flashcard__hint--touch">Tap to reveal</span>
        <span v-if="topicTitle" class="flashcard__topic">{{ topicTitle }}</span>
      </div>
      <div class="flashcard__face flashcard__back">
        <span class="flashcard__tag">Definition</span>
        <div class="flashcard__def"><RichText :text="term.definition" /></div>
        <div v-if="term.example" class="flashcard__example"><strong>e.g.</strong> <RichText :text="term.example" inline /></div>
      </div>
    </div>
  </button>
</template>

<style scoped>
.flashcard {
  display: block;
  width: 100%;
  height: 340px;
  padding: 0;
  border: 0;
  background: none;
  perspective: 1400px;
  cursor: pointer;
  text-align: center;
}
.flashcard__inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 520ms var(--ease);
}
.flashcard--flipped .flashcard__inner {
  transform: rotateY(180deg);
}
.flashcard__face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  padding: var(--space-8);
  border-radius: var(--radius-xl);
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  box-shadow: var(--shadow-md);
  backface-visibility: hidden;
  overflow: auto;
}
.flashcard__front {
  background:
    radial-gradient(circle at 20% 0%, var(--accent-soft), transparent 60%),
    var(--bg-elevated);
}
.flashcard__back {
  transform: rotateY(180deg);
  border-color: var(--accent-border);
}
.flashcard__tag {
  position: absolute;
  top: var(--space-4);
  left: var(--space-5);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent-strong);
}
.flashcard__term {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  font-weight: 800;
  color: var(--text-strong);
  letter-spacing: -0.02em;
  line-height: 1.2;
}
.flashcard__hint {
  font-size: var(--text-xs);
  color: var(--text-faint);
}
.flashcard__topic {
  position: absolute;
  bottom: var(--space-4);
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.flashcard__def {
  font-size: var(--text-lg);
  line-height: 1.6;
  color: var(--text-strong);
  max-width: 54ch;
}
.flashcard__example {
  font-size: var(--text-sm);
  color: var(--text-muted);
  max-width: 54ch;
}
.flashcard__example strong {
  color: var(--accent-strong);
}
@media (max-width: 560px) {
  .flashcard {
    height: 300px;
  }
  .flashcard__face {
    padding: var(--space-10) var(--space-5) var(--space-8);
  }
  .flashcard__def {
    font-size: var(--text-md);
  }
}
.flashcard__hint--touch {
  display: none;
}
@media (hover: none) {
  .flashcard__hint--pointer {
    display: none;
  }
  .flashcard__hint--touch {
    display: inline;
  }
}
</style>
