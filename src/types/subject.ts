import type { SubjectContent, Topic } from './content'

export type SlideKind = 'pdf' | 'image' | 'document'

export interface SlideFile {
  name: string
  /** Display label: file name without extension and number prefix. */
  label: string
  /** Leading lecture number parsed from the file name ("3.1"), if any. */
  number?: string
  url: string
  ext: string
  kind: SlideKind
  size: number
  /** Topic that references this file, if any. */
  topicId?: string
}

/** Metadata authored in `src/content/subjects/<id>/index.ts`. */
export type SubjectMeta = Omit<SubjectContent, 'topics'>

/** A subject as the app sees it: slide folder + optional authored content. */
export interface Subject extends SubjectMeta {
  folder?: string
  topics: Topic[]
  slides: SlideFile[]
  /** True when study notes exist (not just slides). */
  hasContent: boolean
}
