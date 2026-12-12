<script setup lang="ts">
import { BaseButton } from '@/components/base'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggle } = useTheme()
</script>

<template>
  <BaseButton
    variant="ghost"
    square
    :icon="isDark ? 'sun' : 'moon'"
    :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
    :title="isDark ? 'Light theme' : 'Dark theme'"
    @click="toggle"
  />
</template>
