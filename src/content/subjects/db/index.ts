import type { SubjectMeta } from '@/types/subject'

const ALL_TOPICS = [
  't01-relational-algebra',
  't02-extended-relational-algebra',
  't03-relational-calculus',
  't04-sql-and-ra',
  't05-storage',
  't06-functional-dependencies',
  't07-query-processing',
  't08-indexing',
  't09-bplus-trees',
  't10-static-hashing',
  't11-dynamic-hashing',
]

export default {
  id: 'db',
  title: 'Database Systems',
  shortTitle: 'DB',
  description:
    'Relational algebra and calculus, SQL ↔ RA translation, storage and file organization, functional dependencies and normalization, query processing, indexing, B+-trees, and static and dynamic hashing.',
  color: '#0ea5e9',
  icon: 'database',
  source: 'Database System Concepts, 6th ed. — A. Silberschatz, H. Korth & S. Sudarshan',
  exam: {
    title: 'Final exam',
    description:
      'Format announced by the instructor: Part 1 True/False (−1 point for a wrong answer — leave a question blank if unsure), Part 2 multiple choice (no penalty). Some MCQs are practical, like the homework and in-class quizzes, and may need a written motivation of the answer.',
    parts: [
      {
        id: 'part1',
        title: 'Part 1 · True / False',
        description:
          'Basic concepts and definitions from all topics. Payoff −1 point for a wrong answer; unanswered questions score 0. In the simulation, click a selected answer again to clear it.',
        type: 'tf',
        count: 20,
        points: 1,
        penalty: 1,
        topicIds: ALL_TOPICS,
      },
      {
        id: 'part2',
        title: 'Part 2 · Multiple choice',
        description:
          'No penalty for wrong answers. Basic concepts from all topics, plus focus on Functional Dependencies & Normalization, B+-trees (construction constraints and insertion — no deletion) and hashing (especially extendable hashing).',
        type: 'mcq',
        count: 20,
        points: 1,
        topicIds: ALL_TOPICS,
        quota: {
          't06-functional-dependencies': 5,
          't09-bplus-trees': 4,
          't11-dynamic-hashing': 3,
          't10-static-hashing': 1,
        },
      },
    ],
    // B+-tree / hashing deletion is explicitly out of scope ("insertion (no deletion)").
    excludeQuestionIds: [
      't09-bplus-trees-q16',
      't09-bplus-trees-q17',
      't09-bplus-trees-q18',
      't09-bplus-trees-q19',
      't09-bplus-trees-q22',
      't09-bplus-trees-t6',
      't09-bplus-trees-t9',
      't09-bplus-trees-t14',
      't11-dynamic-hashing-q17',
    ],
  },
} satisfies SubjectMeta
