import { computed, type Ref } from 'vue'
import type { Subject } from '@/types/subject'

export interface NavItem {
  name: string
  label: string
  /** Short label for the mobile tab bar. */
  short: string
  icon: string
}

const ITEMS: NavItem[] = [
  { name: 'subject', label: 'Overview', short: 'Home', icon: 'grid' },
  { name: 'practice', label: 'Practice exam', short: 'Exam', icon: 'target' },
  { name: 'flashcards', label: 'Flashcards', short: 'Cards', icon: 'cards' },
  { name: 'cheatsheet', label: 'Cheat sheet', short: 'Cheat', icon: 'zap' },
  { name: 'slides', label: 'Slides', short: 'Slides', icon: 'slides' },
]

/** Main sections of a subject; shared by the sidebar and the mobile tab bar. */
export function useSubjectNav(subject: Ref<Subject>) {
  return computed(() =>
    subject.value.hasContent ? ITEMS : ITEMS.filter((i) => i.name === 'subject' || i.name === 'slides'),
  )
}
