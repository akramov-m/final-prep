/**
 * Grading of free-text (fill-in-the-blank) answers.
 *
 * Comparison ignores case, punctuation, hyphens, extra spaces and leading
 * articles. Small typos are tolerated (and reported) so a student isn't
 * punished for "ethnocentrisim" — but they see the correct spelling.
 */

export interface FillGrade {
  correct: boolean
  /** Accepted only thanks to typo tolerance. */
  typo: boolean
  /** Canonical answer to show. */
  expected: string
}

export function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[‘’'`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^(the|a|an) /, '')
}

function distance(a: string, b: string): number {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0]!
    prev[0] = i
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j]!
      prev[j] = Math.min(prev[j]! + 1, prev[j - 1]! + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1))
      diag = tmp
    }
  }
  return prev[b.length]!
}

/** Singular/plural-insensitive form of the last word ("facts" ~ "fact", "analogies" ~ "analogy"). */
function singular(value: string): string {
  return value.replace(/ies$/, 'y').replace(/(?<=[sxz]|ch|sh)es$/, '').replace(/(?<!s)s$/, '')
}

/** Allowed typos for a word of this length. */
function tolerance(length: number): number {
  if (length >= 10) return 2
  if (length >= 5) return 1
  return 0
}

export function gradeFill(input: string | undefined, accepted: string[]): FillGrade {
  const expected = accepted[0] ?? ''
  const given = normalizeAnswer(input ?? '')
  if (!given) return { correct: false, typo: false, expected }

  const targets = accepted.map(normalizeAnswer)
  if (targets.includes(given)) return { correct: true, typo: false, expected }
  if (targets.some((t) => singular(t) === singular(given))) return { correct: true, typo: false, expected }

  const close = targets.some((t) => distance(given, t) <= tolerance(t.length))
  return { correct: close, typo: close, expected }
}
