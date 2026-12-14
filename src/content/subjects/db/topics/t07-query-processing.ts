import type { Topic } from '@/types/content'

export default {
  id: 't07-query-processing',
  order: 7,
  title: 'Query Processing',
  slideFile: '07_Query_Processing.pdf',
  summary:
    '**Query processing** covers everything involved in getting data out of a database: **parsing and translating** an SQL query into a relational-algebra expression, **optimizing** it into a cheap **query-evaluation plan**, and **evaluating** that plan. To compare plans the system estimates their **cost**, which in this book is measured by **block transfers** and **disk seeks**: an operation costs b × tT + S × tS seconds.',
  minutes: 45,
  objectives: [
    'List and explain the three basic steps of query processing: parsing and translation, optimization, evaluation.',
    'Describe what the parser and translator does, including how views are handled.',
    'Explain why one query has many possible evaluation methods (different RA expressions and different algorithms per operation).',
    'Define evaluation primitive, query-evaluation (execution) plan, query-execution engine and query optimization.',
    'Name the resources that make up query cost and explain why disk access dominates.',
    'Compute the cost of an operation with b × tT + S × tS and state the assumptions behind the cost estimates.'
  ],
  sections: [
    {
      heading: 'Overview: the three steps of query processing',
      body:
        '**Query processing** is the range of activities involved in extracting data from a database: translating a high-level query into expressions usable at the physical level of the file system, a variety of **query-optimizing transformations**, and the actual **evaluation** of the query. The basic steps (Figure 12.1) are:\n\n**1. Parsing and translation**\n**2. Optimization**\n**3. Evaluation**',
      callouts: [
        {
          tone: 'info',
          title: 'Figure 12.1 as a flow',
          text: 'query → parser and translator → relational-algebra expression → optimizer (uses statistics about data) → execution plan → evaluation engine (reads the data) → query output'
        }
      ],
      uz: "So'rovni qayta ishlash uch bosqichdan iborat: tahlil va tarjima (parsing and translation), optimallashtirish (optimization) va bajarish (evaluation). Optimizator ma'lumotlar statistikasidan foydalanib bajarish rejasini tanlaydi."
    },
    {
      heading: 'Parsing and translation',
      body:
        'SQL is suitable for humans but **ill suited as the system\'s internal representation** of a query. A more useful internal form is based on the **extended relational algebra**. So the first action is to translate the query into this internal form, similar to the work of a **compiler\'s parser**.\n\nWhile generating the internal form, the parser:',
      points: [
        '**checks the syntax** of the user\'s query;',
        '**verifies that relation names** in the query are names of relations in the database, and so on;',
        'builds a **parse-tree** representation of the query;',
        'translates the parse tree into a **relational-algebra expression**;',
        'if the query uses a **view**, replaces every use of the view by the **relational-algebra expression that defines the view**.'
      ],
      callouts: [
        {
          tone: 'tip',
          title: 'Views: two exceptions (footnote)',
          text: 'For a materialized view the defining expression has already been evaluated and stored, so the stored relation is used instead of substituting the expression. Recursive views are handled differently, via a fixed-point procedure.'
        }
      ],
      uz: "SQL inson uchun qulay, lekin tizimning ichki ko'rinishi sifatida mos emas; shuning uchun so'rov kengaytirilgan relyatsion algebraga o'giriladi. Parser sintaksisni va jadval nomlarini tekshiradi, tahlil daraxtini (parse tree) quradi, view larni ularning ta'rifi bilan almashtiradi."
    },
    {
      heading: 'Many ways to evaluate one query',
      body:
        'A query can usually be answered in many ways. An SQL query can be written in several ways, each SQL query can be translated into relational algebra in several ways, and each relational-algebra operation can be executed by several **algorithms**.\n\nExample:\nselect salary from instructor where salary < 75000;\n\ncan be translated into either\n• σ salary<75000 (π salary (instructor))\n• π salary (σ salary<75000 (instructor))\n\nTo execute the selection we may **scan every tuple** of instructor looking for salary < 75000, or, if a **B+-tree index on salary** is available, use the index to locate the tuples.',
      callouts: [
        {
          tone: 'info',
          text: 'The relational-algebra expression specifies only partially how to evaluate a query: it says what to compute, not which algorithm or index to use.'
        }
      ],
      uz: "Bitta so'rovni turli relyatsion algebra ifodalariga o'girish va har bir amalni turli algoritmlar bilan bajarish mumkin. Masalan, tanlashni butun jadvalni ko'rib chiqish yoki salary ustidagi B+-daraxt indeksi orqali bajarish mumkin."
    },
    {
      heading: 'Evaluation primitives, plans and the execution engine',
      body:
        'To specify fully how to evaluate a query, we **annotate** the relational-algebra expression with instructions: which **algorithm** to use for an operation, or which **index or indices** to use.\n\n• A relational-algebra operation annotated with instructions on how to evaluate it is an **evaluation primitive**.\n• A **sequence of primitive operations** that can be used to evaluate a query is a **query-execution plan** (or **query-evaluation plan**).\n• The **query-execution engine** takes a query-evaluation plan, executes it, and returns the answers to the query.',
      callouts: [
        {
          tone: 'example',
          title: 'Figure 12.2: an evaluation plan',
          text: 'π salary\n  ↑\nσ salary < 75000; use index 1\n  ↑\ninstructor\nThe selection is annotated with the index to use ("index 1"), turning it into an evaluation primitive.'
        }
      ],
      uz: "Baholash primitivi — qanday bajarilishi (algoritm yoki indeks) ko'rsatilgan relyatsion algebra amali. Bunday primitivlar ketma-ketligi so'rovni bajarish rejasi (query-evaluation plan) deyiladi. Bajarish mexanizmi (execution engine) rejani bajarib, javobni qaytaradi."
    },
    {
      heading: 'Query optimization and the role of cost',
      body:
        'Different evaluation plans for the same query can have **very different costs**. Users are **not expected** to write queries in a way that suggests the most efficient plan; it is the **responsibility of the system** to construct a plan that **minimizes the cost** of evaluation. This task is **query optimization** (Chapter 13). Once the plan is chosen, the query is evaluated with it and the result is output.\n\nTo optimize, the optimizer must know the **cost of each operation**. The exact cost is hard to compute (it depends on parameters such as the memory actually available), but a **rough estimate** is possible.\n\nSeveral operations can be grouped into a **pipeline**, in which each operation starts working on its input tuples **even as they are being generated** by another operation; pipelining avoids writing intermediate results to disk (Section 12.7).',
      callouts: [
        {
          tone: 'warning',
          title: 'The steps are representative',
          text: 'Not all databases follow exactly these steps. For instance, several databases use an annotated parse-tree representation based on the structure of the SQL query instead of relational algebra. The concepts are still the basis of query processing.'
        }
      ],
      uz: "Turli rejalar narxi juda farq qiladi. Eng arzon rejani tanlash foydalanuvchining emas, tizimning vazifasi — bu so'rovni optimallashtirish. Buning uchun har bir amalning taxminiy narxi kerak. Pipeline da amallar oldingi amal natijasini u hosil bo'layotgan paytdayoq ishlay boshlaydi."
    },
    {
      heading: 'Measures of query cost',
      body:
        'Query cost can be measured in terms of several **resources**: **disk accesses**, **CPU time** to execute the query, and, in a distributed or parallel database, the **cost of communication**.\n\nIn large database systems, **disk access is usually the most important cost**: disk accesses are slow compared with in-memory operations, and CPU speeds have been improving much faster than disk speeds, so disk time will likely keep dominating. CPU time is also harder to estimate because it depends on low-level details of the code. Real optimizers do consider CPU cost, but **for simplicity the book ignores CPU cost and uses only disk-access cost**.',
      uz: "So'rov narxi disk murojaatlari, CPU vaqti va taqsimlangan tizimlarda aloqa narxidan iborat. Katta tizimlarda eng muhimi — disk murojaati, chunki u xotiradagi amallardan ancha sekin. Kitob soddalik uchun faqat disk narxini hisoblaydi."
    },
    {
      heading: 'The cost formula: block transfers and seeks',
      body:
        'Cost is estimated from the **number of block transfers** from disk and the **number of disk seeks**.\n\n• **tT** = average time to **transfer one block** of data.\n• **tS** = average **block-access time** = **disk seek time + rotational latency**.\n\nAn operation that transfers **b** blocks and performs **S** seeks takes:\n\n**b × tT + S × tS** seconds\n\ntT and tS must be **calibrated** for the disk system. Typical high-end values: **tS = 4 ms**, **tT = 0.1 ms** (4-kilobyte blocks, 40 megabytes per second transfer rate). Some systems run test seeks and transfers during installation to estimate them.',
      callouts: [
        {
          tone: 'example',
          title: 'Worked examples (tS = 4 ms, tT = 0.1 ms)',
          text: '100 blocks read sequentially with 1 seek: 100 × 0.1 + 1 × 4 = 10 + 4 = 14 ms\n1000 blocks with 10 seeks: 1000 × 0.1 + 10 × 4 = 100 + 40 = 140 ms\n200 blocks with 5 seeks: 200 × 0.1 + 5 × 4 = 20 + 20 = 40 ms\n400 blocks, each needing its own seek: 400 × 0.1 + 400 × 4 = 40 + 1600 = 1640 ms\nA seek costs as much as 40 block transfers, so avoiding seeks matters a lot.'
        },
        {
          tone: 'tip',
          title: 'Where 0.1 ms comes from',
          text: 'Transferring a 4 KB block at 40 MB per second takes 4 KB / 40,000 KB per s = 0.0001 s = 0.1 ms.'
        }
      ],
      uz: "Narx = b × tT + S × tS, bu yerda b — o'tkazilgan bloklar soni, S — qidiruvlar (seek) soni. tT — bitta blokni o'tkazish vaqti (taxminan 0.1 ms), tS — qidiruv vaqti va aylanish kechikishi yig'indisi (taxminan 4 ms)."
    },
    {
      heading: 'Refinements and assumptions of the cost model',
      body:
        'Assumptions the book makes when presenting cost estimates:',
      points: [
        '**Reads vs writes**: block writes are typically about **twice as expensive** as reads, because disks **read sectors back after writing** to verify success. The book ignores this distinction for simplicity.',
        '**Final result not included**: estimates do not include the cost of **writing the final result** of an operation back to disk; that is counted separately when needed.',
        '**Buffer size matters**: all algorithm costs depend on the size of the main-memory buffer.',
        '**Best case**: all data fits in the buffers and the disk need not be accessed again.',
        '**Worst case**: the buffer holds only a few blocks, **about one block per relation**. The book **generally assumes the worst case**.'
      ],
      uz: "Yozish o'qishdan taxminan ikki barobar qimmat (yozilgandan keyin tekshirish uchun qayta o'qiladi), lekin kitob buni hisobga olmaydi. Yakuniy natijani diskka yozish narxi kiritilmaydi. Odatda eng yomon holat — har bir jadval uchun bufferda bitta blok — qabul qilinadi."
    }
  ],
  keyTerms: [
    {
      term: 'Query processing',
      definition:
        'The range of activities involved in extracting data from a database: translating high-level queries, query-optimizing transformations, and actual evaluation of queries.'
    },
    {
      term: 'Parsing and translation',
      definition:
        'The first step: check syntax and relation names, build a parse tree and translate it into a relational-algebra expression (replacing views by their definitions).'
    },
    {
      term: 'Parse tree',
      definition: 'The tree representation of a query built by the parser, which is then translated into relational algebra.'
    },
    {
      term: 'Extended relational algebra',
      definition: 'The internal representation of queries used by the system, more useful than SQL for processing.'
    },
    {
      term: 'Materialized view',
      definition: 'A view whose defining expression has already been evaluated and stored, so the stored relation is used directly during translation.'
    },
    {
      term: 'Evaluation primitive',
      definition: 'A relational-algebra operation annotated with instructions on how to evaluate it (algorithm, index to use).',
      example: 'σ salary < 75000; use index 1'
    },
    {
      term: 'Query-evaluation plan',
      definition: 'A sequence of primitive operations that can be used to evaluate a query; also called a query-execution plan.'
    },
    {
      term: 'Query-execution engine',
      definition: 'The component that takes a query-evaluation plan, executes it, and returns the answers to the query.'
    },
    {
      term: 'Query optimization',
      definition: 'The system\'s task of constructing a query-evaluation plan that minimizes the cost of query evaluation.'
    },
    {
      term: 'Pipeline',
      definition:
        'A group of operations in which each starts working on its input tuples even as they are being generated by another operation, avoiding writing intermediate results to disk.'
    },
    {
      term: 'Block transfer time (tT)',
      definition: 'The average time for the disk subsystem to transfer one block of data.',
      example: 'About 0.1 ms for a 4 KB block at 40 MB/s'
    },
    {
      term: 'Block-access time (tS)',
      definition: 'The average time to reach a block: disk seek time plus rotational latency.',
      example: 'About 4 ms on a high-end disk'
    },
    {
      term: 'Disk-access cost formula',
      definition: 'An operation that transfers b blocks and performs S seeks takes b × tT + S × tS seconds.',
      example: '1000 blocks, 10 seeks: 100 ms + 40 ms = 140 ms'
    },
    {
      term: 'Worst-case buffer assumption',
      definition: 'The buffer can hold only a few blocks of data, approximately one block per relation; the book generally assumes this case.'
    }
  ],
  frameworks: [
    {
      title: 'Basic steps in query processing',
      items: [
        { label: '1. Parsing and translation', detail: 'SQL → parse tree → relational-algebra expression' },
        { label: '2. Optimization', detail: 'choose the cheapest evaluation plan using statistics about data' },
        { label: '3. Evaluation', detail: 'the execution engine runs the plan and returns the output' }
      ],
      mnemonic: 'P-O-E: "Parse, Optimize, Evaluate"'
    },
    {
      title: 'What the parser and translator does',
      items: [
        { label: 'Check syntax', detail: 'of the user\'s query' },
        { label: 'Verify relation names', detail: 'they must exist in the database' },
        { label: 'Build a parse tree', detail: 'internal tree form of the query' },
        { label: 'Translate to relational algebra', detail: 'extended RA expression' },
        { label: 'Expand views', detail: 'replace by defining RA expression (not for materialized views)' }
      ]
    },
    {
      title: 'Why one query has many evaluation methods',
      items: [
        { label: 'Several SQL formulations', detail: 'the same query can be written in different SQL' },
        { label: 'Several RA translations', detail: 'e.g. σ then π, or π then σ' },
        { label: 'Several algorithms per operation', detail: 'e.g. full scan vs B+-tree index for a selection' }
      ]
    },
    {
      title: 'Resources that make up query cost',
      items: [
        { label: 'Disk accesses', detail: 'usually the dominant cost; the only one used in the book' },
        { label: 'CPU time', detail: 'harder to estimate; ignored for simplicity' },
        { label: 'Communication', detail: 'in distributed or parallel databases' }
      ]
    },
    {
      title: 'Cost model parameters',
      items: [
        { label: 'b', detail: 'number of blocks transferred' },
        { label: 'S', detail: 'number of seeks' },
        { label: 'tT', detail: 'time to transfer one block (~0.1 ms)' },
        { label: 'tS', detail: 'seek time + rotational latency (~4 ms)' },
        { label: 'Cost', detail: 'b × tT + S × tS' }
      ]
    },
    {
      title: 'Simplifying assumptions in cost estimates',
      items: [
        { label: 'Ignore CPU cost', detail: 'count only disk accesses' },
        { label: 'Reads = writes', detail: 'writes are really ~2× as expensive (read-back verification)' },
        { label: 'Exclude final write', detail: 'writing the final result is counted separately' },
        { label: 'Worst-case buffer', detail: 'about one block per relation in memory' }
      ]
    }
  ],
  examTips: [
    'Memorize the order: parsing and translation, then optimization, then evaluation. The optimizer uses statistics about data; the evaluation engine uses the data itself.',
    'Know the vocabulary chain: evaluation primitive (one annotated operation) → query-evaluation/execution plan (sequence of primitives) → query-execution engine (runs the plan).',
    'Choosing the cheapest plan is the system\'s job (query optimization), not the user\'s.',
    'Be ready to compute b × tT + S × tS. With tS = 4 ms and tT = 0.1 ms, one seek costs as much as 40 block transfers.',
    'tS is seek time plus rotational latency; tT is the transfer time of one block.',
    'Remember the assumptions: CPU ignored, reads and writes treated equally (writes really ~2×), final result write not included, worst-case buffer of about one block per relation.',
    'Views are replaced by their defining RA expressions during translation, except materialized views (stored relation used) and recursive views (fixed-point procedure).'
  ],
  quiz: [
    {
      id: 't07-query-processing-q1',
      type: 'mcq',
      question: 'What is the correct order of the basic steps in query processing?',
      options: [
        'Optimization, parsing and translation, evaluation',
        'Parsing and translation, evaluation, optimization',
        'Parsing and translation, optimization, evaluation',
        'Evaluation, optimization, parsing and translation'
      ],
      answer: 2,
      explanation: 'The query is first parsed and translated to relational algebra, then optimized into an execution plan, then evaluated.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-q2',
      type: 'mcq',
      question: 'Which internal representation of a query does the book describe as more useful than SQL?',
      options: ['Extended relational algebra', 'Tuple relational calculus', 'An E-R diagram', 'Machine code'],
      answer: 0,
      explanation: 'SQL is good for humans but ill suited as an internal representation; one based on the extended relational algebra is more useful.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-q3',
      type: 'mcq',
      question: 'Which of the following is NOT a task of the parser and translator?',
      options: [
        'Checking the syntax of the query',
        'Verifying that relation names exist in the database',
        'Choosing which index to use for a selection',
        'Replacing a view by the expression that defines it'
      ],
      answer: 2,
      explanation: 'Choosing algorithms and indices belongs to producing the evaluation plan (optimization), not to parsing and translation.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-q4',
      type: 'mcq',
      question: 'If a query refers to an ordinary (non-materialized, non-recursive) view, the translation phase:',
      options: [
        'Rejects the query',
        'Replaces all uses of the view by the relational-algebra expression defining the view',
        'Reads the stored contents of the view',
        'Asks the user to rewrite the query'
      ],
      answer: 1,
      explanation: 'Views are expanded into their defining relational-algebra expressions during translation.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-q5',
      type: 'mcq',
      question: 'How is a materialized view handled during translation?',
      options: [
        'Its defining expression is substituted like any view',
        'It is evaluated with a fixed-point procedure',
        'The stored relation is used, since its expression has already been evaluated',
        'It is ignored'
      ],
      answer: 2,
      explanation: 'For a materialized view the defining expression has already been evaluated and stored, so the stored relation can be used directly. Recursive views use a fixed-point procedure.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-q6',
      type: 'mcq',
      question: 'Which pair of relational-algebra expressions are both valid translations of "select salary from instructor where salary < 75000"?',
      options: [
        'σ salary<75000 (π salary (instructor)) and π salary (σ salary<75000 (instructor))',
        'π salary<75000 (σ salary (instructor)) and σ salary (instructor)',
        'σ salary (instructor) and π salary<75000 (instructor)',
        'π salary (instructor) and σ salary<75000 (instructor)'
      ],
      answer: 0,
      explanation: 'The book gives exactly these two: project then select, or select then project. Both return the salaries below 75000.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-q7',
      type: 'mcq',
      question: 'A relational-algebra operation annotated with instructions on how to evaluate it is called a(n):',
      options: ['Query-execution engine', 'Evaluation primitive', 'Parse tree', 'Pipeline'],
      answer: 1,
      explanation: 'Annotations state the algorithm or index to use; the annotated operation is an evaluation primitive.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-q8',
      type: 'mcq',
      question: 'A query-evaluation plan is:',
      options: [
        'The SQL text written by the user',
        'A sequence of primitive operations that can be used to evaluate a query',
        'The set of statistics about the data',
        'The list of indices in the database'
      ],
      answer: 1,
      explanation: 'A query-execution (evaluation) plan is a sequence of evaluation primitives; the execution engine runs it.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-q9',
      type: 'mcq',
      question: 'Whose responsibility is it to find the most efficient evaluation plan for a query?',
      options: [
        'The user who writes the query',
        'The database administrator, for every query',
        'The system (query optimization)',
        'The application programmer'
      ],
      answer: 2,
      explanation: 'Users are not expected to write queries that suggest the best plan; the system constructs a plan that minimizes cost.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-q10',
      type: 'mcq',
      question: 'In large database systems, which cost is usually the most important?',
      options: ['CPU time', 'Communication cost', 'Disk access cost', 'Memory allocation cost'],
      answer: 2,
      explanation: 'Disk accesses are slow compared to in-memory operations, and CPU speeds have improved much faster than disk speeds.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-q11',
      type: 'mcq',
      question: 'With tT = 0.1 ms and tS = 4 ms, what does an operation that transfers 200 blocks and performs 5 seeks cost?',
      options: ['20.5 ms', '24 ms', '40 ms', '820 ms'],
      answer: 2,
      explanation: '200 × 0.1 + 5 × 4 = 20 + 20 = 40 ms.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-q12',
      type: 'mcq',
      question: 'Why are block writes typically about twice as expensive as block reads?',
      options: [
        'Writes need two seeks',
        'Disk systems read sectors back after writing to verify the write',
        'Writes must also update every index',
        'Writes use a slower transfer rate'
      ],
      answer: 1,
      explanation: 'The disk reads the sector back after writing it to check that the write succeeded. The book ignores this difference for simplicity.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-q13',
      type: 'mcq',
      question: 'When presenting cost estimates, the book generally assumes:',
      options: [
        'All data fits in the buffer',
        'The buffer holds only about one block per relation',
        'The buffer holds exactly half of each relation',
        'No buffer is used at all'
      ],
      answer: 1,
      explanation: 'The worst case is assumed: the buffer can hold only a few blocks, approximately one block per relation.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-q14',
      type: 'mcq',
      question: 'The average block-access time tS consists of:',
      options: [
        'Transfer time plus CPU time',
        'Disk seek time plus rotational latency',
        'Rotational latency plus write verification',
        'Seek time only'
      ],
      answer: 1,
      explanation: 'tS = seek time + rotational latency; tT is the separate per-block transfer time.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-q15',
      type: 'mcq',
      question: 'Why does the book ignore CPU cost in its estimates?',
      options: [
        'CPU cost is always zero',
        'Real optimizers never consider CPU cost',
        'CPU time is harder to estimate and disk time dominates',
        'CPU cost is included in tT'
      ],
      answer: 2,
      explanation: 'CPU time depends on low-level code details and is harder to estimate, and disk activity dominates total time. Real optimizers do consider CPU cost.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-q16',
      type: 'mcq',
      question: 'In Figure 12.1, which component uses "statistics about data" to produce the execution plan?',
      options: ['The parser and translator', 'The optimizer', 'The evaluation engine', 'The buffer manager'],
      answer: 1,
      explanation: 'The optimizer takes the relational-algebra expression and statistics about the data and outputs the execution plan; the evaluation engine then runs it on the data.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-q17',
      type: 'mcq',
      question: 'How are recursive views handled during query processing?',
      options: [
        'Like materialized views',
        'Via a fixed-point procedure',
        'They are not allowed in queries',
        'By replacing them with a single selection'
      ],
      answer: 1,
      explanation: 'The footnote says recursive views are handled differently, via a fixed-point procedure (Section 5.4).',
      difficulty: 'hard'
    },
    {
      id: 't07-query-processing-t1',
      type: 'tf',
      question: 'SQL is well suited to be the system\'s internal representation of a query.',
      answer: false,
      explanation: 'SQL suits humans but is ill suited as the internal representation; the system uses extended relational algebra.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-t2',
      type: 'tf',
      question: 'All database systems follow exactly the same query-processing steps described in the book.',
      answer: false,
      explanation: 'The steps are representative only; some databases use an annotated parse-tree representation instead of relational algebra.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-t3',
      type: 'tf',
      question: 'A relational-algebra expression fully specifies how a query is to be evaluated.',
      answer: false,
      explanation: 'It specifies evaluation only partially; it must be annotated with algorithms and indices to become an evaluation plan.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-t4',
      type: 'tf',
      question: 'Users are expected to write their queries in a way that suggests the most efficient evaluation plan.',
      answer: false,
      explanation: 'It is the system\'s responsibility (query optimization) to find a plan that minimizes cost.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-t5',
      type: 'tf',
      question: 'The book\'s cost estimates include the cost of writing the final result of an operation back to disk.',
      answer: false,
      explanation: 'The cost of writing the final result is not included; it is taken into account separately where required.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-t6',
      type: 'tf',
      question: 'In a pipeline, each operation starts working on its input tuples even as they are being generated by another operation.',
      answer: true,
      explanation: 'Pipelining lets operations run together and avoids writing intermediate results to disk.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-t7',
      type: 'tf',
      question: 'In a distributed or parallel database system, the cost of communication is one of the resources that make up query cost.',
      answer: true,
      explanation: 'Query cost can include disk accesses, CPU time and, in distributed/parallel systems, communication.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-t8',
      type: 'tf',
      question: 'Typical values for a high-end disk given in the book are tS = 4 milliseconds and tT = 0.1 milliseconds.',
      answer: true,
      explanation: 'These assume a 4-kilobyte block size and a transfer rate of 40 megabytes per second.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-t9',
      type: 'tf',
      question: 'Block writes are typically cheaper than block reads.',
      answer: false,
      explanation: 'Writes are typically about twice as expensive as reads because sectors are read back to verify the write.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-t10',
      type: 'tf',
      question: 'The book generally assumes the best case, in which all data can be read into the buffers.',
      answer: false,
      explanation: 'It generally assumes the worst case: only about one block per relation fits in the buffer.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-t11',
      type: 'tf',
      question: 'If a B+-tree index exists on salary, a selection on salary < 75000 can use the index instead of scanning every tuple of instructor.',
      answer: true,
      explanation: 'This is the book\'s example of two different algorithms for the same relational-algebra operation.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-f1',
      type: 'fill',
      question: 'A more useful internal representation of a query than SQL is one based on the extended ____.',
      answer: ['relational algebra', 'relational-algebra'],
      explanation: 'The parser translates the query into an extended relational-algebra expression.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-f2',
      type: 'fill',
      question: 'The system constructs a ____ representation of the query, which it then translates into a relational-algebra expression.',
      answer: ['parse-tree', 'parse tree'],
      explanation: 'Parsing is similar to the work of a compiler\'s parser.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-f3',
      type: 'fill',
      question: 'A relational-algebra operation annotated with instructions on how to evaluate it is called an ____.',
      answer: ['evaluation primitive', 'evaluation primitives'],
      explanation: 'Annotations specify the algorithm or the index to use for the operation.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-f4',
      type: 'fill',
      question: 'A sequence of primitive operations that can be used to evaluate a query is called a query-execution plan or ____.',
      answer: ['query-evaluation plan', 'query evaluation plan', 'evaluation plan'],
      explanation: 'Both names are used in the book; Figure 12.2 shows an example.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-f5',
      type: 'fill',
      question: 'The ____ takes a query-evaluation plan, executes that plan, and returns the answers to the query.',
      answer: ['query-execution engine', 'query execution engine', 'execution engine', 'evaluation engine'],
      explanation: 'In Figure 12.1 it appears as the evaluation engine.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-f6',
      type: 'fill',
      question: 'The system\'s task of constructing a query-evaluation plan that minimizes the cost of query evaluation is called ____.',
      answer: ['query optimization', 'optimization', 'query optimisation'],
      explanation: 'Query optimization is covered in detail in Chapter 13.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-f7',
      type: 'fill',
      question: 'An operation that transfers b blocks and performs S seeks takes b × tT + S × ____ seconds.',
      answer: ['tS', 't_S', 'ts'],
      explanation: 'tS is the average block-access time (seek time + rotational latency); tT is the per-block transfer time.',
      difficulty: 'easy'
    },
    {
      id: 't07-query-processing-f8',
      type: 'fill',
      question: 'With tS = 4 ms and tT = 0.1 ms, transferring 1000 blocks with 10 seeks takes ____ ms.',
      answer: ['140', '140 ms'],
      explanation: '1000 × 0.1 + 10 × 4 = 100 + 40 = 140 ms.',
      difficulty: 'medium'
    },
    {
      id: 't07-query-processing-f9',
      type: 'fill',
      question: 'Grouping several operations so that each starts on its input tuples while they are still being produced by another operation is called a ____.',
      answer: ['pipeline', 'pipelining'],
      explanation: 'Pipelining avoids writing intermediate results to disk (Section 12.7).',
      difficulty: 'medium'
    }
  ]
} satisfies Topic
