# Final Prep — exam study platform

A static (no backend, no auth) study platform built with Vue 3, TypeScript, Vite and vue-router.
Lecture slides become structured notes, key terms, models to memorize, flashcards and practice exams.
Progress is saved in the browser's `localStorage`.

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # static bundle in dist/, deployable anywhere (hash routing)
npm run check:content  # validates study content against slide folders
```

## Adding a subject

1. **Slides**: create `public/<id>-slides/` and drop PDFs or images into it. The subject appears on the
   home screen at once; in dev mode the page reloads by itself. Name files with a leading lecture number
   (`3.0 Speech Preparation.pdf`) so they sort correctly.
2. **Study content** (optional, unlocks notes, quizzes, flashcards and the cheat sheet):
   - `src/content/subjects/<id>/index.ts`: subject metadata (`SubjectMeta`: title, color, icon…)
   - `src/content/subjects/<id>/topics/<topicId>.ts`: one file per lecture (`Topic`), linked to its slide file
     with `slideFile`.

   Both files are discovered automatically by `import.meta.glob`, so you don't have to register them anywhere.
   The schema, with doc comments, is in [src/types/content.ts](src/types/content.ts).
3. Run `npm run check:content`.

## Architecture

```
vite/slideFolders.ts        Vite plugin: scans public/*-slides → virtual:slide-folders
src/
  types/                    content schema (Topic, Question…) + app model (Subject, SlideFile)
  content/
    registry.ts             merges slide folders + authored content → subjects
    search.ts               search index used by the Ctrl+K command palette
    subjects/<id>/…         authored study content
  composables/              useProgress (localStorage), useTheme, usePreferences, useCurrentSubject…
  components/
    base/                   design-system primitives: BaseButton, BaseCard, BaseBadge, BaseIcon, BaseTabs,
                            BaseModal, BaseProgress, BaseRing, BaseSegmented, BaseStat, BaseKbd, BaseEmptyState
    layout/                 sidebar, logo, theme toggle, search trigger
    study/                  SectionBlock, FrameworkCard, KeyTermList, SlideViewer, TopicCard, RichText…
    quiz/                   QuestionCard, QuizRunner (practice/exam), QuizResultView, TopicQuiz
    flashcards/             FlashCard
    search/                 CommandPalette
  layouts/SubjectLayout.vue sidebar + topbar shell, per-subject accent color
  views/                    Home (subject picker), Overview, Topic, Practice, Flashcards, Cheatsheet, Slides
  styles/                   design tokens (light/dark) + base styles
```

Design tokens live in `src/styles/tokens.css`. Every subject sets `--accent` from its `color`, so the whole UI
takes on the subject's color.
