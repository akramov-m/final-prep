<script setup lang="ts">
import { ref, watch } from 'vue'
import { BaseButton, BaseEmptyState } from '@/components/base'

/**
 * Renders a .docx file as HTML in the browser.
 * The converter is loaded lazily, so it only costs bandwidth when a document is opened.
 */
const props = defineProps<{ url: string; height?: string }>()

const html = ref('')
const state = ref<'loading' | 'ready' | 'error'>('loading')

async function load(url: string) {
  state.value = 'loading'
  try {
    const [{ default: mammoth }, res] = await Promise.all([import('mammoth'), fetch(url)])
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const result = await mammoth.convertToHtml({ arrayBuffer: await res.arrayBuffer() })
    if (url !== props.url) return
    html.value = result.value
    state.value = 'ready'
  } catch {
    if (url === props.url) state.value = 'error'
  }
}

watch(() => props.url, load, { immediate: true })
</script>

<template>
  <div class="docx" :style="{ maxHeight: height }">
    <div v-if="state === 'loading'" class="docx__loading muted">Loading document…</div>
    <BaseEmptyState v-else-if="state === 'error'" icon="file" title="Couldn't open the document" description="Download it to read it in Word.">
      <BaseButton variant="primary" icon="download" :href="url">Download file</BaseButton>
    </BaseEmptyState>
    <!-- Content comes from the course's own files in /public, converted by mammoth (no scripts). -->
    <article v-else class="docx__page" v-html="html" />
  </div>
</template>

<style scoped>
.docx {
  overflow: auto;
  background: var(--bg-subtle);
  padding: var(--space-6) var(--space-4);
}
.docx__loading {
  text-align: center;
  padding: var(--space-10) 0;
}
.docx__page {
  max-width: 760px;
  margin: 0 auto;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: clamp(var(--space-5), 5vw, var(--space-10));
  line-height: 1.7;
  color: var(--text);
  overflow-wrap: anywhere;
}
.docx__page :deep(h1),
.docx__page :deep(h2),
.docx__page :deep(h3) {
  font-family: var(--font-display);
  line-height: 1.3;
  margin: var(--space-6) 0 var(--space-3);
}
.docx__page :deep(p) {
  margin: 0 0 var(--space-3);
}
.docx__page :deep(p:first-child strong:only-child) {
  font-size: var(--text-xl);
}
.docx__page :deep(ol),
.docx__page :deep(ul) {
  margin: 0 0 var(--space-4);
  padding-left: var(--space-6);
}
.docx__page :deep(img) {
  max-width: 100%;
  height: auto;
}
.docx__page :deep(table) {
  border-collapse: collapse;
  width: 100%;
}
.docx__page :deep(td),
.docx__page :deep(th) {
  border: 1px solid var(--border);
  padding: var(--space-2);
}
@media (max-width: 560px) {
  .docx {
    padding: var(--space-3) var(--space-2);
  }
}
</style>
