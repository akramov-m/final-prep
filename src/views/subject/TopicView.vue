<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { BaseBadge, BaseButton, BaseCard, BaseEmptyState, BaseIcon, BaseTabs, type TabItem } from '@/components/base'
import TopicQuiz from '@/components/quiz/TopicQuiz.vue'
import FrameworkCard from '@/components/study/FrameworkCard.vue'
import KeyTermList from '@/components/study/KeyTermList.vue'
import RichText from '@/components/study/RichText.vue'
import SectionBlock from '@/components/study/SectionBlock.vue'
import SlideViewer from '@/components/study/SlideViewer.vue'
import { useCurrentSubject } from '@/composables/useCurrentSubject'
import { usePreferences } from '@/composables/usePreferences'
import { useProgress } from '@/composables/useProgress'
import { slideForTopic } from '@/content/registry'
import { sectionAnchor } from '@/content/search'

const { subject: maybeSubject, topic } = useCurrentSubject()
const subject = computed(() => maybeSubject.value!)
const route = useRoute()
const router = useRouter()
const progress = useProgress()
const prefs = usePreferences()

const TABS = ['notes', 'frameworks', 'terms', 'quiz', 'slides'] as const
type Tab = (typeof TABS)[number]

const tab = computed<Tab>({
  get: () => {
    const q = route.query.tab
    return TABS.includes(q as Tab) ? (q as Tab) : 'notes'
  },
  set: (value) => router.replace({ query: value === 'notes' ? {} : { tab: value } }),
})

const tabs = computed<TabItem[]>(() => {
  const t = topic.value
  if (!t) return []
  return [
    { value: 'notes', label: 'Notes', icon: 'book', count: t.sections.length },
    { value: 'frameworks', label: 'Models & lists', icon: 'layers', count: t.frameworks.length },
    { value: 'terms', label: 'Key terms', icon: 'bookmark', count: t.keyTerms.length },
    { value: 'quiz', label: 'Quiz', icon: 'target', count: t.quiz.length },
    { value: 'slides', label: 'Slides', icon: 'slides' },
  ]
})

const slide = computed(() => (topic.value ? slideForTopic(subject.value, topic.value) : undefined))
const done = computed(() => (topic.value ? progress.isCompleted(subject.value.id, topic.value.id) : false))
const index = computed(() => subject.value.topics.findIndex((t) => t.id === topic.value?.id))
const prevTopic = computed(() => subject.value.topics[index.value - 1])
const nextTopic = computed(() => subject.value.topics[index.value + 1])
const number = computed(() => {
  const o = topic.value?.order ?? 0
  return Number.isInteger(o) ? String(o) : o.toFixed(1)
})

watch(
  topic,
  (t) => {
    if (t) progress.markVisited(subject.value.id, t.id)
  },
  { immediate: true },
)

function toggleDone() {
  if (topic.value) progress.setCompleted(subject.value.id, topic.value.id, !done.value)
}

function topicRoute(id: string) {
  return { name: 'topic', params: { subjectId: subject.value.id, topicId: id } }
}
</script>

<template>
  <div v-if="topic" class="page topic">
    <!-- Header -->
    <header class="topic__header">
      <div class="eyebrow">Lecture {{ number }}</div>
      <h1 class="page-title">{{ topic.title }}</h1>
      <p class="page-subtitle"><RichText :text="topic.summary" inline /></p>
      <div class="topic__meta">
        <BaseBadge v-if="topic.minutes" icon="clock">{{ topic.minutes }} min</BaseBadge>
        <BaseBadge icon="layers">{{ topic.frameworks.length }} models</BaseBadge>
        <BaseBadge icon="bookmark">{{ topic.keyTerms.length }} terms</BaseBadge>
        <BaseBadge icon="target">{{ topic.quiz.length }} questions</BaseBadge>
        <div class="topic__header-actions">
          <BaseButton :variant="done ? 'soft' : 'primary'" :icon="done ? 'check-circle' : 'check'" @click="toggleDone">
            {{ done ? 'Completed' : 'Mark as read' }}
          </BaseButton>
        </div>
      </div>
    </header>

    <BaseTabs v-model="tab" :items="tabs" class="topic__tabs no-print" />

    <!-- Notes -->
    <div v-if="tab === 'notes'" class="notes">
      <article class="notes__main">
        <BaseCard tone="accent" class="objectives">
          <h3><BaseIcon name="target" :size="17" /> After this lecture you should be able to</h3>
          <ul>
            <li v-for="(o, i) in topic.objectives" :key="i"><BaseIcon name="check" :size="15" /> <RichText :text="o" inline /></li>
          </ul>
        </BaseCard>

        <SectionBlock v-for="(s, i) in topic.sections" :key="i" :section="s" :index="i" :anchor="sectionAnchor(i)" />

        <BaseCard v-if="topic.examTips.length" class="tips">
          <h3><BaseIcon name="bulb" :size="18" /> Exam tips</h3>
          <ol>
            <li v-for="(tip, i) in topic.examTips" :key="i"><RichText :text="tip" inline /></li>
          </ol>
        </BaseCard>

        <div class="notes__finish">
          <BaseButton v-if="!done" variant="primary" icon="check" @click="toggleDone">I've read this lecture</BaseButton>
          <BaseButton variant="soft" icon="target" @click="tab = 'quiz'">Take the quiz</BaseButton>
        </div>
      </article>

      <aside class="toc no-print">
        <div class="toc__inner">
          <div class="toc__title">On this page</div>
          <a v-for="(s, i) in topic.sections" :key="i" :href="`#${sectionAnchor(i)}`" class="toc__link" @click.prevent="router.replace({ hash: `#${sectionAnchor(i)}` })">
            {{ s.heading }}
          </a>
          <label class="toc__toggle">
            <input v-model="prefs.showUzbek" type="checkbox" />
            Show Uzbek explanations
          </label>
        </div>
      </aside>
    </div>

    <!-- Frameworks -->
    <div v-else-if="tab === 'frameworks'">
      <div v-if="topic.frameworks.length" class="frameworks">
        <FrameworkCard v-for="(f, i) in topic.frameworks" :key="i" :framework="f" />
      </div>
      <BaseEmptyState v-else icon="layers" title="No models in this lecture" />
    </div>

    <!-- Terms -->
    <div v-else-if="tab === 'terms'">
      <div class="terms-head">
        <p class="muted">Every term you might be asked to define.</p>
        <BaseButton size="sm" variant="soft" icon="cards" :to="{ name: 'flashcards', params: { subjectId: subject.id }, query: { topics: topic.id } }">
          Study as flashcards
        </BaseButton>
      </div>
      <KeyTermList :terms="topic.keyTerms" />
    </div>

    <!-- Quiz -->
    <TopicQuiz v-else-if="tab === 'quiz'" :key="topic.id" :topic="topic" :subject-id="subject.id" />

    <!-- Slides -->
    <SlideViewer v-else-if="tab === 'slides'" :slide="slide" />

    <!-- Prev / next -->
    <nav class="pager no-print">
      <RouterLink v-if="prevTopic" :to="topicRoute(prevTopic.id)" class="pager__link">
        <span class="pager__dir"><BaseIcon name="arrow-left" :size="14" /> Previous</span>
        <span class="pager__title">{{ prevTopic.title }}</span>
      </RouterLink>
      <span v-else />
      <RouterLink v-if="nextTopic" :to="topicRoute(nextTopic.id)" class="pager__link pager__link--next">
        <span class="pager__dir">Next <BaseIcon name="arrow-right" :size="14" /></span>
        <span class="pager__title">{{ nextTopic.title }}</span>
      </RouterLink>
    </nav>
  </div>

  <div v-else class="page">
    <BaseEmptyState icon="alert" title="Lecture not found">
      <BaseButton variant="primary" :to="{ name: 'subject', params: { subjectId: subject.id } }">Back to overview</BaseButton>
    </BaseEmptyState>
  </div>
