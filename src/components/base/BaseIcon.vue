<script setup lang="ts">
import { computed } from 'vue'
import { icons, type IconName } from './icons'

const props = withDefaults(
  defineProps<{
    name: IconName | string
    size?: number | string
    strokeWidth?: number
  }>(),
  { size: 18, strokeWidth: 2 },
)

const markup = computed(() => icons[props.name as IconName] ?? icons.book)
</script>

<template>
  <svg
    class="base-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="markup"
  />
</template>

<style scoped>
.base-icon {
  flex-shrink: 0;
  display: inline-block;
  vertical-align: middle;
}
</style>
