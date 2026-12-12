import { ref, watch, type Ref } from 'vue'

const PREFIX = 'final-prep:'

/** A ref persisted to localStorage (deep-watched, JSON-serialized). */
export function useLocalStorage<T>(key: string, initial: T): Ref<T> {
  const fullKey = PREFIX + key
  const state = ref(read(fullKey, initial)) as Ref<T>

  watch(state, (value) => localStorage.setItem(fullKey, JSON.stringify(value)), { deep: true })

  return state
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    const parsed = JSON.parse(raw) as T
    // Merge with defaults so new fields added later still exist.
    if (isPlainObject(fallback) && isPlainObject(parsed)) return { ...fallback, ...parsed }
    return parsed
  } catch {
    return fallback
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
