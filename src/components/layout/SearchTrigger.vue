<script setup lang="ts">
import { BaseIcon, BaseKbd } from '@/components/base'
import { useCommandPalette } from '@/composables/useCommandPalette'

const { show } = useCommandPalette()
</script>

<template>
  <button type="button" class="search-trigger" @click="show">
    <BaseIcon name="search" :size="16" />
    <span class="search-trigger__label">Search…</span>
    <span class="search-trigger__keys"><BaseKbd>Ctrl</BaseKbd><BaseKbd>K</BaseKbd></span>
  </button>
</template>

<style scoped>
.search-trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  height: 36px;
  width: 260px;
  padding: 0 var(--space-2) 0 var(--space-3);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-subtle);
  color: var(--text-muted);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: border-color var(--duration) var(--ease);
}
.search-trigger:hover {
  border-color: var(--border-strong);
}
.search-trigger__label {
  flex: 1;
  text-align: left;
}
.search-trigger__keys {
  display: inline-flex;
  gap: 3px;
}
@media (max-width: 720px) {
  .search-trigger {
    width: 36px;
    justify-content: center;
    padding: 0;
  }
  .search-trigger__label,
  .search-trigger__keys {
    display: none;
  }
}
</style>
