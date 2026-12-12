<script setup lang="ts">
import { BaseButton, BaseEmptyState, BaseIcon } from '@/components/base'
import type { SlideFile } from '@/types/subject'
import { formatBytes } from '@/utils/array'
import DocxView from './DocxView.vue'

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

    <a v-if="slide.kind === 'pdf'" class="viewer__mobile" :href="slide.url" target="_blank" rel="noopener">
      <span class="viewer__mobile-icon"><BaseIcon name="file" :size="28" /></span>
      <strong>{{ slide.label }}</strong>
      <span class="muted">Tap to open the PDF in full screen</span>
      <span class="viewer__mobile-btn"><BaseIcon name="external" :size="16" /> Open slides</span>
    </a>
    <iframe v-if="slide.kind === 'pdf'" :key="slide.url" class="viewer__frame" :src="`${slide.url}#view=FitH`" :style="{ height }" :title="slide.name" />
    <div v-else-if="slide.kind === 'image'" class="viewer__image">
      <img :src="slide.url" :alt="slide.label" />
    </div>
    <DocxView v-else-if="slide.ext === 'docx'" :url="slide.url" :height="height" />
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
.viewer__mobile {
  display: none;
}
@media (max-width: 720px), (pointer: coarse) and (max-width: 1024px) {
  .viewer__frame {
    display: none;
  }
  .viewer__mobile {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-10) var(--space-5);
    text-align: center;
    background: linear-gradient(180deg, var(--accent-softer), transparent);
  }
  .viewer__mobile-icon {
    display: grid;
    place-items: center;
    width: 64px;
    height: 64px;
    border-radius: var(--radius-lg);
    background: var(--accent-soft);
    color: var(--accent-strong);
    margin-bottom: var(--space-2);
  }
  .viewer__mobile span.muted {
    font-size: var(--text-sm);
  }
  .viewer__mobile-btn {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    margin-top: var(--space-3);
    height: 42px;
    padding: 0 var(--space-5);
    border-radius: var(--radius-md);
    background: var(--accent);
    color: var(--on-accent);
    font-weight: 600;
    font-size: var(--text-sm);
  }
  .viewer__actions .btn__label {
    display: none;
  }
}
</style>
