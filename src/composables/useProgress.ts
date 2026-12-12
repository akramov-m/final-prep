import { computed } from 'vue'
import type { Topic } from '@/types/content'
import type { Subject } from '@/types/subject'
import { useLocalStorage } from './useLocalStorage'

export type CardState = 'known' | 'learning'

interface QuizRecord {
  best: number
  last: number
  attempts: number
}

interface ProgressState {
  /** "subject/topic" → timestamp of completion */
  completed: Record<string, number>
  /** "subject/topic" → last visit timestamp */
  visited: Record<string, number>
  /** "subject/topic" → quiz scores (0–100) */
  quiz: Record<string, QuizRecord>
  /** "subject/topic/term" → flashcard state */
  cards: Record<string, CardState>
  /** "subject/questionId" → times answered wrong (removed when answered right) */
  mistakes: Record<string, number>
  /** "subject" → ISO date of the exam */
  examDate: Record<string, string>
}

const state = useLocalStorage<ProgressState>('progress', {
  completed: {},
  visited: {},
  quiz: {},
  cards: {},
  mistakes: {},
  examDate: {},
})

const key = (...parts: string[]) => parts.join('/')

/** Global, persisted study progress. Module-level state: every caller shares it. */
export function useProgress() {
  function isCompleted(subjectId: string, topicId: string) {
    return Boolean(state.value.completed[key(subjectId, topicId)])
  }

  function setCompleted(subjectId: string, topicId: string, done: boolean) {
    const k = key(subjectId, topicId)
    if (done) state.value.completed[k] = Date.now()
    else delete state.value.completed[k]
  }

  function markVisited(subjectId: string, topicId: string) {
    state.value.visited[key(subjectId, topicId)] = Date.now()
  }

  function lastVisited(subject: Subject): Topic | undefined {
    let best: { topic: Topic; at: number } | undefined
    for (const topic of subject.topics) {
      const at = state.value.visited[key(subject.id, topic.id)]
      if (at && (!best || at > best.at)) best = { topic, at }
    }
    return best?.topic
  }

  function quizRecord(subjectId: string, topicId: string): QuizRecord | undefined {
    return state.value.quiz[key(subjectId, topicId)]
  }

  function recordQuiz(subjectId: string, topicId: string, score: number) {
    const k = key(subjectId, topicId)
    const prev = state.value.quiz[k]
    state.value.quiz[k] = {
      best: Math.max(prev?.best ?? 0, score),
      last: score,
      attempts: (prev?.attempts ?? 0) + 1,
    }
  }

  function cardState(subjectId: string, topicId: string, term: string): CardState | undefined {
    return state.value.cards[key(subjectId, topicId, term)]
  }

  function setCard(subjectId: string, topicId: string, term: string, value: CardState) {
    state.value.cards[key(subjectId, topicId, term)] = value
  }

  function recordAnswer(subjectId: string, questionId: string, correct: boolean) {
    const k = key(subjectId, questionId)
    if (correct) delete state.value.mistakes[k]
    else state.value.mistakes[k] = (state.value.mistakes[k] ?? 0) + 1
  }

  function mistakeIds(subjectId: string): Set<string> {
    const prefix = subjectId + '/'
    return new Set(
      Object.keys(state.value.mistakes)
        .filter((k) => k.startsWith(prefix))
        .map((k) => k.slice(prefix.length)),
    )
  }

  /** 0–100 mastery of a topic: reading 30%, quiz 50%, flashcards 20%. */
  function topicMastery(subjectId: string, topic: Topic): number {
    const read = isCompleted(subjectId, topic.id) ? 1 : 0
    const quiz = (quizRecord(subjectId, topic.id)?.best ?? 0) / 100
    const known = topic.keyTerms.filter((t) => cardState(subjectId, topic.id, t.term) === 'known').length
    const cards = topic.keyTerms.length ? known / topic.keyTerms.length : read
    return Math.round((read * 0.3 + quiz * 0.5 + cards * 0.2) * 100)
  }

  function subjectMastery(subject: Subject): number {
    if (!subject.topics.length) return 0
    const total = subject.topics.reduce((sum, t) => sum + topicMastery(subject.id, t), 0)
    return Math.round(total / subject.topics.length)
  }

  function completedCount(subject: Subject): number {
    return subject.topics.filter((t) => isCompleted(subject.id, t.id)).length
  }

  function examDate(subjectId: string): string | undefined {
    return state.value.examDate[subjectId]
  }

  function setExamDate(subjectId: string, date: string | undefined) {
    if (date) state.value.examDate[subjectId] = date
    else delete state.value.examDate[subjectId]
  }

  function resetSubject(subjectId: string) {
    const prefix = subjectId + '/'
    for (const bucket of ['completed', 'visited', 'quiz', 'cards', 'mistakes'] as const) {
      for (const k of Object.keys(state.value[bucket])) {
        if (k.startsWith(prefix)) delete state.value[bucket][k]
      }
    }
  }

  return {
    state: computed(() => state.value),
    isCompleted,
    setCompleted,
    markVisited,
    lastVisited,
    quizRecord,
    recordQuiz,
    cardState,
    setCard,
    recordAnswer,
    mistakeIds,
    topicMastery,
    subjectMastery,
    completedCount,
    examDate,
    setExamDate,
    resetSubject,
  }
}
