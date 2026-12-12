<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaseButton, BaseSegmented } from '@/components/base'
import FrameworkCard from '@/components/study/FrameworkCard.vue'
import RichText from '@/components/study/RichText.vue'
import { useCurrentSubject } from '@/composables/useCurrentSubject'

const { subject: maybeSubject } = useCurrentSubject()
const subject = computed(() => maybeSubject.value!)
const print = () => window.print()
const view = ref<'models' | 'terms' | 'tips'>('models')

function num(order: number) {
  return Number.isInteger(order) ? String(order) : order.toFixed(1)
}
</script>

<template>
  <div class="page cheatsheet">
    <header class="page-header">
      <div>
        <div class="eyebrow">Revise fast</div>
        <h1 class="page-title">Cheat sheet</h1>
        <p class="page-subtitle">Everything worth memorizing, lecture by lecture. Perfect for the night before the exam — or print it.</p>
      </div>
      <div class="cheatsheet__actions no-print">
        <BaseSegmented
          v-model="view"
          :options="[
            { value: 'models', label: 'Models & lists' },
            { value: 'terms', label: 'Key terms' },
            { value: 'tips', label: 'Exam tips' },
          ]"
        />
        <BaseButton icon="printer" @click="print">Print</BaseButton>
      </div>
    </header>

    <section v-for="t in subject.topics" :key="t.id" class="block">
      <h2 class="block__title">
        <span class="block__num">{{ num(t.order) }}</span>
        <RouterLink :to="{ name: 'topic', params: { subjectId: subject.id, topicId: t.id } }">{{ t.title }}</RouterLink>
      </h2>

      <div v-if="view === 'models'" class="block__models">
        <FrameworkCard v-for="(f, i) in t.frameworks" :key="i" :framework="f" compact />
      </div>

      <dl v-else-if="view === 'terms'" class="block__terms">
        <div v-for="k in t.keyTerms" :key="k.term" class="block__term">
          <dt>{{ k.term }}</dt>
          <dd><RichText :text="k.definition" inline /></dd>
        </div>
      </dl>

      <ul v-else class="block__tips">
        <li v-for="(tip, i) in t.examTips" :key="i"><RichText :text="tip" inline /></li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.cheatsheet__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  align-items: center;
}
.block {
  margin-bottom: var(--space-10);
  break-inside: avoid-page;
}
.block__title {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: var(--text-lg);
  padding-bottom: var(--space-3);
  margin-bottom: var(--space-4);
  border-bottom: 1px solid var(--border);
}
.block__title a:hover {
  color: var(--accent-strong);
}
.block__num {
  display: grid;
  place-items: center;
  min-width: 30px;
  height: 26px;
  padding: 0 6px;
  border-radius: 7px;
  background: var(--accent);
  color: var(--on-accent);
  font-size: var(--text-xs);
}
.block__models {
  columns: 3 300px;
  column-gap: var(--space-3);
}
.block__models > * {
  margin-bottom: var(--space-3);
}
.block__terms {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr));
  gap: 0 var(--space-6);
}
.block__term {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: var(--space-3);
  padding: var(--space-2) 0;
  border-bottom: 1px dashed var(--border);
  font-size: var(--text-sm);
}
.block__term dt {
  font-weight: 700;
  color: var(--text-strong);
}
.block__term dd {
  margin: 0;
  color: var(--text);
}
.block__tips {
  display: grid;
  gap: var(--space-2);
  padding-left: var(--space-5);
  font-size: var(--text-sm);
}
@media print {
  .block__models {
    columns: 2;
  }
}
@media (max-width: 560px) {
  .block__term {
    grid-template-columns: 1fr;
    gap: 2px;
  }
  .block__title {
    font-size: var(--text-md);
  }
}
</style>
