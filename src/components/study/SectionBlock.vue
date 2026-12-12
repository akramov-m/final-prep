<script setup lang="ts">
import { BaseIcon } from '@/components/base'
import { usePreferences } from '@/composables/usePreferences'
import type { Section } from '@/types/content'
import CalloutBox from './CalloutBox.vue'
import RichText from './RichText.vue'

defineProps<{ section: Section; index: number; anchor: string }>()
const prefs = usePreferences()
</script>

<template>
  <section :id="anchor" class="section">
    <h2 class="section__heading">
      <span class="section__num">{{ String(index + 1).padStart(2, '0') }}</span>
      {{ section.heading }}
    </h2>

    <RichText :text="section.body" class="section__body" />

    <ul v-if="section.points?.length" class="section__points">
      <li v-for="(point, i) in section.points" :key="i">
        <span class="section__bullet" />
        <RichText :text="point" inline />
      </li>
    </ul>

    <div v-if="section.callouts?.length" class="section__callouts">
      <CalloutBox v-for="(c, i) in section.callouts" :key="i" :callout="c" />
    </div>

    <div v-if="section.uz && prefs.showUzbek" class="section__uz">
      <span class="section__uz-tag"><BaseIcon name="language" :size="13" /> UZ</span>
      <RichText :text="section.uz" />
    </div>
  </section>
</template>

<style scoped>
.section {
  scroll-margin-top: calc(var(--topbar-height) + var(--space-4));
}
.section + .section {
  margin-top: var(--space-10);
  padding-top: var(--space-10);
  border-top: 1px solid var(--border);
}
.section__heading {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  font-size: var(--text-xl);
  margin-bottom: var(--space-4);
}
.section__num {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--accent-strong);
}
.section__body {
  color: var(--text);
  line-height: 1.75;
}
.section__points {
  list-style: none;
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-4);
}
.section__points li {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  background: var(--bg-subtle);
  font-size: var(--text-sm);
  line-height: 1.6;
}
.section__bullet {
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  margin-top: 8px;
  border-radius: 50%;
  background: var(--accent);
}
.section__callouts {
  display: grid;
  gap: var(--space-3);
  margin-top: var(--space-4);
}
.section__uz {
  margin-top: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  color: var(--text-muted);
}
.section__uz-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--text-faint);
  margin-bottom: 2px;
}
@media (max-width: 560px) {
  .section + .section {
    margin-top: var(--space-8);
    padding-top: var(--space-8);
  }
  .section__heading {
    font-size: var(--text-lg);
  }
  .section__body {
    line-height: 1.7;
  }
  .section__points li {
    padding: var(--space-3);
  }
}
</style>
