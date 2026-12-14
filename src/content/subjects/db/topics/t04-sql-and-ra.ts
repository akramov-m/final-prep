import type { Topic } from '@/types/content'

export default {
  id: 't04-sql-and-ra',
  order: 4,
  title: 'SQL and Relational Algebra',
  slideFile: '04_SQL_and_Relational_Algebra.pdf',
  summary:
    'SQL and relational algebra are closely connected: a select-from-where query is the **multiset** expression Π[A1,…,An](σ[P](r1 × … × rm)), group by adds 𝒢 on top, and SQL join expressions map to algebra joins (Exercise 6.9). Watch the vocabulary trap (algebra **select** = SQL **where**), duplicates (algebra Π removes them, SQL select keeps them), and subqueries, which have no direct algebra operator. In a DBMS the parser translates SQL into relational algebra, the optimizer picks a cheap **query-evaluation plan**, and the evaluation engine runs it. You should be able to translate in **both directions**.',
  minutes: 70,
  objectives: [
    'Explain why the algebra select σ corresponds to SQL where, and SQL select corresponds to algebra Π.',
    'Translate select-from-where and group by/having queries into (multiset) relational algebra.',
    'Translate SQL join expressions (natural join, join … on, join … using, outer joins, as) into relational algebra (Exercise 6.9).',
    'Translate relational-algebra expressions back into SQL, including set operations, rename, aggregation and division.',
    'Rewrite common subquery patterns (in, exists, not exists, not in, all) using joins and set difference.',
    'Describe the query-processing steps (parsing and translation, optimization, evaluation) and define evaluation primitive, query-evaluation plan and query optimization.'
  ],
  sections: [
    {
      heading: 'The "select" vocabulary trap',
      body:
        'The term **select** means different things in relational algebra and SQL — "an unfortunate historical fact". In relational algebra, **select (σ)** chooses **rows**; it corresponds to the SQL **where** clause. The SQL **select** clause chooses **columns**; it corresponds to algebra **project (Π)**.\n\nThe **project** operation is unary and returns its argument relation with certain attributes left out. **Since a relation is a set, any duplicate rows are eliminated.** Example: Π[ID, name, salary](instructor) lists ID, name and salary of all 12 instructors, dropping dept_name (Figure 6.3).\n\nBecause the result of every relational operation is itself a relation, operations **compose**: "names of all instructors in the Physics department" is Π[name](σ[dept_name = "Physics"](instructor)).',
      callouts: [
        {
          tone: 'example',
          title: 'Same query both ways',
          text: 'Π[name](σ[dept_name = "Physics"](instructor))\n⇔\nselect distinct name\nfrom instructor\nwhere dept_name = \'Physics\''
        },
        {
          tone: 'warning',
          title: 'Duplicates',
          text: 'Π[dept_name](instructor) returns each department once (7 rows). select dept_name from instructor returns 12 rows (one per instructor). To get set semantics in SQL use select distinct; to model SQL exactly use the multiset algebra.'
        }
      ],
      uz: "Relyatsion algebradagi 'select' (σ) qatorlarni tanlaydi va SQL dagi where ga mos keladi. SQL dagi select esa ustunlarni tanlaydi, ya'ni algebradagi proyeksiya (Π) ga teng. Π takrorlangan qatorlarni o'chiradi, SQL select esa distinct yozilmasa takrorlarni saqlaydi."
    },
    {
      heading: 'Multiset relational algebra: modelling SQL duplicates',
      body:
        'SQL allows multiple copies of a tuple in input relations and results, and the SQL standard defines how many copies appear in the output. The **multiset relational algebra** models this:\n\n1. If there are c1 copies of t1 in r1 and t1 satisfies θ, there are **c1 copies** of t1 in σ[θ](r1).\n2. For **each copy** of t1 in r1 there is a copy of Π[A](t1) in Π[A](r1).\n3. If there are c1 copies of t1 in r1 and c2 copies of t2 in r2, there are **c1 × c2** copies of t1.t2 in r1 × r2.\n\nExample: r1(A, B) = {(1, a), (2, a)}, r2(C) = {(2), (3), (3)}: Π[B](r1) = {(a), (a)} and Π[B](r1) × r2 = {(a, 2), (a, 2), (a, 3), (a, 3), (a, 3), (a, 3)}.\n\nMultiset union, intersection and difference follow SQL (union all, intersect all, except all); aggregation is unchanged.',
      callouts: [
        {
          tone: 'info',
          title: 'Which SQL forms are set vs multiset?',
          text: 'select … (no distinct) → multiset Π\nselect distinct … → set Π\nunion / intersect / except → set ∪ ∩ − (duplicates removed)\nunion all / intersect all / except all → multiset versions'
        }
      ],
      uz: "SQL takroriy qatorlarga ruxsat beradi, shuning uchun uni aniq modellashtirish uchun multiset algebra ishlatiladi: σ nusxalar sonini saqlaydi, Π har bir nusxa uchun bitta natija beradi, × da nusxalar soni ko'paytiriladi. SQL dagi union/intersect/except takrorlarni o'chiradi, 'all' variantlari esa saqlaydi."
    },
    {
      heading: 'SQL → relational algebra: the basic templates',
      body:
        'A typical SQL query\n\nselect A1, A2, …, An\nfrom r1, r2, …, rm\nwhere P\n\nis equivalent to the multiset expression\n\n**Π[A1, A2, …, An](σ[P](r1 × r2 × … × rm))**\n\nIf the where clause is omitted, P is **true**.\n\nWith grouping,\n\nselect A1, A2, sum(A3)\nfrom r1, r2, …, rm\nwhere P\ngroup by A1, A2\n\nis equivalent to\n\n**A1, A2 𝒢[sum(A3)](Π[A1, A2, …, An](σ[P](r1 × r2 × … × rm)))**\n\n(the inner Π keeps whatever attributes the grouping and aggregates need).\n\n**Translation order:** from → × (or joins), where → σ, group by + aggregates → 𝒢, having → σ on top of 𝒢, select list → Π (outermost), distinct → set projection. order by has **no** algebra equivalent (relations are unordered).',
      callouts: [
        {
          tone: 'example',
          title: 'Worked example 1',
          text: 'select name, course_id\nfrom instructor, teaches\nwhere instructor.ID = teaches.ID and dept_name = \'Comp. Sci.\'\n→ Π[name, course_id](σ[instructor.ID = teaches.ID ∧ dept_name = "Comp. Sci."](instructor × teaches))\nequivalently Π[name, course_id](σ[dept_name = "Comp. Sci."](instructor ⋈ teaches))'
        },
        {
          tone: 'example',
          title: 'Worked example 2: group by with having',
          text: 'select dept_name, avg(salary) as avg_salary\nfrom instructor\ngroup by dept_name\nhaving avg(salary) > 42000\n→ σ[avg_salary > 42000](ρ[t(dept_name, avg_salary)](dept_name 𝒢[avg(salary)](instructor)))\nhaving filters GROUPS, so its σ goes above 𝒢; where filters ROWS, so its σ goes below 𝒢.'
        },
        {
          tone: 'warning',
          title: 'Pitfall: select-list arithmetic',
          text: 'select ID, salary / 12 from instructor needs generalized projection Π[ID, salary/12](instructor); a plain Π can only list attributes.'
        }
      ],
      uz: "select–from–where so'rovi Π[A1..An](σ[P](r1 × … × rm)) ga teng: from → ×, where → σ, select → Π. group by bo'lsa 𝒢 qo'shiladi; having esa 𝒢 natijasi ustida σ bo'ladi. order by uchun algebrada ekvivalent yo'q."
    },
    {
      heading: 'Translating SQL join expressions (Exercise 6.9)',
      body:
        'Join expressions in the from clause map to algebra joins:\n\n**r natural join s** → **r ⋈ s** (equate all common attributes, keep one copy of each).\n\n**r join s on P** (inner join on P) → **σ[P](r × s)**, i.e. the theta join **r ⋈[P] s**. Both copies of the common attributes are kept.\n\n**r join s using (A1, …, Ak)** → equate only A1…Ak and keep one copy of them:\nΠ[R ∪ S](σ[r.A1 = s.A1 ∧ … ∧ r.Ak = s.Ak](r × s)) — where the projection keeps a single copy of A1…Ak. If A1…Ak are exactly the common attributes this is just r ⋈ s.\n\n**r natural left / right / full outer join s** → **r ⟕ s**, **r ⟖ s**, **r ⟗ s**.\n**r left outer join s on P** → the theta outer join r ⟕[P] s, which equals (r ⋈[P] s) ∪ ((r − Π[R](r ⋈[P] s)) × {(null, …, null)}).\n\n**Table aliases** (from instructor as T, instructor as S) → **rename**: ρ[T](instructor) × ρ[S](instructor).\n\nSubqueries in the where or select clause **cannot be rewritten in such a straightforward manner**: there is no algebra operation equivalent to the subquery construct (extensions have been proposed).',
      callouts: [
        {
          tone: 'example',
          title: 'Self-join with rename',
          text: 'Names of instructors earning more than some instructor in Biology:\nselect distinct T.name\nfrom instructor as T, instructor as S\nwhere T.salary > S.salary and S.dept_name = \'Biology\'\n→ Π[T.name](σ[T.salary > S.salary ∧ S.dept_name = "Biology"](ρ[T](instructor) × ρ[S](instructor)))'
        },
        {
          tone: 'warning',
          title: 'Pitfall: natural join on an unintended attribute',
          text: 'student, course and instructor all have dept_name. student ⋈ takes ⋈ course also equates student.dept_name with course.dept_name, silently dropping students who took courses outside their own department. Project away the extra attribute first (e.g. Π[course_id](…)) or use a theta join.'
        }
      ],
      uz: "SQL join turlari algebraga shunday o'tadi: natural join → ⋈; join … on P → σ[P](r × s) (theta join); join … using → faqat ko'rsatilgan ustunlar bo'yicha tenglashtirish; outer join → ⟕ ⟖ ⟗; 'as' taxallusi → ρ. Ichki so'rovlar uchun to'g'ridan-to'g'ri algebra amali yo'q."
    },
    {
      heading: 'Rewriting common subquery patterns',
      body:
        'Although there is no general algebra operator for subqueries, the usual exam patterns can be rewritten by hand (assume set semantics, i.e. a distinct result):\n\n**in / exists** → join then project. "Instructors who teach some course":\nselect name from instructor where ID in (select ID from teaches)\n→ Π[name](instructor ⋈ Π[ID](teaches))\n\n**not in / not exists** → set difference. "Instructors (ID) who teach nothing":\nselect ID from instructor where ID not in (select ID from teaches)\n→ Π[ID](instructor) − Π[ID](teaches)\n\n**> all** → difference of "everyone" minus "those beaten by someone". "Instructors earning more than all Biology instructors":\nΠ[ID](instructor) − Π[T.ID](σ[T.salary ≤ S.salary](ρ[T](instructor) × ρ[S](σ[dept_name = "Biology"](instructor))))\n\n**> some** → join with a comparison: Π[T.ID](σ[T.salary > S.salary](ρ[T](instructor) × ρ[S](σ[dept_name = "Biology"](instructor))))\n\n**Scalar subquery with an aggregate** → compute the aggregate with 𝒢, then join. "Instructors with the maximum salary":\nΠ[name](instructor ⋈[salary = m] ρ[t(m)](𝒢[max(salary)](instructor)))',
      callouts: [
        {
          tone: 'tip',
          title: 'Why in becomes a join over Π[ID]',
          text: 'Projecting teaches to ID first means each instructor matches at most once, so the join does not create duplicates (in SQL, in never duplicates the outer row).'
        }
      ],
      uz: "Ichki so'rovlarni qo'lda o'girish mumkin: in/exists → join va proyeksiya; not in/not exists → ayirma (−); '> all' → hammadan kimdir ustun kelganlarni ayirish; agregatli ichki so'rov → avval 𝒢 bilan hisoblab, keyin join qilish."
    },
    {
      heading: 'Relational algebra → SQL (reverse direction)',
      body:
        'Every basic algebra operator has a direct SQL counterpart. Use select distinct to keep set semantics.\n\n**σ[P](r)** → select distinct … from r where P\n**Π[A, B](r)** → select distinct A, B from r\n**r × s** → from r, s (or r cross join s)\n**r ⋈ s** → from r natural join s\n**r ⋈[θ] s** → from r join s on θ\n**r ∪ s / r ∩ s / r − s** → (query) union / intersect / except (query)\n**ρ[x](E)** → E as x; ρ[x(A, B)](E) → column aliases\n**r ⟕ s / r ⟖ s / r ⟗ s** → natural left / right / full outer join\n**G 𝒢[F(A)](E)** → select G, F(A) from E group by G\n**r ← E** (assignment) → with r as (E)\n**r ÷ s** → double not exists (or except inside not exists)',
      callouts: [
        {
          tone: 'example',
          title: 'Division to SQL',
          text: 'Π[ID, course_id](takes) ÷ Π[course_id](σ[dept_name = "Biology"](course))\n→\nselect distinct S.ID\nfrom student as S\nwhere not exists (\n(select course_id from course where dept_name = \'Biology\')\nexcept\n(select T.course_id from takes as T where S.ID = T.ID))\nRead: there is no Biology course that S has not taken.'
        },
        {
          tone: 'example',
          title: 'Nested expression to SQL',
          text: 'Π[name](σ[building = "Watson"](instructor ⋈ department))\n→\nselect distinct name\nfrom instructor natural join department\nwhere building = \'Watson\''
        },
        {
          tone: 'tip',
          title: 'Inside-out strategy',
          text: 'Translate the innermost subexpression first (often as a with clause or a derived table in from), then wrap each outer operator around it.'
        }
      ],
      uz: "Teskari yo'nalish: σ → where, Π → select distinct, × → from r, s, ⋈ → natural join, ∪ ∩ − → union/intersect/except, ρ → as, 𝒢 → group by, ← → with, ÷ (bo'lish) → ikki marta not exists yoki not exists + except. Ichkaridan tashqariga qarab tarjima qiling."
    },
    {
      heading: 'Worked exercises (6.8, 6.10, 6.11)',
      body:
        '**University schema (6.10)**\na) Names of students who took at least one Comp. Sci. course:\nΠ[name](student ⋈ takes ⋈ Π[course_id](σ[dept_name = "Comp. Sci."](course)))\nSQL: select distinct name from student natural join takes where course_id in (select course_id from course where dept_name = \'Comp. Sci.\')\n\nb) IDs and names of students who have not taken any course offering before Spring 2009:\nΠ[ID, name](student) − Π[ID, name](student ⋈ σ[year < 2009](takes))\n\nc) Maximum instructor salary per department: dept_name 𝒢[max(salary)](instructor)\nSQL: select dept_name, max(salary) from instructor group by dept_name\n\nd) Lowest of those maxima:\n𝒢[min(max_sal)](ρ[t(dept_name, max_sal)](dept_name 𝒢[max(salary)](instructor)))\nSQL: select min(max_sal) from (select dept_name, max(salary) as max_sal from instructor group by dept_name) as t\n\n**Employee schema (Figure 6.22):** employee(person_name, street, city), works(person_name, company_name, salary), company(company_name, city), manages(person_name, manager_name).\n\n6.11 a) Π[person_name](σ[company_name = "First Bank Corporation"](works))\nb) Π[person_name, city](employee ⋈ σ[company_name = "First Bank Corporation"](works))\nc) Π[person_name, street, city](employee ⋈ σ[company_name = "First Bank Corporation" ∧ salary > 10000](works))\nd) Employees living in the same city as their company: Π[person_name](employee ⋈ works ⋈ company) — the natural join equates employee.city with company.city, which is exactly the condition wanted.\ne) Companies located in every city where Small Bank Corporation is located:\nΠ[company_name, city](company) ÷ Π[city](σ[company_name = "Small Bank Corporation"](company))\n\n6.8 a) Employees who work directly for Jones: Π[person_name](σ[manager_name = "Jones"](manages))\nc) Manager of the manager of Jones:\nΠ[m2.manager_name](σ[m1.person_name = "Jones" ∧ m1.manager_name = m2.person_name](ρ[m1](manages) × ρ[m2](manages)))\nSQL: select m2.manager_name from manages as m1, manages as m2 where m1.person_name = \'Jones\' and m1.manager_name = m2.person_name',
      callouts: [
        {
          tone: 'example',
          title: '6.8 d) earns more than all employees living in Mumbai',
          text: 'SQL: select person_name from works\nwhere salary > all (select salary from works natural join employee where city = \'Mumbai\')\nRA: Π[person_name](works) − Π[w.person_name](σ[w.salary ≤ m.salary](ρ[w](works) × ρ[m](Π[salary](works ⋈ σ[city = "Mumbai"](employee)))))'
        }
      ],
      uz: "Mashqlar: talabalar, xodimlar va kompaniyalar sxemasidagi so'rovlarni ikki yo'nalishda yozishni o'rganing. 'Hammasi' (every) — bo'lish (÷), 'hech qachon / yo'q' — ayirma (−), 'menejerning menejeri' — jadvalni ρ bilan ikki marta nomlab, o'zi bilan birlashtirish."
    },
    {
      heading: 'SQL to relational algebra inside the DBMS: query processing',
      body:
        'Query processing (Figure 12.1) has three basic steps:\n1. **Parsing and translation** — the parser checks syntax, verifies relation names, and the translator turns the SQL query into a **relational-algebra expression** (some systems instead use an annotated parse tree).\n2. **Optimization** — the optimizer, using **statistics about the data**, chooses an **execution plan**.\n3. **Evaluation** — the **evaluation engine** executes the plan and returns the query output.\n\nOne SQL query can be translated into several equivalent algebra expressions. For\n\nselect salary\nfrom instructor\nwhere salary < 75000\n\nboth **σ[salary < 75000](Π[salary](instructor))** and **Π[salary](σ[salary < 75000](instructor))** are correct.\n\nAn algebra expression only partially specifies evaluation: each operation can use different algorithms (scan every tuple, or use a **B+-tree index on salary**). A relational-algebra operation **annotated with instructions** on how to evaluate it (algorithm, index) is an **evaluation primitive**. A sequence of primitive operations that evaluates a query is a **query-execution plan** (query-evaluation plan); Figure 12.2 shows Π[salary] over σ[salary < 75000; use index 1] over instructor. The **query-execution engine** takes the plan, executes it and returns the answers.\n\nDifferent plans have different **costs**. Users are not expected to write the most efficient form; the system constructs a plan that **minimizes the cost** — this is **query optimization** (Chapter 13). The optimizer needs a rough **estimate of each operation\'s cost**, since the exact cost depends on many parameters such as available memory. Several operations may be **pipelined**, each starting on its input tuples while they are still being generated, to avoid writing intermediate results to disk.',
      callouts: [
        {
          tone: 'info',
          title: 'Figure 12.1 flow',
          text: 'query → parser and translator → relational-algebra expression → optimizer (uses statistics about data) → execution plan → evaluation engine (reads data) → query output'
        }
      ],
      uz: "DBMS ichida SQL so'rovi avval tahlil qilinib relyatsion algebra ifodasiga o'giriladi, so'ng optimizator statistikadan foydalanib eng arzon bajarish rejasini tanlaydi, keyin baholash mexanizmi rejani bajaradi. Qanday algoritm yoki indeks ishlatilishi ko'rsatilgan amal 'evaluation primitive', ularning ketma-ketligi esa 'query-evaluation plan' deyiladi."
    }
  ],
  keyTerms: [
    {
      term: 'Select operation (σ)',
      definition: 'Relational-algebra operation that chooses the tuples satisfying a predicate; corresponds to the SQL where clause, not to SQL select.',
      example: 'σ[dept_name = "Physics"](instructor)'
    },
    {
      term: 'Project operation (Π)',
      definition: 'Unary operation returning its argument relation with certain attributes left out; as a relation is a set, duplicate rows are eliminated. Corresponds to the SQL select clause.',
      example: 'Π[ID, name, salary](instructor)'
    },
    {
      term: 'Composition of relational operations',
      definition: 'Because the result of a relational operation is itself a relation, operations can be nested.',
      example: 'Π[name](σ[dept_name = "Physics"](instructor))'
    },
    {
      term: 'Multiset relational algebra',
      definition: 'Relational algebra over multisets that models SQL duplicate semantics (σ keeps copies, Π keeps one copy per input, × multiplies counts).'
    },
    {
      term: 'Theta join (⋈[θ])',
      definition: 'r ⋈[θ] s = σ[θ](r × s); the algebra form of SQL "r join s on θ".'
    },
    {
      term: 'join … using',
      definition: 'SQL join that equates only the listed common attributes and keeps a single copy of them.',
      example: 'student join takes using (ID)'
    },
    {
      term: 'Subquery',
      definition: 'A query nested in the where or select clause; there is no relational-algebra operation equivalent to it, so it cannot be translated in a straightforward way.'
    },
    {
      term: 'Query processing',
      definition: 'The activities involved in extracting data from a database: parsing and translation, optimization, and evaluation.'
    },
    {
      term: 'Parser and translator',
      definition: 'The component that checks the SQL query and translates it into an internal form, typically a relational-algebra expression.'
    },
    {
      term: 'Evaluation primitive',
      definition: 'A relational-algebra operation annotated with instructions on how to evaluate it (algorithm, index to use).',
      example: 'σ[salary < 75000; use index 1]'
    },
    {
      term: 'Query-evaluation plan',
      definition: 'A sequence of primitive operations that can be used to evaluate a query; also called query-execution plan.'
    },
    {
      term: 'Query-execution engine',
      definition: 'Takes a query-evaluation plan, executes it, and returns the answers to the query.'
    },
    {
      term: 'Query optimization',
      definition: 'The system\'s task of constructing a query-evaluation plan that minimizes the cost of query evaluation.'
    },
    {
      term: 'Pipelining',
      definition: 'Grouping operations so that each starts working on its input tuples while they are still being generated by another operation, avoiding writing intermediate results to disk.'
    },
    {
      term: 'Rename (ρ) and SQL as',
      definition: 'ρ[x](E) gives expression E the name x; it is how table aliases and self-joins (from instructor as T, instructor as S) are written in algebra.'
    },
    {
      term: 'Division (÷) in SQL',
      definition: 'SQL has no division operator; "for all" queries are written with not exists … except or double not exists.'
    }
  ],
  frameworks: [
    {
      title: 'SQL clause → relational algebra',
      items: [
        { label: 'from r1, …, rm', detail: 'r1 × … × rm (joins → ⋈, ⋈[θ], ⟕ …; as → ρ)' },
        { label: 'where P', detail: 'σ[P] (below grouping)' },
        { label: 'group by + aggregates', detail: 'G 𝒢[F(A)]' },
        { label: 'having Q', detail: 'σ[Q] above 𝒢' },
        { label: 'select list', detail: 'Π (generalized Π for expressions), outermost' },
        { label: 'distinct / no distinct', detail: 'set Π / multiset Π' },
        { label: 'order by', detail: 'no algebra equivalent' }
      ],
      mnemonic: 'F-W-G-H-S: From, Where, Group, Having, Select (inside → outside)'
    },
    {
      title: 'SQL join expressions → algebra (Exercise 6.9)',
      items: [
        { label: 'natural join', detail: 'r ⋈ s' },
        { label: 'join … on P', detail: 'σ[P](r × s) = r ⋈[P] s' },
        { label: 'join … using (A)', detail: 'equate only A; keep one copy of A' },
        { label: 'left / right / full outer join', detail: '⟕ / ⟖ / ⟗ (θ versions for on P)' },
        { label: 'r as T', detail: 'ρ[T](r)' }
      ]
    },
    {
      title: 'Relational algebra → SQL',
      items: [
        { label: 'σ', detail: 'where' },
        { label: 'Π', detail: 'select distinct' },
        { label: '× / ⋈', detail: 'from r, s / natural join' },
        { label: '∪ ∩ −', detail: 'union, intersect, except' },
        { label: 'ρ', detail: 'as' },
        { label: '𝒢', detail: 'group by + aggregate' },
        { label: '÷', detail: 'not exists (… except …)' },
        { label: '←', detail: 'with' }
      ]
    },
    {
      title: 'Subquery patterns → algebra',
      items: [
        { label: 'in / exists', detail: 'join with Π of the subquery, then Π' },
        { label: 'not in / not exists', detail: 'set difference −' },
        { label: '> some', detail: 'product with comparison σ, then Π' },
        { label: '> all', detail: 'all − those with ≤ some value' },
        { label: 'scalar aggregate', detail: 'compute with 𝒢, rename, join' }
      ]
    },
    {
      title: 'Steps in query processing (Figure 12.1)',
      items: [
        { label: '1. Parsing and translation', detail: 'SQL → relational-algebra expression' },
        { label: '2. Optimization', detail: 'uses statistics; chooses the cheapest execution plan' },
        { label: '3. Evaluation', detail: 'evaluation engine runs the plan, returns output' }
      ],
      mnemonic: 'P-O-E: Parse, Optimize, Evaluate'
    }
  ],
  examTips: [
    'Most likely question: "translate this SQL query into relational algebra". Build it inside out: × / joins for from, σ for where, 𝒢 for group by, σ for having, Π for select.',
    'Also practise the reverse: given an algebra expression, write SQL. Use select distinct to match set semantics, except for −, intersect for ∩, not exists/except for ÷.',
    'Never confuse algebra select (σ = rows = where) with SQL select (Π = columns).',
    'Duplicates: algebra Π removes duplicates, SQL select does not. If asked about the number of rows, check whether set or multiset semantics apply.',
    'For Exercise 6.9 know: natural join → ⋈, join on P → σ[P](r × s), using → equate only listed attributes, outer joins → ⟕ ⟖ ⟗, as → ρ.',
    'Subqueries have no direct algebra operator; rewrite in/exists as joins and not in/not exists as set difference.',
    'Watch for natural-join traps on shared attribute names (dept_name in student/course/instructor; city in employee/company — there it is intended).',
    'Know Figure 12.1 (parser and translator → optimizer → evaluation engine) and definitions: evaluation primitive, query-evaluation plan, query optimization; one SQL query can map to several equivalent algebra expressions.'
  ],
  quiz: [
    {
      id: 't04-sql-and-ra-q1',
      type: 'mcq',
      question: 'The relational-algebra select operation σ corresponds to which SQL clause?',
      options: ['select', 'from', 'group by', 'where'],
      answer: 3,
      explanation: 'Algebra select chooses rows by a predicate, which is what SQL where does. SQL select corresponds to Π.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-q2',
      type: 'mcq',
      question: 'The SQL select clause corresponds to which algebra operation?',
      options: ['Project Π', 'Select σ', 'Cartesian product ×', 'Rename ρ'],
      answer: 0,
      explanation: 'The select list chooses columns, as Π does.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-q3',
      type: 'mcq',
      question: 'select A1, A2 from r1, r2 where P is equivalent to which multiset algebra expression?',
      options: [
        'σ[A1, A2](Π[P](r1 × r2))',
        'Π[A1, A2](σ[P](r1 × r2))',
        'Π[A1, A2](r1 ⋈ r2)',
        'σ[P](Π[A1, A2](r1) × r2)'
      ],
      answer: 1,
      explanation: 'from → ×, where → σ[P], select → Π on top.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-q4',
      type: 'mcq',
      question: 'Which algebra expression is equivalent to: select A1, A2, sum(A3) from r1, r2 where P group by A1, A2?',
      options: [
        'Π[A1, A2](𝒢[sum(A3)](σ[P](r1 × r2)))',
        'σ[P](A1, A2 𝒢[sum(A3)](r1 × r2))',
        'A1, A2 𝒢[sum(A3)](Π[A1, A2, A3](σ[P](r1 × r2)))',
        'A3 𝒢[sum(A1, A2)](σ[P](r1 × r2))'
      ],
      answer: 2,
      explanation: 'Selection and projection happen first, then grouping on A1, A2 with sum(A3). Option B applies P after grouping, where its attributes may no longer exist.',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-q5',
      type: 'mcq',
      question: 'How is "r join s on P" written in relational algebra?',
      options: ['r ⋈ s', 'σ[P](r × s)', 'Π[P](r × s)', 'r ∪ s'],
      answer: 1,
      explanation: 'An inner join on a condition is the theta join r ⋈[P] s = σ[P](r × s).',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-q6',
      type: 'mcq',
      question: 'Which SQL construct corresponds to the rename operation ρ?',
      options: ['as', 'distinct', 'having', 'order by'],
      answer: 0,
      explanation: 'Table and column aliases with as are renames; they are needed for self-joins.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-q7',
      type: 'mcq',
      question: 'Which SQL query is equivalent to Π[ID](instructor) − Π[ID](teaches)?',
      options: [
        'select ID from instructor union select ID from teaches',
        'select ID from instructor natural join teaches',
        'select ID from instructor intersect select ID from teaches',
        'select ID from instructor except select ID from teaches'
      ],
      answer: 3,
      explanation: 'Set difference − is SQL except (a set operation, so duplicates are removed as in the algebra).',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-q8',
      type: 'mcq',
      question: 'Which SQL clause has NO equivalent in relational algebra?',
      options: ['where', 'group by', 'order by', 'from'],
      answer: 2,
      explanation: 'Relations are unordered sets (or multisets); sorting is not an algebra operation.',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-q9',
      type: 'mcq',
      question: 'Where does the σ for a having clause go in the algebra expression?',
      options: [
        'Below the Cartesian product',
        'Above the 𝒢 operation, filtering groups',
        'Below the 𝒢 operation, filtering rows',
        'having cannot be expressed'
      ],
      answer: 1,
      explanation: 'having filters the grouped/aggregated result, so it is a selection on top of 𝒢; where filters rows before grouping.',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-q10',
      type: 'mcq',
      question: 'select name from instructor where ID not in (select ID from teaches) is best expressed as:',
      options: [
        'Π[name](instructor ⋈ teaches)',
        'Π[name](instructor) − Π[name](teaches)',
        'Π[name](instructor ⋈ (Π[ID](instructor) − Π[ID](teaches)))',
        'Π[name](σ[ID ≠ ID](instructor × teaches))'
      ],
      answer: 2,
      explanation: 'not in → set difference on ID, then join back to get names. Option B is invalid because teaches has no name attribute.',
      difficulty: 'hard'
    },
    {
      id: 't04-sql-and-ra-q11',
      type: 'mcq',
      question: 'What is the first step of query processing in Figure 12.1?',
      options: ['Optimization', 'Evaluation', 'Index creation', 'Parsing and translation'],
      answer: 3,
      explanation: 'The parser and translator turn the query into a relational-algebra expression, then the optimizer and evaluation engine follow.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-q12',
      type: 'mcq',
      question: 'A relational-algebra operation annotated with instructions specifying how to evaluate it is called:',
      options: ['An evaluation primitive', 'A query-evaluation plan', 'A parse tree', 'A view'],
      answer: 0,
      explanation: 'A sequence of such evaluation primitives forms a query-evaluation plan.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-q13',
      type: 'mcq',
      question: 'Which pair of algebra expressions are both valid translations of: select salary from instructor where salary < 75000?',
      options: [
        'σ[salary < 75000](Π[salary](instructor)) and Π[salary](σ[salary < 75000](instructor))',
        'Π[salary < 75000](instructor) and σ[salary](instructor)',
        'σ[salary](Π[salary < 75000](instructor)) only',
        '𝒢[min(salary)](instructor) and σ[salary < 75000](instructor)'
      ],
      answer: 0,
      explanation: 'The book gives exactly these two; σ and Π can be swapped here because the predicate uses only salary.',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-q14',
      type: 'mcq',
      question: 'Whose responsibility is it to find an efficient evaluation plan?',
      options: [
        'The user writing the SQL query',
        'The database administrator for every query',
        'The system, via query optimization',
        'The application programmer'
      ],
      answer: 2,
      explanation: 'Users are not expected to write queries in the most efficient form; the system constructs a minimum-cost plan.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-q15',
      type: 'mcq',
      question: 'Which SQL is equivalent to Π[name](σ[building = "Watson"](instructor ⋈ department))?',
      options: [
        'select name from instructor where building = \'Watson\'',
        'select distinct name from instructor natural join department where building = \'Watson\'',
        'select distinct building from instructor natural join department where name = \'Watson\'',
        'select name from instructor, department group by building'
      ],
      answer: 1,
      explanation: 'Natural join for ⋈, where for σ, select distinct for set Π. instructor alone has no building attribute.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-q16',
      type: 'mcq',
      question: 'Which algebra expression finds companies located in every city where "Small Bank Corporation" is located (company(company_name, city))?',
      options: [
        'Π[company_name](company ⋈ σ[company_name = "Small Bank Corporation"](company))',
        'Π[company_name, city](company) − Π[city](σ[company_name = "Small Bank Corporation"](company))',
        'Π[company_name, city](company) ÷ Π[city](σ[company_name = "Small Bank Corporation"](company))',
        'Π[city](company) ÷ Π[company_name](company)'
      ],
      answer: 2,
      explanation: '"Every city" is a division query (Exercise 6.11 e).',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-q17',
      type: 'mcq',
      question: 'Why can Π[name](student ⋈ takes ⋈ course) give wrong answers for "students who took a Comp. Sci. course"-type queries?',
      options: [
        'Natural join is not associative',
        'course has no course_id attribute',
        'Projection cannot follow a join',
        'student and course both have dept_name, so the join also forces student.dept_name = course.dept_name'
      ],
      answer: 3,
      explanation: 'Natural join equates ALL common attributes. Project course to course_id first to avoid the unintended dept_name match.',
      difficulty: 'hard'
    },
    {
      id: 't04-sql-and-ra-t1',
      type: 'tf',
      question: 'In relational algebra the term select means the same thing as in SQL.',
      answer: false,
      explanation: 'Algebra select corresponds to SQL where — the book calls this an unfortunate historical fact.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-t2',
      type: 'tf',
      question: 'The relational-algebra project operation eliminates duplicate rows.',
      answer: true,
      explanation: 'A relation is a set, so duplicates are removed (unlike SQL select without distinct).',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-t3',
      type: 'tf',
      question: 'Since the result of a relational operation is itself a relation, operations can be composed.',
      answer: true,
      explanation: 'E.g. Π[name](σ[dept_name = "Physics"](instructor)).',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-t4',
      type: 'tf',
      question: 'select dept_name from instructor returns the same number of rows as Π[dept_name](instructor).',
      answer: false,
      explanation: 'SQL keeps duplicates (one row per instructor); Π removes them (one row per department). Use select distinct for equality.',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-t5',
      type: 'tf',
      question: 'Subqueries in the where clause can always be rewritten into relational algebra in a straightforward way.',
      answer: false,
      explanation: 'There is no algebra operation equivalent to the subquery construct.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-t6',
      type: 'tf',
      question: 'Join expressions in the from clause can be written using equivalent join expressions in relational algebra.',
      answer: true,
      explanation: 'natural join → ⋈, join on → θ-join, outer joins → ⟕ ⟖ ⟗.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-t7',
      type: 'tf',
      question: 'Each SQL query can be translated into exactly one relational-algebra expression.',
      answer: false,
      explanation: 'It can be translated in several ways, e.g. σ above or below Π in the salary < 75000 example.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-t8',
      type: 'tf',
      question: 'A relational-algebra expression fully specifies how a query is evaluated.',
      answer: false,
      explanation: 'It only partially specifies evaluation; each operation can use different algorithms or indices, which the plan annotates.',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-t9',
      type: 'tf',
      question: 'The query optimizer uses statistics about the data to choose an execution plan.',
      answer: true,
      explanation: 'Figure 12.1 shows statistics about data as input to the optimizer.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-t10',
      type: 'tf',
      question: 'Some databases use an annotated parse-tree representation instead of relational algebra during query processing.',
      answer: true,
      explanation: 'The book notes the steps are representative and not all systems follow them exactly.',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-t11',
      type: 'tf',
      question: 'In multiset relational algebra, if t1 has 2 copies in r1 and t2 has 3 copies in r2, then r1 × r2 has 5 copies of t1.t2.',
      answer: false,
      explanation: 'The counts multiply: 2 × 3 = 6 copies.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-t12',
      type: 'tf',
      question: 'SQL except corresponds to relational-algebra set difference.',
      answer: true,
      explanation: 'union ↔ ∪, intersect ↔ ∩, except ↔ −.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-t13',
      type: 'tf',
      question: 'SQL has a built-in division operator corresponding to ÷.',
      answer: false,
      explanation: 'Division must be written with not exists and except (or double not exists).',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-t14',
      type: 'tf',
      question: 'Pipelining lets an operation start working on its input tuples while they are still being generated, avoiding writing intermediate results to disk.',
      answer: true,
      explanation: 'This is how Section 12.7 coordinates multiple operations in a plan.',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-t15',
      type: 'tf',
      question: 'In Π[person_name](employee ⋈ works ⋈ company), the natural join equates the city of the employee with the city of the company.',
      answer: true,
      explanation: 'employee and company share the attribute city, so this expression answers "employees who live in the same city as the company they work for" (6.11 d).',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-f1',
      type: 'fill',
      question: 'The relational-algebra select operation corresponds to the SQL ____ clause.',
      answer: ['where'],
      explanation: 'Algebra select = SQL where; SQL select = algebra project.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-f2',
      type: 'fill',
      question: 'A sequence of primitive operations that can be used to evaluate a query is called a query-evaluation ____.',
      answer: ['plan'],
      explanation: 'Also called a query-execution plan.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-f3',
      type: 'fill',
      question: 'Constructing a query-evaluation plan that minimizes the cost of query evaluation is called query ____.',
      answer: ['optimization', 'optimisation'],
      explanation: 'It is the system\'s responsibility, not the user\'s.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-f4',
      type: 'fill',
      question: 'An SQL table alias such as "instructor as T" is written in relational algebra with the ____ operation.',
      answer: ['rename', 'ρ', 'rho'],
      explanation: 'ρ[T](instructor).',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-f5',
      type: 'fill',
      question: 'The SQL from clause listing r1, r2, …, rm becomes the Cartesian ____ of those relations.',
      answer: ['product'],
      explanation: 'r1 × r2 × … × rm.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-f6',
      type: 'fill',
      question: 'To make an SQL select behave like the duplicate-free algebra projection, add the keyword ____.',
      answer: ['distinct'],
      explanation: 'select distinct removes duplicate rows.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-f7',
      type: 'fill',
      question: 'The SQL operator not exists (or not in) is usually translated into relational-algebra set ____.',
      answer: ['difference', 'minus'],
      explanation: 'E.g. instructors who teach nothing: Π ID (instructor) − Π ID (teaches).',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-f8',
      type: 'fill',
      question: 'The component that executes a query-evaluation plan and returns the answers is the query-execution ____.',
      answer: ['engine', 'evaluation engine'],
      explanation: 'In Figure 12.1 it is labelled the evaluation engine.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-f9',
      type: 'fill',
      question: 'The SQL join written "r join s on P" is equivalent to σ P applied to the Cartesian product, also called a ____ join.',
      answer: ['theta', 'θ', 'conditional'],
      explanation: 'r ⋈θ s = σθ(r × s).',
      difficulty: 'medium'
    },
    {
      id: 't04-sql-and-ra-f10',
      type: 'fill',
      question: 'The step of query processing that turns SQL into a relational-algebra expression is parsing and ____.',
      answer: ['translation'],
      explanation: 'Performed by the parser and translator before optimization.',
      difficulty: 'easy'
    },
    {
      id: 't04-sql-and-ra-f11',
      type: 'fill',
      question: 'A relational-algebra operation annotated with how to evaluate it, such as which index to use, is called an evaluation ____.',
      answer: ['primitive'],
      explanation: 'Evaluation primitives combine into a query-evaluation plan.',
      difficulty: 'easy'
    }
  ]
} satisfies Topic