</template>

<style scoped>
.topic__header {
  margin-bottom: var(--space-6);
}
.topic__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-5);
}
.topic__header-actions {
  margin-left: auto;
}
.topic__tabs {
  margin-bottom: var(--space-8);
  position: sticky;
  top: var(--topbar-height);
  z-index: 10;
  background: var(--bg);
}

.notes {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: var(--space-10);
}
.notes__main {
  max-width: 760px;
}
.objectives {
  margin-bottom: var(--space-10);
}
.objectives h3,
.tips h3 {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-md);
  margin-bottom: var(--space-3);
}
.objectives ul {
  list-style: none;
  display: grid;
  gap: var(--space-2);
}
.objectives li {
  display: flex;
  gap: var(--space-2);
  font-size: var(--text-sm);
}
.objectives li :deep(svg) {
  color: var(--accent-strong);
  margin-top: 4px;
}
.tips {
  margin-top: var(--space-12);
  border-color: color-mix(in srgb, var(--warning) 40%, transparent);
  background: var(--warning-soft);
}
.tips h3 :deep(svg) {
  color: var(--warning);
}
.tips ol {
  padding-left: var(--space-5);
  display: grid;
  gap: var(--space-2);
  font-size: var(--text-sm);
}
.notes__finish {
  display: flex;
  gap: var(--space-3);
  margin-top: var(--space-8);
}

.toc__inner {
  position: sticky;
  top: calc(var(--topbar-height) + 72px);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.toc__title {
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: var(--space-2);
}
.toc__link {
  padding: 4px 0 4px var(--space-3);
  border-left: 2px solid var(--border);
  font-size: var(--text-sm);
  color: var(--text-muted);
  line-height: 1.4;
}
.toc__link:hover {
  color: var(--text-strong);
  border-color: var(--accent);
}
.toc__toggle {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-5);
  font-size: var(--text-xs);
  color: var(--text-muted);
  cursor: pointer;
}
.toc__toggle input {
  accent-color: var(--accent);
}

.frameworks {
  columns: 2 380px;
  column-gap: var(--space-4);
}
.frameworks > * {
  margin-bottom: var(--space-4);
}
.terms-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
  gap: var(--space-3);
}

.pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
  margin-top: var(--space-16);
}
.pager__link {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--space-4) var(--space-5);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--bg-elevated);
  transition: border-color var(--duration) var(--ease);
}
.pager__link:hover {
  border-color: var(--accent-border);
}
.pager__link--next {
  text-align: right;
  align-items: flex-end;
}
.pager__dir {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.pager__title {
  font-weight: 600;
  color: var(--text-strong);
}

@media (max-width: 1100px) {
  .notes {
    grid-template-columns: 1fr;
  }
  .toc {
    display: none;
  }
}
@media (max-width: 560px) {
  .topic__header {
    margin-bottom: var(--space-4);
  }
  .topic__meta {
    margin-top: var(--space-4);
  }
  .topic__header-actions {
    margin-left: 0;
    width: 100%;
    margin-top: var(--space-2);
  }
  .topic__header-actions > * {
    width: 100%;
  }
  .topic__tabs {
    margin-bottom: var(--space-5);
  }
  .objectives {
    margin-bottom: var(--space-8);
  }
  .notes__finish {
    flex-direction: column;
  }
  .terms-head {
    flex-direction: column;
    align-items: flex-start;
  }
  .frameworks {
    columns: 1;
  }
  .pager {
    grid-template-columns: 1fr;
  }
}
</style>
