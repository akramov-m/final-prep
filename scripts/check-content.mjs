/**
 * Validates authored study content against the slide folders.
 * Usage: npm run check:content
 */
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { subjects } = await server.ssrLoadModule('/src/content/registry.ts')
let problems = 0

for (const s of subjects) {
  console.log(`\n${s.title} (${s.id}) — ${s.topics.length} topics, ${s.slides.length} slide files`)
  const questionIds = new Set()

  for (const t of s.topics) {
    const issues = []
    if (t.slideFile && !s.slides.some((x) => x.name === t.slideFile)) issues.push(`slideFile not found: "${t.slideFile}"`)
    for (const q of t.quiz) {
      if (questionIds.has(q.id)) issues.push(`duplicate question id ${q.id}`)
      questionIds.add(q.id)
      if (q.type === 'mcq' && !(q.answer >= 0 && q.answer < q.options.length)) issues.push(`answer out of range in ${q.id}`)
      if (q.type === 'tf' && typeof q.answer !== 'boolean') issues.push(`non-boolean answer in ${q.id}`)
    }
    const terms = new Set()
    for (const k of t.keyTerms) {
      if (terms.has(k.term)) issues.push(`duplicate term "${k.term}"`)
      terms.add(k.term)
    }
    problems += issues.length
    const stats = `${t.sections.length} sections · ${t.keyTerms.length} terms · ${t.frameworks.length} models · ${t.quiz.length} questions`
    console.log(`  ${issues.length ? '✗' : '✓'} ${t.order} ${t.title} — ${stats}`)
    issues.forEach((i) => console.log(`      ${i}`))
  }

  const unlinked = s.slides.filter((x) => !x.topicId).map((x) => x.name)
  if (unlinked.length) console.log(`  · slides without notes: ${unlinked.join(', ')}`)
}

await server.close()
if (problems) {
  console.error(`\n${problems} problem(s) found.`)
  process.exit(1)
}
console.log('\nAll content valid.')
