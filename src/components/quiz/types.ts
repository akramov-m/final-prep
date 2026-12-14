import type { Question, QuestionType } from '@/types/content'
import { gradeFill } from '@/utils/answer'

/** Which exam part a question belongs to (official exam format). */
export interface QuizPart {
  id: string
  title: string
  points: number
  /** Points lost per wrong (answered) question. */
  penalty?: number
}

/** A question together with where it came from. */
export interface QuizItem {
  question: Question
  topicId: string
  topicTitle: string
  part?: QuizPart
}

/** The user's answer: option index (MCQ), boolean (T/F) or text (fill-in). */
export type Answer = number | boolean | string

export interface PartScore {
  part: QuizPart
  correct: number
  /** Answered but wrong (penalised when the part has a penalty). */
  wrong: number
  total: number
  points: number
  maxPoints: number
}

export interface QuizResult {
  items: QuizItem[]
  answers: (Answer | undefined)[]
  correct: number
  total: number
  /** 0–100 */
  score: number
  seconds: number
  /** Present when the quiz followed an exam format. */
  parts?: PartScore[]
}

export const QUESTION_TYPE_LABEL: Record<QuestionType, string> = {
  mcq: 'Multiple choice',
  tf: 'True / False',
  fill: 'Fill in the blank',
}

export function isCorrect(question: Question, answer: Answer | undefined): boolean {
  if (answer === undefined) return false
  if (question.type === 'fill') return typeof answer === 'string' && gradeFill(answer, question.answer).correct
  return answer === question.answer
}

export function isAnswered(answer: Answer | undefined): boolean {
  return answer !== undefined && answer !== ''
}

export function buildResult(items: QuizItem[], answers: (Answer | undefined)[], seconds: number): QuizResult {
  const correctFlags = items.map((it, i) => isCorrect(it.question, answers[i]))
  const correct = correctFlags.filter(Boolean).length

  const partMap = new Map<string, PartScore>()
  items.forEach((it, i) => {
    if (!it.part) return
    const entry = partMap.get(it.part.id) ?? { part: it.part, correct: 0, wrong: 0, total: 0, points: 0, maxPoints: 0 }
    entry.total++
    entry.maxPoints += it.part.points
    if (correctFlags[i]) {
      entry.correct++
      entry.points += it.part.points
    } else if (isAnswered(answers[i])) {
      entry.wrong++
      entry.points -= it.part.penalty ?? 0
    }
    partMap.set(it.part.id, entry)
  })

  return {
    items,
    answers: [...answers],
    correct,
    total: items.length,
    score: items.length ? Math.round((correct / items.length) * 100) : 0,
    seconds,
    parts: partMap.size ? [...partMap.values()] : undefined,
  }
}
