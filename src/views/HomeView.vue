<script setup lang="ts">
import { computed } from 'vue'
import { BaseEmptyState, BaseIcon } from '@/components/base'
import AppLogo from '@/components/layout/AppLogo.vue'
import SearchTrigger from '@/components/layout/SearchTrigger.vue'
import ThemeToggle from '@/components/layout/ThemeToggle.vue'
import SubjectCard from '@/components/subject/SubjectCard.vue'
import { subjects } from '@/content/registry'

const totals = computed(() => ({
  subjects: subjects.length,
  lectures: subjects.reduce((n, s) => n + s.topics.length, 0),
  questions: subjects.reduce((n, s) => n + s.topics.reduce((m, t) => m + t.quiz.length, 0), 0),
}))

const features = [
  { icon: 'book', title: 'Structured notes', text: 'Every lecture distilled into clear sections, with simple Uzbek explanations.' },
  { icon: 'layers', title: 'Models to memorize', text: 'All lists, frameworks and classifications in one place, with memory hooks.' },
  { icon: 'cards', title: 'Flashcards', text: 'Flip through every key term and track what you already know.' },
  { icon: 'target', title: 'Exam simulation', text: 'Timed practice exams, instant feedback, and a mistakes review.' },
]
</script>

<template>
  <div class="home">
    <header class="home__nav">
      <AppLogo />
      <div class="home__nav-actions">
        <SearchTrigger />
        <ThemeToggle />
      </div>
    </header>

    <section class="hero">
      <div class="hero__badge"><BaseIcon name="sparkles" :size="14" /> Final exam preparation</div>
      <h1 class="hero__title">Choose a subject.<br /><span>Walk into the exam ready.</span></h1>
      <p class="hero__subtitle">
        Lecture slides turned into focused study notes, key terms, models to memorize and practice questions — all in
        one place, saved right in your browser.
      </p>
      <div class="hero__stats">
        <div><strong>{{ totals.subjects }}</strong> subjects</div>
        <div><strong>{{ totals.lectures }}</strong> lectures</div>
        <div><strong>{{ totals.questions }}</strong> practice questions</div>
      </div>
    </section>

    <section class="subjects">
      <div class="subjects__header">
        <h2>Your subjects</h2>
        <span class="muted">{{ subjects.length }} available</span>
      </div>

      <div v-if="subjects.length" class="subjects__grid">
        <SubjectCard v-for="subject in subjects" :key="subject.id" :subject="subject" />
      </div>
      <BaseEmptyState
        v-else
        title="No subjects yet"
        description="Create a folder named <subject>-slides inside /public and drop your lecture slides there."
      />
    </section>

    <section class="features">
      <div v-for="f in features" :key="f.title" class="feature">
        <div class="feature__icon"><BaseIcon :name="f.icon" :size="18" /></div>
        <h3>{{ f.title }}</h3>
        <p>{{ f.text }}</p>
      </div>
    </section>

    <footer class="home__footer">
      Add a new subject by placing a <code>&lt;name&gt;-slides</code> folder in <code>public/</code>. Progress is stored locally on
      this device.
    </footer>
  </div>
</template>

<style scoped>
.home {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 var(--space-6) var(--space-12);
}
.home__nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}
.home__nav-actions {
  display: flex;
  gap: var(--space-2);
}

.hero {
  position: relative;
  text-align: center;
  padding: var(--space-16) 0 var(--space-12);
}
.hero::before {
  content: '';
  position: absolute;
  inset: 0 10% auto;
  height: 320px;
  z-index: -1;
  background:
    radial-gradient(closest-side at 35% 50%, rgb(99 102 241 / 0.18), transparent),
    radial-gradient(closest-side at 65% 40%, rgb(168 85 247 / 0.14), transparent);
  filter: blur(20px);
}
.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 6px 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  background: var(--bg-elevated);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text);
  box-shadow: var(--shadow-sm);
}
.hero__badge :deep(svg) {
  color: #a855f7;
}
.hero__title {
  margin-top: var(--space-6);
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.08;
}
.hero__title span {
  background: linear-gradient(90deg, #6366f1, #a855f7 60%, #ec4899);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero__subtitle {
  max-width: 620px;
  margin: var(--space-5) auto 0;
  font-size: var(--text-lg);
  color: var(--text-muted);
}
.hero__stats {
  display: inline-flex;
  gap: var(--space-8);
  margin-top: var(--space-8);
  color: var(--text-muted);
  font-size: var(--text-sm);
}
.hero__stats strong {
  display: block;
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  color: var(--text-strong);
}

.subjects__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--space-5);
}
.subjects__header h2 {
  font-size: var(--text-xl);
}
.subjects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
  gap: var(--space-5);
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-6);
  margin-top: var(--space-16);
  padding-top: var(--space-10);
  border-top: 1px solid var(--border);
}
.feature__icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  color: #6366f1;
  margin-bottom: var(--space-3);
}
.feature h3 {
  font-size: var(--text-md);
}
.feature p {
  margin-top: var(--space-1);
  font-size: var(--text-sm);
  color: var(--text-muted);
}
.home__footer {
  margin-top: var(--space-12);
  text-align: center;
  font-size: var(--text-xs);
  color: var(--text-faint);
}
.home__footer code {
  font-family: var(--font-mono);
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--bg-muted);
  color: var(--text-muted);
}

@media (max-width: 720px) {
  .home {
    padding: 0 var(--space-4) var(--space-10);
  }
  .hero {
    padding: var(--space-10) 0 var(--space-8);
  }
  .hero__stats {
    gap: var(--space-5);
  }
  .hero__subtitle {
    font-size: var(--text-md);
  }
  .features {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-5) var(--space-4);
    margin-top: var(--space-10);
  }
  .home__nav {
    height: 64px;
  }
}
</style>
