<script setup lang="ts">
import { BaseIcon } from '@/components/base'
import type { Framework } from '@/types/content'
import RichText from './RichText.vue'

withDefaults(defineProps<{ framework: Framework; compact?: boolean }>(), { compact: false })
</script>

<template>
  <article class="framework" :class="{ 'framework--compact': compact }">
    <header class="framework__header">
      <div class="framework__icon"><BaseIcon name="layers" :size="16" /></div>
      <div>
        <h3 class="framework__title">{{ framework.title }}</h3>
        <p v-if="framework.description && !compact" class="framework__desc">{{ framework.description }}</p>
      </div>
      <span class="framework__count">{{ framework.items.length }}</span>
    </header>

    <ol class="framework__items">
      <li v-for="(item, i) in framework.items" :key="i" class="framework__item">
        <span class="framework__index">{{ i + 1 }}</span>
        <div>
          <div class="framework__label"><RichText :text="item.label" inline /></div>
          <div v-if="item.detail" class="framework__detail"><RichText :text="item.detail" inline /></div>
        </div>
      </li>
    </ol>

    <div v-if="framework.mnemonic" class="framework__mnemonic">
      <BaseIcon name="brain" :size="15" />
      <span><strong>Memory hook:</strong> {{ framework.mnemonic }}</span>
    </div>
  </article>
</template>

<style scoped>
.framework {
  padding: var(--space-5);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--bg-elevated);
  break-inside: avoid;
}
.framework__header {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}
.framework__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background: var(--accent-soft);
  color: var(--accent-strong);
}
.framework__title {
  font-size: var(--text-md);
  line-height: 1.35;
  padding-top: 5px;
}
.framework__desc {
  margin-top: 2px;
  font-size: var(--text-sm);
  color: var(--text-muted);
}
.framework__count {
  margin-left: auto;
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--text-faint);
  padding-top: 7px;
}
.framework__items {
  list-style: none;
  display: grid;
  gap: var(--space-1);
}
.framework__item {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-2);
  border-radius: var(--radius-sm);
}
.framework__item:hover {
  background: var(--bg-subtle);
}
.framework__index {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1.5px solid var(--accent-border);
  font-size: 0.6875rem;
  font-weight: 700;
  color: var(--accent-strong);
}
.framework__label {
  font-weight: 600;
  color: var(--text-strong);
  font-size: var(--text-sm);
  line-height: 1.5;
}
.framework__detail {
  font-size: var(--text-sm);
  color: var(--text-muted);
  line-height: 1.5;
}
.framework__mnemonic {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  margin-top: var(--space-4);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  background: var(--warning-soft);
  color: var(--text);
  font-size: var(--text-sm);
}
.framework__mnemonic :deep(svg) {
  color: var(--warning);
  margin-top: 2px;
}

.framework--compact {
  padding: var(--space-4);
}
.framework--compact .framework__item {
  padding: 3px var(--space-2);
}
</style>
