import type { Topic } from '@/types/content'

export default {
  id: 't06-functional-dependencies',
  order: 6,
  title: 'Functional Dependencies and Normalization',
  slideFile: '06_Functional_Dependencies_and_Normalization.pdf',
  summary:
    'Relational database design aims at schemas that store information **without unnecessary redundancy** yet let us retrieve it easily. **Functional dependencies** (α → β) formalize real-world rules such as "each department has one budget"; with them we define **normal forms** (1NF, 3NF, BCNF), test decompositions for being **lossless** and **dependency preserving**, and run algorithms (attribute closure, canonical cover, BCNF decomposition, 3NF synthesis) that turn a bad schema into a good one.',
  minutes: 90,
  objectives: [
    'Explain the problems of a badly designed schema (repetition of information, update inconsistency, need for nulls) using inst_dept, and why a lossy decomposition loses information.',
    'Define atomic domain and 1NF, superkey, candidate key, functional dependency, trivial FD, legal instance and the closure F⁺.',
    'Check whether a relation instance satisfies a given functional dependency.',
    'Apply Armstrong\'s axioms and the derived rules (union, decomposition, pseudotransitivity) to derive new FDs.',
    'Compute an attribute closure α⁺ step by step and use it to test superkeys, find all candidate keys and test whether an FD holds.',
    'Find extraneous attributes and compute a canonical cover Fc.',
    'Test a binary decomposition for losslessness and test dependency preservation.',
    'Define 2NF, 3NF and BCNF, decide which normal form a schema is in, and decompose into BCNF and synthesize 3NF schemas.'
  ],
  sections: [
    {
      heading: 'Why design matters: the inst_dept example',
      body:
        'The goal of relational design is a set of relation schemas that stores information **without unnecessary redundancy** and still allows **easy retrieval**. We get there by designing schemas that are in an appropriate **normal form**.\n\nSuppose we replace instructor(ID, name, dept_name, salary) and department(dept_name, building, budget) by their natural join:\n\n**inst_dept(ID, name, salary, dept_name, building, budget)**\n\nSome queries now need fewer joins, but the design is bad:',
      points: [
        '**Repetition of information**: the building and budget of a department are repeated for every instructor of that department (Comp. Sci., Taylor, 100000 appears for Katz, Srinivasan and Brandt).',
        '**Update inconsistency**: if a user updates the budget in one tuple but not in all of them, the database becomes inconsistent.',
        '**Cannot represent some facts**: a new department with no instructors yet cannot be stored unless we create a tuple with **null** values for ID, name and salary.'
      ],
      callouts: [
        {
          tone: 'info',
          title: 'How do we detect the problem?',
          text: 'Looking at data for repetition is unreliable (millions of tuples, and the repetition may be a "lucky" coincidence). Instead the designer states the rule of the enterprise: "each dept_name has only one budget and one building". That rule is the functional dependency dept_name → budget. Since dept_name cannot be the primary key of inst_dept, the budget may have to be repeated, so the schema should be decomposed.'
        }
      ],
      uz: "Yaxshi loyihalashning maqsadi — ma'lumotni keraksiz takrorlanishsiz saqlash. inst_dept jadvalida bo'lim byudjeti har bir o'qituvchi uchun qayta yoziladi: bu takrorlanish, yangilashda nomuvofiqlik va o'qituvchisiz bo'limni saqlash uchun null qiymatlar kerak bo'lishiga olib keladi."
    },
    {
      heading: 'Decomposition and lossy decompositions',
      body:
        'Functional dependencies tell the designer when a schema should be **decomposed** (split) into two or more schemas. The right decomposition of inst_dept is back into **instructor** and **department**.\n\nNot every decomposition helps. Decompose **employee(ID, name, street, city, salary)** into **employee1(ID, name)** and **employee2(name, street, city, salary)**. If two employees are both named Kim:\n(57766, Kim, Main, Perryridge, 75000)\n(98776, Kim, North, Hampton, 67000)\nthen the natural join of employee1 and employee2 returns the 2 original tuples **plus 2 wrong tuples** that mix the data of the two Kims. We get **more tuples but less information**: we can no longer tell which Kim lives on Main street.\n\nSuch a decomposition is **lossy**; one where the natural join gives back exactly the original relation is **lossless**.',
      callouts: [
        {
          tone: 'warning',
          title: 'Why it was lossy',
          text: 'The common attribute name is not a key of either part: name does not functionally determine anything. The formal test (shown later) is: the decomposition is lossless iff R1 ∩ R2 → R1 or R1 ∩ R2 → R2 holds.'
        },
        {
          tone: 'example',
          text: 'Extreme case: decomposing into schemas of one attribute each would make it impossible to express any relationship at all.'
        }
      ],
      uz: "Dekompozitsiya — jadvalni bir nechta kichik jadvalga bo'lish. Agar ularni natural join qilganda asl jadval aynan qaytsa, bu lossless (yo'qotishsiz). employee misolida ikki Kim aralashib ketadi: qatorlar ko'payadi, lekin ma'lumot yo'qoladi — bu lossy dekompozitsiya."
    },
    {
      heading: 'Atomic domains and First Normal Form (1NF)',
      body:
        'A domain is **atomic** if its elements are considered **indivisible units**. A relation schema R is in **first normal form (1NF)** if the domains of **all attributes of R are atomic**.\n\nNon-atomic examples: an attribute **children** whose values are **sets of names**; a **composite** attribute address(street, city, state, zip); the set of all sets of integers. Integers are normally atomic, but even integers would be non-atomic if we treated each one as an ordered list of digits: what matters is **how the database uses** the values.\n\nAn employee identification number like **"CS001"** or **"EE1127"** (first two letters = department) is **non-atomic** if programs split it to find the department. This puts information in application code instead of the database and forces the ID to change everywhere when the employee changes departments. By contrast, course ids like "CS-101" are fine: the database never splits them and stores dept_name as a separate attribute, so the university schema **is in 1NF**.',
      callouts: [
        {
          tone: 'info',
          text: 'Set-valued attributes cause redundancy: storing a set of sections with each instructor AND a set of instructors with each section means every change must be done in two places. Modern systems do support non-atomic values (Chapter 22), but this chapter assumes all domains are atomic.'
        }
      ],
      uz: "Domen atomar bo'ladi, agar uning qiymatlari bo'linmas deb qaralsa. Barcha atributlari atomar bo'lgan jadval 1NF da. To'plam qiymatli (masalan, bolalar ismlari to'plami) yoki tarkibli atributlar 1NF ni buzadi."
    },
    {
      heading: 'Keys and functional dependencies',
      body:
        'An instance that satisfies all real-world constraints is a **legal instance**. Let α ⊆ R and β ⊆ R.\n\n• An instance **satisfies** α → β if for all pairs of tuples t1, t2 with **t1[α] = t2[α]** we also have **t1[β] = t2[β]**.\n• α → β **holds** on schema r(R) if **every legal instance** satisfies it.\n\nK is a **superkey** of r(R) exactly when **K → R** holds. A **candidate key** is a **minimal** superkey (no proper subset is a superkey). For inst_dept, (ID, dept_name) is a superkey: ID, dept_name → name, salary, building, budget. FDs can express constraints superkeys cannot, e.g. dept_name → budget in inst_dept.\n\nWe use FDs in two ways: (1) to **test instances** of relations, and (2) to **specify constraints** on the set of legal relations ("F holds on r(R)").\n\nAn FD α → β is **trivial** if **β ⊆ α** (e.g. A → A, AB → A): it is satisfied by every relation. **F⁺** (the closure of F) is the set of **all FDs logically implied** by F; e.g. from A → B and B → C we can infer A → C.',
      callouts: [
        {
          tone: 'example',
          title: 'Testing an instance (Figure 8.4)',
          text: 'Tuples (A,B,C,D): (a1,b1,c1,d1), (a1,b2,c1,d2), (a2,b2,c2,d2), (a2,b3,c2,d3), (a3,b3,c2,d4).\nA → C is satisfied: both a1 tuples have c1, both a2 tuples have c2.\nC → A is NOT satisfied: (a2,b3,c2,d3) and (a3,b3,c2,d4) agree on C = c2 but differ on A.\nD → B is satisfied (both d2 tuples have b2); B → D is not (b3 gives d3 and d4).'
        },
        {
          tone: 'warning',
          title: 'Instance vs schema',
          text: 'An instance may satisfy an FD that does not hold on the schema. In the classroom instance room_number → capacity happens to be satisfied, but two buildings can have rooms with the same number and different capacities, so only building, room_number → capacity holds on the schema.'
        }
      ],
      uz: "Funksional bog'liqlik α → β: agar ikki qatorda α qiymatlari teng bo'lsa, β qiymatlari ham teng bo'lishi shart. K superkalit, agar K → R bo'lsa; nomzod kalit — minimal superkalit. β ⊆ α bo'lsa, bog'liqlik trivial. F⁺ — F dan kelib chiqadigan barcha bog'liqliklar to'plami."
    },
    {
      heading: 'Boyce–Codd Normal Form (BCNF)',
      body:
        'BCNF eliminates **all redundancy that can be discovered based on functional dependencies**. R is in **BCNF** with respect to F if for **every** FD α → β in **F⁺** (α ⊆ R, β ⊆ R) **at least one** holds:\n\n• α → β is **trivial** (β ⊆ α), or\n• **α is a superkey** for R.\n\nA design is in BCNF if every schema in it is in BCNF.\n\n**inst_dept is not in BCNF**: dept_name → budget holds but dept_name is not a superkey. **instructor** is in BCNF (every nontrivial FD, like ID → name, dept_name, salary, has ID on the left, and ID is the key); **department** is in BCNF (dept_name → building, budget, and dept_name is the key).',
      callouts: [
        {
          tone: 'tip',
          title: 'BCNF decomposition rule',
          text: 'If α → β is nontrivial and α is not a superkey, replace R by:\n• (α ∪ β)\n• (R − (β − α))\nFor inst_dept: α = dept_name, β = {building, budget} gives (dept_name, building, budget) and (ID, name, dept_name, salary). Here β − α = β; the rule is written with β − α to handle FDs with attributes on both sides. If a result is still not in BCNF, keep decomposing.'
        },
        {
          tone: 'info',
          text: 'Any schema with only two attributes is in BCNF.'
        }
      ],
      uz: "BCNF: F⁺ dagi har bir α → β uchun yo trivial bo'lishi, yo α superkalit bo'lishi kerak. Buzilsa, R ni (α ∪ β) va (R − (β − α)) ga bo'lamiz. inst_dept BCNF emas, chunki dept_name superkalit emas."
    },
    {
      heading: 'BCNF and dependency preservation: dept_advisor',
      body:
        'Testing a constraint is cheap if it can be checked on **one relation**. BCNF decomposition can make some FDs impossible to check without a join.\n\nChange the university rules: a student may have **several advisors but at most one per department**, and an instructor advises for **only one department**. The ternary relationship gives\n\n**dept_advisor(s_ID, i_ID, dept_name)** with\ni_ID → dept_name\ns_ID, dept_name → i_ID\n\ni_ID is not a superkey, so dept_advisor is **not in BCNF**. BCNF decomposition gives **(s_ID, i_ID)** and **(i_ID, dept_name)**, both in BCNF. But **no schema contains all attributes of s_ID, dept_name → i_ID**, so this FD can only be checked by joining: the design is **not dependency preserving**.',
      callouts: [
        {
          tone: 'warning',
          text: 'Because dependency preservation is usually desirable, we use a weaker normal form, third normal form (3NF), that always allows a dependency-preserving decomposition.'
        }
      ],
      uz: "dept_advisor jadvalini BCNF ga bo'lsak, s_ID, dept_name → i_ID bog'liqligini bitta jadvalda tekshirib bo'lmaydi — dekompozitsiya bog'liqliklarni saqlamaydi. Shu sababli kuchsizroq 3NF ishlatiladi."
    },
    {
      heading: 'Third Normal Form (3NF)',
      body:
        'R is in **3NF** with respect to F if for every α → β in **F⁺** at least one holds:\n\n• α → β is **trivial**;\n• **α is a superkey** for R;\n• **each attribute A in β − α is contained in a candidate key** for R.\n\nThe attributes of β − α may lie in **different** candidate keys. The third condition is a minimal relaxation of BCNF that guarantees every schema has a **dependency-preserving** 3NF decomposition.\n\n**Every BCNF schema is in 3NF** (BCNF is stricter). A dependency that satisfies only the third condition is allowed in 3NF but not in BCNF.\n\n**dept_advisor is in 3NF**: for i_ID → dept_name, β − α = dept_name, and since s_ID, dept_name → i_ID holds, {s_ID, dept_name} is a candidate key containing dept_name.',
      callouts: [
        {
          tone: 'info',
          title: 'Historical notes from the book',
          text: 'The original definition of 3NF was in terms of transitive dependencies; the book\'s definition is equivalent but easier to use. The book skips second normal form because it is "of historical significance only and is not used in practice".'
        }
      ],
      uz: "3NF da uchinchi shart qo'shiladi: β − α dagi har bir atribut biror nomzod kalit tarkibida bo'lsa ham ruxsat. Har bir BCNF jadval 3NF da, lekin aksincha emas. dept_advisor 3NF da, chunki dept_name nomzod kalit {s_ID, dept_name} ichida."
    },
    {
      heading: '1NF, 2NF, 3NF, BCNF: partial and transitive dependencies',
      body:
        'Classic definitions (book exercises) that exams often use:\n\n**Prime attribute**: an attribute that appears in **some candidate key**; others are non-prime.\n\n**Partial dependency**: α → β is partial if some **proper subset** γ ⊂ α also determines β.\n\n**2NF**: R is in 1NF and **no non-prime attribute is partially dependent on a candidate key** (every attribute either appears in a candidate key or is not partially dependent on one). Only a **composite** key can cause a 2NF violation.\n\n**Transitive dependency**: A depends on key α through β (α → β, β → A, β does not determine α, A not in α or β).\n\n**3NF** (original form): 2NF and **no non-prime attribute transitively dependent on a key**. **BCNF**: every nontrivial FD has a superkey on the left.',
      points: [
        'R(A,B,C,D), F = {AB → C, B → D}: key AB; B → D is a partial dependency of non-prime D → **1NF but not 2NF**.',
        'R(A,B,C), F = {A → B, B → C}: key A (single attribute, so no partial dependency) → 2NF; A → B → C is transitive and C is non-prime → **2NF but not 3NF**.',
        'R(A,B,C,D), F = {AB → C, C → D, D → A}: candidate keys AB, BC, BD, so every attribute is prime → **3NF**; C → D with C not a superkey → **not BCNF**.',
        'Strictness chain: BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF (each higher form implies the lower ones).'
      ],
      uz: "Tub (prime) atribut — biror nomzod kalitda qatnashadigan atribut. 2NF: tub bo'lmagan atribut kalitning bir qismiga bog'liq bo'lmasligi kerak (qisman bog'liqlik yo'q). 3NF: tranzitiv bog'liqlik yo'q. BCNF: har bir nontrivial bog'liqlikning chap tomoni superkalit."
    },
    {
      heading: 'Higher normal forms',
      body:
        'FD-based normal forms are not always enough. Give each instructor a set of **child names** and a set of **phone numbers** (multivalued attributes). The combined schema **(ID, child_name, phone_number)** is in BCNF (only trivial FDs hold), yet an instructor 99999 with children David, William and phones 512-555-1234, 512-555-4321 needs **4 tuples**: every phone is repeated for every child. Storing only 2 tuples would wrongly pair David with one phone and William with the other.\n\nSuch cases are handled by other dependencies (multivalued dependencies) and higher normal forms (4NF, Sections 8.6–8.7); the separate schemas (ID, child_name) and (ID, phone_number) are the right design.',
      uz: "Ba'zan BCNF ham takrorlanishni yo'qotmaydi: bolalar ismlari va telefonlar birga saqlansa, har telefon har bola uchun takrorlanadi. Buning uchun ko'p qiymatli bog'liqliklar va 4NF kabi yuqori normal formalar ishlatiladi."
    },
    {
      heading: 'Armstrong\'s axioms and F⁺',
      body:
        'To test normal forms we must consider **all** FDs that hold, i.e. F⁺, not only the given F. An FD f is **logically implied** by F if every instance satisfying F also satisfies f.\n\n**Armstrong\'s axioms** (α, β, γ are sets of attributes):\n• **Reflexivity**: if β ⊆ α then α → β.\n• **Augmentation**: if α → β then γα → γβ.\n• **Transitivity**: if α → β and β → γ then α → γ.\n\nThey are **sound** (generate only correct FDs) and **complete** (generate all of F⁺). Derived rules:\n• **Union**: α → β and α → γ ⇒ α → βγ.\n• **Decomposition**: α → βγ ⇒ α → β and α → γ.\n• **Pseudotransitivity**: α → β and γβ → δ ⇒ αγ → δ.',
      callouts: [
        {
          tone: 'example',
          title: 'Worked: R(A, B, C, G, H, I), F = {A → B, A → C, CG → H, CG → I, B → H}',
          text: 'A → H: A → B and B → H, by transitivity.\nCG → HI: CG → H and CG → I, by union.\nAG → I: augment A → C with G to get AG → CG; then CG → I gives AG → I by transitivity (or pseudotransitivity in one step).\nAG → H similarly, so AG → ABCGHI: AG is a superkey.'
        },
        {
          tone: 'info',
          title: 'Beyond the slide pages',
          text: 'The slide pages stop at the start of Section 8.4.1. The rules and algorithms in this and the following sections come from Sections 8.4–8.5 of the same chapter. You need them to solve normalization problems.'
        }
      ],
      uz: "Armstrong aksiomalari: refleksivlik (β ⊆ α bo'lsa α → β), to'ldirish (α → β bo'lsa γα → γβ), tranzitivlik. Ular to'g'ri (sound) va to'liq (complete). Qo'shimcha qoidalar: birlashtirish, ajratish va psevdotranzitivlik."
    },
    {
      heading: 'Attribute closure α⁺ (algorithm and trace)',
      body:
        'The **closure of α under F**, written **α⁺**, is the set of all attributes functionally determined by α. Algorithm:\n\nresult := α\nrepeat\n   for each FD β → γ in F:\n      if β ⊆ result then result := result ∪ γ\nuntil result does not change\n\n**Uses**: (1) α is a **superkey** iff α⁺ contains all of R; (2) **α → β holds** (is in F⁺) iff β ⊆ α⁺; (3) computing F⁺: for each γ ⊆ R, γ → S for every S ⊆ γ⁺.',
      callouts: [
        {
          tone: 'example',
          title: 'Trace: (AG)⁺ with F = {A → B, A → C, CG → H, CG → I, B → H}',
          text: 'Start: result = AG\nA → B: A ⊆ result, add B → ABG\nA → C: add C → ABCG\nCG → H: CG ⊆ ABCG, add H → ABCGH\nCG → I: add I → ABCGHI\nNext pass: no change. (AG)⁺ = ABCGHI = R, so AG is a superkey.\nIs it a candidate key? A⁺ = ABCH (no G) and G⁺ = G, so neither is a superkey: AG is a candidate key.'
        },
        {
          tone: 'tip',
          title: 'Is A → H in F⁺?',
          text: 'Compute A⁺ = ABCH. H ∈ A⁺, so yes. Is B → C in F⁺? B⁺ = BH, C ∉ B⁺, so no.'
        }
      ],
      uz: "α⁺ — α orqali aniqlanadigan barcha atributlar. Natija = α dan boshlab, chap tomoni natijada bo'lgan har bir bog'liqlikning o'ng tomonini qo'shib boramiz, o'zgarish to'xtaguncha. α⁺ = R bo'lsa, α superkalit; β ⊆ α⁺ bo'lsa, α → β bajariladi."
    },
    {
      heading: 'Finding all candidate keys (worked)',
      body:
        'Recipe:\n1) Attributes that **never appear on a right-hand side** must be in **every** candidate key.\n2) Attributes that appear **only on right-hand sides** (never on the left) are in **no** candidate key.\n3) Start from the "must" attributes; compute closures; add other attributes one at a time and keep only **minimal** sets whose closure is R.',
      callouts: [
        {
          tone: 'example',
          title: 'R(A, B, C, D, E), F = {A → BC, CD → E, B → D, E → A}',
          text: 'Every attribute appears on some right side, so try single attributes:\nA⁺: A → BC gives ABC; B → D gives ABCD; CD → E gives ABCDE. A is a key.\nE⁺: E → A gives AE, then as above ABCDE. E is a key.\nB⁺ = BD, C⁺ = C, D⁺ = D: not keys.\nPairs without A or E: BC⁺: B → D gives BCD; CD → E gives BCDE; E → A gives ABCDE. Key.\nCD⁺: CD → E gives CDE; E → A gives ACDE; A → BC gives ABCDE. Key.\nBD⁺ = BD: not a key.\nCandidate keys: A, E, BC, CD.'
        },
        {
          tone: 'example',
          title: 'R(A, B, C, D, E), F = {A → B, B → C, CD → E}',
          text: 'A and D never appear on a right side, so both are in every key. AD⁺: A → B gives ABD; B → C gives ABCD; CD → E gives ABCDE. So AD is the only candidate key.'
        }
      ],
      uz: "Hech qachon o'ng tomonda kelmagan atributlar har bir kalitda bo'ladi; faqat o'ng tomonda kelganlari hech bir kalitda bo'lmaydi. Shu atributlardan boshlab yopilmani hisoblang va minimal to'plamlarni tanlang."
    },
    {
      heading: 'Extraneous attributes and canonical cover',
      body:
        'An attribute is **extraneous** in α → β if removing it does not change F⁺.\n\n• **A ∈ α (left side)**: compute (α − A)⁺ using **F**; if it contains β, A is extraneous.\n• **A ∈ β (right side)**: let F\' = (F − {α → β}) ∪ {α → (β − A)}; compute α⁺ using **F\'**; if it contains A, A is extraneous.\n\nA **canonical cover Fc** of F: Fc and F have the same closure, **no FD in Fc has an extraneous attribute**, and **each left side is unique**. Algorithm:\n\nFc := F\nrepeat\n   use the union rule to replace α → β1, α → β2 by α → β1β2\n   find an FD in Fc with an extraneous attribute (left or right) and delete that attribute\nuntil Fc does not change',
      callouts: [
        {
          tone: 'example',
          title: 'Worked: R(A, B, C), F = {A → BC, B → C, A → B, AB → C}',
          text: 'Union: A → BC and A → B become A → BC. F = {A → BC, B → C, AB → C}.\nA is extraneous in AB → C: (AB − A)⁺ = B⁺ = BC contains C. AB → C becomes B → C, already present. F = {A → BC, B → C}.\nC is extraneous in A → BC: with F\' = {A → B, B → C}, A⁺ = ABC contains C. F = {A → B, B → C}.\nNo more extraneous attributes: Fc = {A → B, B → C}.'
        },
        {
          tone: 'tip',
          title: 'Quick facts',
          text: 'F = {AB → C, A → C}: B is extraneous in AB → C. F = {AB → CD, A → C}: C is extraneous in AB → CD. A canonical cover need not be unique: F = {A → BC, B → AC, C → AB} has e.g. {A → B, B → C, C → A} and {A → C, C → B, B → A}.'
        }
      ],
      uz: "Ortiqcha atribut — olib tashlansa ham F⁺ o'zgarmaydigan atribut. Kanonik qoplama Fc: ortiqcha atributlarsiz, har bir chap tomon yagona va F bilan bir xil yopilmaga ega. Misol: {A → BC, B → C, A → B, AB → C} uchun Fc = {A → B, B → C}."
    },
    {
      heading: 'Testing lossless decomposition and dependency preservation',
      body:
        '**Lossless test (binary)**: the decomposition of R into R1 and R2 is lossless if **at least one** of these is in F⁺:\n• R1 ∩ R2 → R1\n• R1 ∩ R2 → R2\ni.e. the common attributes form a **superkey of R1 or of R2**. Check with (R1 ∩ R2)⁺.\n\n**Dependency preservation**: the **restriction** Fi of F⁺ to Ri is the set of FDs in F⁺ using only attributes of Ri. The decomposition is dependency preserving if (F1 ∪ F2 ∪ … ∪ Fn)⁺ = F⁺. Easy sufficient check: every FD of F (or of Fc) has all its attributes in one Ri. Exact test for α → β without computing F⁺:\n\nresult := α\nrepeat for each Ri: t := (result ∩ Ri)⁺ ∩ Ri; result := result ∪ t\nuntil no change\nα → β is preserved iff β ⊆ result.',
      callouts: [
        {
          tone: 'example',
          title: 'Worked: R(A, B, C), F = {A → B, B → C}',
          text: '(A, B) and (B, C): R1 ∩ R2 = B, B⁺ = BC = R2, so lossless. A → B lies in R1 and B → C in R2, so dependency preserving.\n(A, B) and (A, C): R1 ∩ R2 = A, A⁺ = ABC, so lossless. But B → C cannot be tested in either schema: restrictions give {A → B} and {A → C}; under these B⁺ = B, so B → C is NOT preserved.'
        },
        {
          tone: 'example',
          title: 'Worked: inst_dept and employee',
          text: 'instructor(ID, name, dept_name, salary) ∩ department(dept_name, building, budget) = dept_name, and dept_name → dept_name, building, budget: lossless.\nemployee1(ID, name) ∩ employee2(name, street, city, salary) = name, which determines neither side: lossy (the two Kims).'
        }
      ],
      uz: "Ikki qismga bo'lish yo'qotishsiz, agar umumiy atributlar R1 yoki R2 ning superkaliti bo'lsa (R1 ∩ R2 → R1 yoki → R2). Bog'liqliklar saqlanadi, agar har bir bog'liqlikni bitta jadvalda tekshirish mumkin bo'lsa."
    },
    {
      heading: 'BCNF test and BCNF decomposition algorithm',
      body:
        '**Simplified BCNF test for R itself**: it is enough to check the FDs of **F**: for each nontrivial α → β in F, compute α⁺ and check that it contains all of R.\n\n**For a decomposed schema Ri this is NOT enough**: an FD of F⁺ may violate BCNF in Ri even if no FD of F lies inside Ri. Test: for every subset α of Ri, α⁺ (under F) must contain **either no attribute of Ri − α, or all of Ri**.\n\n**Algorithm**:\nresult := {R}\nwhile some Ri in result is not in BCNF:\n   pick a nontrivial α → β that holds on Ri with α → Ri not in F⁺ and α ∩ β = ∅\n   result := (result − Ri) ∪ (Ri − β) ∪ (α, β)\n\nThe result is always in BCNF and **lossless**, but **not necessarily dependency preserving**.',
      callouts: [
        {
          tone: 'example',
          title: 'Worked: class(course_id, title, dept_name, credits, sec_id, semester, year, building, room_number, capacity, time_slot_id)',
          text: 'F: course_id → title, dept_name, credits\nbuilding, room_number → capacity\ncourse_id, sec_id, semester, year → building, room_number, time_slot_id\nCandidate key: {course_id, sec_id, semester, year}.\nStep 1: course_id → title, dept_name, credits violates BCNF. Split into course(course_id, title, dept_name, credits) and class-1(course_id, sec_id, semester, year, building, room_number, capacity, time_slot_id).\nStep 2: in class-1, building, room_number → capacity violates BCNF. Split into classroom(building, room_number, capacity) and section(course_id, sec_id, semester, year, building, room_number, time_slot_id).\nResult: course, classroom, section, all in BCNF.'
        },
        {
          tone: 'warning',
          title: 'The pitfall with decomposed schemas',
          text: 'R(A, B, C, D, E), F = {A → B, BC → D}. Decompose into R1(A, B) and R2(A, C, D, E). No FD of F uses only attributes of R2, yet AC → D is in F⁺ (AC⁺ = ABCD). AC is not a superkey of R2 (E ∉ AC⁺), so R2 is NOT in BCNF.'
        }
      ],
      uz: "BCNF algoritmi: BCNF da bo'lmagan Ri topilsa, buzuvchi α → β bo'yicha Ri ni (Ri − β) va (α, β) ga bo'lamiz, hammasi BCNF bo'lguncha. Natija yo'qotishsiz, lekin bog'liqliklarni saqlamasligi mumkin."
    },
    {
      heading: '3NF synthesis algorithm',
      body:
        'Algorithm (3NF decomposition):\n\nlet Fc be a canonical cover of F; i := 0\nfor each α → β in Fc: i := i + 1; Ri := αβ\nif no Ri contains a candidate key of R: i := i + 1; Ri := any candidate key of R\n(optional) repeat: if some Rj is contained in another Rk, delete Rj\nreturn (R1, …, Ri)\n\nThe result is in **3NF**, **lossless** (one schema contains a candidate key) and **dependency preserving** (every FD of Fc lives in one schema). This is why 3NF is the fallback when BCNF cannot preserve dependencies.',
      callouts: [
        {
          tone: 'example',
          title: 'Worked: cust_banker_branch(customer_id, employee_id, branch_name, type)',
          text: 'F: customer_id, employee_id → branch_name, type\nemployee_id → branch_name\ncustomer_id, branch_name → employee_id\nCanonical cover: branch_name is extraneous on the right of the first FD (employee_id → branch_name already gives it). Fc = {customer_id, employee_id → type; employee_id → branch_name; customer_id, branch_name → employee_id}.\nSchemas: (customer_id, employee_id, type), (employee_id, branch_name), (customer_id, branch_name, employee_id).\nThe first contains the candidate key {customer_id, employee_id}, so nothing is added.\n(employee_id, branch_name) ⊆ (customer_id, branch_name, employee_id), so it is removed.\nResult: (customer_id, employee_id, type) and (customer_id, branch_name, employee_id).'
        },
        {
          tone: 'example',
          title: 'Worked: R(A, B, C, D, E), F = {A → B, B → C, CD → E}',
          text: 'Fc = F (no extraneous attributes: C⁺ = C and D⁺ = D, so nothing can be dropped from CD).\nSchemas: (A, B), (B, C), (C, D, E).\nCandidate key AD is in none of them, so add (A, D).\nResult: (A, B), (B, C), (C, D, E), (A, D).'
        }
      ],
      uz: "3NF sintezi: kanonik qoplamadagi har bir α → β uchun αβ jadvalini tuzamiz; hech biri nomzod kalitni o'z ichiga olmasa, kalitdan iborat jadval qo'shamiz; boshqasining ichida bo'lgan jadvallarni olib tashlaymiz. Natija yo'qotishsiz va bog'liqliklarni saqlaydi."
    },
    {
      heading: 'Design goals: BCNF vs 3NF',
      body:
        'Goals of a relational design: (1) **BCNF**, (2) **lossless join**, (3) **dependency preservation**. If all three cannot be achieved, accept either **lack of dependency preservation** (keep BCNF) or **some redundancy** (use 3NF).\n\n**BCNF**: no FD-based redundancy; always lossless; may lose dependency preservation (dept_advisor).\n**3NF**: always lossless and dependency preserving; may keep some redundancy and may need nulls (in dept_advisor, dept_name is repeated for each advising pair).',
      uz: "Maqsad: BCNF, yo'qotishsiz birlashish va bog'liqliklarni saqlash. Uchalasi birga bo'lmasa, yo BCNF ni tanlab bog'liqlik saqlanishidan voz kechamiz, yoki 3NF ni tanlab biroz takrorlanishga rozi bo'lamiz."
    }
  ],
  keyTerms: [
    {
      term: 'Functional dependency (α → β)',
      definition:
        'A constraint on r(R): for all pairs of tuples t1, t2 in any legal instance, if t1[α] = t2[α] then t1[β] = t2[β].',
      example: 'dept_name → budget in inst_dept'
    },
    {
      term: 'Legal instance',
      definition: 'An instance of a relation that satisfies all the real-world constraints of the enterprise.'
    },
    {
      term: 'Superkey',
      definition: 'A set of attributes K such that no two tuples of any legal instance agree on K; equivalently K → R holds.',
      example: '(ID, dept_name) is a superkey of inst_dept'
    },
    {
      term: 'Candidate key',
      definition: 'A minimal superkey: a superkey no proper subset of which is also a superkey.',
      example: 'For F = {A → BC, CD → E, B → D, E → A} on R(A,B,C,D,E): A, E, BC, CD'
    },
    {
      term: 'Prime attribute',
      definition: 'An attribute that belongs to at least one candidate key; other attributes are non-prime.'
    },
    {
      term: 'Trivial functional dependency',
      definition: 'An FD α → β with β ⊆ α; it is satisfied by every relation.',
      example: 'A → A, AB → A'
    },
    {
      term: 'Closure of a set of FDs (F⁺)',
      definition: 'The set of all functional dependencies logically implied by F.'
    },
    {
      term: 'Logically implied',
      definition: 'An FD f is logically implied by F if every instance of r(R) that satisfies F also satisfies f.'
    },
    {
      term: 'Attribute closure (α⁺)',
      definition: 'The set of all attributes functionally determined by α under F.',
      example: 'With F = {A → B, A → C, CG → H, CG → I, B → H}: (AG)⁺ = ABCGHI'
    },
    {
      term: 'Armstrong\'s axioms',
      definition: 'Reflexivity, augmentation and transitivity: a sound and complete set of rules for deriving F⁺.'
    },
    {
      term: 'Atomic domain',
      definition: 'A domain whose elements are considered indivisible units by the database.',
      example: 'Non-atomic: a set of child names; an ID like "CS001" that programs split into department + number'
    },
    {
      term: 'First normal form (1NF)',
      definition: 'A relation schema is in 1NF if the domains of all its attributes are atomic.'
    },
    {
      term: 'Partial dependency',
      definition: 'An FD α → β where some proper subset of α also determines β.',
      example: 'Key AB with B → D: D is partially dependent on AB'
    },
    {
      term: 'Second normal form (2NF)',
      definition:
        'A 1NF schema in which every attribute either appears in a candidate key or is not partially dependent on a candidate key. The book calls it of historical significance only.'
    },
    {
      term: 'Transitive dependency',
      definition: 'A non-prime attribute A depends on a key α through another set β: α → β and β → A, while β does not determine α.',
      example: 'R(A,B,C), A → B, B → C: C is transitively dependent on A'
    },
    {
      term: 'Third normal form (3NF)',
      definition:
        'For every α → β in F⁺: it is trivial, or α is a superkey, or each attribute in β − α is contained in some candidate key.'
    },
    {
      term: 'Boyce–Codd normal form (BCNF)',
      definition: 'For every α → β in F⁺: it is trivial or α is a superkey for R.'
    },
    {
      term: 'Decomposition',
      definition: 'Replacing a relation schema by two or more schemas whose attributes together cover the original.'
    },
    {
      term: 'Lossy decomposition',
      definition: 'A decomposition whose natural join produces extra (spurious) tuples, so the original relation cannot be reconstructed.',
      example: 'employee into (ID, name) and (name, street, city, salary)'
    },
    {
      term: 'Lossless decomposition',
      definition: 'A decomposition whose natural join always returns exactly the original relation; for R1, R2 iff R1 ∩ R2 → R1 or R1 ∩ R2 → R2.'
    },
    {
      term: 'Dependency preservation',
      definition: 'A decomposition preserves dependencies if the union of the restrictions of F⁺ to each schema has the same closure as F, so every FD can be checked without joins.'
    },
    {
      term: 'Restriction of F to Ri',
      definition: 'The set of FDs in F⁺ that include only attributes of Ri.'
    },
    {
      term: 'Extraneous attribute',
      definition: 'An attribute of an FD that can be removed without changing the closure of the set of FDs.',
      example: 'B in AB → C when A → C holds'
    },
    {
      term: 'Canonical cover (Fc)',
      definition: 'A set of FDs equivalent to F (same closure) with no extraneous attributes and with each left side unique.',
      example: '{A → BC, B → C, A → B, AB → C} has Fc = {A → B, B → C}'
    },
    {
      term: 'Union rule',
      definition: 'If α → β and α → γ hold, then α → βγ holds.'
    },
    {
      term: 'Decomposition rule',
      definition: 'If α → βγ holds, then α → β and α → γ hold.'
    },
    {
      term: 'Pseudotransitivity rule',
      definition: 'If α → β and γβ → δ hold, then αγ → δ holds.'
    },
    {
      term: 'Multivalued attributes problem',
      definition:
        'Redundancy that FD-based normal forms cannot remove, e.g. (ID, child_name, phone_number) is in BCNF but repeats every phone for every child; handled by higher normal forms such as 4NF.'
    }
  ],
  frameworks: [
    {
      title: 'Armstrong\'s axioms',
      description: 'Sound and complete rules for deriving every FD in F⁺.',
      items: [
        { label: 'Reflexivity', detail: 'β ⊆ α ⇒ α → β' },
        { label: 'Augmentation', detail: 'α → β ⇒ γα → γβ' },
        { label: 'Transitivity', detail: 'α → β, β → γ ⇒ α → γ' }
      ],
      mnemonic: 'RAT: Reflexivity, Augmentation, Transitivity'
    },
    {
      title: 'Derived inference rules',
      items: [
        { label: 'Union', detail: 'α → β, α → γ ⇒ α → βγ' },
        { label: 'Decomposition', detail: 'α → βγ ⇒ α → β and α → γ' },
        { label: 'Pseudotransitivity', detail: 'α → β, γβ → δ ⇒ αγ → δ' }
      ],
      mnemonic: 'UDP: Union, Decomposition, Pseudotransitivity'
    },
    {
      title: 'Problems of a bad (non-normalized) design',
      items: [
        { label: 'Repetition of information', detail: 'same building/budget stored for every instructor' },
        { label: 'Update inconsistency', detail: 'updating one copy but not the others' },
        { label: 'Cannot represent facts / nulls', detail: 'a new department without instructors needs null values' }
      ]
    },
    {
      title: 'Normal forms ladder',
      description: 'Each form implies the ones below it.',
      items: [
        { label: '1NF', detail: 'all attribute domains atomic' },
        { label: '2NF', detail: '1NF + no non-prime attribute partially dependent on a candidate key' },
        { label: '3NF', detail: 'every nontrivial α → β: α superkey OR each attribute of β − α is prime' },
        { label: 'BCNF', detail: 'every nontrivial α → β: α is a superkey' }
      ]
    },
    {
      title: 'Uses of attribute closure α⁺',
      items: [
        { label: 'Superkey test', detail: 'α is a superkey iff α⁺ ⊇ R' },
        { label: 'FD test', detail: 'α → β ∈ F⁺ iff β ⊆ α⁺' },
        { label: 'Computing F⁺', detail: 'for each γ ⊆ R, add γ → S for each S ⊆ γ⁺' },
        { label: 'Extraneous attributes', detail: 'closures decide whether an attribute can be dropped' }
      ]
    },
    {
      title: 'Canonical cover algorithm',
      items: [
        { label: '1. Union', detail: 'merge FDs with the same left side' },
        { label: '2. Left side', detail: 'A ∈ α extraneous if (α − A)⁺ under F contains β' },
        { label: '3. Right side', detail: 'A ∈ β extraneous if α⁺ under F\' (A removed from β) contains A' },
        { label: '4. Repeat', detail: 'until Fc does not change' }
      ]
    },
    {
      title: 'BCNF decomposition algorithm',
      items: [
        { label: '1. Find a violation', detail: 'nontrivial α → β on Ri with α not a superkey of Ri' },
        { label: '2. Split', detail: 'replace Ri by (α ∪ β) and (Ri − (β − α))' },
        { label: '3. Repeat', detail: 'until every schema is in BCNF' },
        { label: 'Guarantee', detail: 'lossless, but not always dependency preserving' }
      ]
    },
    {
      title: '3NF synthesis algorithm',
      items: [
        { label: '1. Canonical cover', detail: 'compute Fc' },
        { label: '2. One schema per FD', detail: 'Ri = αβ for each α → β in Fc' },
        { label: '3. Add a key', detail: 'if no Ri contains a candidate key, add one schema = a candidate key' },
        { label: '4. Remove redundant', detail: 'drop any schema contained in another' },
        { label: 'Guarantee', detail: 'lossless and dependency preserving' }
      ]
    },
    {
      title: 'Finding candidate keys',
      items: [
        { label: 'Never on a right side', detail: 'must be in every key' },
        { label: 'Only on right sides', detail: 'in no key' },
        { label: 'Grow and test', detail: 'compute closures, keep minimal sets with closure = R' }
      ]
    },
    {
      title: 'Goals of relational design',
      items: [
        { label: 'BCNF', detail: 'no FD-based redundancy' },
        { label: 'Lossless join', detail: 'R1 ∩ R2 → R1 or R1 ∩ R2 → R2' },
        { label: 'Dependency preservation', detail: 'each FD testable on one relation' },
        { label: 'Fallback', detail: 'if impossible together, use 3NF (keeps lossless + preservation)' }
      ]
    }
  ],
  examTips: [
    'For any closure question, write the trace line by line: start with α, apply every FD whose left side is inside the result, repeat until nothing changes. Most mistakes come from stopping after one pass.',
    'To find candidate keys, first put in all attributes that never appear on a right side; then check minimality (no proper subset is a superkey). Remember there can be several candidate keys.',
    'BCNF vs 3NF: if a violating FD α → β has every attribute of β − α in some candidate key, the schema is still 3NF. A schema where every attribute is prime is always in 3NF.',
    'Lossless test for two schemas: compute (R1 ∩ R2)⁺; lossless iff it contains R1 or R2. An empty intersection is always lossy.',
    'BCNF decomposition is always lossless but may lose dependencies (dept_advisor). 3NF synthesis is always lossless and dependency preserving.',
    'When checking BCNF of a decomposed schema, use F⁺, not just F: AC → D can be hidden in F = {A → B, BC → D}.',
    'Know the book\'s examples by heart: inst_dept, employee/two Kims (lossy), dept_advisor (3NF not BCNF), (AG)⁺ = ABCGHI, Fc of {A → BC, B → C, A → B, AB → C} = {A → B, B → C}.',
    'Instance questions: an FD fails if you can find two tuples equal on the left side and different on the right side. An instance satisfying an FD does not prove the FD holds on the schema.'
  ],
  quiz: [
    {
      id: 't06-functional-dependencies-q1',
      type: 'mcq',
      question: 'R(A, B, C, G, H, I), F = {A → B, A → C, CG → H, CG → I, B → H}. What is (AG)⁺?',
      options: ['ABCG', 'ABCGH', 'ABCGHI', 'AGI'],
      answer: 2,
      explanation:
        'Start AG; A → B gives ABG; A → C gives ABCG; CG → H gives ABCGH; CG → I gives ABCGHI. AG is therefore a superkey.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q2',
      type: 'mcq',
      question: 'With the same F = {A → B, A → C, CG → H, CG → I, B → H}, what is A⁺?',
      options: ['ABC', 'ABCH', 'ABCGH', 'AH'],
      answer: 1,
      explanation: 'A → B and A → C give ABC; B → H adds H. CG → H/I need G, which is never reached. A⁺ = ABCH.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q3',
      type: 'mcq',
      question: 'Given F = {A → B, A → C, CG → H, CG → I, B → H}, which FD is NOT in F⁺?',
      options: ['A → H', 'CG → HI', 'AG → I', 'B → C'],
      answer: 3,
      explanation: 'B⁺ = BH, which does not contain C. A → H (transitivity), CG → HI (union) and AG → I (augmentation + transitivity) are all in F⁺.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q4',
      type: 'mcq',
      question: 'R(A, B, C, D, E), F = {A → BC, CD → E, B → D, E → A}. Which of these is NOT a candidate key?',
      options: ['A', 'E', 'BC', 'BD'],
      answer: 3,
      explanation: 'BD⁺ = BD (only B → D applies). A⁺, E⁺, BC⁺ and CD⁺ all equal ABCDE and are minimal, so the candidate keys are A, E, BC, CD.',
      difficulty: 'hard'
    },
    {
      id: 't06-functional-dependencies-q5',
      type: 'mcq',
      question: 'R(A, B, C, D), F = {AB → C, C → D, D → A}. What is the highest normal form R satisfies?',
      options: ['Only 1NF', '3NF but not BCNF', 'BCNF', '2NF but not 3NF'],
      answer: 1,
      explanation:
        'Candidate keys: AB, BC, BD (B never appears on a right side; AB⁺, BC⁺, BD⁺ = ABCD). Every attribute is prime, so 3NF holds. C → D with C⁺ = ACD (not a superkey) violates BCNF.',
      difficulty: 'hard'
    },
    {
      id: 't06-functional-dependencies-q6',
      type: 'mcq',
      question: 'What is the canonical cover of F = {A → BC, B → C, A → B, AB → C} on R(A, B, C)?',
      options: ['{A → BC, B → C}', '{A → B, AB → C}', '{A → C, B → C}', '{A → B, B → C}'],
      answer: 3,
      explanation:
        'Union gives A → BC. A is extraneous in AB → C (B → C exists). C is extraneous in A → BC (A → B and B → C imply A → C). Fc = {A → B, B → C}.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q7',
      type: 'mcq',
      question: 'Which Armstrong axiom states: if α → β then γα → γβ?',
      options: ['Reflexivity', 'Augmentation', 'Transitivity', 'Union'],
      answer: 1,
      explanation: 'Augmentation adds the same attributes γ to both sides. Union is a derived rule, not an axiom.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-q8',
      type: 'mcq',
      question: 'By pseudotransitivity, from α → β and γβ → δ we can infer:',
      options: ['αδ → γ', 'β → δ', 'αγ → δ', 'γ → δ'],
      answer: 2,
      explanation: 'Pseudotransitivity: α → β and γβ → δ imply αγ → δ (augment α → β with γ, then use transitivity).',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q9',
      type: 'mcq',
      question: 'R(A, B, C, D, E), F = {A → BC, CD → E, B → D, E → A}. Which decomposition is lossless?',
      options: ['(A, B, C) and (C, D, E)', '(A, B) and (C, D, E)', '(A, B, C) and (A, D, E)', '(B, D) and (A, C, E)'],
      answer: 2,
      explanation:
        'For (A, B, C) and (A, D, E), the intersection is A and A⁺ = ABCDE, so A → R1. For (ABC, CDE) the intersection C has C⁺ = C; the other two have an empty intersection. Those are lossy.',
      difficulty: 'hard'
    },
    {
      id: 't06-functional-dependencies-q10',
      type: 'mcq',
      question: 'Applying the BCNF rule to inst_dept(ID, name, salary, dept_name, building, budget) with dept_name → building, budget gives:',
      options: [
        '(ID, name, salary) and (dept_name, building, budget)',
        '(dept_name, building, budget) and (ID, name, dept_name, salary)',
        '(ID, dept_name) and (dept_name, building, budget)',
        '(ID, building, budget) and (ID, name, dept_name, salary)'
      ],
      answer: 1,
      explanation:
        'Replace R by (α ∪ β) = (dept_name, building, budget) and R − (β − α) = (ID, name, dept_name, salary): exactly department and instructor.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-q11',
      type: 'mcq',
      question: 'dept_advisor(s_ID, i_ID, dept_name) with i_ID → dept_name and s_ID, dept_name → i_ID is decomposed into (s_ID, i_ID) and (i_ID, dept_name). What is the problem?',
      options: [
        'The decomposition is lossy',
        'One of the schemas is not in BCNF',
        's_ID, dept_name → i_ID cannot be checked on a single relation',
        'i_ID → dept_name is lost'
      ],
      answer: 2,
      explanation:
        'Both schemas are in BCNF and the decomposition is lossless (i_ID → dept_name), but no schema contains s_ID, dept_name and i_ID together, so the design is not dependency preserving.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q12',
      type: 'mcq',
      question:
        'Instance r(A, B, C, D): (a1,b1,c1,d1), (a1,b2,c1,d2), (a2,b2,c2,d2), (a2,b3,c2,d3), (a3,b3,c2,d4). Which FD does the instance satisfy?',
      options: ['A → B', 'B → C', 'C → A', 'D → B'],
      answer: 3,
      explanation:
        'The only repeated D value is d2, and both of its tuples have b2, so D → B is satisfied. A → B fails (a1: b1, b2), B → C fails (b2: c1, c2), C → A fails (c2: a2, a3).',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q13',
      type: 'mcq',
      question: 'Which attribute makes an employee schema violate 1NF?',
      options: [
        'salary stored as an integer',
        'children, whose values are sets of names',
        'ID used as the primary key',
        'dept_name stored as a separate attribute'
      ],
      answer: 1,
      explanation: 'A set of names is a non-atomic value, so a domain of sets of names is not atomic and the schema is not in 1NF.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-q14',
      type: 'mcq',
      question: 'Employee IDs like "CS001" (first two letters = department) make a schema non-1NF because:',
      options: [
        'They contain letters and digits',
        'They are too long for an index',
        'Programs break them into parts to find the department, so they are not indivisible',
        'They cannot be primary keys in SQL'
      ],
      answer: 2,
      explanation:
        'Atomicity depends on how values are used. If code splits the ID to get the department, the domain is non-atomic; course ids like "CS-101" are fine because the database never splits them.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q15',
      type: 'mcq',
      question: 'R(A, B, C), F = {A → B, B → C}, decomposed into (A, B) and (A, C). The decomposition is:',
      options: [
        'Lossless and dependency preserving',
        'Lossless but not dependency preserving',
        'Lossy but dependency preserving',
        'Lossy and not dependency preserving'
      ],
      answer: 1,
      explanation:
        'R1 ∩ R2 = A and A⁺ = ABC, so it is lossless. B → C cannot be tested in either schema (restrictions are A → B and A → C, under which B⁺ = B), so it is not preserved.',
      difficulty: 'hard'
    },
    {
      id: 't06-functional-dependencies-q16',
      type: 'mcq',
      question:
        'cust_banker_branch(customer_id, employee_id, branch_name, type) with Fc = {customer_id, employee_id → type; employee_id → branch_name; customer_id, branch_name → employee_id}. What does 3NF synthesis produce?',
      options: [
        '(customer_id, employee_id, type) and (customer_id, branch_name, employee_id)',
        '(customer_id, employee_id, type), (employee_id, branch_name) and (customer_id, branch_name)',
        '(employee_id, branch_name) and (customer_id, employee_id, type)',
        'A single schema cust_banker_branch'
      ],
      answer: 0,
      explanation:
        'One schema per FD gives (customer_id, employee_id, type), (employee_id, branch_name), (customer_id, branch_name, employee_id). The first contains a candidate key; (employee_id, branch_name) is contained in the third and is removed.',
      difficulty: 'hard'
    },
    {
      id: 't06-functional-dependencies-q17',
      type: 'mcq',
      question: 'If α → β violates BCNF in R, the BCNF decomposition rule replaces R by:',
      options: ['(α) and (R − α)', '(α ∪ β) and (R − (β − α))', '(β) and (R − β)', '(α ∪ β) and (R − α)'],
      answer: 1,
      explanation: 'The rule is (α ∪ β) and (R − (β − α)); writing β − α handles FDs with attributes on both sides. The second schema keeps α so the join is lossless.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q18',
      type: 'mcq',
      question: 'Which statement about BCNF and 3NF is correct?',
      options: [
        'Every 3NF schema is in BCNF',
        'Every BCNF schema is in 3NF',
        '3NF is more restrictive than BCNF',
        'BCNF decomposition is always dependency preserving'
      ],
      answer: 1,
      explanation: 'Any BCNF FD satisfies one of the first two 3NF conditions, so BCNF ⊂ 3NF. BCNF is the more restrictive form and may lose dependency preservation.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-q19',
      type: 'mcq',
      question: 'R(A, B, C, D, E), F = {A → B, B → C, CD → E}. Which is the candidate key?',
      options: ['A', 'AD', 'CD', 'ABD'],
      answer: 1,
      explanation:
        'A and D never appear on a right side, so they are in every key. AD⁺: ABD, then ABCD, then ABCDE. ABD is a superkey but not minimal; A⁺ = ABC and CD⁺ = CDE are not superkeys.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q20',
      type: 'mcq',
      question: 'R(A, B, C, D, E), F = {A → B, B → C, CD → E}. What does the 3NF synthesis algorithm produce?',
      options: [
        '(A, B), (B, C), (C, D, E)',
        '(A, B, C), (C, D, E)',
        '(A, B), (B, C), (C, D, E), (A, D)',
        '(A, D, E), (A, B, C)'
      ],
      answer: 2,
      explanation:
        'Fc = F. One schema per FD: (A, B), (B, C), (C, D, E). None contains the candidate key AD, so (A, D) is added.',
      difficulty: 'hard'
    },
    {
      id: 't06-functional-dependencies-q21',
      type: 'mcq',
      question: 'R(A, B, C, D), F = {AB → C, B → D}. Which statement is true?',
      options: [
        'R is in BCNF',
        'R is in 3NF but not BCNF',
        'R is in 2NF but not 3NF',
        'R is in 1NF but not 2NF'
      ],
      answer: 3,
      explanation: 'The only candidate key is AB. B → D makes the non-prime D partially dependent on the key, so 2NF is violated.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q22',
      type: 'mcq',
      question: 'In F = {AB → C, A → C}, which attribute is extraneous?',
      options: ['A in AB → C', 'C in A → C', 'B in AB → C', 'None'],
      answer: 2,
      explanation: 'Remove B from AB → C: A⁺ under F already contains C (A → C), so B is extraneous.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-q23',
      type: 'mcq',
      question: 'R(A, B, C, D, E), F = {A → B, BC → D}, decomposed into R1(A, B) and R2(A, C, D, E). Is R2 in BCNF?',
      options: [
        'Yes, because no FD of F uses only attributes of R2',
        'No, because AC → D is in F⁺ and AC is not a superkey of R2',
        'Yes, because AC is a candidate key of R2',
        'No, because A → B violates BCNF in R2'
      ],
      answer: 1,
      explanation:
        'A → B augmented by C gives AC → BC, and BC → D gives AC → D. AC⁺ = ABCD lacks E, so AC is not a superkey of R2. You must test with F⁺, not just F.',
      difficulty: 'hard'
    },
    {
      id: 't06-functional-dependencies-q24',
      type: 'mcq',
      question: 'How do you test whether α is a superkey of R?',
      options: [
        'Check that α appears on the left side of some FD in F',
        'Compute α⁺ and check that it contains all attributes of R',
        'Check that no FD in F has α on its right side',
        'Check that α is a single attribute'
      ],
      answer: 1,
      explanation: 'α is a superkey iff α → R, i.e. iff α⁺ ⊇ R.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-t1',
      type: 'tf',
      question: 'Any relation schema with only two attributes is in BCNF.',
      answer: true,
      explanation: 'The book notes this explicitly: with two attributes, any nontrivial FD has a single attribute on the left that determines the whole schema, so it is a superkey.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-t2',
      type: 'tf',
      question: 'Decomposition into BCNF is always dependency preserving.',
      answer: false,
      explanation: 'dept_advisor is the counterexample: its BCNF decomposition cannot enforce s_ID, dept_name → i_ID without a join.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-t3',
      type: 'tf',
      question: '3NF allows a nontrivial FD α → β whose left side is not a superkey, as long as each attribute in β − α is contained in some candidate key.',
      answer: true,
      explanation: 'This is the third condition of 3NF, which BCNF does not have.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-t4',
      type: 'tf',
      question: 'The third condition of 3NF requires that a single candidate key contain all attributes of β − α.',
      answer: false,
      explanation: 'Each attribute of β − α may be contained in a different candidate key.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-t5',
      type: 'tf',
      question: 'If the current instance of classroom satisfies room_number → capacity, then that FD holds on the classroom schema.',
      answer: false,
      explanation: 'An FD holds on a schema only if every legal instance satisfies it. Two buildings can have rooms with the same number and different capacities.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-t6',
      type: 'tf',
      question: 'AB → A is a trivial functional dependency.',
      answer: true,
      explanation: 'α → β is trivial if β ⊆ α; A ⊆ AB.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-t7',
      type: 'tf',
      question: 'To test whether the original schema R is in BCNF, it is enough to check the FDs in the given set F instead of all of F⁺.',
      answer: true,
      explanation: 'For R itself, if no FD in F violates BCNF then none in F⁺ does. This shortcut does not work for the schemas of a decomposition.',
      difficulty: 'hard'
    },
    {
      id: 't06-functional-dependencies-t8',
      type: 'tf',
      question: 'When testing a decomposed schema Ri for BCNF, it is enough to check only the FDs of F whose attributes all lie in Ri.',
      answer: false,
      explanation: 'F⁺ may contain violating FDs not in F, e.g. AC → D derived from A → B and BC → D, which violates BCNF in (A, C, D, E).',
      difficulty: 'hard'
    },
    {
      id: 't06-functional-dependencies-t9',
      type: 'tf',
      question: 'Armstrong\'s axioms are both sound and complete.',
      answer: true,
      explanation: 'Sound: they derive only FDs that really hold. Complete: they derive every FD in F⁺.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-t10',
      type: 'tf',
      question: 'Decomposing employee(ID, name, street, city, salary) into (ID, name) and (name, street, city, salary) is lossless because the join recreates all the original tuples.',
      answer: false,
      explanation: 'The join also creates spurious tuples that mix up two employees named Kim. More tuples means less information: the decomposition is lossy.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-t11',
      type: 'tf',
      question: 'With the inst_dept schema, information about a new department with no instructors can only be stored using null values.',
      answer: true,
      explanation: 'Tuples of inst_dept need values for ID, name and salary, so a department with no instructors would need nulls.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-t12',
      type: 'tf',
      question: 'Every set of functional dependencies has exactly one canonical cover.',
      answer: false,
      explanation: 'F = {A → BC, B → AC, C → AB} has several canonical covers, e.g. {A → B, B → C, C → A} and {A → C, C → B, B → A}.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-t13',
      type: 'tf',
      question: 'The 3NF synthesis algorithm always produces a lossless and dependency-preserving decomposition.',
      answer: true,
      explanation: 'Each FD of Fc lives in one schema (preservation), and one schema contains a candidate key (lossless).',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-t14',
      type: 'tf',
      question: 'The textbook describes second normal form as widely used in practice.',
      answer: false,
      explanation: 'The book skips 2NF, saying it is of historical significance only and is not used in practice.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-t15',
      type: 'tf',
      question: 'Because course ids like "CS-101" contain a department code, the university schema is not in 1NF.',
      answer: false,
      explanation: 'The database never splits course ids; dept_name is a separate attribute. The domain is treated as atomic, so the schema is in 1NF.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-t16',
      type: 'tf',
      question: 'A schema in BCNF can still contain redundancy, such as (ID, child_name, phone_number) repeating every phone number for every child.',
      answer: true,
      explanation: 'BCNF removes FD-based redundancy only. Multivalued attributes need higher normal forms (4NF).',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-f1',
      type: 'fill',
      question: 'For R(A, B, C, G, H, I) and F = {A → B, A → C, CG → H, CG → I, B → H}, the attribute closure (AG)⁺ = ____.',
      answer: ['ABCGHI', '{A,B,C,G,H,I}', 'A,B,C,G,H,I', '{A, B, C, G, H, I}', 'A, B, C, G, H, I', 'R'],
      explanation: 'AG → ABG → ABCG → ABCGH → ABCGHI. AG determines every attribute, so it is a superkey (in fact a candidate key).',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-f2',
      type: 'fill',
      question: 'For R(A, B, C, D) and F = {A → B, B → C, C → D}, the closure B⁺ = ____.',
      answer: ['BCD', '{B,C,D}', 'B,C,D', '{B, C, D}', 'B, C, D'],
      explanation: 'Start B; B → C adds C; C → D adds D. A is never reached.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-f3',
      type: 'fill',
      question: 'For R(A, B, C, D, E) and F = {A → B, B → C, CD → E}, the only candidate key is ____.',
      answer: ['AD', 'DA', '{A,D}', 'A,D', '{A, D}', 'A, D'],
      explanation: 'A and D never appear on a right side, so both are in every key, and AD⁺ = ABCDE.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-f4',
      type: 'fill',
      question: 'A minimal superkey, that is, a superkey no proper subset of which is a superkey, is called a ____.',
      answer: ['candidate key', 'candidate keys'],
      explanation: 'Candidate keys are the minimal superkeys; the primary key is one chosen candidate key.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-f5',
      type: 'fill',
      question: 'A functional dependency α → β with β ⊆ α is called ____.',
      answer: ['trivial', 'a trivial dependency', 'trivial functional dependency'],
      explanation: 'Trivial dependencies such as A → A or AB → A are satisfied by every relation.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-f6',
      type: 'fill',
      question: 'The set of all functional dependencies logically implied by F is called the ____ of F and is written F⁺.',
      answer: ['closure'],
      explanation: 'F⁺ contains F and every FD derivable from it, e.g. with Armstrong\'s axioms.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-f7',
      type: 'fill',
      question: 'A relation schema is in 1NF if the domains of all its attributes are ____.',
      answer: ['atomic', 'indivisible'],
      explanation: 'An atomic domain has elements considered indivisible units.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-f8',
      type: 'fill',
      question: 'The Armstrong axiom "if α → β and β → γ, then α → γ" is called ____.',
      answer: ['transitivity', 'transitivity rule', 'transitive rule'],
      explanation: 'The three axioms are reflexivity, augmentation and transitivity.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-f9',
      type: 'fill',
      question: 'A decomposition whose natural join always gives back exactly the original relation is called a ____ decomposition.',
      answer: ['lossless', 'lossless-join', 'lossless join', 'non-additive'],
      explanation: 'The opposite is a lossy decomposition, which produces spurious tuples.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-f10',
      type: 'fill',
      question: 'In F = {AB → C, A → C}, the attribute ____ is extraneous in AB → C.',
      answer: ['B'],
      explanation: 'A⁺ already contains C, so B can be removed from the left side of AB → C.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-f11',
      type: 'fill',
      question: 'The normal form that is weaker than BCNF but always allows a lossless, dependency-preserving decomposition is ____.',
      answer: ['3NF', 'third normal form', 'third'],
      explanation: '3NF adds the condition that attributes of β − α may be in candidate keys, which allows dependency preservation.',
      difficulty: 'easy'
    },
    {
      id: 't06-functional-dependencies-f12',
      type: 'fill',
      question: 'A dependency α → β in which some proper subset of α also determines β is called a ____ dependency.',
      answer: ['partial'],
      explanation: '2NF forbids non-prime attributes that are partially dependent on a candidate key.',
      difficulty: 'medium'
    },
    {
      id: 't06-functional-dependencies-f13',
      type: 'fill',
      question: 'For R(A, B, C, D) with F = {AB → C, C → D, D → A}, the candidate keys are AB, BC and ____.',
      answer: ['BD', 'DB', '{B,D}', 'B,D', '{B, D}', 'B, D'],
      explanation: 'BD⁺: D → A gives ABD; AB → C gives ABCD. B⁺ and D⁺ alone are not superkeys, so BD is minimal.',
      difficulty: 'hard'
    },
    {
      id: 't06-functional-dependencies-f14',
      type: 'fill',
      question: 'A set of FDs equivalent to F that has no extraneous attributes and a unique left side in each FD is called a ____.',
      answer: ['canonical cover', 'minimal cover', 'Fc'],
      explanation: 'The canonical cover is computed with the union rule and repeated removal of extraneous attributes.',
      difficulty: 'easy'
    }
  ]
} satisfies Topic
