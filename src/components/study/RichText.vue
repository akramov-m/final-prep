<script setup lang="ts">
import { computed } from 'vue'

/**
 * Renders plain content text safely: paragraphs split on blank lines,
 * **bold** and *italic* supported. Everything else is escaped.
 */
const props = withDefaults(defineProps<{ text: string; inline?: boolean }>(), { inline: false })

function escape(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function format(s: string): string {
  return escape(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<em>$2</em>')
}

const paragraphs = computed(() =>
  props.text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => format(p).replace(/\n/g, '<br>')),
)
</script>

<template>
  <span v-if="inline" class="rich" v-html="format(text)" />
  <div v-else class="rich">
    <p v-for="(p, i) in paragraphs" :key="i" v-html="p" />
  </div>
</template>

<style scoped>
.rich p + p {
  margin-top: var(--space-3);
}
</style>
