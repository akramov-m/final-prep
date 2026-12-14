/**
 * Content schema for study material.
 *
 * Every subject lives in `src/content/subjects/<subjectId>/` and every
 * lecture/topic is one `Topic` object. Slides themselves stay in
 * `public/<subjectId>-slides/` and are linked through `Topic.slideFile`.
 */

/** A term that must be known for the exam. Also powers flashcards. */
export interface KeyTerm {
  term: string
  definition: string
  /** Optional short example that makes the term concrete. */
  example?: string
}

/**
 * A model / framework / list the student must memorize
 * (the "theorems" of a humanities course): e.g. "Five components of communication".
 */
export interface Framework {
  title: string
  /** One sentence: what this framework is used for. */
  description?: string
  items: { label: string; detail?: string }[]
  /** Short memory hook (acronym, phrase) to help recall. */
  mnemonic?: string
}

/** A block inside a section, rendered as a highlighted box. */
export interface Callout {
  tone: 'info' | 'tip' | 'warning' | 'example' | 'quote'
  title?: string
  text: string
}

/** A chunk of the detailed explanation of a topic. */
export interface Section {
  heading: string
  /** Main explanation. Paragraphs separated by a blank line ("\n\n"). **bold** is supported. */
  body: string
  points?: string[]
  callouts?: Callout[]
  /** Short explanation in Uzbek (simple words) to aid understanding. */
  uz?: string
}

interface QuestionBase {
  id: string
  question: string
  /** Why the answer is correct. Shown after answering. */
  explanation: string
  difficulty?: 'easy' | 'medium' | 'hard'
}

export interface ChoiceQuestion extends QuestionBase {
  type: 'mcq'
  options: string[]
  /** Index into options. */
  answer: number
}

export interface TrueFalseQuestion extends QuestionBase {
  type: 'tf'
  answer: boolean
}

/**
 * Fill-in-the-blank. The question is one sentence with exactly one blank written as "____".
 * The blank should be a key term or concept from the lecture.
 */
export interface FillQuestion extends QuestionBase {
  type: 'fill'
  /** Accepted answers, canonical form first (e.g. ["ethnocentrism"], ["peer testimony", "peer"]). */
  answer: string[]
}

export type Question = ChoiceQuestion | TrueFalseQuestion | FillQuestion
export type QuestionType = Question['type']

/** One part of an official exam, e.g. "20 true/false questions from lecture 7". */
export interface ExamPart {
  id: string
  title: string
  description: string
  type: QuestionType
  count: number
  /** Points per question. */
  points: number
  /** Points subtracted for each wrong answer (unanswered questions cost nothing). */
  penalty?: number
  /** Topics the questions are drawn from. */
  topicIds: string[]
  /**
   * Fixed number of questions from specific topics (emphasis announced by the
   * instructor). The rest of `count` is spread evenly over the other topics.
   */
  quota?: Record<string, number>
}

/** The professor's announced exam format. */
export interface ExamFormat {
  title: string
  description: string
  parts: ExamPart[]
  /** Time limit in minutes, if announced. */
  minutes?: number
  /** Question ids that are out of scope for the exam (still used in practice). */
  excludeQuestionIds?: string[]
}

export interface Topic {
  /** URL-safe id, unique inside the subject, e.g. "ch02-fear". */
  id: string
  /** Sort order; usually the lecture number (3.1 allowed). */
  order: number
  title: string
  /** Exact file name inside the subject's slide folder. */
  slideFile?: string
  /** 2–3 sentence overview. */
  summary: string
  /** What you should be able to do after studying the topic. */
  objectives: string[]
  sections: Section[]
  keyTerms: KeyTerm[]
  frameworks: Framework[]
  /** Concrete "what the examiner likely asks" advice. */
  examTips: string[]
  quiz: Question[]
  /** Estimated study time in minutes. */
  minutes?: number
}

export interface SubjectContent {
  /** Must match the slide folder name without the "-slides" suffix. */
  id: string
  title: string
  shortTitle?: string
  description: string
  /** Hex accent color. */
  color: string
  /** Icon name from BaseIcon. */
  icon: string
  instructor?: string
  source?: string
  /** Official exam format, if announced. */
  exam?: ExamFormat
  topics: Topic[]
}
