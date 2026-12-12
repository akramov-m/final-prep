<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { BaseIcon } from '@/components/base'
</script>

<template>
  <RouterLink to="/" class="logo" aria-label="Final Prep — home">
    <span class="logo__mark"><BaseIcon name="cap" :size="18" :stroke-width="2.2" /></span>
    <span class="logo__text">Final<span>Prep</span></span>
  </RouterLink>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--text-lg);
  color: var(--text-strong);
  letter-spacing: -0.02em;
}
.logo__mark {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  color: #fff;
  box-shadow: 0 4px 12px -4px rgb(99 102 241 / 0.6);
}
.logo__text span {
  color: var(--text-muted);
  font-weight: 700;
}
</style>
