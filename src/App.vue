<script setup lang="ts">
import { RouterView } from 'vue-router'
import CommandPalette from '@/components/search/CommandPalette.vue'
import { useCommandPalette } from '@/composables/useCommandPalette'
import { useTheme } from '@/composables/useTheme'

useTheme()
useCommandPalette().registerShortcut()
</script>

<template>
  <RouterView />
  <CommandPalette />
</template>
