<script setup lang="ts">
import { BaseButton, BaseEmptyState } from '@/components/base'
import type { SlideFile } from '@/types/subject'
import { formatBytes } from '@/utils/array'

withDefaults(defineProps<{ slide?: SlideFile; height?: string }>(), { height: '78vh' })
</script>

<template>
  <div v-if="slide" class="viewer">
    <div class="viewer__bar">
      <div class="viewer__name">
        <strong>{{ slide.label }}</strong>
        <span class="muted">{{ slide.ext.toUpperCase() }} · {{ formatBytes(slide.size) }}</span>
      </div>
      <div class="viewer__actions">
        <BaseButton size="sm" variant="ghost" icon="external" :href="slide.url">Open</BaseButton>
        <BaseButton size="sm" variant="ghost" icon="download" :href="slide.url">Download</BaseButton>
      </div>
    </div>

    <iframe v-if="slide.kind === 'pdf'" :key="slide.url" class="viewer__frame" :src="`${slide.url}#view=FitH`" :style="{ height }" :title="slide.name" />
    <div v-else-if="slide.kind === 'image'" class="viewer__image">
      <img :src="slide.url" :alt="slide.label" />
    </div>
    <BaseEmptyState v-else icon="file" title="Preview not available" description="This file type can't be previewed in the browser.">
      <BaseButton variant="primary" icon="download" :href="slide.url">Download file</BaseButton>
    </BaseEmptyState>
  </div>
  <BaseEmptyState v-else icon="slides" title="No slides linked" description="This lecture has no slide file attached." />
</template>

<style scoped>
.viewer {
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--bg-elevated);
}
.viewer__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-4);
  border-bottom: 1px solid var(--border);
}
.viewer__name {
  display: flex;
  flex-direction: column;
  font-size: var(--text-sm);
  line-height: 1.3;
  min-width: 0;
}
.viewer__name strong {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.viewer__name span {
  font-size: var(--text-xs);
}
.viewer__actions {
  display: flex;
  gap: var(--space-1);
}
.viewer__frame {
  display: block;
  width: 100%;
  border: 0;
  background: var(--bg-muted);
}
.viewer__image {
  padding: var(--space-4);
  background: var(--bg-subtle);
  display: grid;
  place-items: center;
}
.viewer__image img {
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}
</style>
