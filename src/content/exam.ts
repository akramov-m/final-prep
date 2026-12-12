import type { QuizItem } from '@/components/quiz/types'
import type { ExamPart, QuestionType, Topic } from '@/types/content'
import type { Subject } from '@/types/subject'
import { shuffle } from '@/utils/array'

function itemsOf(topics: Topic[], type?: QuestionType): QuizItem[][] {
  return topics.map((t) =>
    t.quiz
      .filter((q) => !type || q.type === type)
      .map((question) => ({ question, topicId: t.id, topicTitle: t.title })),
  )
}

/**
 * Picks `count` items spread evenly across topics (round-robin over shuffled
 * per-topic pools), so a 20-question part touches every lecture it covers.
 */
export function pickBalanced(pools: QuizItem[][], count: number): QuizItem[] {
  const queues = shuffle(pools.filter((p) => p.length).map((p) => shuffle(p)))
  const picked: QuizItem[] = []
  while (picked.length < count && queues.some((q) => q.length)) {
    for (const q of queues) {
      const next = q.pop()
      if (next) picked.push(next)
      if (picked.length === count) break
    }
  }
  return shuffle(picked)
}

function partTopics(subject: Subject, part: ExamPart): Topic[] {
  return subject.topics.filter((t) => part.topicIds.includes(t.id))
}

/** All questions available for an exam part. */
export function partPool(subject: Subject, part: ExamPart): QuizItem[] {
  return itemsOf(partTopics(subject, part), part.type).flat()
}

/** Builds a random paper following the official format (optionally only some parts). */
export function buildExamPaper(subject: Subject, partIds?: string[]): QuizItem[] {
  const parts = (subject.exam?.parts ?? []).filter((p) => !partIds || partIds.includes(p.id))
  return parts.flatMap((part) => {
    const meta = { id: part.id, title: part.title, points: part.points }
    // Questions keep their part order (Part 1 first), shuffled within the part.
    return pickBalanced(itemsOf(partTopics(subject, part), part.type), part.count).map((item) => ({ ...item, part: meta }))
  })
}

/** Questions of the given topics, optionally of one type. */
export function topicPool(subject: Subject, topicIds: string[], type?: QuestionType): QuizItem[][] {
  return itemsOf(
    subject.topics.filter((t) => topicIds.includes(t.id)),
    type,
  )
}
