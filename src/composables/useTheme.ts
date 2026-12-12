import { computed, watchEffect } from 'vue'
import { useLocalStorage } from './useLocalStorage'

type Theme = 'light' | 'dark'

const prefersDark = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches
const theme = useLocalStorage<Theme>('theme', prefersDark ? 'dark' : 'light')

watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
})

export function useTheme() {
  return {
    theme: computed(() => theme.value),
    isDark: computed(() => theme.value === 'dark'),
    toggle: () => (theme.value = theme.value === 'dark' ? 'light' : 'dark'),
  }
}
