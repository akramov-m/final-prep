import type { Question } from '@/types/content'

/** A question together with where it came from. */
export interface QuizItem {
  question: Question
  topicId: string
  topicTitle: string
}

/** The user's answer: option index for MCQ, boolean for true/false. */
export type Answer = number | boolean

export interface QuizResult {
  items: QuizItem[]
  answers: (Answer | undefined)[]
  correct: number
  total: number
  /** 0–100 */
  score: number
  seconds: number
}

export function isCorrect(question: Question, answer: Answer | undefined): boolean {
  return answer !== undefined && answer === question.answer
}
