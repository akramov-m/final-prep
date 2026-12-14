import type { Topic } from '@/types/content'

export default {
  id: 't01-relational-algebra',
  order: 1,
  title: 'Relational Algebra',
  slideFile: '01_Relational_Algebra.pdf',
  summary:
    'The **relational algebra** is a **procedural** query language: a set of operations that take one or two relations as input and produce a new relation as output, so operations can be composed into expressions. The six **fundamental** operations are select (σ), project (Π), union (∪), set difference (−), Cartesian product (×) and rename (ρ); set intersection, natural/theta join, assignment and outer joins are **additional** operations that add convenience but no power, while generalized projection and aggregation (𝒢) are **extended** operations. The chapter also shows how SQL queries map to (multiset) relational algebra.',
  minutes: 75,
  objectives: [
    'List the six fundamental relational-algebra operations, their symbols, and whether each is unary or binary.',
    'Write RA expressions for English queries over the university schema (instructor, teaches, section, course, department) and compute their results on the book\'s sample data.',
    'State the union-compatibility conditions for ∪, − and ∩ and recognize invalid expressions.',
    'Use the rename operator ρ for self-joins, e.g. the classic "find the highest salary" query.',
    'Express the additional operations (∩, ⋈, theta join, outer joins) in terms of fundamental operations.',
    'Compute natural joins, left/right/full outer joins, and explain where null padding appears.',
    'Use generalized projection and the aggregation operator 𝒢 with and without grouping attributes, including count-distinct.',
    'Translate a basic SQL select-from-where(-group by) query into (multiset) relational algebra and explain the difference between set and multiset semantics.'
  ],
  sections: [
    {
      heading: 'What relational algebra is (and notation used here)',
      body:
        'Chapter 6 presents the **formal languages** on which SQL is based: the **relational algebra**, the tuple relational calculus and the domain relational calculus. The relational algebra is **procedural**: an expression tells the system *which operations to apply, in which order*. The calculi, by contrast, are declarative (nonprocedural).\n\nEach operation takes **one or two relations** and returns **a new relation**. Because the output has the same type as the input, operations can be **composed** into larger expressions, just like +, −, ×, ÷ in arithmetic.\n\nThe **fundamental operations** are: **select, project, rename** (unary: one relation) and **union, set difference, Cartesian product** (binary: two relations). The **additional operations** (set intersection, natural join, theta join, assignment, outer join) can all be rewritten using the fundamental ones. **Extended operations** (generalized projection, aggregation) let us write queries the basic algebra cannot express.\n\n**Notation in this app:** subscripts are written in square brackets, e.g. σ[salary > 90000](instructor) means "sigma with subscript salary > 90000 applied to instructor". Attribute names use underscores (dept_name, course_id).',
      points: [
        '**instructor**(ID, name, dept_name, salary) - 12 tuples in Figure 6.1',
        '**teaches**(ID, course_id, sec_id, semester, year) - 15 tuples in Figure 6.7',
        '**section**(course_id, sec_id, semester, year, building, room_number, time_slot_id) - Figure 6.4',
        '**course**(course_id, title, dept_name, credits) and **department**(dept_name, building, budget) are also used'
      ],
      callouts: [
        {
          tone: 'info',
          title: 'Sample data you should remember',
          text: 'Physics instructors: Einstein (95000), Gold (87000). Highest salary: 95000 (Einstein). Instructors who teach nothing: **Califieri, Gold, Singh**. Fall 2009 courses: CS-101, CS-347, PHY-101. Spring 2010 courses: CS-101, CS-315, CS-319, FIN-201, HIS-351, MU-199.'
        }
      ],
      uz: "Relyatsion algebra — protsedurali so'rov tili: har bir amal bir yoki ikki jadvalni (relation) olib, yangi jadval qaytaradi. Natija yana jadval bo'lgani uchun amallarni ketma-ket ulab, murakkab ifodalar yozish mumkin. Asosiy 6 ta amal: σ, Π, ρ (bitta jadvalga), ∪, −, × (ikkita jadvalga)."
    },
    {
      heading: 'Select (σ): filtering rows',
      body:
        'The **select** operation σ returns the tuples of a relation that satisfy a **predicate**. The predicate is written as a subscript and the argument relation in parentheses.\n\nσ[dept_name = "Physics"](instructor)\n→ Einstein (22222, 95000) and Gold (33456, 87000).\n\nσ[salary > 90000](instructor)\n→ Einstein (95000) and Brandt (92000). Wu earns exactly 90000, so he is **not** included.\n\nThe predicate can use comparisons **=, ≠, <, ≤, >, ≥** and the connectives **and (∧), or (∨), not (¬)**:\nσ[dept_name = "Physics" ∧ salary > 90000](instructor) → only Einstein.\n\nA predicate may also **compare two attributes**: σ[dept_name = building](department) finds departments whose name equals their building name.\n\nSelect never changes the schema: the result has exactly the same attributes as the input, only (possibly) fewer rows.',
      callouts: [
        {
          tone: 'warning',
          title: 'SQL versus relational algebra',
          text: 'The word "select" means something different in the two languages - an unfortunate historical fact. RA **select (σ) corresponds to the SQL where clause**. The SQL select clause corresponds to RA **project (Π)**.'
        }
      ],
      uz: "Select (σ) — shartga mos keladigan qatorlarni tanlaydi (SQLdagi WHERE ga teng). Ustunlar o'zgarmaydi, faqat qatorlar kamayadi. Shartda =, ≠, <, ≤, >, ≥ va ∧ (va), ∨ (yoki), ¬ (emas) ishlatiladi."
    },
    {
      heading: 'Project (Π) and composition',
      body:
        'The **project** operation Π returns its argument relation **with some attributes left out**. We list the attributes to keep as a subscript.\n\nΠ[ID, name, salary](instructor) → all 12 instructors, without dept_name (Figure 6.3).\n\nBecause a relation is a **set**, projection **eliminates duplicate rows**. For example Π[dept_name](instructor) has only 7 rows (Biology, Comp. Sci., Elec. Eng., Finance, History, Music, Physics) even though instructor has 12 tuples.\n\n**Composition:** since every result is a relation, we can nest operations. "Find the name of all instructors in the Physics department":\nΠ[name](σ[dept_name = "Physics"](instructor)) → {Einstein, Gold}.\n\nRead nested expressions **from the inside out**: first select the Physics rows, then keep only the name column.',
      callouts: [
        {
          tone: 'tip',
          title: 'Order matters for σ then Π',
          text: 'If you project first you may throw away an attribute the selection needs: σ[dept_name = "Physics"](Π[name](instructor)) is **invalid**, because dept_name no longer exists after the projection. Select first, project last.'
        }
      ],
      uz: "Project (Π) — kerakli ustunlarni qoldiradi (SQLdagi SELECT ro'yxatiga o'xshash). Jadval to'plam (set) bo'lgani uchun takroriy qatorlar o'chiriladi. Ifodalar ichkaridan tashqariga qarab o'qiladi: avval σ, keyin Π."
    },
    {
      heading: 'Union (∪), set difference (−) and union compatibility',
      body:
        '**Union** r ∪ s contains all tuples in r, in s, or in both. "Courses taught in Fall 2009, Spring 2010 or both":\nΠ[course_id](σ[semester = "Fall" ∧ year = 2009](section)) ∪\nΠ[course_id](σ[semester = "Spring" ∧ year = 2010](section))\n→ 8 tuples: CS-101, CS-315, CS-319, CS-347, FIN-201, HIS-351, MU-199, PHY-101 (Figure 6.5). Fall 2009 has 3 distinct courses and Spring 2010 has 6, but CS-101 appears in both and is kept **once**, so 3 + 6 − 1 = 8.\n\n**Set difference** r − s contains tuples in r but **not** in s. "Courses taught in Fall 2009 but not in Spring 2010":\nΠ[course_id](σ[semester = "Fall" ∧ year = 2009](section)) −\nΠ[course_id](σ[semester = "Spring" ∧ year = 2010](section))\n→ CS-347, PHY-101 (Figure 6.6).\n\nBoth operations (and intersection) require **compatible relations**. It makes no sense to take instructor ∪ student: both have four attributes, but salary and tot_cred have different domains. Difference is **not commutative**: r − s ≠ s − r in general.',
      points: [
        'Condition 1: r and s have the **same arity** (same number of attributes).',
        'Condition 2: the **domain of the i-th attribute** of r equals that of the i-th attribute of s, for all i.',
        'r and s may be database relations or temporary results of RA expressions.'
      ],
      uz: "Union (∪) — ikkala jadvaldagi barcha qatorlar (takrorlarsiz). Difference (−) — r da bor, lekin s da yo'q qatorlar. Ikkalasi uchun ham jadvallar mos bo'lishi kerak: ustunlar soni bir xil va i-ustunlarning domeni (turi) bir xil."
    },
    {
      heading: 'Cartesian product (×)',
      body:
        'The **Cartesian product** r1 × r2 combines information from two relations: it pairs **every** tuple of r1 with **every** tuple of r2. If r1 has n1 tuples and r2 has n2 tuples, the result has **n1 × n2** tuples. instructor × teaches has 12 × 15 = **180** tuples.\n\nThe schema is the **concatenation** of both schemas. Attributes that appear in both get a relation-name prefix: (instructor.ID, name, dept_name, salary, teaches.ID, course_id, sec_id, semester, year). Attributes appearing in only one schema drop the prefix. This naming scheme needs the two arguments to have **distinct names** - a problem for r × r or for unnamed sub-results, which is why we need **rename**.\n\nThe product by itself is mostly meaningless pairings. Worked example, "names of Physics instructors with the course_id of courses they taught":\n1) σ[dept_name = "Physics"](instructor × teaches) - Physics instructors paired with **all** teaches tuples, including courses they did not teach.\n2) σ[instructor.ID = teaches.ID](σ[dept_name = "Physics"](instructor × teaches)) - keep only the real pairs.\n3) Π[name, course_id](σ[instructor.ID = teaches.ID](σ[dept_name = "Physics"](instructor × teaches)))\n→ only (Einstein, PHY-101). Gold is in Physics but teaches nothing, so he disappears.\n\nAn **equivalent** query applies the selection earlier:\nΠ[name, course_id](σ[instructor.ID = teaches.ID]((σ[dept_name = "Physics"](instructor)) × teaches))\nThere is usually **more than one way** to write a query; equivalent expressions give the same result on **every** database.',
      callouts: [
        {
          tone: 'warning',
          title: 'Pitfall: forgetting the join condition',
          text: 'σ[dept_name = "Physics"](instructor × teaches) alone is wrong: the course_id column contains courses taught by **other** instructors. Every useful × needs a selection that matches the related attributes (here instructor.ID = teaches.ID).'
        }
      ],
      uz: "Dekart ko'paytmasi (×) — birinchi jadvalning har bir qatorini ikkinchisining har bir qatori bilan juftlaydi: n1 × n2 ta qator. O'zi ma'nosiz juftliklar beradi, shuning uchun undan keyin albatta bog'lovchi shart (masalan instructor.ID = teaches.ID) bilan σ qo'llash kerak."
    },
    {
      heading: 'Rename (ρ) and the "highest salary" query',
      body:
        'Results of RA expressions have no name. The **rename** operator ρ gives them one:\n• ρ[x](E) returns the result of E under the name x (also works on a plain relation r).\n• ρ[x(A1, A2, ..., An)](E) also renames the attributes of E (arity n) to A1, ..., An.\n\n**Worked example - "Find the highest salary in the university".** RA has no max in the basic operations, so we use a trick:\n**Step 1** - salaries that are **not** the largest: compare every salary with every other salary using a self-product. We rename one copy of instructor as d:\nΠ[instructor.salary](σ[instructor.salary < d.salary](instructor × ρ[d](instructor)))\nA salary survives if **some larger salary exists** - so all salaries except the maximum (Figure 6.11: 10 distinct values; 95000 is missing).\n**Step 2** - subtract them from all salaries:\nΠ[salary](instructor) − Π[instructor.salary](σ[instructor.salary < d.salary](instructor × ρ[d](instructor)))\n→ 95000 (Figure 6.12).\n\n**Positional notation** ($1, $2, ...) can replace rename: Π[$4](σ[$4 < $8](instructor × instructor)), where $4 is the salary of the first copy and $8 the salary of the second copy. $R1, $R2 can name operand relations. It is inconvenient for humans, so the book does not use it.',
      callouts: [
        {
          tone: 'tip',
          title: 'Variations of the same trick',
          text: 'Minimum salary: use > instead of < in Step 1. "Instructors earning the highest salary": take the max-salary result and join it back with instructor (or keep ID, name in the projections). Self-comparisons always need ρ (or positional notation).'
        }
      ],
      uz: "Rename (ρ) — ifoda natijasiga yoki jadvalga yangi nom (va ustunlarga yangi nomlar) beradi. Bitta jadvalni o'zi bilan solishtirish (self-join) uchun kerak. Eng katta maoshni topish: avval eng katta bo'lmagan maoshlarni topamiz (kattaroq maosh mavjud bo'lganlar), keyin barcha maoshlardan ayiramiz."
    },
    {
      heading: 'Formal definition of relational-algebra expressions',
      body:
        'A **basic expression** is either a **relation in the database** or a **constant relation**, written by listing tuples in braces, e.g. {(22222, Einstein, Physics, 95000), (76543, Singh, Finance, 80000)}.\n\nIf E1 and E2 are RA expressions, then so are:\n• E1 ∪ E2\n• E1 − E2\n• E1 × E2\n• σ[P](E1), where P is a predicate on attributes of E1\n• Π[S](E1), where S is a list of some attributes of E1\n• ρ[x](E1), where x is the new name for the result of E1\n\nThe **fundamental operations are sufficient to express any relational-algebra query**; everything in the next section is shorthand.',
      uz: "Asosiy ifoda — bazadagi jadval yoki o'zgarmas jadval ({...} ichida qatorlar). Undan ∪, −, ×, σ, Π, ρ yordamida yangi ifodalar quriladi. Bu 6 ta amal har qanday RA so'rovini yozish uchun yetarli."
    },
    {
      heading: 'Set intersection (∩)',
      body:
        '**Set intersection** r ∩ s returns tuples in **both** r and s. "Courses taught in both Fall 2009 and Spring 2010":\nΠ[course_id](σ[semester = "Fall" ∧ year = 2009](section)) ∩\nΠ[course_id](σ[semester = "Spring" ∧ year = 2010](section))\n→ only CS-101 (Figure 6.13).\n\nIntersection is **not fundamental**: **r ∩ s = r − (r − s)**. It needs the same compatibility conditions as ∪ and −.',
      uz: "Kesishma (∩) — ikkala jadvalda ham bor qatorlar. U asosiy amal emas: r ∩ s = r − (r − s). Masalan, 2009 kuzi va 2010 bahorida ham o'tilgan kurs faqat CS-101."
    },
    {
      heading: 'Natural join (⋈) and theta join',
      body:
        'Most queries with × also select on equality of the **common attributes**. The **natural join** r ⋈ s does this in one step: (1) form r × s, (2) keep tuples that are **equal on all attributes appearing in both schemas**, (3) **remove the duplicate columns**.\n\nFormally, for r(R) and s(S) with R ∩ S = {A1, ..., An}:\n**r ⋈ s = Π[R ∪ S](σ[r.A1 = s.A1 ∧ r.A2 = s.A2 ∧ ... ∧ r.An = s.An](r × s))**\nHere ∪, ∩ and − are on **sets of attribute names**, not relations. If R ∩ S = ∅ (no common attributes), then **r ⋈ s = r × s**.\n\ninstructor ⋈ teaches matches on ID and lists attributes in the order: common attributes first (ID), then those only in the first relation (name, dept_name, salary), then those only in the second (course_id, sec_id, semester, year). Figure 6.14 lists one row per teaches tuple; Califieri, Gold and Singh do not appear because they teach nothing.\n\nΠ[name, course_id](instructor ⋈ teaches) → Figure 6.15 (Brandt\'s two sections of CS-190 collapse to one row).\n\nΠ[name, title](σ[dept_name = "Comp. Sci."](instructor ⋈ teaches ⋈ course))\n→ 7 rows such as (Brandt, Game Design), (Katz, Image Processing), (Srinivasan, Robotics) (Figure 6.16). No parentheses are needed because natural join is **associative**: (instructor ⋈ teaches) ⋈ course = instructor ⋈ (teaches ⋈ course).\n\nThe **theta join** combines a selection with a product using any predicate θ on R ∪ S:\n**r ⋈θ s = σθ(r × s)**',
      callouts: [
        {
          tone: 'warning',
          title: 'Pitfall: hidden common attributes',
          text: 'Natural join equates **every** attribute with the same name. instructor and course both have dept_name, so instructor ⋈ teaches ⋈ course also forces instructor.dept_name = course.dept_name - an instructor teaching a course of another department would be dropped. Always check all shared names before using ⋈.'
        },
        {
          tone: 'example',
          title: 'Rewriting the Physics query with ⋈',
          text: 'Π[name, course_id](σ[instructor.ID = teaches.ID](σ[dept_name = "Physics"](instructor × teaches)))\nis equivalent to\nΠ[name, course_id](σ[dept_name = "Physics"](instructor ⋈ teaches))'
        }
      ],
      uz: "Tabiiy birlashma (⋈) — × qiladi, bir xil nomli barcha ustunlar teng bo'lgan qatorlarni qoldiradi va takroriy ustunlarni olib tashlaydi. Umumiy ustun bo'lmasa, r ⋈ s = r × s. Theta join: r ⋈θ s = σθ(r × s), ya'ni ixtiyoriy shart bilan birlashma."
    },
    {
      heading: 'Assignment (←)',
      body:
        'The **assignment** operation ← works like assignment in a programming language: the result of the right-hand expression is stored in a **temporary relation variable** that later expressions may use. Nothing is displayed to the user by an assignment. Example (natural join written step by step):\ntemp1 ← R × S\ntemp2 ← σ[r.A1 = s.A1 ∧ r.A2 = s.A2 ∧ ... ∧ r.An = s.An](temp1)\nresult = Π[R ∪ S](temp2)\n\nA query becomes a **sequential program**: a series of assignments followed by an expression whose value is the result. In queries, assignment must always be to a **temporary** variable; assigning to a permanent relation is a **database modification**. Assignment adds **no power**, only convenience.',
      uz: "Tayinlash (←) — oraliq natijani vaqtinchalik o'zgaruvchiga saqlaydi, xuddi dasturlashdagi kabi. U yangi imkoniyat qo'shmaydi, faqat murakkab so'rovlarni bosqichma-bosqich yozishni osonlashtiradi. Doimiy jadvalga tayinlash — bazani o'zgartirish hisoblanadi."
    },
    {
      heading: 'Outer joins (⟕, ⟖, ⟗)',
      body:
        'A natural join **loses** tuples that have no match: Califieri, Gold and Singh teach no course, so they are missing from instructor ⋈ teaches. **Outer joins** compute the join and then **add the lost tuples, padded with nulls**.\n\n• **Left outer join r ⟕ s** - adds tuples of the **left** relation with no match on the right, padding the right-side attributes with null. instructor ⟕ teaches (Figure 6.17) contains e.g. (58583, Califieri, History, 62000, null, null, null, null). All information of the left relation is present.\n• **Right outer join r ⟖ s** - symmetric: pads unmatched tuples of the **right** relation. teaches ⟖ instructor (Figure 6.18) contains (58583, null, null, null, null, Califieri, History, 62000).\n• **Full outer join r ⟗ s** - does **both**: pads unmatched tuples from the left and from the right.\n\nThe left- and right-join examples swap operand order, so **both preserve instructor tuples** and contain the same information. Since every teaches tuple has a matching instructor, teaches ⟗ instructor would give the same result as teaches ⟖ instructor on this data.\n\nOuter joins are expressible with basic operations:\n**r ⟕ s = (r ⋈ s) ∪ ((r − Π[R](r ⋈ s)) × {(null, ..., null)})**, where the constant relation {(null, ..., null)} is on schema S − R.',
      callouts: [
        {
          tone: 'example',
          title: 'Counting rows',
          text: 'instructor ⋈ teaches has one row per teaches tuple (15 in Figure 6.14). instructor ⟕ teaches adds the 3 non-teaching instructors (Califieri, Gold, Singh) → 18 rows. Since no teaches tuple lacks an instructor, instructor ⟗ teaches also has 18 rows.'
        }
      ],
      uz: "Tashqi birlashma (outer join) — oddiy ⋈ da juftligi yo'q qatorlar yo'qoladi; outer join ularni null bilan to'ldirib qo'shadi. ⟕ chap jadvalni, ⟖ o'ng jadvalni, ⟗ ikkalasini to'liq saqlaydi. Masalan, dars bermaydigan Califieri, Gold, Singh faqat instructor ⟕ teaches natijasida chiqadi."
    },
    {
      heading: 'Generalized projection and aggregation (𝒢)',
      body:
        '**Extended operations** let us write queries the basic algebra cannot.\n\n**Generalized projection** Π[F1, F2, ..., Fn](E) allows arithmetic expressions (+, −, ×, ÷), constants and string operations (e.g. concatenation) in the projection list:\nΠ[ID, name, dept_name, salary / 12](instructor) → each instructor with the **monthly** salary.\n\n**Aggregate functions** take a collection of values and return one value. On the multiset {1, 1, 3, 4, 4, 11}: **sum = 24, avg = 4, count = 6, min = 1, max = 11**. Such collections may contain duplicates and order does not matter - they are **multisets**.\n\nThe aggregation operator **𝒢** ("calligraphic G"):\n• 𝒢[sum(salary)](instructor) → one row, one attribute: the total of all salaries (898000 on the sample data).\n• 𝒢[count-distinct(ID)](σ[semester = "Spring" ∧ year = 2010](teaches)) → number of instructors teaching in Spring 2010, each counted **once** even if teaching several sections (6 on the sample data; plain count would give 7).\n• [dept_name]𝒢[average(salary)](instructor) → average salary per department (Figure 6.20: Biology 72000, Comp. Sci. 77333, Elec. Eng. 80000, Finance 85000, History 61000, Music 40000, Physics 91000).\n• 𝒢[average(salary)](instructor) → with no grouping attributes, the whole relation is **one group**.\n\n**General form:** [G1, G2, ..., Gn]𝒢[F1(A1), F2(A2), ..., Fm(Am)](E). Tuples of E are partitioned into groups so that (1) all tuples in a group have the **same** values for G1..Gn and (2) tuples in **different** groups have different values. Each group (g1, ..., gn) produces one result tuple (g1, ..., gn, a1, ..., am), where ai is Fi applied to the multiset of Ai values in the group.',
      callouts: [
        {
          tone: 'tip',
          title: 'Grouping attributes go on the LEFT of 𝒢',
          text: 'dept_name on the left = "for each department". Empty left side = a single group = aggregation without grouping. The result schema is the grouping attributes followed by the aggregate results.'
        }
      ],
      uz: "Kengaytirilgan amallar: umumlashgan proyeksiya (Π ichida arifmetika, masalan salary / 12) va agregatsiya 𝒢 (sum, avg, count, min, max). 𝒢 ning chap tomonidagi atributlar bo'yicha guruhlanadi; chap tomon bo'sh bo'lsa, butun jadval bitta guruh. count-distinct takrorlarni bir marta sanaydi."
    },
    {
      heading: 'Multiset relational algebra and SQL ↔ RA',
      body:
        'Relational algebra works on **sets**; SQL allows **duplicate tuples** in inputs and results. The **multiset relational algebra** models SQL:\n1. If tuple t1 has c1 copies in r1 and satisfies σθ, then σθ(r1) has **c1 copies** of t1.\n2. For each copy of t1 in r1 there is a copy of ΠA(t1) in ΠA(r1) - **no duplicate elimination**.\n3. If t1 has c1 copies in r1 and t2 has c2 copies in r2, then r1 × r2 has **c1 × c2 copies** of t1.t2.\n\nExample: r1(A, B) = {(1, a), (2, a)}, r2(C) = {(2), (3), (3)}. Then Π[B](r1) = {(a), (a)} and Π[B](r1) × r2 = {(a, 2), (a, 2), (a, 3), (a, 3), (a, 3), (a, 3)} - 6 tuples. Multiset union, intersection and difference follow the SQL definitions; aggregation is unchanged.\n\n**SQL to RA:**\nselect A1, A2, ..., An\nfrom r1, r2, ..., rm\nwhere P\nis equivalent to the multiset expression **Π[A1, ..., An](σ[P](r1 × r2 × ... × rm))**. If there is no where clause, P is true.\n\nselect A1, A2, sum(A3)\nfrom r1, r2, ..., rm\nwhere P\ngroup by A1, A2\nis equivalent to **[A1, A2]𝒢[sum(A3)](Π[A1, A2, ..., An](σ[P](r1 × r2 × ... × rm)))**.\n\nJoin expressions in the from clause map to RA joins. **Subqueries** in where/select do **not** translate straightforwardly - RA has no subquery construct.',
      uz: "SQL takroriy qatorlarga ruxsat beradi, shuning uchun multiset (takrorli to'plam) algebrasi ishlatiladi: σ nusxalar sonini saqlaydi, Π takrorlarni o'chirmaydi, × da nusxalar soni c1 × c2. SQL: select-from-where = Π(σ(r1 × ... × rm)); group by esa 𝒢 ga aylanadi."
    }
  ],
  keyTerms: [
    {
      term: 'Relational algebra',
      definition: 'A procedural query language consisting of operations that take one or two relations as input and produce a new relation as result.'
    },
    {
      term: 'Procedural language',
      definition: 'A language in which the user specifies a sequence of operations (a procedure) to compute the result; relational algebra is procedural, while the tuple and domain relational calculi are not.'
    },
    {
      term: 'Unary operation',
      definition: 'An operation on a single relation: select, project and rename.'
    },
    {
      term: 'Binary operation',
      definition: 'An operation on a pair of relations: union, set difference, Cartesian product (and the derived intersection and joins).'
    },
    {
      term: 'Select (σ)',
      definition: 'Returns the tuples of a relation that satisfy a predicate; corresponds to the SQL where clause.',
      example: 'σ[dept_name = "Physics"](instructor) → Einstein, Gold'
    },
    {
      term: 'Selection predicate',
      definition: 'The condition in σ, built from comparisons (=, ≠, <, ≤, >, ≥) between attributes and/or constants, combined with ∧, ∨, ¬.',
      example: 'dept_name = "Physics" ∧ salary > 90000'
    },
    {
      term: 'Project (Π)',
      definition: 'Returns its argument relation with only the listed attributes; duplicates are eliminated because a relation is a set.',
      example: 'Π[ID, name, salary](instructor)'
    },
    {
      term: 'Union (∪)',
      definition: 'Returns all tuples that appear in either or both of two compatible relations.'
    },
    {
      term: 'Set difference (−)',
      definition: 'r − s returns the tuples in r that are not in s; r and s must be compatible.',
      example: 'Fall 2009 courses − Spring 2010 courses → CS-347, PHY-101'
    },
    {
      term: 'Union compatibility',
      definition: 'Requirement for ∪, − and ∩: both relations have the same arity and the i-th attributes have the same domain for all i.'
    },
    {
      term: 'Arity',
      definition: 'The number of attributes of a relation.'
    },
    {
      term: 'Cartesian product (×)',
      definition: 'Pairs every tuple of r1 with every tuple of r2; result schema is the concatenation of both schemas and size n1 × n2.',
      example: 'instructor × teaches has 12 × 15 = 180 tuples'
    },
    {
      term: 'Rename (ρ)',
      definition: 'ρ[x](E) gives the result of E the name x; ρ[x(A1, ..., An)](E) also renames its attributes.',
      example: 'instructor × ρ[d](instructor) to compare salaries'
    },
    {
      term: 'Positional notation',
      definition: 'Referring to attributes by position ($1, $2, ...) instead of name, an alternative to rename; inconvenient for humans.',
      example: 'Π[$4](σ[$4 < $8](instructor × instructor))'
    },
    {
      term: 'Relational-algebra expression',
      definition: 'A relation, a constant relation, or an expression built from smaller expressions with ∪, −, ×, σ, Π, ρ.'
    },
    {
      term: 'Constant relation',
      definition: 'A relation written directly by listing its tuples in braces.',
      example: '{(22222, Einstein, Physics, 95000), (76543, Singh, Finance, 80000)}'
    },
    {
      term: 'Set intersection (∩)',
      definition: 'Returns tuples present in both relations; not fundamental since r ∩ s = r − (r − s).'
    },
    {
      term: 'Natural join (⋈)',
      definition: 'Cartesian product followed by equality selection on all common attributes and removal of the duplicate columns.',
      example: 'Π[name, course_id](instructor ⋈ teaches)'
    },
    {
      term: 'Theta join',
      definition: 'A join with an arbitrary predicate θ: r ⋈θ s = σθ(r × s).'
    },
    {
      term: 'Assignment (←)',
      definition: 'Stores the result of an expression in a temporary relation variable for use in later expressions; adds no expressive power.'
    },
    {
      term: 'Outer join',
      definition: 'An extension of join that keeps tuples that would be lost in a join by padding missing attributes with null values.'
    },
    {
      term: 'Left outer join (⟕)',
      definition: 'Natural join plus every unmatched tuple of the left relation padded with nulls on the right attributes.',
      example: 'instructor ⟕ teaches keeps Califieri, Gold, Singh'
    },
    {
      term: 'Right outer join (⟖)',
      definition: 'Natural join plus every unmatched tuple of the right relation padded with nulls on the left attributes.'
    },
    {
      term: 'Full outer join (⟗)',
      definition: 'Natural join plus unmatched tuples from both the left and the right relation, padded with nulls.'
    },
    {
      term: 'Fundamental operations',
      definition: 'Select, project, union, set difference, Cartesian product and rename; sufficient to express any relational-algebra query.'
    },
    {
      term: 'Additional operations',
      definition: 'Operations defined via the fundamental ones that add convenience but no power: set intersection, natural join, theta join, assignment, outer join.'
    },
    {
      term: 'Extended operations',
      definition: 'Operations that allow queries not expressible with the basic operations: generalized projection and aggregation.'
    },
    {
      term: 'Generalized projection',
      definition: 'Projection whose list may contain arithmetic expressions, constants and string operations on attributes.',
      example: 'Π[ID, name, dept_name, salary / 12](instructor)'
    },
    {
      term: 'Aggregate function',
      definition: 'A function taking a collection of values and returning a single value: sum, avg, count, min, max.',
      example: 'On {1, 1, 3, 4, 4, 11}: sum 24, avg 4, count 6, min 1, max 11'
    },
    {
      term: 'Aggregation operator (𝒢)',
      definition: 'Calligraphic G; groups the tuples of E on the attributes written to its left and applies the aggregate functions written to its right to each group.',
      example: '[dept_name]𝒢[average(salary)](instructor)'
    },
    {
      term: 'count-distinct',
      definition: 'Aggregate variant that eliminates duplicate values before counting (hyphenated "distinct" appended to the function name).',
      example: '𝒢[count-distinct(ID)](σ[semester = "Spring" ∧ year = 2010](teaches))'
    },
    {
      term: 'Multiset',
      definition: 'A collection that may contain multiple copies of a value and whose order is irrelevant; a set is the special case with one copy of each element.'
    },
    {
      term: 'Multiset relational algebra',
      definition: 'A version of relational algebra that works on multisets (keeps duplicates) to model SQL semantics.'
    },
    {
      term: 'Equivalent expressions',
      definition: 'Two RA expressions that give the same result on any database.'
    }
  ],
  frameworks: [
    {
      title: 'The six fundamental operations',
      description: 'Enough to express any relational-algebra query.',
      items: [
        { label: 'σ select (unary)', detail: 'keep rows satisfying a predicate' },
        { label: 'Π project (unary)', detail: 'keep listed columns, remove duplicates' },
        { label: 'ρ rename (unary)', detail: 'name a result / rename attributes' },
        { label: '∪ union (binary)', detail: 'rows in either relation; compatible inputs' },
        { label: '− set difference (binary)', detail: 'rows in r but not in s; compatible inputs' },
        { label: '× Cartesian product (binary)', detail: 'all pairs of rows; n1 × n2 tuples' }
      ],
      mnemonic: 'SPR-UDC: "Select, Project, Rename - Union, Difference, Cross"'
    },
    {
      title: 'Additional operations and their fundamental equivalents',
      description: 'They add convenience, not power.',
      items: [
        { label: 'Intersection', detail: 'r ∩ s = r − (r − s)' },
        { label: 'Natural join', detail: 'r ⋈ s = Π[R ∪ S](σ[r.A1 = s.A1 ∧ ... ∧ r.An = s.An](r × s))' },
        { label: 'Theta join', detail: 'r ⋈θ s = σθ(r × s)' },
        { label: 'Assignment', detail: 'temp ← E; just names an intermediate result' },
        { label: 'Left outer join', detail: 'r ⟕ s = (r ⋈ s) ∪ ((r − Π[R](r ⋈ s)) × {(null, ..., null)})' }
      ]
    },
    {
      title: 'Union compatibility conditions',
      description: 'Required for r ∪ s, r − s and r ∩ s.',
      items: [
        { label: 'Same arity', detail: 'same number of attributes' },
        { label: 'Same domains', detail: 'domain of the i-th attribute of r = domain of the i-th attribute of s, for all i' }
      ]
    },
    {
      title: 'Natural join in three steps',
      items: [
        { label: '1. Product', detail: 'form r × s' },
        { label: '2. Select', detail: 'equate all attributes appearing in both schemas' },
        { label: '3. Project', detail: 'remove duplicate columns (keep R ∪ S)' }
      ],
      mnemonic: 'P-S-P: "Pair, Sieve, Prune"'
    },
    {
      title: 'Three outer joins',
      items: [
        { label: '⟕ Left outer join', detail: 'keeps unmatched left tuples, nulls on the right' },
        { label: '⟖ Right outer join', detail: 'keeps unmatched right tuples, nulls on the left' },
        { label: '⟗ Full outer join', detail: 'keeps unmatched tuples from both sides' }
      ]
    },
    {
      title: 'Highest-salary recipe (rename + difference)',
      items: [
        { label: '1. Self-product', detail: 'instructor × ρ[d](instructor)' },
        { label: '2. Non-maximal salaries', detail: 'Π[instructor.salary](σ[instructor.salary < d.salary](...))' },
        { label: '3. Subtract', detail: 'Π[salary](instructor) − (step 2) → 95000' }
      ]
    },
    {
      title: 'Aggregate functions',
      items: [
        { label: 'sum', detail: '{1,1,3,4,4,11} → 24' },
        { label: 'avg / average', detail: '→ 4' },
        { label: 'count', detail: '→ 6' },
        { label: 'min', detail: '→ 1' },
        { label: 'max', detail: '→ 11' },
        { label: '...-distinct', detail: 'e.g. count-distinct removes duplicates first' }
      ]
    },
    {
      title: 'Multiset RA rules (SQL semantics)',
      items: [
        { label: 'Selection', detail: 'c1 copies of a qualifying tuple stay c1 copies' },
        { label: 'Projection', detail: 'one output copy per input copy (no duplicate elimination)' },
        { label: 'Cartesian product', detail: 'c1 copies × c2 copies → c1 × c2 copies of t1.t2' }
      ]
    },
    {
      title: 'SQL ↔ RA mapping',
      items: [
        { label: 'select A1, ..., An', detail: 'Π[A1, ..., An]' },
        { label: 'from r1, ..., rm', detail: 'r1 × r2 × ... × rm' },
        { label: 'where P', detail: 'σ[P] (P = true if omitted)' },
        { label: 'group by A1, A2 + sum(A3)', detail: '[A1, A2]𝒢[sum(A3)]' },
        { label: 'subqueries', detail: 'no straightforward RA equivalent' }
      ]
    }
  ],
  examTips: [
    'Memorize the six fundamental operations and which are unary (σ, Π, ρ) vs binary (∪, −, ×). "Which operation is NOT fundamental?" - intersection, natural join, assignment, outer join.',
    'Remember the naming clash: RA select σ = SQL where; SQL select = RA project Π.',
    'For "write the RA expression" questions: start from the relations needed, join them (⋈, or × plus an ID-equality σ), apply the selection, and project the requested attributes last. Check every attribute you use still exists at that point.',
    'For "compute the result" questions: count carefully. Π and ∪ remove duplicates (8 courses in the union, not 9); × gives n1 × n2 rows; natural join drops unmatched tuples (Califieri, Gold, Singh); outer joins bring them back with nulls.',
    'Know the identities by heart: r ∩ s = r − (r − s); r ⋈θ s = σθ(r × s); r ⋈ s = Π[R ∪ S](σ[common attrs equal](r × s)); if no common attributes r ⋈ s = r × s.',
    'Max/min queries without aggregation always use the rename-and-difference trick. With aggregation, 𝒢[max(salary)](instructor) is simpler - read the question to see which operators are allowed.',
    'Union/difference/intersection require same arity and same domains; a question showing instructor ∪ student is invalid.',
    'In 𝒢, grouping attributes go on the left; use count-distinct when the question says "number of instructors" over a relation where one instructor can appear many times (teaches).',
    'Multiset rules: σ keeps copies, Π keeps duplicates, × multiplies counts. Practise the r1 = {(1,a),(2,a)}, r2 = {(2),(3),(3)} example (6 tuples).',
    'Watch for natural-join traps: relations sharing more than one attribute name (instructor and course both have dept_name) are equated on all of them.'
  ],
  quiz: [
    {
      id: 't01-relational-algebra-q1',
      type: 'mcq',
      question: 'Which of the following is NOT one of the fundamental relational-algebra operations?',
      options: ['Rename', 'Set difference', 'Natural join', 'Cartesian product'],
      answer: 2,
      explanation: 'The fundamental operations are select, project, union, set difference, Cartesian product and rename. Natural join is an additional operation defined in terms of ×, σ and Π.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-q2',
      type: 'mcq',
      question: 'Which group contains only unary operations?',
      options: ['Select, project, rename', 'Union, difference, product', 'Select, union, rename', 'Project, product, intersection'],
      answer: 0,
      explanation: 'Select, project and rename operate on one relation; union, set difference and Cartesian product operate on pairs of relations.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-q3',
      type: 'mcq',
      question: 'The relational-algebra select operation σ corresponds to which SQL clause?',
      options: ['select', 'from', 'group by', 'where'],
      answer: 3,
      explanation: 'RA select filters tuples by a predicate, which is what the SQL where clause does. The SQL select clause corresponds to project.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-q4',
      type: 'mcq',
      question: 'On the sample instructor relation, what does σ[salary > 90000](instructor) return?',
      options: ['Wu, Einstein, Brandt', 'Einstein and Brandt', 'Einstein only', 'Einstein, Gold and Brandt'],
      answer: 1,
      explanation: 'Only Einstein (95000) and Brandt (92000) earn more than 90000. Wu earns exactly 90000, which is not > 90000.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q5',
      type: 'mcq',
      question: 'How many tuples does Π[course_id](σ[semester = "Fall" ∧ year = 2009](section)) ∪ Π[course_id](σ[semester = "Spring" ∧ year = 2010](section)) contain on the sample data?',
      options: ['9', '6', '8', '10'],
      answer: 2,
      explanation: 'There are 3 Fall 2009 courses and 6 Spring 2010 courses; CS-101 is in both and appears once, giving 8 tuples.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q6',
      type: 'mcq',
      question: 'Which courses are returned by "Fall 2009 courses − Spring 2010 courses" on the sample section relation?',
      options: ['CS-101 only', 'CS-347 and PHY-101', 'CS-101, CS-347, PHY-101', 'CS-315 and CS-319'],
      answer: 1,
      explanation: 'Fall 2009 courses are CS-101, CS-347, PHY-101. CS-101 is also taught in Spring 2010, so CS-347 and PHY-101 remain (Figure 6.6).',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q7',
      type: 'mcq',
      question: 'If instructor has 12 tuples and teaches has 15 tuples, how many tuples does instructor × teaches have?',
      options: ['27', '15', '12', '180'],
      answer: 3,
      explanation: 'A Cartesian product pairs every tuple with every tuple: n1 × n2 = 12 × 15 = 180.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-q8',
      type: 'mcq',
      question: 'Which expression correctly finds the names of Physics instructors and the course_id of courses they taught?',
      options: [
        'Π[name, course_id](σ[dept_name = "Physics"](instructor × teaches))',
        'Π[name, course_id](σ[instructor.ID = teaches.ID](σ[dept_name = "Physics"](instructor × teaches)))',
        'σ[dept_name = "Physics"](Π[name, course_id](instructor × teaches))',
        'Π[name, course_id](instructor) ∪ Π[course_id](teaches)'
      ],
      answer: 1,
      explanation: 'The product must be filtered by instructor.ID = teaches.ID so that only real instructor-course pairs remain. Option A pairs Physics instructors with every course; option C loses dept_name before selecting; option D is not union-compatible.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q9',
      type: 'mcq',
      question: 'Why is the rename operation needed in the "highest salary" query?',
      options: [
        'To compare the instructor relation with itself without ambiguous attribute names',
        'To remove duplicate salaries',
        'To make the relations union-compatible',
        'Because select cannot compare numeric values'
      ],
      answer: 0,
      explanation: 'The query uses instructor × instructor; renaming one copy (ρ[d]) lets us distinguish instructor.salary from d.salary.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q10',
      type: 'mcq',
      question: 'What does Π[instructor.salary](σ[instructor.salary < d.salary](instructor × ρ[d](instructor))) compute?',
      options: ['The highest salary', 'All salaries', 'All salaries except the largest one', 'All salaries except the smallest one'],
      answer: 2,
      explanation: 'A salary is kept if some larger salary exists. Every salary except the maximum has a larger one, so the result is all salaries except the largest (Figure 6.11).',
      difficulty: 'hard'
    },
    {
      id: 't01-relational-algebra-q11',
      type: 'mcq',
      question: 'Which identity expresses set intersection using fundamental operations?',
      options: ['r ∩ s = r ∪ (r − s)', 'r ∩ s = r − (r − s)', 'r ∩ s = (r − s) − s', 'r ∩ s = r × s'],
      answer: 1,
      explanation: 'r − s is what r has that s lacks; removing that from r leaves exactly the tuples in both.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q12',
      type: 'mcq',
      question: 'If relations r(R) and s(S) have no attributes in common (R ∩ S = ∅), then r ⋈ s equals:',
      options: ['the empty relation', 'r ∪ s', 'r ∩ s', 'r × s'],
      answer: 3,
      explanation: 'With no common attributes there is nothing to equate, so the natural join is just the Cartesian product.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q13',
      type: 'mcq',
      question: 'The theta join r ⋈θ s is defined as:',
      options: ['σθ(r × s)', 'Πθ(r × s)', 'σθ(r) × σθ(s)', '(r ⋈ s) ∪ σθ(r)'],
      answer: 0,
      explanation: 'The theta join combines a Cartesian product and a selection with predicate θ: r ⋈θ s = σθ(r × s).',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-q14',
      type: 'mcq',
      question: 'In what order does the book list the attributes of instructor ⋈ teaches?',
      options: [
        'All attributes of instructor, then all attributes of teaches',
        'Attributes unique to instructor, common attributes, attributes unique to teaches',
        'Common attributes, attributes unique to instructor, attributes unique to teaches',
        'Alphabetical order'
      ],
      answer: 2,
      explanation: 'First the attributes common to both schemas (ID), then those unique to the first relation, then those unique to the second.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q15',
      type: 'mcq',
      question: 'Which instructors appear in instructor ⟕ teaches but NOT in instructor ⋈ teaches?',
      options: ['Califieri, Gold, Singh', 'Gold only', 'Wu, Mozart, Kim', 'None - the results are identical'],
      answer: 0,
      explanation: 'Califieri, Gold and Singh teach no course, so they are lost in the natural join; the left outer join keeps them padded with nulls.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-q16',
      type: 'mcq',
      question: 'In teaches ⟖ instructor, the unmatched tuple for Califieri looks like:',
      options: [
        '(58583, Califieri, History, 62000, null, null, null, null)',
        '(null, Califieri, History, 62000, null, null, null, null)',
        'It does not appear',
        '(58583, null, null, null, null, Califieri, History, 62000)'
      ],
      answer: 3,
      explanation: 'The right outer join keeps unmatched tuples of the right relation (instructor) and pads the teaches-only attributes (course_id, sec_id, semester, year) with nulls. ID is the common attribute and comes first.',
      difficulty: 'hard'
    },
    {
      id: 't01-relational-algebra-q17',
      type: 'mcq',
      question: 'Which outer join pads unmatched tuples from BOTH relations?',
      options: ['Left outer join', 'Right outer join', 'Full outer join', 'Theta join'],
      answer: 2,
      explanation: 'The full outer join performs both the left and right outer join padding.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-q18',
      type: 'mcq',
      question: 'The left outer join r ⟕ s can be written with basic operations as:',
      options: [
        '(r ⋈ s) ∪ ((r − Π[R](r ⋈ s)) × {(null, ..., null)})',
        '(r ⋈ s) − (r × s)',
        '(r ⋈ s) ∪ (s − Π[S](r ⋈ s))',
        'r × s ∪ {(null, ..., null)}'
      ],
      answer: 0,
      explanation: 'Take the join, find the r-tuples that did not take part in it (r − Π[R](r ⋈ s)), pad them with a null tuple on schema S − R, and union.',
      difficulty: 'hard'
    },
    {
      id: 't01-relational-algebra-q19',
      type: 'mcq',
      question: 'Which expression gives each instructor\'s monthly salary?',
      options: [
        '𝒢[sum(salary)](instructor)',
        'σ[salary / 12](instructor)',
        'Π[ID, name, dept_name, salary / 12](instructor)',
        '[ID]𝒢[average(salary)](instructor)'
      ],
      answer: 2,
      explanation: 'Generalized projection allows arithmetic expressions in the projection list, e.g. salary / 12.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-q20',
      type: 'mcq',
      question: 'Applied to the multiset {1, 1, 3, 4, 4, 11}, which aggregate result is correct?',
      options: ['sum = 24', 'avg = 5', 'count = 4', 'max = 4'],
      answer: 0,
      explanation: 'sum = 24, avg = 4, count = 6, min = 1, max = 11.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-q21',
      type: 'mcq',
      question: 'Which expression finds the average salary in each department?',
      options: [
        '𝒢[average(salary)](instructor)',
        '[dept_name]𝒢[average(salary)](instructor)',
        '[salary]𝒢[average(dept_name)](instructor)',
        'Π[dept_name, average(salary)](instructor)'
      ],
      answer: 1,
      explanation: 'Grouping attributes are written to the left of 𝒢. Without dept_name on the left, the whole relation is one group (overall average).',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q22',
      type: 'mcq',
      question: 'Why does the query "number of instructors who teach in Spring 2010" use count-distinct(ID) on teaches?',
      options: [
        'Because count ignores null values',
        'Because teaches has no ID attribute',
        'Because count-distinct is faster',
        'Because an instructor teaching several sections would otherwise be counted more than once'
      ],
      answer: 3,
      explanation: 'teaches has one tuple per section taught; count-distinct counts each instructor only once.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q23',
      type: 'mcq',
      question: 'In the multiset relational algebra, if r1 = {(1, a), (2, a)} with schema (A, B) and r2 = {(2), (3), (3)}, how many tuples are in Π[B](r1) × r2?',
      options: ['2', '3', '4', '6'],
      answer: 3,
      explanation: 'Π[B](r1) = {(a), (a)} keeps both copies (no duplicate elimination). 2 × 3 = 6 tuples: (a,2) twice and (a,3) four times.',
      difficulty: 'hard'
    },
    {
      id: 't01-relational-algebra-q24',
      type: 'mcq',
      question: 'The SQL query "select A1, ..., An from r1, ..., rm where P" is equivalent to which multiset RA expression?',
      options: [
        'σ[P](Π[A1, ..., An](r1 ⋈ ... ⋈ rm))',
        'Π[A1, ..., An](σ[P](r1 × r2 × ... × rm))',
        'Π[A1, ..., An](r1 × ... × rm) ∩ σ[P]',
        '[A1, ..., An]𝒢[P](r1 × ... × rm)'
      ],
      answer: 1,
      explanation: 'from = Cartesian product, where = selection, select = projection: Π[A1..An](σ[P](r1 × ... × rm)).',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q25',
      type: 'mcq',
      question: 'Which SQL construct cannot be translated into relational algebra in a straightforward way?',
      options: ['group by', 'Join expressions in the from clause', 'Subqueries in the where or select clause', 'The where clause predicate'],
      answer: 2,
      explanation: 'There is no relational-algebra operation equivalent to the subquery construct, so subqueries do not translate directly.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-q26',
      type: 'mcq',
      question: 'Π[name, title](σ[dept_name = "Comp. Sci."](instructor ⋈ teaches ⋈ course)) can be written without parentheses around the joins because natural join is:',
      options: ['commutative only', 'associative', 'idempotent', 'distributive over union'],
      answer: 1,
      explanation: 'The book notes that (instructor ⋈ teaches) ⋈ course and instructor ⋈ (teaches ⋈ course) are equivalent: natural join is associative.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-t1',
      type: 'tf',
      question: 'Relational algebra is a procedural query language.',
      answer: true,
      explanation: 'An RA expression specifies a sequence of operations to compute the result; the relational calculi are nonprocedural.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-t2',
      type: 'tf',
      question: 'The project operation keeps duplicate rows because relations may contain duplicates.',
      answer: false,
      explanation: 'In (set) relational algebra a relation is a set, so projection eliminates duplicate rows. Only the multiset algebra keeps them.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-t3',
      type: 'tf',
      question: 'instructor ∪ student is a valid expression because both relations have four attributes.',
      answer: false,
      explanation: 'Same arity is not enough: the i-th attributes must also have the same domains, and salary and tot_cred differ.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-t4',
      type: 'tf',
      question: 'The selection predicate may compare two attributes of the same relation, e.g. σ[dept_name = building](department).',
      answer: true,
      explanation: 'The book uses exactly this example to find departments whose name equals their building name.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-t5',
      type: 'tf',
      question: 'Set difference is commutative: r − s always equals s − r.',
      answer: false,
      explanation: 'r − s contains tuples in r but not in s; s − r contains tuples in s but not in r. They are different in general.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-t6',
      type: 'tf',
      question: 'Applying σ[dept_name = "Physics"] before or after the Cartesian product with teaches gives equivalent queries.',
      answer: true,
      explanation: 'The book shows both orders and states they give the same result on any database.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-t7',
      type: 'tf',
      question: 'Gold appears in Π[name, course_id](instructor ⋈ teaches) because he is in the Physics department.',
      answer: false,
      explanation: 'Gold teaches no course, so he has no matching teaches tuple and is dropped by the natural join.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-t8',
      type: 'tf',
      question: 'Set intersection adds expressive power to the relational algebra.',
      answer: false,
      explanation: 'r ∩ s = r − (r − s), so intersection is just a convenience.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-t9',
      type: 'tf',
      question: 'The assignment operation displays its result to the user immediately.',
      answer: false,
      explanation: 'An assignment stores the result in a temporary relation variable; nothing is displayed.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-t10',
      type: 'tf',
      question: 'In a relational-algebra query, assignment to a permanent relation constitutes a database modification.',
      answer: true,
      explanation: 'Query assignments must be to temporary variables; assigning to permanent relations modifies the database.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-t11',
      type: 'tf',
      question: 'Since every teaches tuple has a matching instructor, teaches ⟗ instructor gives the same result as teaches ⟖ instructor on the sample data.',
      answer: true,
      explanation: 'No teaches tuple needs padding, so the left padding part of the full outer join adds nothing.',
      difficulty: 'hard'
    },
    {
      id: 't01-relational-algebra-t12',
      type: 'tf',
      question: 'Outer joins cannot be expressed using the basic relational-algebra operations.',
      answer: false,
      explanation: 'The book gives r ⟕ s = (r ⋈ s) ∪ ((r − Π[R](r ⋈ s)) × {(null, ..., null)}).',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-t13',
      type: 'tf',
      question: 'Aggregation is an extended operation: it allows queries that cannot be expressed with the basic relational-algebra operations.',
      answer: true,
      explanation: 'Generalized projection and aggregation are extended operations that add expressive power.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-t14',
      type: 'tf',
      question: 'If no attributes are written to the left of 𝒢, the entire relation is treated as a single group.',
      answer: true,
      explanation: 'An empty grouping list means aggregation without grouping, e.g. 𝒢[average(salary)](instructor).',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-t15',
      type: 'tf',
      question: 'In the multiset relational algebra, if t1 has c1 copies in r1 and t2 has c2 copies in r2, then r1 × r2 contains c1 + c2 copies of t1.t2.',
      answer: false,
      explanation: 'It contains c1 × c2 copies, one for each pair of copies.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-t16',
      type: 'tf',
      question: 'Positional notation ($1, $2, ...) can be used instead of the rename operation.',
      answer: true,
      explanation: 'E.g. Π[$4](σ[$4 < $8](instructor × instructor)). It works but is inconvenient for humans, so the book does not use it.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-t17',
      type: 'tf',
      question: 'Natural join equates only the first attribute that the two schemas have in common.',
      answer: false,
      explanation: 'It equates all common attributes: r.A1 = s.A1 ∧ ... ∧ r.An = s.An for R ∩ S = {A1, ..., An}.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-t18',
      type: 'tf',
      question: 'A constant relation such as {(22222, Einstein, Physics, 95000)} is a valid basic relational-algebra expression.',
      answer: true,
      explanation: 'A basic expression is either a database relation or a constant relation listed within braces.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-f1',
      type: 'fill',
      question: 'The ____ operation, denoted by the Greek letter rho, gives a name to the result of a relational-algebra expression.',
      answer: ['rename', 'ρ', 'rho'],
      explanation: 'ρ[x](E) returns the result of E under the name x.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-f2',
      type: 'fill',
      question: 'For r ∪ s to be valid, r and s must have the same ____ (number of attributes) and matching domains.',
      answer: ['arity', 'number of attributes'],
      explanation: 'Union compatibility: same arity and same domain for each i-th attribute.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-f3',
      type: 'fill',
      question: 'r ∩ s = r − (r ____ s)',
      answer: ['−', '-', 'minus'],
      explanation: 'Intersection is defined via two set differences: r − (r − s).',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-f4',
      type: 'fill',
      question: 'If r and s have no common attributes, r ⋈ s equals the ____ of r and s.',
      answer: ['Cartesian product', 'product', 'cross product', 'r × s', '×'],
      explanation: 'With nothing to equate, the natural join degenerates to r × s.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-f5',
      type: 'fill',
      question: 'The theta join is defined as r ⋈θ s = ____θ(r × s).',
      answer: ['σ', 'sigma', 'select'],
      explanation: 'r ⋈θ s = σθ(r × s): a selection with predicate θ on the Cartesian product.',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-f6',
      type: 'fill',
      question: 'The aggregation operator is written as a calligraphic letter ____.',
      answer: ['G', '𝒢'],
      explanation: 'The book uses 𝒢, read as "calligraphic G".',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-f7',
      type: 'fill',
      question: 'The ____ outer join keeps every tuple of the left relation, padding missing right-side attributes with nulls.',
      answer: ['left', 'left outer'],
      explanation: 'r ⟕ s adds unmatched left tuples padded with null values.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-f8',
      type: 'fill',
      question: 'A collection that may contain multiple copies of a value, with order irrelevant, is called a ____.',
      answer: ['multiset', 'bag'],
      explanation: 'Aggregate functions operate on multisets; a set is a multiset with one copy of each element.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-f9',
      type: 'fill',
      question: 'The highest salary in the sample instructor relation, returned by the rename-and-difference query, is ____.',
      answer: ['95000', '95,000', '$95,000'],
      explanation: 'Einstein\'s salary of 95000 is the only salary with no larger salary (Figure 6.12).',
      difficulty: 'medium'
    },
    {
      id: 't01-relational-algebra-f10',
      type: 'fill',
      question: 'The aggregate function ____ eliminates duplicate values before counting.',
      answer: ['count-distinct', 'count distinct'],
      explanation: 'Appending "-distinct" to an aggregate function name removes duplicates first.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-f11',
      type: 'fill',
      question: 'The ____ operation (←) stores the result of an expression in a temporary relation variable.',
      answer: ['assignment', 'assign'],
      explanation: 'Assignment works like assignment in a programming language and adds no expressive power.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-f12',
      type: 'fill',
      question: 'Projection that allows arithmetic expressions such as salary / 12 in its list is called ____ projection.',
      answer: ['generalized', 'generalised'],
      explanation: 'Generalized projection Π[F1, ..., Fn](E) allows arithmetic and string functions in the projection list.',
      difficulty: 'easy'
    },
    {
      id: 't01-relational-algebra-f13',
      type: 'fill',
      question: 'Two relational-algebra expressions that give the same result on every database are called ____.',
      answer: ['equivalent', 'equivalent expressions'],
      explanation: 'The book shows two forms of the Physics query that are equivalent; there is often more than one way to write a query.',
      difficulty: 'easy'
    }
  ]
} satisfies Topic
