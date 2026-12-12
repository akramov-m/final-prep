<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { BaseButton, BaseCard, BaseEmptyState, BaseIcon, BaseRing, BaseStat } from '@/components/base'
import ExamFormatCard from '@/components/quiz/ExamFormatCard.vue'
import TopicCard from '@/components/study/TopicCard.vue'
import { useCurrentSubject } from '@/composables/useCurrentSubject'
import { useProgress } from '@/composables/useProgress'
import { daysUntil } from '@/utils/array'

const { subject: maybeSubject } = useCurrentSubject()
const subject = computed(() => maybeSubject.value!)
const progress = useProgress()
const router = useRouter()

function openPractice(partIds?: string[]) {
  router.push({ name: 'practice', params: { subjectId: subject.value.id }, query: partIds ? {} : { start: 'final' } })
}

const mastery = computed(() => progress.subjectMastery(subject.value))
const lastTopic = computed(() => progress.lastVisited(subject.value))
const nextTopic = computed(
  () => subject.value.topics.find((t) => !progress.isCompleted(subject.value.id, t.id)) ?? subject.value.topics[0],
)
const continueTopic = computed(() => lastTopic.value ?? nextTopic.value)

const stats = computed(() => {
  const s = subject.value
  const terms = s.topics.flatMap((t) => t.keyTerms.map((k) => ({ t, k })))
  const known = terms.filter(({ t, k }) => progress.cardState(s.id, t.id, k.term) === 'known').length
  const quizzes = s.topics.map((t) => progress.quizRecord(s.id, t.id)).filter(Boolean)
  const avg = quizzes.length ? Math.round(quizzes.reduce((n, q) => n + q!.best, 0) / quizzes.length) : 0
  return {
    completed: progress.completedCount(s),
    known,
    terms: terms.length,
    avgQuiz: avg,
    mistakes: progress.mistakeIds(s.id).size,
  }
})

const examDate = computed({
  get: () => progress.examDate(subject.value.id) ?? '',
  set: (v: string) => progress.setExamDate(subject.value.id, v || undefined),
})
const daysLeft = computed(() => (examDate.value ? daysUntil(examDate.value) : undefined))

const actions = computed(() => [
  { name: 'practice', icon: 'target', title: 'Practice exam', text: 'Mixed questions from any lectures, timed or untimed.' },
  { name: 'flashcards', icon: 'cards', title: 'Flashcards', text: `${stats.value.terms} key terms to memorize.` },
  { name: 'cheatsheet', icon: 'zap', title: 'Cheat sheet', text: 'Every model and list on one printable page.' },
  { name: 'slides', icon: 'slides', title: 'Original slides', text: `${subject.value.slides.length} files from the lectures.` },
])

function resetProgress() {
  if (confirm(`Reset all progress for ${subject.value.title}? This cannot be undone.`)) progress.resetSubject(subject.value.id)
}
</script>

