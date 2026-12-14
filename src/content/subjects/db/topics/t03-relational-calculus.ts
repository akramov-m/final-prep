import type { Topic } from '@/types/content'

export default {
  id: 't03-relational-calculus',
  order: 3,
  title: 'Tuple & Domain Relational Calculus',
  slideFile: '03_Tuple_Relational_Calculus.pdf',
  summary:
    'The **tuple relational calculus (TRC)** and **domain relational calculus (DRC)** are **nonprocedural** query languages: a query describes *what* is wanted, {t | P(t)}, not how to compute it. TRC variables range over tuples, DRC variables over attribute values. Both use ∧, ∨, ¬, ⇒, ∃ and ∀; expressions must be **safe** (finite result built from dom(P)), and safe TRC, safe DRC and the basic relational algebra are **equivalent in expressive power**.',
  minutes: 75,
  objectives: [
    'Read and write TRC queries {t | P(t)} using t ∈ r, t[A], ∃ s ∈ r (…), ∀ u ∈ r (…), ∧, ∨, ¬ and ⇒.',
    'Express selection, projection, join, union, intersection, difference and "for all" (division) queries in TRC and DRC.',
    'Distinguish free and bound variables and list the three kinds of atoms and the rules for building formulae.',
    'Apply the equivalences P1 ∧ P2 ≡ ¬(¬P1 ∨ ¬P2), ∀t ∈ r (P1(t)) ≡ ¬∃t ∈ r (¬P1(t)) and P1 ⇒ P2 ≡ ¬P1 ∨ P2.',
    'Define dom(P) and decide whether a TRC or DRC expression is safe, including the extra DRC rules for ∃ and ∀.',
    'State the expressive-power equivalence of basic relational algebra, safe TRC and safe DRC, and what none of them can do (aggregation).'
  ],
  sections: [
    {
      heading: 'Procedural vs nonprocedural: the idea of relational calculus',
      body:
        'A relational-algebra expression gives a **sequence of procedures** that generates the answer — it is **procedural**. The **tuple relational calculus** is **nonprocedural**: it describes the desired information **without giving a specific procedure** for obtaining it.\n\nA TRC query has the form\n\n**{t | P(t)}**\n\n"the set of all tuples t such that predicate P is true for t". Notation:\n**t[A]** = the value of tuple t on attribute A\n**t ∈ r** = tuple t is in relation r\n\nBecause the result is a **set**, duplicates never appear in the result.',
      callouts: [
        {
          tone: 'info',
          title: 'Schemas used in the examples',
          text: 'instructor(ID, name, dept_name, salary)\ndepartment(dept_name, building, budget)\nsection(course_id, sec_id, semester, year, building, room_number, time_slot_id)\nteaches(ID, course_id, sec_id, semester, year)\ncourse(course_id, title, dept_name, credits)\nstudent(ID, name, dept_name, tot_cred)\ntakes(ID, course_id, sec_id, semester, year, grade)'
        }
      ],
      uz: "Relyatsion algebra protsedurali (qanday hisoblashni ko'rsatadi), relyatsion hisob (calculus) esa protsedurasiz — faqat nima kerakligini tasvirlaydi. TRC so'rovi {t | P(t)} ko'rinishida: P(t) rost bo'lgan barcha t kortejlar to'plami. t[A] — t ning A atributidagi qiymati, t ∈ r — t kortej r jadvalida bor."
    },
    {
      heading: 'TRC examples: selection, projection and join',
      body:
        '**Selection** — ID, name, dept name, salary of instructors earning more than $80,000:\n{t | t ∈ instructor ∧ t[salary] > 80000}\n\n**Projection needs ∃.** If we want only the ID, the result relation is on schema (ID), so t cannot itself be an instructor tuple. We say: there exists an instructor tuple s with the same ID and a salary over 80000:\n{t | ∃ s ∈ instructor (t[ID] = s[ID] ∧ s[salary] > 80000)}\n\nRead: "the set of all tuples t such that there exists a tuple s in instructor for which t and s agree on ID and s[salary] > 80000". **t is defined only on ID**, since that is the only attribute with a condition on t — so the result is a relation on (ID).\n\n**Join needs two ∃ connected by ∧.** Names of all instructors whose department is in the Watson building:\n{t | ∃ s ∈ instructor (t[name] = s[name]\n∧ ∃ u ∈ department (u[dept_name] = s[dept_name]\n∧ u[building] = "Watson"))}\n\nu is restricted to departments in Watson; s to instructors whose dept name matches u. Result (Figure 6.21): Einstein, Crick, Gold.',
      callouts: [
        {
          tone: 'tip',
          title: 'Recipe for TRC',
          text: '1) Decide the result attributes; each one gets a condition "t[A] = s[A]".\n2) Introduce one ∃ variable per relation you need, bound to that relation (∃ s ∈ r).\n3) Write join conditions (s[x] = u[x]) and selection conditions (u[building] = "Watson") with ∧.'
        },
        {
          tone: 'warning',
          title: 'Pitfall',
          text: 'Writing {t | t ∈ instructor ∧ t[salary] > 80000} when only IDs are asked returns all four attributes. Whenever the output schema differs from a stored relation, use a fresh t and ∃.'
        }
      ],
      uz: "Tanlash (σ) uchun t ∈ instructor ∧ shart yoziladi. Faqat ba'zi ustunlar kerak bo'lsa (proyeksiya), 'mavjud' (∃) kvantori kerak: ∃ s ∈ instructor (t[ID] = s[ID] ∧ ...). Ikki jadvalni birlashtirish uchun ikkita ∃ ni ∧ bilan bog'laymiz."
    },
    {
      heading: 'TRC examples: union, intersection, difference',
      body:
        '**Union (∨).** Courses taught in Fall 2009, Spring 2010, or both:\n{t | ∃ s ∈ section (t[course_id] = s[course_id] ∧ s[semester] = "Fall" ∧ s[year] = 2009)\n∨ ∃ u ∈ section (u[course_id] = t[course_id] ∧ u[semester] = "Spring" ∧ u[year] = 2010)}\n\nA course offered in both semesters appears **only once**, because the result is a mathematical set.\n\n**Intersection (∧).** Courses offered in **both** Fall 2009 and Spring 2010: change ∨ to ∧ in the expression above.\n\n**Difference (∧ ¬).** Courses taught in Fall 2009 but **not** in Spring 2010:\n{t | ∃ s ∈ section (t[course_id] = s[course_id] ∧ s[semester] = "Fall" ∧ s[year] = 2009)\n∧ ¬∃ u ∈ section (u[course_id] = t[course_id] ∧ u[semester] = "Spring" ∧ u[year] = 2010)}\n\nThe ∃ s clause requires the course to be taught in Fall 2009; the ¬∃ u clause eliminates course ids that appear in a Spring 2010 section.',
      callouts: [
        {
          tone: 'info',
          title: 'Mapping to relational algebra',
          text: 'Π[course_id](σ[semester="Fall" ∧ year=2009](section)) ∪ Π[course_id](σ[semester="Spring" ∧ year=2010](section))\nReplace ∪ by ∩ for "both", and by − for "Fall but not Spring".'
        }
      ],
      uz: "Birlashma (∪) uchun ikkita ∃ shartini 'yoki' (∨) bilan, kesishma (∩) uchun 'va' (∧) bilan, ayirma (−) uchun esa '∧ ¬∃' bilan bog'laymiz. Natija to'plam bo'lgani uchun bir kurs ikki semestrda o'tilsa ham bir marta chiqadi."
    },
    {
      heading: 'Implication and "for all": division queries',
      body:
        '**Implication** P ⇒ Q means "if P is true, then Q must be true"; it is logically equivalent to **¬P ∨ Q**. Implication often reads more naturally than not/or.\n\n**For all**: ∀ t ∈ r (Q(t)) means "Q is true for all tuples t in relation r".\n\nQuery: "Find all students who have taken **all** courses offered in the Biology department":\n{t | ∃ r ∈ student (r[ID] = t[ID]) ∧\n(∀ u ∈ course (u[dept_name] = "Biology" ⇒\n∃ s ∈ takes (t[ID] = s[ID] ∧ s[course_id] = u[course_id])))}\n\nRead: the set of all (ID) tuples t such that, for **every** course u, **if** u is a Biology course **then** there is a takes tuple with t\'s ID and u\'s course id.\n\n**Subtlety:** if there is **no** Biology course, the implication is vacuously true for every u, so **all student IDs** qualify. The first line ∃ r ∈ student (r[ID] = t[ID]) is critical: without it, **any value of t** (even values that are not student IDs) would qualify — the result would be infinite / unsafe.',
      callouts: [
        {
          tone: 'example',
          title: 'Same query in relational algebra (division)',
          text: 'Π[ID, course_id](takes) ÷ Π[course_id](σ[dept_name="Biology"](course))'
        },
        {
          tone: 'warning',
          title: 'Pitfall: ∀ with ∧ instead of ⇒',
          text: 'Writing ∀ u ∈ course (u[dept_name] = "Biology" ∧ …) demands that EVERY course be a Biology course — almost always false. Use ⇒ inside ∀ to restrict the range; use ∧ inside ∃.'
        }
      ],
      uz: "'Barcha' (∀) kvantori va implikatsiya (⇒) bo'lish (division) tipidagi so'rovlar uchun ishlatiladi: 'Biology bo'limining barcha kurslarini o'qigan talabalar'. P ⇒ Q ≡ ¬P ∨ Q. Agar Biology kursi umuman bo'lmasa, barcha talabalar natijaga kiradi; birinchi qator (∃ r ∈ student) bo'lmasa, istalgan qiymat kirib qoladi."
    },
    {
      heading: 'Formal definition of TRC',
      body:
        'A TRC expression is {t | P(t)} where P is a **formula**. A tuple variable is **free** unless it is quantified by ∃ or ∀; a quantified variable is **bound**. In\n\nt ∈ instructor ∧ ∃ s ∈ department (t[dept_name] = s[dept_name])\n\n**t is free** and **s is bound**.\n\n**Atoms** (three forms):\n1. **s ∈ r** — s a tuple variable, r a relation (the ∉ operator is not allowed).\n2. **s[x] Θ u[y]** — compare attributes of two tuple variables; Θ is one of <, ≤, =, ≠, >, ≥, and the domains of x and y must be comparable by Θ.\n3. **s[x] Θ c** — compare an attribute with a constant c in the domain of x.\n\n**Formulae** are built from atoms:\n• An atom is a formula.\n• If P1 is a formula, so are ¬P1 and (P1).\n• If P1 and P2 are formulae, so are P1 ∨ P2, P1 ∧ P2 and P1 ⇒ P2.\n• If P1(s) is a formula with free tuple variable s and r is a relation, then ∃ s ∈ r (P1(s)) and ∀ s ∈ r (P1(s)) are formulae.\n\n**Equivalences:**\n1. P1 ∧ P2 ≡ ¬(¬(P1) ∨ ¬(P2))\n2. ∀ t ∈ r (P1(t)) ≡ ¬∃ t ∈ r (¬P1(t))\n3. P1 ⇒ P2 ≡ ¬(P1) ∨ P2',
      callouts: [
        {
          tone: 'tip',
          title: 'Using equivalence 2 to remove ∀',
          text: 'Biology query without ∀: "there is NO Biology course u for which NO takes tuple s exists":\n¬∃ u ∈ course (u[dept_name] = "Biology" ∧ ¬∃ s ∈ takes (t[ID] = s[ID] ∧ s[course_id] = u[course_id]))\nThis double-negation form is exactly how SQL writes division with not exists.'
        }
      ],
      uz: "Kvantor (∃ yoki ∀) bilan bog'lanmagan o'zgaruvchi erkin (free), bog'langani esa bog'liq (bound) deyiladi. Atomlar uch xil: s ∈ r, s[x] Θ u[y], s[x] Θ c. Muhim tengkuchliliklar: P1 ∧ P2 ≡ ¬(¬P1 ∨ ¬P2); ∀ ≡ ¬∃¬; P1 ⇒ P2 ≡ ¬P1 ∨ P2."
    },
    {
      heading: 'Safety of TRC expressions',
      body:
        'A TRC expression may generate an **infinite relation**. Example:\n{t | ¬(t ∈ instructor)}\nThere are infinitely many tuples not in instructor, most with values that do not even appear in the database.\n\n**dom(P)**, the domain of formula P, is the set of all values referenced by P: values that **appear explicitly in P**, plus values that appear in any tuple of a **relation mentioned in P**.\n• dom(t ∈ instructor ∧ t[salary] > 80000) = {80000} ∪ all values in instructor.\n• dom(¬(t ∈ instructor)) = all values appearing in instructor.\n\nAn expression {t | P(t)} is **safe** if **all values that appear in the result are values from dom(P)**. {t | ¬(t ∈ instructor)} is **not safe**: a tuple not in instructor may contain values not in instructor. Safe expressions are guaranteed to have **finite** results, so only safe expressions are allowed. All the other examples above are safe.',
      callouts: [
        {
          tone: 'example',
          title: 'Spot the unsafe expression',
          text: 'Unsafe: {t | ¬(t ∈ instructor)}\nUnsafe: {t | ∀ u ∈ course (u[dept_name] = "Biology" ⇒ …)} without restricting t to student\nUnsafe: {t | t[salary] > 80000} — t is not bound to any relation\nSafe: {t | t ∈ instructor ∧ ¬∃ s ∈ teaches (s[ID] = t[ID])} — the negation only filters tuples already in instructor'
        },
        {
          tone: 'tip',
          title: 'Rule of thumb',
          text: 'Every result attribute must be tied (by ∈ or by equality to a bound variable) to a relation through a positive, non-negated condition. Negation is fine only as a filter.'
        }
      ],
      uz: "Ba'zi ifodalar cheksiz natija berishi mumkin, masalan {t | ¬(t ∈ instructor)}. dom(P) — P da ko'rsatilgan qiymatlar va P da nomi tilga olingan jadvallardagi barcha qiymatlar. Natijadagi barcha qiymatlar dom(P) dan bo'lsa, ifoda xavfsiz (safe) hisoblanadi; faqat xavfsiz ifodalarga ruxsat beriladi."
    },
    {
      heading: 'Domain relational calculus (DRC)',
      body:
        'DRC uses **domain variables** that take values from an **attribute\'s domain**, rather than whole tuples. It is closely related to TRC and is the theoretical basis of **QBE** (just as relational algebra is the basis of SQL).\n\nExpression form: **{< x1, x2, …, xn > | P(x1, x2, …, xn)}**\n\n**Atoms:**\n1. **< x1, …, xn > ∈ r** — r is a relation on n attributes; the xi are domain variables or constants (listed in the attribute order of r).\n2. **x Θ y** — two domain variables compared with Θ (<, ≤, =, ≠, >, ≥).\n3. **x Θ c** — a domain variable compared with a constant c.\n\nFormulae: atoms; ¬P1, (P1); P1 ∨ P2, P1 ∧ P2, P1 ⇒ P2; **∃ x (P1(x))** and **∀ x (P1(x))**. Shorthand: ∃ a, b, c (P(a, b, c)) means ∃ a (∃ b (∃ c (P(a, b, c)))).\n\n**Key difference from TRC:** in TRC, ∃ s is immediately bound to a relation (∃ s ∈ r). In DRC, ∃ n refers to a **domain value** whose range is **unconstrained** until a subformula like < i, n, d, s > ∈ instructor restricts it.',
      callouts: [
        {
          tone: 'warning',
          title: 'Positional variables',
          text: 'DRC is positional: < i, n, d, s > ∈ instructor means i = ID, n = name, d = dept_name, s = salary because that is the attribute order of instructor. You must list a variable (or constant) for EVERY attribute of the relation.'
        }
      ],
      uz: "Domen relyatsion hisobida (DRC) o'zgaruvchilar butun kortej emas, balki atribut qiymatlarini oladi: {< x1, …, xn > | P}. U QBE tilining nazariy asosi. Atom < x1,…,xn > ∈ r da o'zgaruvchilar jadval ustunlari tartibida yoziladi. TRC dan farqi: ∃ n o'zgaruvchisi jadvalga darhol bog'lanmaydi."
    },
    {
      heading: 'DRC example queries',
      body:
        '**Selection** — instructors earning more than $80,000 (all attributes):\n{< i, n, d, s > | < i, n, d, s > ∈ instructor ∧ s > 80000}\n\n**Projection** — names of such instructors (the book\'s second example):\n{< n > | ∃ i, d, s (< i, n, d, s > ∈ instructor ∧ s > 80000)}\nFor IDs instead: {< i > | ∃ n, d, s (< i, n, d, s > ∈ instructor ∧ s > 80000)}\n\n**Join** — names of Physics instructors with the course id of every course they teach (teaches has 5 attributes):\n{< n, c > | ∃ i, a, se, y (< i, c, a, se, y > ∈ teaches\n∧ ∃ d, s (< i, n, d, s > ∈ instructor ∧ d = "Physics"))}\nThe shared variable i expresses the join on ID.\n\n**Union** — courses taught in Fall 2009, Spring 2010, or both (section has 7 attributes):\n{< c > | ∃ a, s, y, b, r, t (< c, a, s, y, b, r, t > ∈ section ∧ s = "Fall" ∧ y = "2009")\n∨ ∃ a, s, y, b, r, t (< c, a, s, y, b, r, t > ∈ section ∧ s = "Spring" ∧ y = "2010")}\n\n**Division** — students who have taken all Biology courses:\n{< i > | ∃ n, d, tc (< i, n, d, tc > ∈ student) ∧\n∀ x, y, z, w (< x, y, z, w > ∈ course ∧ z = "Biology" ⇒\n∃ a, b, se, g (< i, x, a, b, se, g > ∈ takes))}\nAs in TRC, if no Biology courses exist, all students are in the result.',
      callouts: [
        {
          tone: 'warning',
          title: 'Typos in the printed book',
          text: 'The printed Physics query writes teaches as < i, c, a, s, y > and reuses s (also the salary variable) — use different variable names. The printed Biology query ends with "< c, a > ∈ depositor", a leftover from an older bank schema; the intended condition is a takes tuple for student i and course x, as written above.'
        },
        {
          tone: 'example',
          title: 'Difference in DRC',
          text: 'Instructors (IDs) who teach no course:\n{< i > | ∃ n, d, s (< i, n, d, s > ∈ instructor) ∧ ¬∃ c, a, se, y (< i, c, a, se, y > ∈ teaches)}'
        }
      ],
      uz: "DRC misollari TRC ga juda o'xshaydi: tanlash uchun shart qo'shiladi, proyeksiya uchun keraksiz ustunlar ∃ bilan yashiriladi, birlashtirish (join) bir xil o'zgaruvchini ikki jadvalda ishlatish orqali bo'ladi. Kitobdagi Biology misolida 'depositor' — xato; to'g'risi takes jadvali."
    },
    {
      heading: 'Safety of DRC expressions',
      body:
        '{< i, n, d, s > | ¬(< i, n, d, s > ∈ instructor)} is **unsafe**: it allows values not in the domain of the expression.\n\nDRC also needs care **inside** quantifiers. Consider\n{< x > | ∃ y (< x, y > ∈ r) ∧ ∃ z (¬(< x, z > ∈ r) ∧ P(x, z))}\nThe first part can be tested using only the values in r, but the second part requires considering values of z that do **not** appear in r — infinitely many, since relations are finite. So extra rules are needed (TRC avoided this by always binding ∃ s ∈ r).\n\nAn expression {< x1, …, xn > | P(x1, …, xn)} is **safe** if **all** of these hold:\n1. All values that appear in tuples of the expression are values from **dom(P)**.\n2. For every "there exists" subformula ∃ x (P1(x)), it is true **iff there is a value x in dom(P1)** such that P1(x) is true.\n3. For every "for all" subformula ∀ x (P1(x)), it is true **iff P1(x) is true for all values x from dom(P1)**.\n\nThese rules let us test ∃ and ∀ by checking only a **finite** set of values (dom(P1)) instead of infinitely many.',
      uz: "DRC da xavfsizlik uchun uchta shart bor: 1) natijadagi qiymatlar dom(P) dan; 2) ∃ x (P1(x)) faqat dom(P1) dagi biror x uchun rost bo'lsa rost; 3) ∀ x (P1(x)) dom(P1) dagi barcha x uchun rost bo'lsa rost. Bu cheksiz ko'p qiymatni tekshirmaslik uchun kerak."
    },
    {
      heading: 'Expressive power',
      body:
        'The following three languages are **equivalent in expressive power**:\n• the **basic relational algebra** (σ, Π, ×, ∪, −, ρ — **without** extended operations such as generalized projection and aggregation 𝒢)\n• the **tuple relational calculus restricted to safe expressions**\n• the **domain relational calculus restricted to safe expressions**\n\nSo every basic-algebra expression has an equivalent safe TRC expression and vice versa (proof not given in the book), and safe DRC equals safe TRC.\n\nNeither calculus has an equivalent of the **aggregate operation**, but both **can be extended** to support aggregation; extending them to handle **arithmetic expressions** is straightforward.',
      callouts: [
        {
          tone: 'info',
          title: 'Algebra ↔ calculus cheat sheet',
          text: 'σ[θ](r) ↔ t ∈ r ∧ θ\nΠ[A](r) ↔ ∃ s ∈ r (t[A] = s[A])\nr ⋈ s ↔ two ∃ joined by equal attribute values\nr ∪ s ↔ ∨\nr ∩ s ↔ ∧\nr − s ↔ ∧ ¬\nr ÷ s ↔ ∀ … ⇒ … (or ¬∃ … ¬∃ …)'
        }
      ],
      uz: "Asosiy relyatsion algebra, xavfsiz TRC va xavfsiz DRC ifoda kuchi jihatidan teng. Lekin hech biri agregatsiyani (sum, avg) qila olmaydi — buning uchun kengaytirish kerak. Arifmetik ifodalarni qo'shish oson."
    }
  ],
  keyTerms: [
    {
      term: 'Tuple relational calculus (TRC)',
      definition: 'A nonprocedural query language whose queries have the form {t | P(t)}: the set of all tuples t for which predicate P is true.',
      example: '{t | t ∈ instructor ∧ t[salary] > 80000}'
    },
    {
      term: 'Domain relational calculus (DRC)',
      definition: 'A relational calculus whose variables range over attribute domain values; queries have the form {< x1, …, xn > | P(x1, …, xn)}. Basis of QBE.',
      example: '{< n > | ∃ i, d, s (< i, n, d, s > ∈ instructor ∧ s > 80000)}'
    },
    {
      term: 'Nonprocedural language',
      definition: 'A query language that describes the desired information without giving a specific procedure for obtaining it (contrast: relational algebra is procedural).'
    },
    {
      term: 'Tuple variable',
      definition: 'A TRC variable that stands for a whole tuple; t[A] is its value on attribute A.'
    },
    {
      term: 'Domain variable',
      definition: 'A DRC variable that takes values from an attribute\'s domain rather than whole tuples.'
    },
    {
      term: 'Existential quantifier (∃)',
      definition: '∃ t ∈ r (Q(t)): there exists a tuple t in relation r such that Q(t) is true. Used for projection and joins.'
    },
    {
      term: 'Universal quantifier (∀)',
      definition: '∀ t ∈ r (Q(t)): Q(t) is true for all tuples t in relation r. Used for "all"/division queries.'
    },
    {
      term: 'Implication (⇒)',
      definition: 'P ⇒ Q means if P is true then Q must be true; equivalent to ¬P ∨ Q.'
    },
    {
      term: 'Free variable',
      definition: 'A tuple (or domain) variable not quantified by ∃ or ∀.',
      example: 't in t ∈ instructor ∧ ∃ s ∈ department (t[dept_name] = s[dept_name])'
    },
    {
      term: 'Bound variable',
      definition: 'A variable that is quantified by ∃ or ∀.',
      example: 's in the expression above'
    },
    {
      term: 'Atom',
      definition: 'The basic building block of a calculus formula. TRC: s ∈ r, s[x] Θ u[y], s[x] Θ c. DRC: < x1,…,xn > ∈ r, x Θ y, x Θ c.'
    },
    {
      term: 'Formula',
      definition: 'Built from atoms with ¬, parentheses, ∨, ∧, ⇒ and the quantifiers ∃ and ∀.'
    },
    {
      term: 'dom(P)',
      definition: 'The domain of formula P: all values that appear explicitly in P or in any tuple of a relation whose name appears in P.',
      example: 'dom(t ∈ instructor ∧ t[salary] > 80000) = {80000} ∪ values of instructor'
    },
    {
      term: 'Safe expression',
      definition: 'A calculus expression whose result contains only values from dom(P) (plus, in DRC, ∃ and ∀ subformulae decidable over dom(P1)); guaranteed to have a finite result.'
    },
    {
      term: 'Unsafe expression',
      definition: 'An expression that may produce values outside dom(P) and hence an infinite result.',
      example: '{t | ¬(t ∈ instructor)}'
    },
    {
      term: 'Expressive power equivalence',
      definition: 'Basic relational algebra, safe TRC and safe DRC can express exactly the same queries.'
    },
    {
      term: 'QBE',
      definition: 'Query-By-Example, a visual query language whose theoretical basis is the domain relational calculus.'
    }
  ],
  frameworks: [
    {
      title: 'TRC atoms',
      items: [
        { label: 's ∈ r', detail: 'tuple variable s is in relation r (∉ not allowed)' },
        { label: 's[x] Θ u[y]', detail: 'compare attributes of two tuple variables' },
        { label: 's[x] Θ c', detail: 'compare an attribute with a constant' }
      ],
      mnemonic: 'Member, Pair, Constant'
    },
    {
      title: 'Rules for building formulae',
      items: [
        { label: 'Atom', detail: 'every atom is a formula' },
        { label: 'Negation / parentheses', detail: '¬P1 and (P1)' },
        { label: 'Connectives', detail: 'P1 ∨ P2, P1 ∧ P2, P1 ⇒ P2' },
        { label: 'Quantifiers', detail: '∃ s ∈ r (P1(s)), ∀ s ∈ r (P1(s)); in DRC ∃ x (P1(x)), ∀ x (P1(x))' }
      ]
    },
    {
      title: 'Three TRC equivalences',
      items: [
        { label: 'De Morgan', detail: 'P1 ∧ P2 ≡ ¬(¬P1 ∨ ¬P2)' },
        { label: 'For all', detail: '∀ t ∈ r (P1(t)) ≡ ¬∃ t ∈ r (¬P1(t))' },
        { label: 'Implication', detail: 'P1 ⇒ P2 ≡ ¬P1 ∨ P2' }
      ]
    },
    {
      title: 'DRC safety conditions',
      description: 'All three must hold.',
      items: [
        { label: '1. Result values', detail: 'all values in result tuples come from dom(P)' },
        { label: '2. ∃ x (P1(x))', detail: 'true iff some x in dom(P1) makes P1(x) true' },
        { label: '3. ∀ x (P1(x))', detail: 'true iff P1(x) is true for all x in dom(P1)' }
      ]
    },
    {
      title: 'Equivalent query languages',
      items: [
        { label: 'Basic relational algebra', detail: 'without generalized projection and 𝒢' },
        { label: 'Safe tuple relational calculus' },
        { label: 'Safe domain relational calculus' }
      ],
      mnemonic: 'RA = safe TRC = safe DRC (no aggregates in any)'
    },
    {
      title: 'Algebra operation → calculus construct',
      items: [
        { label: 'σ', detail: 't ∈ r ∧ condition' },
        { label: 'Π', detail: '∃ s ∈ r (t[A] = s[A])' },
        { label: '⋈', detail: 'nested ∃ with equality of join attributes' },
        { label: '∪ / ∩ / −', detail: '∨ / ∧ / ∧ ¬' },
        { label: '÷', detail: '∀ u ∈ s (condition ⇒ ∃ …)' }
      ]
    }
  ],
  examTips: [
    'Typical problem: "write in TRC (or DRC) the query …" on the university schema. Start with the output attributes, then one ∃ per relation, then join and selection conditions.',
    'Projection always needs ∃ in TRC; in DRC hide unused attributes with ∃. Do not forget a variable for every attribute in DRC atoms.',
    '"All"/"every" in the English question signals ∀ with ⇒ (division). Always add the guard that restricts t to the right relation, e.g. ∃ r ∈ student (r[ID] = t[ID]), otherwise the expression is unsafe.',
    'Remember the vacuous-truth subtlety: if no Biology course exists, every student satisfies the "all Biology courses" query.',
    'Be ready to decide safety: anything with a top-level ¬(t ∈ r) or an unbound t is unsafe. Know the definition of dom(P) and the three DRC safety rules.',
    'Know the three equivalences (∧ via ¬∨, ∀ via ¬∃¬, ⇒ via ¬∨) — they are often asked as true/false or used to rewrite ∀ queries.',
    'Expressive power: basic RA = safe TRC = safe DRC; none supports aggregation without extension. TRC/DRC are nonprocedural, RA is procedural; DRC is the basis of QBE.',
    'Free vs bound: a variable under ∃/∀ is bound; the result variable t is free.'
  ],
  quiz: [
    {
      id: 't03-relational-calculus-q1',
      type: 'mcq',
      question: 'Which statement best describes the tuple relational calculus?',
      options: [
        'A procedural language that gives a sequence of operations',
        'A nonprocedural language that describes the desired information without a procedure',
        'A physical storage language',
        'An extension of SQL with aggregation'
      ],
      answer: 1,
      explanation: 'Relational algebra is procedural; TRC describes what is wanted, not how to get it.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-q2',
      type: 'mcq',
      question: 'Which TRC expression returns only the IDs of instructors earning more than 80000?',
      options: [
        '{t | t ∈ instructor ∧ t[salary] > 80000}',
        '{t | ∀ s ∈ instructor (t[ID] = s[ID] ∧ s[salary] > 80000)}',
        '{t | t[salary] > 80000}',
        '{t | ∃ s ∈ instructor (t[ID] = s[ID] ∧ s[salary] > 80000)}'
      ],
      answer: 3,
      explanation: 'Projection requires ∃: t is defined only on ID and must match some qualifying instructor s. Option A returns all attributes; B wrongly uses ∀; C is unsafe.',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-q3',
      type: 'mcq',
      question: 'In TRC, set union of two queries is expressed by connecting their ∃ clauses with:',
      options: ['∨', '∧', '¬', '⇒'],
      answer: 0,
      explanation: 'Courses taught in Fall 2009 OR Spring 2010 use ∨; ∧ gives intersection.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-q4',
      type: 'mcq',
      question: 'Which TRC construct expresses "courses taught in Fall 2009 but not in Spring 2010"?',
      options: [
        '∃ s ∈ section (… Fall 2009) ∨ ∃ u ∈ section (… Spring 2010)',
        '∀ s ∈ section (… Fall 2009 ⇒ … Spring 2010)',
        '∃ s ∈ section (… Fall 2009) ∧ ¬∃ u ∈ section (… Spring 2010)',
        '¬∃ s ∈ section (… Fall 2009) ∧ ∃ u ∈ section (… Spring 2010)'
      ],
      answer: 2,
      explanation: 'Set difference is "∧ ¬∃": require the Fall 2009 offering and exclude any Spring 2010 offering.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-q5',
      type: 'mcq',
      question: 'P ⇒ Q is logically equivalent to:',
      options: ['P ∧ ¬Q', '¬P ∨ Q', '¬P ∧ Q', 'P ∨ ¬Q'],
      answer: 1,
      explanation: 'Equivalence 3: P1 ⇒ P2 ≡ ¬(P1) ∨ P2.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-q6',
      type: 'mcq',
      question: '∀ t ∈ r (P1(t)) is equivalent to:',
      options: ['∃ t ∈ r (¬P1(t))', '¬∀ t ∈ r (¬P1(t))', '∃ t ∈ r (P1(t))', '¬∃ t ∈ r (¬P1(t))'],
      answer: 3,
      explanation: 'P1 holds for all t exactly when there is no t for which P1 fails.',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-q7',
      type: 'mcq',
      question: 'In t ∈ instructor ∧ ∃ s ∈ department (t[dept_name] = s[dept_name]), which is true?',
      options: ['t and s are both free', 't is bound, s is free', 't is free, s is bound', 't and s are both bound'],
      answer: 2,
      explanation: 's is quantified by ∃ so it is bound; t is not quantified so it is free.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-q8',
      type: 'mcq',
      question: 'Which of the following is NOT a valid TRC atom?',
      options: ['s ∈ r', 's ∉ r', 's[x] Θ u[y]', 's[x] Θ c'],
      answer: 1,
      explanation: 'The book explicitly does not allow the ∉ operator in atoms; use ¬(s ∈ r) in a formula instead.',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-q9',
      type: 'mcq',
      question: 'Which expression is unsafe?',
      options: [
        '{t | t ∈ instructor ∧ t[salary] > 80000}',
        '{t | ∃ s ∈ instructor (t[ID] = s[ID])}',
        '{t | ¬(t ∈ instructor)}',
        '{t | t ∈ instructor ∧ ¬∃ s ∈ teaches (s[ID] = t[ID])}'
      ],
      answer: 2,
      explanation: 'Infinitely many tuples are not in instructor, containing values outside dom(P).',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-q10',
      type: 'mcq',
      question: 'What is dom(t ∈ instructor ∧ t[salary] > 80000)?',
      options: [
        'Only the value 80000',
        'Only the salaries above 80000',
        'All possible integers',
        '80000 together with all values appearing in any attribute of any tuple of instructor'
      ],
      answer: 3,
      explanation: 'dom(P) contains values mentioned in P plus all values in relations mentioned in P.',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-q11',
      type: 'mcq',
      question: 'Which languages are equivalent in expressive power?',
      options: [
        'Basic relational algebra, safe TRC, safe DRC',
        'Extended relational algebra, TRC (any expression), DRC',
        'SQL with aggregates, safe TRC, safe DRC',
        'Only TRC and DRC; relational algebra is weaker'
      ],
      answer: 0,
      explanation: 'The book states that the basic relational algebra (without extended operations) and the safe TRC and safe DRC are all equivalent.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-q12',
      type: 'mcq',
      question: 'The domain relational calculus is the theoretical basis of which language?',
      options: ['SQL', 'QBE', 'XML', 'Datalog only'],
      answer: 1,
      explanation: 'DRC is the basis of QBE, just as relational algebra is the basis of SQL.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-q13',
      type: 'mcq',
      question: 'In the DRC atom < i, n, d, s > ∈ instructor, the variable d stands for:',
      options: ['ID', 'name', 'dept_name', 'salary'],
      answer: 2,
      explanation: 'DRC is positional: instructor(ID, name, dept_name, salary), so the third variable is dept_name.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-q14',
      type: 'mcq',
      question: 'In the "students who took all Biology courses" TRC query, what happens if the Biology department offers no courses?',
      options: [
        'The result is empty',
        'The expression is invalid',
        'Only students majoring in Biology are returned',
        'All student IDs are in the result'
      ],
      answer: 3,
      explanation: 'The implication "Biology course ⇒ taken" is vacuously true for every course, so every student qualifies.',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-q15',
      type: 'mcq',
      question: 'Why is the line ∃ r ∈ student (r[ID] = t[ID]) needed in the "all Biology courses" query?',
      options: [
        'To make the query run faster',
        'Without it, when there are no Biology courses, any value of t (even non-student IDs) would qualify',
        'To remove duplicates from the result',
        'Because ∀ cannot appear without ∃'
      ],
      answer: 1,
      explanation: 'It restricts t to real student IDs, keeping the expression safe.',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-q16',
      type: 'mcq',
      question: 'Inside a ∀ that should range only over Biology courses, which connective should link "u[dept_name] = Biology" with the rest?',
      options: ['∧', '∨', '⇒', '¬'],
      answer: 2,
      explanation: 'Use ⇒: "for all u, if u is a Biology course then …". With ∧ every course would have to be a Biology course.',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-q17',
      type: 'mcq',
      question: 'Which relational-algebra operation corresponds to the "for all" queries of the calculus?',
      options: ['Division ÷', 'Union ∪', 'Rename ρ', 'Cartesian product ×'],
      answer: 0,
      explanation: '"Students who have taken all Biology courses" is the classic division query.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-q18',
      type: 'mcq',
      question: 'Which DRC expression returns the names of instructors earning more than 80000?',
      options: [
        '{< n > | < i, n, d, s > ∈ instructor ∧ s > 80000}',
        '{< n > | ∃ i, d, s (< i, n, d, s > ∈ instructor ∧ s > 80000)}',
        '{< n > | ∀ i, d, s (< i, n, d, s > ∈ instructor ∧ s > 80000)}',
        '{< i, n, d, s > | s > 80000}'
      ],
      answer: 1,
      explanation: 'i, d, s must be existentially quantified so that only n is free; option A leaves i, d, s free, D is unsafe.',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-t1',
      type: 'tf',
      question: 'In TRC, t[A] denotes the value of tuple t on attribute A.',
      answer: true,
      explanation: 'That is the notation used throughout the chapter.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-t2',
      type: 'tf',
      question: 'If a course is offered in both Fall 2009 and Spring 2010, the TRC union query lists its course id twice.',
      answer: false,
      explanation: 'The result is a mathematical set, so the course id appears only once.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-t3',
      type: 'tf',
      question: 'In the TRC query {t | ∃ s ∈ instructor (t[ID] = s[ID] ∧ s[salary] > 80000)}, the result is a relation on schema (ID).',
      answer: true,
      explanation: 't is defined only on ID because that is the only attribute with a condition on t.',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-t4',
      type: 'tf',
      question: 'P1 ∧ P2 is equivalent to ¬(¬P1 ∨ ¬P2).',
      answer: true,
      explanation: 'This is De Morgan\'s law, equivalence rule 1 in the book.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-t5',
      type: 'tf',
      question: 'Safe TRC expressions are guaranteed to have finite results.',
      answer: true,
      explanation: 'All result values come from the finite set dom(P).',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-t6',
      type: 'tf',
      question: 'The tuple relational calculus has a built-in equivalent of the aggregate operation.',
      answer: false,
      explanation: 'It has no aggregate equivalent, though it can be extended to support aggregation.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-t7',
      type: 'tf',
      question: 'Safe TRC is equivalent in power to relational algebra including generalized projection and aggregation.',
      answer: false,
      explanation: 'The equivalence is with the BASIC relational algebra, without extended operations.',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-t8',
      type: 'tf',
      question: 'In DRC, when we write ∃ n, the variable n is immediately bound to a relation as in ∃ s ∈ r.',
      answer: false,
      explanation: 'In DRC the domain of n is unconstrained until a subformula such as < i, n, d, s > ∈ instructor restricts it.',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-t9',
      type: 'tf',
      question: '∃ a, b, c (P(a, b, c)) is shorthand for ∃ a (∃ b (∃ c (P(a, b, c)))).',
      answer: true,
      explanation: 'The book defines this notational shorthand for DRC.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-t10',
      type: 'tf',
      question: 'For DRC, requiring that result values come from dom(P) is enough for safety; nothing else is needed.',
      answer: false,
      explanation: 'DRC also requires the ∃ and ∀ subformulae to be decidable by checking only values from dom(P1) (rules 2 and 3).',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-t11',
      type: 'tf',
      question: '{< i, n, d, s > | ¬(< i, n, d, s > ∈ instructor)} is a safe DRC expression.',
      answer: false,
      explanation: 'It allows values in the result that are not in the domain of the expression.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-t12',
      type: 'tf',
      question: 'Safe DRC and safe TRC are equivalent in expressive power.',
      answer: true,
      explanation: 'And both are equivalent to the basic relational algebra.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-t13',
      type: 'tf',
      question: 'Relational algebra is a nonprocedural language.',
      answer: false,
      explanation: 'Relational algebra gives a sequence of procedures (procedural); the calculi are nonprocedural.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-t14',
      type: 'tf',
      question: 'Extending the tuple relational calculus to handle arithmetic expressions is straightforward.',
      answer: true,
      explanation: 'The book says so explicitly, for both TRC and DRC.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-t15',
      type: 'tf',
      question: 'In the Watson building query, both instructor and department are accessed through ∃ clauses connected by ∧.',
      answer: true,
      explanation: '∃ s ∈ instructor (… ∧ ∃ u ∈ department (… ∧ u[building] = "Watson")).',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-f1',
      type: 'fill',
      question: 'A TRC query is written in the form {t | P(t)}, where P is called a ____.',
      answer: ['formula', 'predicate'],
      explanation: 'The query is the set of all tuples t for which formula (predicate) P is true.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-f2',
      type: 'fill',
      question: 'A tuple variable that is not quantified by ∃ or ∀ is called a ____ variable.',
      answer: ['free'],
      explanation: 'Quantified variables are bound; others are free.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-f3',
      type: 'fill',
      question: 'An expression whose result contains only values from dom(P) is called ____.',
      answer: ['safe'],
      explanation: 'Only safe expressions are allowed because they have finite results.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-f4',
      type: 'fill',
      question: 'The set of all values that appear explicitly in P or in relations named in P is written ____.',
      answer: ['dom(P)', 'dom', 'domain of P'],
      explanation: 'dom(P) is the domain of formula P.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-f5',
      type: 'fill',
      question: 'The symbol ∃ is read "there ____".',
      answer: ['exists'],
      explanation: '∃ t ∈ r (Q(t)): there exists a tuple t in r such that Q(t) holds.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-f6',
      type: 'fill',
      question: 'The calculus whose variables range over attribute values rather than whole tuples is the ____ relational calculus.',
      answer: ['domain'],
      explanation: 'DRC uses domain variables.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-f7',
      type: 'fill',
      question: 'P1 ⇒ P2 is equivalent to ¬P1 ____ P2.',
      answer: ['∨', 'or', 'v'],
      explanation: 'Implication equals "not P1 or P2".',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-f8',
      type: 'fill',
      question: 'The relational-algebra operation that corresponds to "for all" queries such as "students who took all Biology courses" is ____.',
      answer: ['division', '÷', 'divide'],
      explanation: 'Π ID, course id (takes) ÷ Π course id (Biology courses).',
      difficulty: 'medium'
    },
    {
      id: 't03-relational-calculus-f9',
      type: 'fill',
      question: 'The visual query language based on domain relational calculus is called ____.',
      answer: ['QBE', 'Query By Example', 'Query-By-Example'],
      explanation: 'DRC is to QBE what relational algebra is to SQL.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-f10',
      type: 'fill',
      question: 'Neither TRC nor DRC has an equivalent of the ____ operation, though both can be extended to support it.',
      answer: ['aggregate', 'aggregation'],
      explanation: 'Aggregation (𝒢) is an extended algebra operation beyond the calculi.',
      difficulty: 'easy'
    },
    {
      id: 't03-relational-calculus-f11',
      type: 'fill',
      question: 'A variable quantified by ∃ or ∀ is called a ____ variable.',
      answer: ['bound'],
      explanation: 'E.g. s in ∃ s ∈ department (…).',
      difficulty: 'easy'
    }
  ]
} satisfies Topic
