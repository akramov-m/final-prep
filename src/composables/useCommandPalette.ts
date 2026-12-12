import { onBeforeUnmount, onMounted, ref } from 'vue'

const open = ref(false)

/** Global open/close state of the search palette (Ctrl/⌘ + K). */
export function useCommandPalette() {
  function registerShortcut() {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        open.value = !open.value
      } else if (e.key === '/' && !isTyping(e.target)) {
        e.preventDefault()
        open.value = true
      }
    }
    onMounted(() => window.addEventListener('keydown', onKey))
    onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
  }

  return { open, show: () => (open.value = true), registerShortcut }
}

export function isTyping(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null
  return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)
}