<template>
  <div class="page">
    <!-- Hero -->
    <section class="hero">
      <div class="hero__main">
        <div class="eyebrow">{{ subject.shortTitle ?? 'Subject' }}</div>
        <h1 class="page-title">{{ subject.title }}</h1>
        <p class="page-subtitle">{{ subject.description }}</p>
        <div v-if="subject.instructor || subject.source" class="hero__meta">
          <span v-if="subject.instructor"><BaseIcon name="mic" :size="14" /> {{ subject.instructor }}</span>
          <span v-if="subject.source"><BaseIcon name="book" :size="14" /> {{ subject.source }}</span>
        </div>
        <div v-if="continueTopic" class="hero__actions">
          <BaseButton variant="primary" size="lg" icon-right="arrow-right" :to="{ name: 'topic', params: { subjectId: subject.id, topicId: continueTopic.id } }">
            {{ lastTopic ? 'Continue' : 'Start' }}: {{ continueTopic.title }}
          </BaseButton>
          <BaseButton size="lg" icon="target" :to="{ name: 'practice', params: { subjectId: subject.id } }">Practice exam</BaseButton>
        </div>
      </div>

      <BaseCard v-if="subject.hasContent" tone="accent" padding="lg" class="readiness">
        <BaseRing :value="mastery" :size="112" :thickness="10">
          <div class="readiness__value">
            <strong>{{ mastery }}%</strong>
            <span>ready</span>
          </div>
        </BaseRing>
        <div class="readiness__exam">
          <label class="readiness__label" for="exam-date"><BaseIcon name="calendar" :size="14" /> Exam date</label>
          <input id="exam-date" v-model="examDate" type="date" class="readiness__date" />
          <div v-if="daysLeft !== undefined" class="readiness__days">
            <template v-if="daysLeft > 0"><strong>{{ daysLeft }}</strong> day{{ daysLeft === 1 ? '' : 's' }} left</template>
            <template v-else-if="daysLeft === 0"><strong>Today!</strong> Good luck 🍀</template>
            <template v-else>Exam has passed</template>
          </div>
        </div>
      </BaseCard>
    </section>

    <template v-if="subject.hasContent">
      <ExamFormatCard v-if="subject.exam" :subject="subject" compact class="exam-card" @start="openPractice">
        <template #actions>
          <BaseButton variant="primary" icon="play" @click="openPractice()">Simulate the final</BaseButton>
          <BaseButton variant="secondary" icon="target" :to="{ name: 'practice', params: { subjectId: subject.id } }">Practice by part</BaseButton>
        </template>
      </ExamFormatCard>

      <!-- Stats -->
      <BaseCard class="stats">
        <BaseStat icon="check-circle" :value="`${stats.completed}/${subject.topics.length}`" label="Lectures read" />
        <BaseStat icon="cards" :value="`${stats.known}/${stats.terms}`" label="Terms known" />
        <BaseStat icon="trophy" :value="`${stats.avgQuiz}%`" label="Avg. best quiz" />
        <BaseStat icon="alert" :value="stats.mistakes" label="Mistakes to review" />
      </BaseCard>

      <!-- Quick actions -->
      <section class="actions">
        <BaseCard v-for="a in actions" :key="a.name" :to="{ name: a.name, params: { subjectId: subject.id } }" class="action">
          <div class="action__icon"><BaseIcon :name="a.icon" :size="20" /></div>
          <div>
            <h3>{{ a.title }}</h3>
            <p class="muted">{{ a.text }}</p>
          </div>
        </BaseCard>
      </section>

      <!-- Lectures -->
      <section>
        <div class="section-head">
          <h2>Lectures</h2>
          <BaseButton size="sm" variant="ghost" icon="trash" @click="resetProgress">Reset progress</BaseButton>
        </div>
        <div class="topics">
          <TopicCard v-for="t in subject.topics" :key="t.id" :topic="t" :subject-id="subject.id" />
        </div>
      </section>
    </template>

    <BaseEmptyState
      v-else
      icon="book"
      title="Study notes are not ready yet"
      :description="`The slides for this subject are available. Add topic files to src/content/subjects/${subject.id}/topics/ to unlock notes, quizzes and flashcards.`"
    >
      <BaseButton variant="primary" icon="slides" :to="{ name: 'slides', params: { subjectId: subject.id } }">Open slides</BaseButton>
    </BaseEmptyState>
  </div>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--space-8);
  align-items: center;
  margin-bottom: var(--space-8);
}
.hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-5);
  margin-top: var(--space-4);
  font-size: var(--text-sm);
  color: var(--text-muted);
}
.hero__meta span {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}
.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-6);
}
.readiness {
  display: flex;
  align-items: center;
  gap: var(--space-6);
}
.readiness__value {
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.1;
}
.readiness__value strong {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
}
.readiness__value span {
  font-size: var(--text-xs);
  color: var(--text-muted);
  font-weight: 500;
}
.readiness__exam {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.readiness__label {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-muted);
}
.readiness__date {
  height: 36px;
  padding: 0 var(--space-3);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  color: var(--text-strong);
  font: inherit;
  font-size: var(--text-sm);
}
.readiness__days {
  font-size: var(--text-sm);
}
.readiness__days strong {
  font-size: var(--text-lg);
  color: var(--accent-strong);
}
.exam-card {
  margin-bottom: var(--space-6);
}
.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}
.actions {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-12);
}
.action {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.action__icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background: var(--accent-soft);
  color: var(--accent-strong);
}
.action h3 {
  font-size: var(--text-md);
}
.action p {
  font-size: var(--text-sm);
  margin-top: 2px;
}
.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}
.section-head h2 {
  font-size: var(--text-xl);
}
.topics {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
  gap: var(--space-4);
}
@media (max-width: 1100px) {
  .hero {
    grid-template-columns: 1fr;
  }
  .actions,
  .stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 560px) {
  .hero {
    gap: var(--space-5);
    margin-bottom: var(--space-5);
  }
  .hero__meta {
    flex-direction: column;
    gap: var(--space-2);
  }
  .hero__actions {
    flex-direction: column;
  }
  .hero__actions > * {
    width: 100%;
    white-space: normal;
    height: auto;
    min-height: 46px;
    padding-top: var(--space-2);
    padding-bottom: var(--space-2);
  }
  .readiness {
    gap: var(--space-5);
  }
  .readiness :deep(.ring) {
    width: 84px !important;
    height: 84px !important;
  }
  .readiness :deep(.ring svg) {
    width: 84px;
    height: 84px;
  }
  .readiness__value strong {
    font-size: var(--text-xl);
  }
  .stats {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-4) var(--space-3);
    margin-bottom: var(--space-4);
  }
  .stats :deep(.stat__icon) {
    width: 34px;
    height: 34px;
  }
  .stats :deep(.stat__value) {
    font-size: var(--text-lg);
  }
  .actions {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-3);
    margin-bottom: var(--space-8);
  }
  .action {
    gap: var(--space-2);
  }
  .action p {
    display: none;
  }
  .action__icon {
    width: 36px;
    height: 36px;
  }
}
</style>
