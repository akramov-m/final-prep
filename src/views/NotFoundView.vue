<script setup lang="ts">
import { BaseButton, BaseEmptyState } from '@/components/base'
</script>

<template>
  <div class="page not-found">
    <BaseEmptyState icon="alert" title="Page not found" description="This subject or page does not exist. Maybe the slide folder was renamed?">
      <BaseButton variant="primary" to="/" icon="home">Back to subjects</BaseButton>
    </BaseEmptyState>
  </div>
</template>

<style scoped>
.not-found {
  padding-top: 20vh;
  max-width: 560px;
}
</style>
