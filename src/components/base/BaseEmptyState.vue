<script setup lang="ts">
import BaseIcon from './BaseIcon.vue'

withDefaults(defineProps<{ icon?: string; title: string; description?: string }>(), { icon: 'folder' })
</script>

<template>
  <div class="empty">
    <div class="empty__icon"><BaseIcon :name="icon" :size="24" /></div>
    <h3 class="empty__title">{{ title }}</h3>
    <p v-if="description" class="empty__desc">{{ description }}</p>
    <div v-if="$slots.default" class="empty__actions"><slot /></div>
  </div>
</template>

<style scoped>
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: var(--space-12) var(--space-6);
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-lg);
}
.empty__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: var(--radius-lg);
  background: var(--accent-soft);
  color: var(--accent-strong);
  margin-bottom: var(--space-4);
}
.empty__title {
  font-size: var(--text-lg);
}
.empty__desc {
  margin-top: var(--space-2);
  color: var(--text-muted);
  max-width: 46ch;
}
.empty__actions {
  margin-top: var(--space-5);
  display: flex;
  gap: var(--space-2);
}
</style>
