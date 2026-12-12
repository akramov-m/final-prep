<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'

withDefaults(defineProps<{ width?: string; align?: 'center' | 'top' }>(), {
  width: '560px',
  align: 'center',
})
const open = defineModel<boolean>({ required: true })

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}

watch(
  open,
  (value) => {
    document.body.style.overflow = value ? 'hidden' : ''
    if (value) window.addEventListener('keydown', onKey)
    else window.removeEventListener('keydown', onKey)
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="modal" :class="`modal--${align}`" @mousedown.self="open = false">
        <div class="modal__panel" role="dialog" aria-modal="true" :style="{ maxWidth: width }">
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: var(--space-4);
  background: rgb(8 8 12 / 0.45);
  backdrop-filter: blur(4px);
}
.modal--top {
  align-items: flex-start;
  padding-top: 12vh;
}
.modal__panel {
  width: 100%;
  max-height: 80vh;
  overflow: auto;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 160ms var(--ease);
}
.modal-enter-active .modal__panel,
.modal-leave-active .modal__panel {
  transition: transform 200ms var(--ease);
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .modal__panel,
.modal-leave-to .modal__panel {
  transform: scale(0.97) translateY(6px);
}
</style>
