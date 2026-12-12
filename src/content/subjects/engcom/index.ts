import type { SubjectMeta } from '@/types/subject'

export default {
  id: 'engcom',
  title: 'Engineering Communication',
  shortTitle: 'EngCom',
  description:
    'Public speaking from the ground up: managing anxiety, listening, audience analysis, research, supporting material, structure, outlining, presentation aids and effective language.',
  color: '#6366f1',
  icon: 'mic',
  instructor: 'Khasan Khankeldiyev',
  source: 'Public Speaking, 8th ed. — M. Osborn, S. Osborn & R. Osborn',
  exam: {
    title: 'Final exam',
    description: 'Format announced by the instructor: two parts, 20 questions each, 1 point per question — 40 points in total.',
    parts: [
      {
        id: 'part1',
        title: 'Part 1 · True / False',
        description: 'True–false questions based only on 7.0 Researching Your Topic.',
        type: 'tf',
        count: 20,
        points: 1,
        topicIds: ['ch07-research'],
      },
      {
        id: 'part2',
        title: 'Part 2 · Fill in the blank',
        description: 'Key terms and concepts from 3.0 Speech Preparation through 9.0 Structuring Your Speech.',
        type: 'fill',
        count: 20,
        points: 1,
        topicIds: [
          'ch03-preparation',
          'ch04-listening',
          'ch05-audience',
          'ch06-topic',
          'ch07-research',
          'ch08-supporting',
          'ch09-structure',
        ],
      },
    ],
  },
} satisfies SubjectMeta
