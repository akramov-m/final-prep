import type { Topic } from '@/types/content'

export default {
  id: 't02-extended-relational-algebra',
  order: 2,
  title: 'Extended Relational Algebra',
  slideFile: '02_Extended_Relational_Algebra.pdf',
  summary:
    'Extended relational-algebra operations let us write queries that **cannot be expressed with the basic operations**: **generalized projection** (arithmetic and string expressions in the projection list) and **aggregation** 𝒢 (sum, avg, count, min, max, optionally per group). The chapter also shows that outer joins can be rewritten with basic operations, defines the **multiset relational algebra** that models SQL duplicates, and shows how a typical SQL select-from-where(-group by) query maps to an algebra expression.',
  minutes: 60,
  objectives: [
    'Rewrite a left outer join r ⟕ s using only basic operations (⋈, ∪, −, Π, ×) and a constant null tuple.',
    'Write and evaluate generalized projections such as Π[ID, name, dept_name, salary/12](instructor).',
    'Compute sum, avg, count, min, max and their -distinct variants on a multiset of values by hand.',
    'Write aggregation queries with and without grouping attributes using the general form G1,…,Gn 𝒢 F1(A1),…,Fm(Am)(E), and compute the result table.',
    'Explain the multiset relational algebra rules for selection, projection and Cartesian product and count the copies of each tuple in a result.',
    'Translate a basic SQL select-from-where and a group by query into (multiset) relational algebra.'
  ],
  sections: [
    {
      heading: 'Where extended operations fit',
      body:
        'Relational-algebra operations fall into three groups (chapter summary 6.4):\n\n**Basic operations**: select σ, project Π, union ∪, set difference −, Cartesian product ×, rename ρ.\n\n**Additional operations** that can be expressed in terms of the basic ones (they add convenience, not power): set intersection ∩, natural join ⋈, assignment ←, and the **outer joins** ⟕ ⟖ ⟗.\n\n**Extended operations**, some of which **add further expressive power**: **generalized projection** and **aggregation** 𝒢. These let us write queries that cannot be expressed using the basic relational-algebra operations, e.g. "the total salary of all instructors" — no combination of σ, Π, ∪, −, ×, ρ can add numbers together.',
      callouts: [
        {
          tone: 'info',
          title: 'Running example schema (university database)',
          text: 'instructor(ID, name, dept_name, salary)\ndepartment(dept_name, building, budget)\nteaches(ID, course_id, sec_id, semester, year)\ncourse(course_id, title, dept_name, credits)\nsection(course_id, sec_id, semester, year, building, room_number, time_slot_id)\nstudent(ID, name, dept_name, tot_cred)\ntakes(ID, course_id, sec_id, semester, year, grade)'
        }
      ],
      uz: "Relyatsion algebra amallari uch guruhga bo'linadi: asosiy (σ, Π, ∪, −, ×, ρ), qo'shimcha (∩, ⋈, ←, tashqi birlashmalar — ularni asosiy amallar bilan yozish mumkin) va kengaytirilgan (umumlashgan proyeksiya va agregatsiya 𝒢). Kengaytirilgan amallar asosiy amallar bilan yozib bo'lmaydigan so'rovlarni (masalan, yig'indi, o'rtacha) yozish imkonini beradi."
    },
    {
      heading: 'Outer joins and how to express them with basic operations',
      body:
        'A natural join r ⋈ s **loses** tuples that have no matching partner. The **outer joins** keep them and pad the missing attributes with **null**:\n\n**Left outer join** r ⟕ s: all of r ⋈ s, plus every tuple of r with no match in s, padded with nulls on the attributes of s.\n**Right outer join** r ⟖ s: symmetric — keeps unmatched tuples of s, padded with nulls on r\'s attributes.\n**Full outer join** r ⟗ s: keeps unmatched tuples from both sides.\n\nThe outer joins are not extra power: with schemas R (of r) and S (of s), the left outer join can be written with basic operations as:\n\n**r ⟕ s = (r ⋈ s) ∪ ((r − Π[R](r ⋈ s)) × {(null, …, null)})**\n\nwhere the constant relation {(null, …, null)} is on the schema **S − R** (the attributes of s that are not in r).\n\nRead it in three steps: (1) r ⋈ s gives the matched tuples; (2) r − Π[R](r ⋈ s) gives the tuples of r that did **not** match anything; (3) × with a single all-null tuple pads them with nulls on the s-only attributes, then ∪ puts both parts together.',
      callouts: [
        {
          tone: 'example',
          title: 'Worked example: instructor ⟕ teaches',
          text: 'Suppose instructor Mozart (15151, Music) teaches no course in teaches. instructor ⋈ teaches has no tuple for Mozart. instructor ⟕ teaches contains every matched (instructor, teaching) tuple plus\n(15151, Mozart, Music, 40000, null, null, null, null)\nso the course_id, sec_id, semester and year of Mozart are null.'
        },
        {
          tone: 'tip',
          title: 'Right and full outer join from the same idea',
          text: 'r ⟖ s = (r ⋈ s) ∪ ({(null, …, null)} × (s − Π[S](r ⋈ s))), with the null tuple on schema R − S.\nr ⟗ s = (r ⟕ s) ∪ (r ⟖ s).'
        },
        {
          tone: 'warning',
          title: 'Pitfall',
          text: 'Do not forget the projection Π[R] before the difference: r ⋈ s has the schema R ∪ S, and set difference needs both operands on the same schema.'
        }
      ],
      uz: "Tashqi birlashma (outer join) juftligi topilmagan qatorlarni ham saqlaydi va yetishmayotgan ustunlarni null bilan to'ldiradi. Chap tashqi birlashmani asosiy amallar bilan yozish mumkin: (r ⋈ s) ∪ ((r − Π[R](r ⋈ s)) × {(null,…,null)}). Ya'ni: mos kelganlar + mos kelmagan r qatorlari null bilan."
    },
    {
      heading: 'Generalized projection',
      body:
        'The **generalized-projection** operation extends projection by allowing **arithmetic and string functions** in the projection list:\n\n**Π[F1, F2, …, Fn](E)**\n\nwhere E is any relational-algebra expression and each Fi is an **arithmetic expression involving constants and attributes in the schema of E**. In the base case an Fi is just an attribute or a constant. Expressions may use +, −, ×, ÷ on numeric attributes, numeric constants and expressions that produce numbers. Generalized projection also allows operations on other data types, such as **concatenation of strings**.\n\nBook example: **Π[ID, name, dept_name, salary/12](instructor)** gives the ID, name, dept name and the **monthly salary** of each instructor. Each output tuple is computed from exactly one input tuple (it is still a tuple-by-tuple operation; it never combines several rows).',
      callouts: [
        {
          tone: 'example',
          title: 'Worked example',
          text: 'Instructor (22222, Einstein, Physics, 95000) becomes (22222, Einstein, Physics, 7916.67).\nInstructor (15151, Mozart, Music, 40000) becomes (15151, Mozart, Music, 3333.33).\nA 10% raise for everyone: Π[ID, name, dept_name, salary × 1.1](instructor).'
        },
        {
          tone: 'info',
          title: 'SQL equivalent',
          text: 'select ID, name, dept_name, salary / 12\nfrom instructor'
        }
      ],
      uz: "Umumlashgan proyeksiya oddiy proyeksiyadan farqli ravishda ustunlar ro'yxatida arifmetik ifodalar (+, −, ×, ÷) va satr amallarini (birlashtirish) ishlatishga ruxsat beradi. Masalan, Π[ID, name, dept_name, salary/12](instructor) har bir o'qituvchining oylik maoshini beradi."
    },
    {
      heading: 'Aggregate functions and multisets',
      body:
        '**Aggregate functions** take a **collection of values** and return a **single value**. On the collection {1, 1, 3, 4, 4, 11}:\n\n**sum** = 24\n**avg** = 4 (24 / 6)\n**count** = 6\n**min** = 1\n**max** = 11\n\nThe collections can contain **multiple occurrences** of a value and the order does not matter: such collections are called **multisets**. A **set** is a special case of a multiset with only one copy of each element.\n\nSometimes duplicates must be **eliminated before** aggregating. Then we append **"-distinct"** to the function name, e.g. **count-distinct**, sum-distinct, avg-distinct. On {1, 1, 3, 4, 4, 11}: count-distinct = 4 (values 1, 3, 4, 11), sum-distinct = 19, avg-distinct = 4.75.',
      callouts: [
        {
          tone: 'warning',
          title: 'Pitfall: min and max are not affected by distinct',
          text: 'min-distinct and max-distinct give the same answer as min and max. Only count, sum and avg can change when duplicates are removed.'
        },
        {
          tone: 'warning',
          title: 'Nulls in aggregates (SQL behaviour)',
          text: 'In SQL all aggregate functions except count(*) ignore null values in their input. If every input value is null (or the group is empty), count returns 0 and sum, avg, min, max return null. So avg over {100, null, 200} is 150, not 100.'
        }
      ],
      uz: "Agregat funksiya qiymatlar to'plamidan bitta qiymat qaytaradi: sum (yig'indi), avg (o'rtacha), count (soni), min, max. Takrorlanuvchi qiymatli to'plam multiset deyiladi. Takrorlarni olib tashlash uchun funksiya nomiga '-distinct' qo'shiladi, masalan count-distinct."
    },
    {
      heading: 'The aggregation operator 𝒢 (no grouping)',
      body:
        'The aggregate operation is written with the calligraphic letter **𝒢** ("calligraphic G"); its subscript names the aggregate function to apply.\n\n**𝒢[sum(salary)](instructor)** — the sum of salaries of all instructors. The result is a relation with **a single attribute and a single row**.\n\n**𝒢[average(salary)](instructor)** — the average salary of all instructors. Since nothing is written on the left of 𝒢, the **entire relation is treated as one group**.\n\n**Counting with duplicates removed.** "Find the total number of instructors who teach a course in the Spring 2010 semester": an instructor must be counted only once, however many sections she teaches:\n\n**𝒢[count-distinct(ID)](σ[semester = "Spring" ∧ year = 2010](teaches))**\n\nWith plain count, an instructor teaching two sections would be counted twice.',
      callouts: [
        {
          tone: 'example',
          title: 'Worked example with Figure 6.19 data',
          text: 'Salaries: 72000, 75000, 65000, 92000, 80000, 90000, 80000, 60000, 62000, 40000, 87000, 95000.\n𝒢[sum(salary)](instructor) = {(898000)}\n𝒢[count(ID)](instructor) = {(12)}\n𝒢[max(salary)](instructor) = {(95000)}\n𝒢[count-distinct(dept_name)](instructor) = {(7)}'
        },
        {
          tone: 'info',
          title: 'SQL equivalents',
          text: 'select sum(salary) from instructor\nselect count(distinct ID) from teaches where semester = \'Spring\' and year = 2010'
        }
      ],
      uz: "𝒢 belgisi agregatsiyani bildiradi. Chap tomonda guruhlash atributi yozilmasa, butun jadval bitta guruh hisoblanadi va natija bitta qator, bitta ustundan iborat bo'ladi. Bir o'qituvchini bir marta sanash uchun count-distinct(ID) ishlatiladi."
    },
    {
      heading: 'Aggregation with grouping',
      body:
        'To apply the aggregate to **groups** of tuples, write the grouping attributes on the **left** of 𝒢:\n\n**dept_name 𝒢[average(salary)](instructor)** — "Find the average salary in each department".\n\nFirst the tuples are partitioned by dept_name (Figure 6.19), then the aggregate is computed per group (Figure 6.20):\n\nBiology 72000\nComp. Sci. 77333\nElec. Eng. 80000\nFinance 85000\nHistory 61000\nMusic 40000\nPhysics 91000\n\n**General form:** G1, G2, …, Gn 𝒢[F1(A1), F2(A2), …, Fm(Am)](E)\n\nE is any relational-algebra expression; G1…Gn are the **grouping attributes**; each Fi is an aggregate function and each Ai an attribute name. The tuples of E are partitioned into groups such that:\n1. All tuples in a group have the **same** values for G1…Gn.\n2. Tuples in **different** groups have **different** values for G1…Gn.\n\nFor each group (g1, …, gn) the result has **one tuple (g1, …, gn, a1, …, am)** where ai is Fi applied to the multiset of Ai values in the group. So the result schema is the grouping attributes followed by one column per aggregate, and there is **exactly one result row per group**.\n\nIf the grouping list is **empty**, there is a single group containing all tuples — aggregation without grouping.',
      callouts: [
        {
          tone: 'example',
          title: 'Checking Figure 6.20 by hand',
          text: 'Comp. Sci. group: Katz 75000, Srinivasan 65000, Brandt 92000 → (75000 + 65000 + 92000) / 3 = 232000 / 3 ≈ 77333.\nFinance: (90000 + 80000) / 2 = 85000.\nHistory: (60000 + 62000) / 2 = 61000.\nPhysics: (87000 + 95000) / 2 = 91000.'
        },
        {
          tone: 'example',
          title: 'Several aggregates and naming the result',
          text: 'dept_name 𝒢[count(ID), max(salary)](instructor) gives (Comp. Sci., 3, 92000), (Finance, 2, 90000), (Music, 1, 40000), …\nAggregate columns have no name of their own; rename with ρ when you need to use them later:\nρ[dept_max(dept_name, max_sal)](dept_name 𝒢[max(salary)](instructor))'
        },
        {
          tone: 'example',
          title: 'Aggregate of an aggregate (Exercise 6.10 c, d)',
          text: 'c) Maximum salary per department:\ndept_name 𝒢[max(salary)](instructor)\nd) Lowest of these per-department maximums:\n𝒢[min(max_sal)](ρ[dept_max(dept_name, max_sal)](dept_name 𝒢[max(salary)](instructor)))\nWith Figure 6.19 data: maxima are 72000, 92000, 80000, 90000, 62000, 40000, 95000 → answer 40000 (Music).'
        },
        {
          tone: 'warning',
          title: 'Pitfall: only grouping attributes survive',
          text: 'The result of dept_name 𝒢[max(salary)](instructor) does NOT contain name. To find WHO earns the maximum, join the result back with instructor on dept_name and salary = max_sal.'
        }
      ],
      uz: "Guruhlash atributlari 𝒢 ning chap tomoniga yoziladi: dept_name 𝒢 average(salary)(instructor) har bir bo'lim uchun o'rtacha maoshni beradi. Bir guruhdagi qatorlarda guruhlash atributlari bir xil bo'ladi; har bir guruh natijada bitta qatorga aylanadi. Natijada faqat guruhlash atributlari va agregat ustunlar qoladi."
    },
    {
      heading: 'Multiset relational algebra',
      body:
        'Unlike pure relational algebra (which works on **sets**), **SQL allows multiple copies of a tuple** in input relations and in query results. To model this, the **multiset relational algebra** works on multisets. Its basic operations:\n\n1. **Selection**: if there are c1 copies of tuple t1 in r1 and t1 satisfies θ, then there are **c1 copies** of t1 in σ[θ](r1).\n2. **Projection**: for **each copy** of tuple t1 in r1 there is a copy of Π[A](t1) in Π[A](r1) — **duplicates are not removed**.\n3. **Cartesian product**: if there are c1 copies of t1 in r1 and c2 copies of t2 in r2, there are **c1 × c2 copies** of t1.t2 in r1 × r2.\n\nMultiset union, intersection and set difference are defined in a similar way, following SQL (union all, intersect all, except all). **There is no change in the definition of the aggregation operation** (it already worked on multisets).',
      callouts: [
        {
          tone: 'example',
          title: 'Book example',
          text: 'r1(A, B) = {(1, a), (2, a)}, r2(C) = {(2), (3), (3)}\nΠ[B](r1) = {(a), (a)} — two copies, because projection keeps one output per input tuple.\nΠ[B](r1) × r2 = {(a, 2), (a, 2), (a, 3), (a, 3), (a, 3), (a, 3)}\nCheck: (a) has 2 copies, (3) has 2 copies → (a, 3) has 2 × 2 = 4 copies; (a, 2) has 2 × 1 = 2.'
        },
        {
          tone: 'info',
          title: 'Multiset union / intersection / difference (SQL "all" semantics)',
          text: 'If t has m copies in r and n copies in s:\nr ∪ s (union all): m + n copies\nr ∩ s (intersect all): min(m, n) copies\nr − s (except all): max(0, m − n) copies'
        },
        {
          tone: 'warning',
          title: 'Pitfall',
          text: 'In SET relational algebra, Π[B](r1) = {(a)} (one tuple) and Π[B](r1) × r2 = {(a, 2), (a, 3)}. Read the question carefully: "relational algebra" means set semantics unless it says multiset.'
        }
      ],
      uz: "Oddiy relyatsion algebra to'plamlar bilan ishlaydi (takrorlar yo'q), SQL esa takroriy qatorlarga ruxsat beradi. Multiset relyatsion algebra SQLni modellashtiradi: σ nusxalar sonini saqlaydi, Π takrorlarni o'chirmaydi, × da nusxalar soni ko'paytiriladi (c1 × c2). Agregatsiya ta'rifi o'zgarmaydi."
    },
    {
      heading: 'SQL and relational algebra',
      body:
        'A typical SQL query\n\nselect A1, A2, …, An\nfrom r1, r2, …, rm\nwhere P\n\nis equivalent to the **multiset** relational-algebra expression\n\n**Π[A1, A2, …, An](σ[P](r1 × r2 × … × rm))**\n\nIf the where clause is omitted, P is **true** (the σ disappears).\n\nWith grouping:\n\nselect A1, A2, sum(A3)\nfrom r1, r2, …, rm\nwhere P\ngroup by A1, A2\n\nis equivalent to\n\n**A1, A2 𝒢[sum(A3)](Π[A1, A2, …, An](σ[P](r1 × r2 × … × rm)))**\n\nJoin expressions in the from clause can be written with the equivalent algebra joins. **Subqueries** in the where or select clause **cannot be rewritten in such a straightforward manner**, since there is no relational-algebra operation equivalent to the subquery construct.',
      callouts: [
        {
          tone: 'example',
          title: 'Worked translation',
          text: 'select dept_name, avg(salary)\nfrom instructor\nwhere salary > 50000\ngroup by dept_name\n→ dept_name 𝒢[average(salary)](σ[salary > 50000](instructor))'
        },
        {
          tone: 'tip',
          title: 'Order of evaluation',
          text: 'from → × of the relations; where → σ; group by + aggregates → 𝒢; select list → Π (on top when there is no grouping). The SQL keyword select corresponds to Π, NOT to σ.'
        }
      ],
      uz: "Oddiy SQL so'rovi select–from–where relyatsion algebrada Π(σ[P](r1 × … × rm)) ga teng: from → ×, where → σ, select → Π. group by bo'lsa, ustiga 𝒢 qo'yiladi. Ichki so'rovlarni (subquery) algebraga to'g'ridan-to'g'ri o'girib bo'lmaydi."
    }
  ],
  keyTerms: [
    {
      term: 'Extended relational-algebra operations',
      definition: 'Operations that provide the ability to write queries that cannot be expressed using the basic relational-algebra operations: generalized projection and aggregation.'
    },
    {
      term: 'Generalized projection',
      definition: 'Projection Π[F1,…,Fn](E) whose list may contain arithmetic expressions over constants and attributes of E (and string operations such as concatenation).',
      example: 'Π[ID, name, dept_name, salary/12](instructor) — monthly salary'
    },
    {
      term: 'Aggregate function',
      definition: 'A function that takes a collection (multiset) of values and returns a single value: sum, avg, count, min, max.',
      example: 'sum{1, 1, 3, 4, 4, 11} = 24'
    },
    {
      term: 'Aggregation operator (𝒢)',
      definition: 'The extended operation, written with calligraphic G, that applies aggregate functions to a relation, optionally to groups of tuples.',
      example: '𝒢[sum(salary)](instructor)'
    },
    {
      term: 'Grouping attributes',
      definition: 'The attributes G1,…,Gn written on the left of 𝒢; tuples with equal values on them form one group and produce one result tuple.',
      example: 'dept_name in dept_name 𝒢[average(salary)](instructor)'
    },
    {
      term: 'count-distinct',
      definition: 'Aggregate that counts values after eliminating duplicates (the "-distinct" suffix works for other functions too).',
      example: '𝒢[count-distinct(ID)](σ[semester="Spring" ∧ year=2010](teaches))'
    },
    {
      term: 'Multiset',
      definition: 'A collection that may contain multiple occurrences of a value and where order does not matter; a set is a special case with one copy of each element.',
      example: '{1, 1, 3, 4, 4, 11}'
    },
    {
      term: 'Multiset relational algebra',
      definition: 'A version of relational algebra defined on multisets so it can model SQL, where relations and results may contain duplicate tuples.'
    },
    {
      term: 'Left outer join (⟕)',
      definition: 'r ⟕ s: the natural join plus every tuple of r with no matching tuple in s, padded with nulls on the attributes of s.',
      example: '(r ⋈ s) ∪ ((r − Π[R](r ⋈ s)) × {(null, …, null)})'
    },
    {
      term: 'Right outer join (⟖)',
      definition: 'r ⟖ s: the natural join plus every tuple of s with no match in r, padded with nulls on the attributes of r.'
    },
    {
      term: 'Full outer join (⟗)',
      definition: 'r ⟗ s: the natural join plus unmatched tuples from both r and s, each padded with nulls.'
    },
    {
      term: 'Null',
      definition: 'A special marker meaning the value is unknown or does not exist; outer joins use it to pad missing attributes, and SQL aggregates (except count(*)) ignore it.'
    },
    {
      term: 'Aggregation without grouping',
      definition: 'The special case of 𝒢 with an empty grouping list: the whole relation is one group and the result has a single row.',
      example: '𝒢[average(salary)](instructor)'
    },
    {
      term: 'Basic relational-algebra operations',
      definition: 'select σ, project Π, union ∪, set difference −, Cartesian product ×, and rename ρ.'
    },
    {
      term: 'Additional relational-algebra operations',
      definition: 'Operations that add convenience but can be expressed with the basic ones: set intersection, natural join, assignment, outer joins.'
    }
  ],
  frameworks: [
    {
      title: 'Three groups of relational-algebra operations',
      description: 'From the chapter summary: which operations add expressive power.',
      items: [
        { label: 'Basic', detail: 'σ, Π, ∪, −, ×, ρ' },
        { label: 'Additional (expressible by basic)', detail: '∩, ⋈, ←, ⟕ ⟖ ⟗' },
        { label: 'Extended (add power)', detail: 'generalized projection, aggregation 𝒢' }
      ],
      mnemonic: 'B-A-E: Basic, Additional, Extended'
    },
    {
      title: 'Five common aggregate functions',
      description: 'Values on the book collection {1, 1, 3, 4, 4, 11}.',
      items: [
        { label: 'sum', detail: '24' },
        { label: 'avg', detail: '4' },
        { label: 'count', detail: '6 (count-distinct = 4)' },
        { label: 'min', detail: '1' },
        { label: 'max', detail: '11' }
      ],
      mnemonic: 'SACMM: Sum, Avg, Count, Min, Max'
    },
    {
      title: 'General form of aggregation',
      description: 'G1, G2, …, Gn 𝒢[F1(A1), …, Fm(Am)](E)',
      items: [
        { label: 'E', detail: 'any relational-algebra expression (the input)' },
        { label: 'G1 … Gn (left subscript)', detail: 'grouping attributes; may be empty = one group' },
        { label: 'Fi(Ai) (right subscript)', detail: 'aggregate function applied to attribute Ai of each group' },
        { label: 'Result', detail: 'one tuple (g1, …, gn, a1, …, am) per group' }
      ]
    },
    {
      title: 'Multiset relational algebra rules',
      description: 'How many copies of a tuple appear in the result.',
      items: [
        { label: 'σ', detail: 'c1 copies in → c1 copies out (if the tuple satisfies θ)' },
        { label: 'Π', detail: 'one projected copy for EACH input copy; no duplicate elimination' },
        { label: '×', detail: 'c1 copies × c2 copies → c1 · c2 copies of t1.t2' },
        { label: '∪ / ∩ / − (all)', detail: 'm + n / min(m, n) / max(0, m − n)' },
        { label: '𝒢', detail: 'definition unchanged' }
      ]
    },
    {
      title: 'Left outer join with basic operations',
      description: 'r ⟕ s = (r ⋈ s) ∪ ((r − Π[R](r ⋈ s)) × {(null, …, null)})',
      items: [
        { label: 'Step 1: r ⋈ s', detail: 'matched tuples' },
        { label: 'Step 2: r − Π[R](r ⋈ s)', detail: 'tuples of r that matched nothing' },
        { label: 'Step 3: × {(null, …, null)}', detail: 'pad with nulls on schema S − R' },
        { label: 'Step 4: ∪', detail: 'combine matched and padded tuples' }
      ]
    },
    {
      title: 'SQL → multiset relational algebra template',
      items: [
        { label: 'from r1, …, rm', detail: 'r1 × … × rm' },
        { label: 'where P', detail: 'σ[P](…)  (omitted where → P is true)' },
        { label: 'select A1, …, An', detail: 'Π[A1,…,An](…)' },
        { label: 'group by A1, A2 + sum(A3)', detail: 'A1, A2 𝒢[sum(A3)](…) on top' }
      ]
    }
  ],
  examTips: [
    'Expect "compute the result" problems: given the instructor table, evaluate dept_name 𝒢[average(salary)](instructor) or count/max per group. Write one row per group and only the grouping attributes plus aggregate columns.',
    'Know the numbers for {1, 1, 3, 4, 4, 11}: sum 24, avg 4, count 6, min 1, max 11; count-distinct 4.',
    'When the question says "count each instructor only once" or "number of distinct …", use count-distinct; plain count counts duplicates.',
    'Be able to write r ⟕ s with basic operations and explain each part; remember the null tuple is on schema S − R.',
    'For "the department with the highest/lowest …" problems you need an aggregate of an aggregate or a join back: rename the first aggregate column with ρ, then apply the second 𝒢 or join.',
    'Multiset questions: count copies with c1 × c2 for products and keep duplicates in projections. Under set semantics Π removes duplicates.',
    'Translate select-from-where as Π(σ(×)); put 𝒢 on top for group by. Remember SQL select = algebra Π and SQL where = algebra σ.',
    'Generalized projection works tuple by tuple (salary/12 for every row); aggregation collapses many tuples into one per group — do not confuse them.'
  ],
  quiz: [
    {
      id: 't02-extended-relational-algebra-q1',
      type: 'mcq',
      question: 'Which of the following is an extended relational-algebra operation?',
      options: ['Natural join', 'Set intersection', 'Aggregation 𝒢', 'Rename ρ'],
      answer: 2,
      explanation: 'Generalized projection and aggregation are the extended operations; natural join and intersection are additional operations, rename is basic.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-q2',
      type: 'mcq',
      question: 'What does Π[ID, name, dept_name, salary/12](instructor) return?',
      options: [
        'The instructors whose salary is divisible by 12',
        'The ID, name, department and monthly salary of each instructor',
        'The total yearly salary per department divided by 12',
        'It is not a valid relational-algebra expression'
      ],
      answer: 1,
      explanation: 'This is the book\'s generalized-projection example: it computes salary/12 (monthly salary) for each instructor tuple.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-q3',
      type: 'mcq',
      question: 'Applied to the multiset {1, 1, 3, 4, 4, 11}, what does avg return?',
      options: ['4', '3.8', '4.75', '24'],
      answer: 0,
      explanation: 'sum = 24 and count = 6, so avg = 24 / 6 = 4. 4.75 would be avg-distinct (19 / 4).',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-q4',
      type: 'mcq',
      question: 'Applied to {1, 1, 3, 4, 4, 11}, what does count-distinct return?',
      options: ['6', '3', '11', '4'],
      answer: 3,
      explanation: 'The distinct values are 1, 3, 4, 11 — four values.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-q5',
      type: 'mcq',
      question: 'Which expression finds the number of instructors who teach a course in Spring 2010, counting each instructor only once?',
      options: [
        '𝒢[count(ID)](σ[semester="Spring" ∧ year=2010](teaches))',
        '𝒢[count-distinct(ID)](σ[semester="Spring" ∧ year=2010](teaches))',
        'ID 𝒢[count(course_id)](σ[semester="Spring" ∧ year=2010](teaches))',
        'σ[semester="Spring" ∧ year=2010](𝒢[count(ID)](teaches))'
      ],
      answer: 1,
      explanation: 'An instructor teaching several sections appears several times in teaches; count-distinct counts her once. Option D is wrong because the aggregate result no longer has semester and year attributes.',
      difficulty: 'medium'
    },
    {
      id: 't02-extended-relational-algebra-q6',
      type: 'mcq',
      question: 'In dept_name 𝒢[average(salary)](instructor), what is dept_name?',
      options: ['The aggregate function', 'A selection condition', 'A grouping attribute', 'A renamed result column'],
      answer: 2,
      explanation: 'Attributes on the left of 𝒢 are the grouping attributes; the aggregate is computed separately for each department.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-q7',
      type: 'mcq',
      question: 'Using Figure 6.19 data, what is the average salary of the Comp. Sci. department (Katz 75000, Srinivasan 65000, Brandt 92000)?',
      options: ['75000', '77333', '92000', '232000'],
      answer: 1,
      explanation: '(75000 + 65000 + 92000) / 3 = 232000 / 3 ≈ 77333, as in Figure 6.20.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-q8',
      type: 'mcq',
      question: 'How many tuples does dept_name 𝒢[average(salary)](instructor) return on the 12-instructor relation of Figure 6.19?',
      options: ['12', '1', '7', '3'],
      answer: 2,
      explanation: 'There is exactly one result tuple per group; there are 7 departments (Biology, Comp. Sci., Elec. Eng., Finance, History, Music, Physics).',
      difficulty: 'medium'
    },
    {
      id: 't02-extended-relational-algebra-q9',
      type: 'mcq',
      question: 'Which is the correct basic-operation rewrite of r ⟕ s (R = schema of r, S = schema of s)?',
      options: [
        '(r ⋈ s) ∪ ((r − Π[R](r ⋈ s)) × {(null, …, null)}), null tuple on S − R',
        '(r ⋈ s) − ((r − s) × {(null, …, null)})',
        '(r × s) ∪ (r − s)',
        '(r ⋈ s) ∪ ((s − Π[S](r ⋈ s)) × {(null, …, null)}), null tuple on R − S'
      ],
      answer: 0,
      explanation: 'Matched tuples plus the unmatched tuples of r padded with nulls on the attributes that only s has. Option D describes the right outer join part.',
      difficulty: 'medium'
    },
    {
      id: 't02-extended-relational-algebra-q10',
      type: 'mcq',
      question: 'In multiset relational algebra, if tuple t1 has 2 copies in r1 and t2 has 3 copies in r2, how many copies of t1.t2 are in r1 × r2?',
      options: ['5', '3', '1', '6'],
      answer: 3,
      explanation: 'Cartesian product multiplies the counts: c1 × c2 = 2 × 3 = 6.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-q11',
      type: 'mcq',
      question: 'With r1(A, B) = {(1, a), (2, a)} under multiset semantics, what is Π[B](r1)?',
      options: ['{(a)}', '{(a), (a)}', '{(1), (2)}', '{(1, a), (2, a)}'],
      answer: 1,
      explanation: 'Multiset projection produces one output copy for each input tuple, so (a) appears twice.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-q12',
      type: 'mcq',
      question: 'With r1(A, B) = {(1, a), (2, a)} and r2(C) = {(2), (3), (3)}, how many tuples does the multiset Π[B](r1) × r2 contain?',
      options: ['6', '2', '3', '4'],
      answer: 0,
      explanation: '2 tuples × 3 tuples = 6: (a,2) twice and (a,3) four times.',
      difficulty: 'medium'
    },
    {
      id: 't02-extended-relational-algebra-q13',
      type: 'mcq',
      question: 'Which multiset algebra expression is equivalent to: select A1, A2 from r1, r2 where P?',
      options: [
        'σ[P](Π[A1, A2](r1 × r2))',
        'Π[A1, A2](r1 ⋈ r2)',
        'Π[A1, A2](σ[P](r1 × r2))',
        'σ[A1, A2](Π[P](r1 × r2))'
      ],
      answer: 2,
      explanation: 'from gives the Cartesian product, where gives σ[P], and the select list gives Π on top. Option A may fail because P can use attributes removed by the projection.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-q14',
      type: 'mcq',
      question: 'Which SQL construct, according to the book, cannot be rewritten into relational algebra in a straightforward way?',
      options: ['group by', 'Join expressions in the from clause', 'A where clause with and/or', 'Subqueries in the where or select clause'],
      answer: 3,
      explanation: 'There is no relational-algebra operation equivalent to the subquery construct; extensions have been proposed but are beyond the book.',
      difficulty: 'medium'
    },
    {
      id: 't02-extended-relational-algebra-q15',
      type: 'mcq',
      question: 'What is the schema of the result of dept_name 𝒢[max(salary)](instructor)?',
      options: [
        '(ID, name, dept_name, salary)',
        '(dept_name, max(salary))',
        '(name, max(salary))',
        '(max(salary)) only'
      ],
      answer: 1,
      explanation: 'The result has the grouping attributes followed by one column per aggregate. Non-grouping attributes like name are not kept.',
      difficulty: 'medium'
    },
    {
      id: 't02-extended-relational-algebra-q16',
      type: 'mcq',
      question: 'Which expression finds the lowest, across all departments, of the per-department maximum salary?',
      options: [
        '𝒢[min(salary)](dept_name 𝒢[max(salary)](instructor)) without any renaming',
        'dept_name 𝒢[min(salary), max(salary)](instructor)',
        '𝒢[min(max_sal)](ρ[t(dept_name, max_sal)](dept_name 𝒢[max(salary)](instructor)))',
        '𝒢[max(salary)](𝒢[min(salary)](instructor))'
      ],
      answer: 2,
      explanation: 'First compute the max per department, rename its unnamed aggregate column so it can be referenced, then take min over it (Exercise 6.10 d).',
      difficulty: 'hard'
    },
    {
      id: 't02-extended-relational-algebra-q17',
      type: 'mcq',
      question: 'Instructor Mozart teaches no course. In instructor ⟕ teaches, what are Mozart\'s course_id and sec_id?',
      options: ['null', 'Mozart does not appear', 'Empty strings', 'Copied from another instructor'],
      answer: 0,
      explanation: 'A left outer join keeps unmatched left tuples and pads the right-side attributes with null.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-t1',
      type: 'tf',
      question: 'Aggregation cannot be expressed using only the basic relational-algebra operations.',
      answer: true,
      explanation: 'Extended operations exist precisely to write queries that the basic operations cannot express; no combination of σ, Π, ∪, −, ×, ρ computes a sum.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-t2',
      type: 'tf',
      question: 'The left outer join adds expressive power that the basic operations do not have.',
      answer: false,
      explanation: 'r ⟕ s can be written as (r ⋈ s) ∪ ((r − Π[R](r ⋈ s)) × {(null, …, null)}).',
      difficulty: 'medium'
    },
    {
      id: 't02-extended-relational-algebra-t3',
      type: 'tf',
      question: 'In generalized projection each Fi may be an arithmetic expression involving constants and attributes of E.',
      answer: true,
      explanation: 'That is the definition; a base case is a single attribute or constant.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-t4',
      type: 'tf',
      question: 'Generalized projection permits operations only on numeric data.',
      answer: false,
      explanation: 'It also permits operations on other data types, such as concatenation of strings.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-t5',
      type: 'tf',
      question: 'In a multiset, the order in which the values appear is relevant.',
      answer: false,
      explanation: 'A multiset may contain duplicates, but order is irrelevant.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-t6',
      type: 'tf',
      question: 'A set is a special case of a multiset.',
      answer: true,
      explanation: 'A set is a multiset in which each element has only one copy.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-t7',
      type: 'tf',
      question: '𝒢[sum(salary)](instructor) returns one tuple per instructor.',
      answer: false,
      explanation: 'With no grouping attributes the whole relation is one group; the result is a single row with a single attribute.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-t8',
      type: 'tf',
      question: 'Tuples in different groups of a 𝒢 operation must have different values for the grouping attributes.',
      answer: true,
      explanation: 'Groups are defined so all tuples in a group agree on G1…Gn and different groups differ on them.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-t9',
      type: 'tf',
      question: 'The definition of the aggregation operation changes in the multiset relational algebra.',
      answer: false,
      explanation: 'The book states there is no change in the definition of the aggregation operation — it already works on multisets.',
      difficulty: 'medium'
    },
    {
      id: 't02-extended-relational-algebra-t10',
      type: 'tf',
      question: 'In the multiset relational algebra, projection removes duplicate tuples.',
      answer: false,
      explanation: 'For each copy of t1 in r1 there is a copy of Π[A](t1) in the result, so duplicates are kept (like SQL select without distinct).',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-t11',
      type: 'tf',
      question: 'If the where clause of an SQL query is omitted, the predicate P in Π(σ[P](r1 × … × rm)) is taken to be true.',
      answer: true,
      explanation: 'The book says exactly this; σ with a true predicate returns its input unchanged.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-t12',
      type: 'tf',
      question: 'min-distinct always returns the same value as min.',
      answer: true,
      explanation: 'Removing duplicates does not change the smallest value; only count, sum and avg can change.',
      difficulty: 'medium'
    },
    {
      id: 't02-extended-relational-algebra-t13',
      type: 'tf',
      question: 'The result of dept_name 𝒢[average(salary)](instructor) still contains the name attribute of the instructors.',
      answer: false,
      explanation: 'Only grouping attributes and aggregate values appear in the result.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-t14',
      type: 'tf',
      question: 'In SQL, avg over the values {100, null, 200} returns 150.',
      answer: true,
      explanation: 'Aggregate functions other than count(*) ignore nulls, so the average is (100 + 200) / 2.',
      difficulty: 'medium'
    },
    {
      id: 't02-extended-relational-algebra-t15',
      type: 'tf',
      question: 'SQL allows multiple copies of a tuple both in input relations and in query results.',
      answer: true,
      explanation: 'That is why the multiset relational algebra is needed to model SQL exactly.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-f1',
      type: 'fill',
      question: 'The aggregation operator is written with the calligraphic letter ____.',
      answer: ['G', '𝒢', 'calligraphic G'],
      explanation: 'Read it as "calligraphic G"; its subscript gives the aggregate function.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-f2',
      type: 'fill',
      question: 'Applied to {1, 1, 3, 4, 4, 11}, the aggregate function sum returns ____.',
      answer: ['24'],
      explanation: '1 + 1 + 3 + 4 + 4 + 11 = 24.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-f3',
      type: 'fill',
      question: 'A collection that may contain multiple occurrences of the same value, where order is irrelevant, is called a ____.',
      answer: ['multiset', 'bag'],
      explanation: 'Aggregate functions operate on multisets; a set is the special case without duplicates.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-f4',
      type: 'fill',
      question: 'To eliminate duplicates before aggregating, the string "-distinct" is appended to the function name, giving for example ____.',
      answer: ['count-distinct', 'sum-distinct', 'avg-distinct'],
      explanation: 'count-distinct is the book example: an instructor is counted only once.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-f5',
      type: 'fill',
      question: 'The extended operation that allows arithmetic expressions such as salary/12 in the projection list is called ____ projection.',
      answer: ['generalized', 'generalised'],
      explanation: 'Generalized projection Π[F1,…,Fn](E).',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-f6',
      type: 'fill',
      question: 'In multiset algebra, if t1 has c1 copies in r1 and t2 has c2 copies in r2, then r1 × r2 contains c1 ____ c2 copies of t1.t2.',
      answer: ['×', 'x', '*', 'times', 'multiplied by'],
      explanation: 'Counts multiply in a Cartesian product.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-f7',
      type: 'fill',
      question: 'When the list of grouping attributes of 𝒢 is empty, the whole relation forms a single ____.',
      answer: ['group'],
      explanation: 'This corresponds to aggregation without grouping.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-f8',
      type: 'fill',
      question: 'Outer joins pad the attributes of unmatched tuples with the special value ____.',
      answer: ['null'],
      explanation: 'In r ⟕ s the unmatched r tuples are combined with the constant tuple (null, …, null).',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-f9',
      type: 'fill',
      question: 'The version of relational algebra that models SQL duplicates is called the ____ relational algebra.',
      answer: ['multiset'],
      explanation: 'It is defined to work on multisets rather than sets.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-f10',
      type: 'fill',
      question: 'Using Figure 6.19 data, the average salary of the Finance department (Wu 90000, Singh 80000) is ____.',
      answer: ['85000', '85,000'],
      explanation: '(90000 + 80000) / 2 = 85000, as in Figure 6.20.',
      difficulty: 'easy'
    },
    {
      id: 't02-extended-relational-algebra-f11',
      type: 'fill',
      question: 'In the SQL-to-algebra translation, the from clause r1, r2, …, rm becomes the Cartesian ____ r1 × r2 × … × rm.',
      answer: ['product'],
      explanation: 'select A1…An from r1…rm where P ≡ Π[A1…An](σ[P](r1 × … × rm)).',
      difficulty: 'easy'
    }
  ]
} satisfies Topic
