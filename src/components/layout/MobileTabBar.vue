<script setup lang="ts">
import { toRef } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { BaseIcon } from '@/components/base'
import { useSubjectNav } from '@/composables/useSubjectNav'
import type { Subject } from '@/types/subject'

/** Bottom navigation for phones and tablets (hidden on desktop). */
const props = defineProps<{ subject: Subject }>()
const route = useRoute()
const items = useSubjectNav(toRef(props, 'subject'))
</script>

<template>
  <nav class="tabbar no-print" aria-label="Sections">
    <RouterLink
      v-for="item in items"
      :key="item.name"
      :to="{ name: item.name, params: { subjectId: subject.id } }"
      class="tabbar__item"
      :class="{ 'tabbar__item--active': route.name === item.name }"
    >
      <span class="tabbar__icon"><BaseIcon :name="item.icon" :size="20" /></span>
      <span class="tabbar__label">{{ item.short }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.tabbar {
  display: none;
}

@media (max-width: 960px) {
  .tabbar {
    position: fixed;
    z-index: 40;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    justify-content: center;
    height: calc(var(--tabbar-height) + env(safe-area-inset-bottom));
    padding: 0 var(--space-2) env(safe-area-inset-bottom);
    background: color-mix(in srgb, var(--bg-elevated) 88%, transparent);
    backdrop-filter: blur(14px) saturate(1.4);
    border-top: 1px solid var(--border);
  }
  .tabbar__item {
    flex: 1;
    max-width: 96px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    color: var(--text-muted);
    -webkit-tap-highlight-color: transparent;
  }
  .tabbar__icon {
    display: grid;
    place-items: center;
    width: 48px;
    height: 28px;
    border-radius: var(--radius-full);
    transition: background-color var(--duration) var(--ease), color var(--duration) var(--ease);
  }
  .tabbar__label {
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.01em;
  }
  .tabbar__item--active {
    color: var(--accent-strong);
  }
  .tabbar__item--active .tabbar__icon {
    background: var(--accent-soft);
  }
}
</style>
