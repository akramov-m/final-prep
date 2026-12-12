import type { RouteLocationRaw } from 'vue-router'
import { plainText } from '@/utils/text'
import { subjects } from './registry'

export type SearchKind = 'subject' | 'topic' | 'section' | 'term' | 'framework' | 'slide'

export interface SearchEntry {
  kind: SearchKind
  title: string
  subtitle: string
  /** Lower-cased text the query is matched against. */
  haystack: string
  to: RouteLocationRaw
}

export function sectionAnchor(index: number): string {
  return `section-${index + 1}`
}

function build(): SearchEntry[] {
  const entries: SearchEntry[] = []

  for (const subject of subjects) {
    const subjectId = subject.id
    entries.push({
      kind: 'subject',
      title: subject.title,
      subtitle: subject.description,
      haystack: `${subject.title} ${subject.shortTitle ?? ''}`.toLowerCase(),
      to: { name: 'subject', params: { subjectId } },
    })

    for (const topic of subject.topics) {
      const topicRoute = { name: 'topic', params: { subjectId, topicId: topic.id } } as const
      const where = `${subject.shortTitle ?? subject.title} · ${topic.title}`

      entries.push({
        kind: 'topic',
        title: topic.title,
        subtitle: plainText(topic.summary),
        haystack: `${topic.title} ${topic.summary}`.toLowerCase(),
        to: topicRoute,
      })

      topic.sections.forEach((section, i) =>
        entries.push({
          kind: 'section',
          title: section.heading,
          subtitle: where,
          haystack: `${section.heading} ${section.body} ${(section.points ?? []).join(' ')}`.toLowerCase(),
          to: { ...topicRoute, hash: '#' + sectionAnchor(i) },
        }),
      )

      for (const term of topic.keyTerms) {
        entries.push({
          kind: 'term',
          title: term.term,
          subtitle: plainText(term.definition),
          haystack: `${term.term} ${term.definition}`.toLowerCase(),
          to: { ...topicRoute, query: { tab: 'terms' } },
        })
      }

      for (const fw of topic.frameworks) {
        entries.push({
          kind: 'framework',
          title: fw.title,
          subtitle: where,
          haystack: `${fw.title} ${fw.items.map((i) => i.label).join(' ')}`.toLowerCase(),
          to: { ...topicRoute, query: { tab: 'frameworks' } },
        })
      }
    }

    for (const slide of subject.slides) {
      entries.push({
        kind: 'slide',
        title: slide.label,
        subtitle: `${subject.shortTitle ?? subject.title} · ${slide.name}`,
        haystack: slide.name.toLowerCase(),
        to: { name: 'slides', params: { subjectId }, query: { file: slide.name } },
      })
    }
  }
  return entries
}

const index = build()

const KIND_WEIGHT: Record<SearchKind, number> = {
  subject: 6,
  topic: 5,
  framework: 4,
  term: 4,
  section: 3,
  slide: 2,
}

/** Simple ranked substring search over all content. */
export function search(query: string, limit = 30): SearchEntry[] {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!words.length) return []

  return index
    .map((entry) => {
      if (!words.every((w) => entry.haystack.includes(w))) return null
      const title = entry.title.toLowerCase()
      let score = KIND_WEIGHT[entry.kind]
      for (const w of words) {
        if (title.startsWith(w)) score += 6
        else if (title.includes(w)) score += 3
      }
      return { entry, score }
    })
    .filter((x): x is { entry: SearchEntry; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.entry)
}
