import slideFolders from 'virtual:slide-folders'
import type { Topic } from '@/types/content'
import type { SlideFile, SlideKind, Subject, SubjectMeta } from '@/types/subject'

/**
 * Single source of truth for subjects.
 *
 * Subjects come from two places and are merged by id:
 *  1. `public/<id>-slides/`            → slide files (auto-discovered by the Vite plugin)
 *  2. `src/content/subjects/<id>/`     → authored study content (optional)
 *     ├─ index.ts          (SubjectMeta)
 *     └─ topics/*.ts       (one Topic per file)
 */

const metaModules = import.meta.glob<SubjectMeta>('./subjects/*/index.ts', {
  eager: true,
  import: 'default',
})
const topicModules = import.meta.glob<Topic>('./subjects/*/topics/*.ts', {
  eager: true,
  import: 'default',
})

const IMAGE_EXT = new Set(['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg'])
const PALETTE = ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6']

function subjectIdFromPath(path: string): string {
  return path.split('/')[2] ?? ''
}

function slideKind(ext: string): SlideKind {
  if (ext === 'pdf') return 'pdf'
  if (IMAGE_EXT.has(ext)) return 'image'
  return 'document'
}

/** "7.0 Researching Your Topic" → { 7, "Researching Your Topic" }; "Theme 8" → { 8, "Theme 8" }. */
function parseSlideName(name: string): { label: string; number?: string } {
  const base = name.replace(/\.[^.]+$/, '')
  const match = /^\s*(?:(?:theme|lecture|chapter|week|topic|lesson)\s*)?(\d+(?:\.\d+)?)\s*[-.)_:]?\s*(.*)$/i.exec(base)
  if (!match) return { label: base }
  const num = match[1]!.replace(/\.0$/, '')
  return { number: num, label: match[2] || base }
}

function humanize(id: string): string {
  return id.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function colorFor(id: string): string {
  let hash = 0
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0
  return PALETTE[hash % PALETTE.length]!
}

function publicUrl(path: string): string {
  return import.meta.env.BASE_URL + path.split('/').map(encodeURIComponent).join('/')
}

function buildSubjects(): Subject[] {
  const topicsBySubject = new Map<string, Topic[]>()
  for (const [path, topic] of Object.entries(topicModules)) {
    const id = subjectIdFromPath(path)
    topicsBySubject.set(id, [...(topicsBySubject.get(id) ?? []), topic])
  }

  const metaById = new Map<string, SubjectMeta>()
  for (const [path, meta] of Object.entries(metaModules)) metaById.set(subjectIdFromPath(path), meta)

  const folderById = new Map(slideFolders.map((f) => [f.id, f]))
  const ids = new Set([...folderById.keys(), ...metaById.keys()])

  return [...ids]
    .map((id): Subject => {
      const meta = metaById.get(id)
      const folder = folderById.get(id)
      const topics = [...(topicsBySubject.get(id) ?? [])].sort((a, b) => a.order - b.order)
      const topicByFile = new Map(topics.filter((t) => t.slideFile).map((t) => [t.slideFile!, t]))

      const slides: SlideFile[] = (folder?.files ?? []).map((file) => {
        const parsed = parseSlideName(file.name)
        const topic = topicByFile.get(file.name)
        // A bare file name like "Theme 8" says nothing: show the lecture title instead.
        const isBare = parsed.label === file.name.replace(/\.[^.]+$/, '')
        return {
          ...parsed,
          label: isBare && topic ? topic.title : parsed.label,
          name: file.name,
          url: publicUrl(file.path),
          ext: file.ext,
          kind: slideKind(file.ext),
          size: file.size,
          topicId: topic?.id,
        }
      })

      return {
        id,
        title: meta?.title ?? humanize(id),
        shortTitle: meta?.shortTitle,
        description: meta?.description ?? `${slides.length} slide files. Study notes have not been added yet.`,
        color: meta?.color ?? colorFor(id),
        icon: meta?.icon ?? 'book',
        instructor: meta?.instructor,
        source: meta?.source,
        exam: meta?.exam,
        folder: folder?.folder,
        topics,
        slides,
        hasContent: topics.length > 0,
      }
    })
    .sort((a, b) => Number(b.hasContent) - Number(a.hasContent) || a.title.localeCompare(b.title))
}

export const subjects: readonly Subject[] = buildSubjects()

export function findSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id)
}

export function findTopic(subject: Subject, topicId: string): Topic | undefined {
  return subject.topics.find((t) => t.id === topicId)
}

export function slideForTopic(subject: Subject, topic: Topic): SlideFile | undefined {
  return subject.slides.find((s) => s.name === topic.slideFile)
}
