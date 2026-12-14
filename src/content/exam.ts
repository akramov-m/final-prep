import type { QuizItem } from '@/components/quiz/types'
import type { ExamPart, QuestionType, Topic } from '@/types/content'
import type { Subject } from '@/types/subject'
import { shuffle } from '@/utils/array'

function itemsOf(topics: Topic[], type?: QuestionType, exclude: string[] = []): QuizItem[][] {
  return topics.map((t) =>
    t.quiz
      .filter((q) => (!type || q.type === type) && !exclude.includes(q.id))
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
  return itemsOf(partTopics(subject, part), part.type, subject.exam?.excludeQuestionIds).flat()
}

/** Picks a part's questions: quota topics first, the remainder balanced over the other topics. */
function pickPart(subject: Subject, part: ExamPart): QuizItem[] {
  const exclude = subject.exam?.excludeQuestionIds
  const quota = part.quota ?? {}
  const topics = partTopics(subject, part)
  const fixed = topics
    .filter((t) => quota[t.id])
    .flatMap((t) => shuffle(itemsOf([t], part.type, exclude)[0]!).slice(0, quota[t.id]))
  const rest = pickBalanced(
    itemsOf(
      topics.filter((t) => !quota[t.id]),
      part.type,
      exclude,
    ),
    part.count - fixed.length,
  )
  return shuffle([...fixed, ...rest])
}

/** Builds a random paper following the official format (optionally only some parts). */
export function buildExamPaper(subject: Subject, partIds?: string[]): QuizItem[] {
  const parts = (subject.exam?.parts ?? []).filter((p) => !partIds || partIds.includes(p.id))
  return parts.flatMap((part) => {
    const meta = { id: part.id, title: part.title, points: part.points, penalty: part.penalty }
    // Questions keep their part order (Part 1 first), shuffled within the part.
    return pickPart(subject, part).map((item) => ({ ...item, part: meta }))
  })
}

/** Questions of the given topics, optionally of one type. */
export function topicPool(subject: Subject, topicIds: string[], type?: QuestionType): QuizItem[][] {
  return itemsOf(
    subject.topics.filter((t) => topicIds.includes(t.id)),
    type,
  )
}
