import type { SubjectMeta } from '@/types/subject'

export default {
  id: 'db',
  title: 'Database Systems',
  shortTitle: 'DB',
  description:
    'Relational algebra and calculus, SQL ↔ RA translation, storage and file organization, functional dependencies and normalization, query processing, indexing, B+-trees, and static and dynamic hashing.',
  color: '#0ea5e9',
  icon: 'database',
  source: 'Database System Concepts, 6th ed. — A. Silberschatz, H. Korth & S. Sudarshan',
} satisfies SubjectMeta
