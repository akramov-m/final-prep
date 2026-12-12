import { useLocalStorage } from './useLocalStorage'

interface Preferences {
  /** Show the Uzbek explanation under each section. */
  showUzbek: boolean
}

const prefs = useLocalStorage<Preferences>('prefs', { showUzbek: true })

export function usePreferences() {
  return prefs
}
