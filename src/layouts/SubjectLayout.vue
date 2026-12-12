<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { BaseButton } from '@/components/base'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import MobileTabBar from '@/components/layout/MobileTabBar.vue'
import SearchTrigger from '@/components/layout/SearchTrigger.vue'
import ThemeToggle from '@/components/layout/ThemeToggle.vue'
import { useCurrentSubject } from '@/composables/useCurrentSubject'

const { subject, topic } = useCurrentSubject()
const route = useRoute()
const drawerOpen = ref(false)

const PAGE_LABELS: Record<string, string> = {
  subject: 'Overview',
  practice: 'Practice exam',
  flashcards: 'Flashcards',
  cheatsheet: 'Cheat sheet',
  slides: 'Slides',
}

const crumb = computed(() => (route.name === 'topic' ? topic.value?.title : PAGE_LABELS[String(route.name)]))
const accentStyle = computed(() => ({ '--accent': subject.value?.color }))

watch(() => route.fullPath, () => (drawerOpen.value = false))
</script>

<template>
  <div v-if="subject" class="shell" :style="accentStyle">
    <div class="shell__sidebar" :class="{ 'shell__sidebar--open': drawerOpen }">
      <AppSidebar :subject="subject" @navigate="drawerOpen = false" />
    </div>
    <div v-if="drawerOpen" class="shell__scrim" @click="drawerOpen = false" />

    <div class="shell__main">
      <header class="topbar no-print">
        <BaseButton class="topbar__menu" variant="ghost" square icon="menu" aria-label="Open menu" @click="drawerOpen = true" />
        <div class="topbar__crumbs">
          <span class="topbar__subject" :class="{ 'topbar__subject--hide': crumb }">{{ subject.shortTitle ?? subject.title }}</span>
          <template v-if="crumb">
            <span class="topbar__sep" :class="{ 'topbar__subject--hide': crumb }">/</span>
            <span class="topbar__page">{{ crumb }}</span>
          </template>
        </div>
        <div class="topbar__actions">
          <SearchTrigger />
          <ThemeToggle />
        </div>
      </header>

      <main class="shell__content">
        <RouterView v-slot="{ Component }">
          <Transition name="fade" mode="out-in">
            <component :is="Component" :key="route.path" />
          </Transition>
        </RouterView>
      </main>
    </div>

    <MobileTabBar :subject="subject" />
  </div>
</template>

<style scoped>
.shell {
  display: grid;
  grid-template-columns: var(--sidebar-width) 1fr;
  min-height: 100vh;
}
.shell__sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
}
.shell__main {
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: var(--topbar-height);
  padding: 0 var(--space-6);
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}
.topbar__menu {
  display: none;
}
.topbar__crumbs {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
  font-size: var(--text-sm);
}
.topbar__subject {
  color: var(--text-muted);
  font-weight: 500;
  white-space: nowrap;
}
.topbar__sep {
  color: var(--text-faint);
}
.topbar__page {
  color: var(--text-strong);
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.topbar__actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.shell__content {
  flex: 1;
}
.shell__scrim {
  display: none;
}

@media (max-width: 960px) {
  .shell {
    grid-template-columns: 1fr;
  }
  .shell__sidebar {
    position: fixed;
    z-index: 60;
    left: 0;
    top: 0;
    width: min(300px, 86vw);
    transform: translateX(-100%);
    transition: transform 240ms var(--ease);
    box-shadow: var(--shadow-lg);
  }
  .shell__sidebar--open {
    transform: none;
  }
  .shell__scrim {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 50;
    background: rgb(0 0 0 / 0.4);
  }
  .topbar {
    padding: 0 var(--space-2) 0 var(--space-1);
    gap: var(--space-1);
  }
  .topbar__menu {
    display: inline-flex;
  }
  .topbar__actions {
    gap: 2px;
  }
  .shell__content {
    padding-bottom: calc(var(--tabbar-height) + env(safe-area-inset-bottom));
  }
}

@media (max-width: 560px) {
  .topbar__subject--hide {
    display: none;
  }
  .topbar__page {
    font-size: var(--text-md);
  }
}

@media print {
  .shell {
    display: block;
  }
  .shell__sidebar {
    display: none;
  }
}
</style>
