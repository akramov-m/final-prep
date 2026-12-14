import type { Topic } from '@/types/content'

export default {
  id: 't11-dynamic-hashing',
  order: 11,
  title: 'Dynamic (Extendable) Hashing',
  slideFile: '11_Dynamic_Hashing.pdf',
  summary:
    '**Extendable hashing** lets a hash structure grow and shrink with the database by **splitting and coalescing buckets one at a time**. The hash function produces b-bit values (typically 32), but only the first **i** high-order bits (the **global depth**) index a **bucket address table**; each bucket j has a **local depth ij**, and 2^(i - ij) table entries point to it. On overflow, if ij = i the table **doubles**; if ij < i the bucket splits **without** changing the table size. The cost is one extra level of indirection.',
  minutes: 60,
  objectives: [
    'Explain why static hashing is a problem for growing databases and list the three static options with their drawbacks.',
    'Describe the extendable hashing structure: b-bit hash values, prefix of i bits, bucket address table, global depth i and local depth ij.',
    'Compute how many table entries point to a bucket: 2^(i - ij).',
    'Perform lookup using the first i high-order bits of h(K).',
    'Perform insertion with bucket splits in both cases (ij = i → double the table; ij < i → split without doubling), including repeated splits and overflow buckets for identical keys.',
    'Trace the book\'s instructor-file example step by step and solve similar insertion problems.',
    'Describe deletion and coalescing, compare extendable hashing with static hashing and linear hashing, and state when hashing vs ordered indexing is preferable.'
  ],
  sections: [
    {
      heading: 'The problem: static hashing and growing databases',
      body:
        'Static hashing must fix the set B of bucket addresses in advance, but most databases **grow larger over time**. With static hashing there are three classes of options, all bad:',
      points: [
        '**1. Choose h based on the current file size** → performance **degrades** as the database grows.',
        '**2. Choose h based on the anticipated future size** → no degradation, but a **significant amount of space is wasted** initially.',
        '**3. Periodically reorganize** the hash structure: choose a new hash function, recompute it on **every record**, generate new bucket assignments → a **massive, time-consuming** operation, and **access to the file must be forbidden** during reorganization.'
      ],
      callouts: [
        {
          tone: 'info',
          text: '**Dynamic hashing** techniques allow the hash function to be modified dynamically to accommodate growth or shrinkage. The book describes one form: **extendable hashing**.'
        }
      ],
      uz: "Statik hashlashda bucketlar soni qat'iy. Baza o'sganda uch yo'l bor: hozirgi hajmga moslash (keyin sekinlashadi), kelajak hajmiga moslash (hozir joy isrof bo'ladi) yoki vaqti-vaqti bilan butun faylni qayta tashkil qilish (juda qimmat, faylga kirish to'xtatiladi). Dinamik hashlash bu muammoni hal qiladi."
    },
    {
      heading: 'Extendable hashing: the data structure',
      body:
        'Extendable hashing copes with size changes by **splitting and coalescing buckets** as the database grows and shrinks, so **space efficiency is retained**. Reorganization is done on **only one bucket at a time**, so the performance overhead is acceptably low.\n\nChoose a hash function h that is uniform and random but produces values over a large range: **b-bit binary integers, typically b = 32**. We do **not** create a bucket for each hash value (2^32 is over 4 billion). Buckets are **created on demand** as records are inserted.\n\nAt any time only **i bits** of the hash value are used, where **0 ≤ i ≤ b**. These i bits (a **hash prefix**) are an offset into an additional table: the **bucket address table**, which has **2^i entries**. The value of **i grows and shrinks** with the database.\n\nSeveral consecutive table entries may point to the **same bucket**. All such entries share a common hash prefix, but that prefix may be **shorter than i**. So each bucket j stores an integer **ij**: the length of the common hash prefix of its records (often called the **local depth**; i is the **global depth**).',
      callouts: [
        {
          tone: 'info',
          title: 'The key formula',
          text: 'Number of bucket-address-table entries pointing to bucket j = **2^(i - ij)**.\nAlways ij ≤ i.\nTable size = 2^i entries.'
        },
        {
          tone: 'example',
          title: 'Worked: counting pointers',
          text: 'i = 3 (table has 2^3 = 8 entries).\nBucket A has ij = 1 → 2^(3-1) = 4 entries point to it.\nBucket B has ij = 2 → 2^(3-2) = 2 entries.\nBuckets C and D have ij = 3 → 1 entry each.\nCheck: 4 + 2 + 1 + 1 = 8 = table size. ✓'
        }
      ],
      uz: "Kengaytiriladigan hashlashda hash funksiya 32 bitli qiymat beradi, lekin faqat birinchi i ta bit (global chuqurlik) ishlatiladi. Bu bitlar bucket manzillari jadvaliga (2^i ta yozuv) indeks bo'ladi. Har bir bucketning o'z chuqurligi ij bor; unga 2^(i - ij) ta jadval yozuvi ishora qiladi."
    },
    {
      heading: 'Lookup',
      body:
        'To locate the bucket containing search-key value Kl:\n1. Compute h(Kl).\n2. Take the **first i high-order bits** of h(Kl).\n3. Look at the bucket-address-table entry for this bit string.\n4. Follow the bucket pointer in that entry.\n\nExample: i = 3, h(Physics) = 1001 1000 ... → prefix **100** → entry 100 → the Physics bucket.',
      callouts: [
        {
          tone: 'warning',
          text: 'The book uses the **high-order (leftmost)** bits, not the low-order bits. Exam traces must read prefixes from the left.'
        }
      ],
      uz: "Qidirish: h(K) ni hisoblab, uning chap tomondagi birinchi i ta bitini olamiz, jadvaldagi shu yozuvga qaraymiz va ko'rsatkich bo'yicha bucketga boramiz."
    },
    {
      heading: 'Insertion case 1: bucket full and ij = i (double the table)',
      body:
        'Insert Kl: do a lookup, ending in bucket j. If there is room, insert. If the bucket is **full**, split it and redistribute its records plus the new one. First check whether the number of bits must increase.\n\nIf **i = ij**, only **one** table entry points to bucket j, so there is no spare entry for a new bucket. The system:\n1. Increments i by 1 → the bucket address table **doubles** in size.\n2. Replaces each old entry by **two entries**, both holding the **same pointer** as the original (now two entries point to j).\n3. Allocates a new bucket z and sets the **second** of j\'s two entries to point to z.\n4. Sets **ij and iz to the new i**.\n5. **Rehashes each record in bucket j** using the first i bits: it stays in j or moves to z.\n6. Reattempts the insertion of the new record.\n\nUsually the reattempt succeeds. But if all records in j and the new record **share the same hash prefix**, they all land in the same bucket again and **another split** is needed. If all records in j have the **same search-key value**, no amount of splitting helps: **overflow buckets** are used, as in static hashing.',
      uz: "Agar bucket to'lgan va ij = i bo'lsa, bucketga faqat bitta yozuv ishora qiladi. Shuning uchun i bittaga oshiriladi va jadval ikki baravar kattalashadi; har bir eski yozuv ikkita bir xil ko'rsatkichga aylanadi. Yangi bucket yaratilib, j dagi yozuvlar yangi i bit bo'yicha qayta taqsimlanadi."
    },
    {
      heading: 'Insertion case 2: bucket full and ij < i (split without doubling)',
      body:
        'If **i > ij**, **more than one** table entry points to bucket j, so j can be split **without changing the table size**. All entries pointing to j have the same value on their leftmost ij bits. The system:\n1. Allocates a new bucket z.\n2. Sets **ij and iz to (old ij) + 1**.\n3. Of the entries that pointed to j, **leaves the first half** pointing to j and sets **the remaining (second half)** to point to z.\n4. Rehashes each record in j: it stays in j or moves to z.\n5. Reattempts the insert. If it fails again, apply case 1 or case 2 as appropriate.\n\nIn **both** cases, the hash function is recomputed **only for the records in bucket j**, never for the whole file.',
      callouts: [
        {
          tone: 'tip',
          title: 'Decision rule for every overflow',
          text: 'ij = i → double the table (i increases by 1), then split.\nij < i → just split the bucket; i and the table size stay the same.\nAll records have the identical key (identical hash) → splitting is useless; use an overflow bucket.'
        },
        {
          tone: 'example',
          title: 'Worked: i = 2, bucket with local depth 1 overflows',
          text: 'Entries 00 and 01 both point to bucket X (ij = 1).\nij = 1 < i = 2 → no doubling, table stays 4 entries.\nNew bucket Z; iX = iZ = 2.\nEntry 00 stays → X; entry 01 → Z.\nRecords of X with prefix 00 stay; those with prefix 01 move to Z.'
        }
      ],
      uz: "Agar ij < i bo'lsa, bucketga bir nechta jadval yozuvi ishora qiladi. Shuning uchun jadvalni kattalashtirmasdan bucket ikkiga bo'linadi: yozuvlarning birinchi yarmi eski bucketda qoladi, ikkinchi yarmi yangi bucketga ishora qiladi. Ikkala holatda ham faqat j bucketdagi yozuvlar qayta hashlanadi."
    },
    {
      heading: 'Deletion and coalescing',
      body:
        'To delete Kl: do a lookup to bucket j, remove the search key from the bucket and the record from the file. The **bucket is removed if it becomes empty**. At that point several buckets can be **coalesced**, and the bucket address table can be **cut in half**.\n\nThe book leaves the exact coalescing rules as an exercise. The usual answer: a bucket can be merged with its "buddy" (the bucket with the **same local depth** whose prefix differs only in the **last** of its ij bits) when their records fit in one bucket; the merged bucket gets local depth ij - 1. The table can be halved when **no bucket has local depth equal to i** (every bucket has ij < i).\n\n**Changing the table size is expensive** if the table is large, so it may be worthwhile to halve it **only if the number of buckets reduces greatly**. Coalescing buckets is cheaper.',
      uz: "O'chirishda yozuv bucketdan olib tashlanadi; bucket bo'sh qolsa, u ham o'chiriladi. Qo'shni bucketlarni birlashtirish (coalescing) va jadvalni ikki marta kichraytirish mumkin, lekin katta jadvalni kichraytirish qimmat, shuning uchun bucketlar soni ancha kamayganda qilinadi."
    },
    {
      heading: 'Book example: hash values for dept name',
      body:
        'The book inserts the instructor records one by one into an initially empty structure (i = 0, one bucket with local depth 0), keyed on **dept name**, with the unrealistic assumption that **a bucket holds only two records**. The 32-bit hash values (Figure 11.27), first 4 bits in bold:\n\nBiology: **0010** 1101 1111 1011 0010 1100 0011 0000\nComp. Sci.: **1111** 0001 0010 0100 1001 0011 0110 1101\nElec. Eng.: **0100** 0011 1010 1100 1100 0110 1101 1111\nFinance: **1010** 0011 1010 0000 1100 0110 1001 1111\nHistory: **1100** 0111 1110 1101 1011 1111 0011 1010\nMusic: **0011** 0101 1010 0110 1100 1001 1110 1011\nPhysics: **1001** 1000 0011 1111 1001 1100 0000 0001\n\nInsertion order: Srinivasan (Comp. Sci.), Wu (Finance), Mozart (Music), Einstein (Physics), El Said (History), Gold (Physics), Katz (Comp. Sci.), Califieri (History), Singh (Finance), Crick (Biology), Brandt (Comp. Sci.), Kim (Elec. Eng.).',
      callouts: [
        {
          tone: 'tip',
          text: 'Memorize the leading bits: Music 0011, Biology 0010, Elec. Eng. 0100 start with **0**; Physics 1001, Finance 1010, History 1100, Comp. Sci. 1111 start with **1**.'
        }
      ],
      uz: "Kitob misolida instructor jadvali dept name bo'yicha hashlanadi va har bir bucket faqat 2 ta yozuv sig'diradi. Har bir bo'lim nomining hash qiymatining birinchi bitlarini yodlab oling: Music 0011, Biology 0010, Elec. Eng. 0100, Physics 1001, Finance 1010, History 1100, Comp. Sci. 1111."
    },
    {
      heading: 'Book example: step-by-step insertion trace',
      body:
        '**Start:** i = 0; table has 1 entry → bucket with local depth 0 (Figure 11.28).\n\n**1. Srinivasan (Comp. Sci.)** → the only bucket: {Srinivasan}.\n**2. Wu (Finance)** → same bucket: {Srinivasan, Wu}. Now full.\n\n**3. Mozart (Music, 0011)** → bucket full and i = i0 = 0 → case 1: i becomes 1, table doubles to 2 entries.\nPrefix 0 → {Mozart} (local 1)\nPrefix 1 → {Srinivasan 1111, Wu 1010} (local 1)\n(Figure 11.29)\n\n**4. Einstein (Physics, 1001)** → prefix 1 → bucket full, i = i1 = 1 → case 1: i becomes 2, table has 4 entries.\n00, 01 → {Mozart} (local 1, not split)\n10 → {Wu 10.., Einstein 10..} (local 2)\n11 → {Srinivasan 11..} (local 2)\n(Figure 11.30)\n\n**5. El Said (History, 1100)** → prefix 11 → {Srinivasan, El Said}. Full.\n\n**6. Gold (Physics, 1001)** → prefix 10 → {Wu, Einstein} full, local 2 = i = 2 → case 1: i becomes 3, table has 8 entries.\n000 to 011 → {Mozart} (local 1)\n100 → {Einstein, Gold} (local 3)\n101 → {Wu} (local 3)\n110, 111 → {Srinivasan, El Said} (local 2)\n(Figure 11.31)\n\n**7. Katz (Comp. Sci., 1111)** → prefix 111 → {Srinivasan, El Said} full, but local 2 < i = 3 → case 2: split without doubling.\n110 → {El Said} (History 110, local 3)\n111 → {Srinivasan, Katz} (Comp. Sci. 111, local 3)\n(Figure 11.32)\n\n**8. Califieri (History, 110)** → {El Said, Califieri}.\n**9. Singh (Finance, 101)** → {Wu, Singh}.\n**10. Crick (Biology, 001)** → {Mozart, Crick}. No overflow in 8 to 10.\n\n**11. Brandt (Comp. Sci., 111)** → {Srinivasan, Katz} full. All three records have **exactly the same hash value** (same dept name), so splitting can never separate them → **overflow bucket** holding Brandt (Figure 11.33).\n\n**12. Kim (Elec. Eng., 010)** → entry 010 → {Mozart, Crick} full, local 1 < i = 3 → case 2: local depths become 2.\n000, 001 → {Mozart 0011, Crick 0010} (both start 00, local 2)\n010, 011 → {Kim} (new bucket, local 2)\n(Figure 11.34)',
      callouts: [
        {
          tone: 'example',
          title: 'Final structure (Figure 11.34): i = 3, 8 table entries, 6 buckets + 1 overflow bucket',
          text: '000, 001 → Mozart, Crick (local 2)\n010, 011 → Kim (local 2)\n100 → Einstein, Gold (local 3)\n101 → Wu, Singh (local 3)\n110 → El Said, Califieri (local 3)\n111 → Srinivasan, Katz + overflow bucket: Brandt (local 3)\nCheck: 2 + 2 + 1 + 1 + 1 + 1 = 8 entries ✓'
        }
      ],
      uz: "Kitob misolida: 3-yozuvda (Mozart) va 4-yozuvda (Einstein) jadval ikki baravar o'sadi; 6-yozuvda (Gold) yana o'sib i = 3 bo'ladi. Katz va Kim qo'shilganda ij < i bo'lgani uchun jadval o'zgarmaydi, faqat bucket bo'linadi. Brandt uchun overflow bucket kerak, chunki uchta Comp. Sci. yozuvining hash qiymati bir xil."
    },
    {
      heading: 'Practice trace: solve it yourself',
      body:
        'Bucket capacity 2; start with i = 0 and one empty bucket. Hash values (4 bits shown): A = 0001, B = 1001, C = 1100, D = 0101, E = 1010, F = 0010, G = 1000.\n\n**Insert A, B** → one bucket {A, B} (full).\n\n**Insert C (1100)** → full, ij = i = 0 → double: i = 1.\n0 → {A} (local 1)\n1 → {B, C} (local 1)\n\n**Insert D (0101)** → prefix 0 → {A, D}.\n\n**Insert E (1010)** → prefix 1 → {B, C} full, ij = i = 1 → double: i = 2.\n00, 01 → {A, D} (local 1)\n10 → {B 10.., E 10..} (local 2)\n11 → {C 11..} (local 2)\n\n**Insert F (0010)** → prefix 00 → {A, D} full, ij = 1 < i = 2 → split without doubling.\n00 → {A 00.., F 00..} (local 2)\n01 → {D 01..} (local 2)\nTable still 4 entries; all buckets now local 2.\n\n**Insert G (1000)** → prefix 10 → {B, E} full, ij = 2 = i → double: i = 3, 8 entries.\nB = 100, E = 101, G = 100\n100 → {B, G} (local 3)\n101 → {E} (local 3)\n000, 001 → {A, F}; 010, 011 → {D}; 110, 111 → {C} (all local 2)',
      callouts: [
        {
          tone: 'example',
          title: 'Repeated split in one insertion',
          text: 'i = 1. Entry 0 → X = {0000, 0001} (local 1); entry 1 → Y (local 1). Insert 0010.\nX full, iX = i = 1 → double to i = 2: 00 → X, 01 → Z (both local 2). Records 0000, 0001 and 0010 all start with 00 → X still overflows.\nX full, iX = i = 2 → double again to i = 3: 000 → X, 001 → W (local 3).\n0000, 0001 → X (prefix 000); 0010 → W (prefix 001). Success.\nResult: the table doubled **twice** (2 → 8 entries); Z (prefix 01) is empty, Y keeps local depth 1 (4 entries point to it).'
        }
      ],
      uz: "O'zingiz yechib ko'ring: har bir qo'shishda avval chap bitlar bo'yicha bucketni toping, to'lgan bo'lsa ij va i ni solishtiring. ij = i bo'lsa jadval ikki baravar, ij < i bo'lsa faqat bucket bo'linadi. Agar yozuvlarning prefiksi bir xil bo'lsa, bo'linish bir necha marta takrorlanishi mumkin."
    },
    {
      heading: 'Static vs dynamic hashing; linear hashing',
      body:
        '**Advantages of extendable hashing:** performance **does not degrade** as the file grows; **minimal space overhead**. The bucket address table has one pointer per hash value for the current prefix length, so it is **small**. The main space saving: **no buckets need to be reserved for future growth**; buckets are allocated dynamically.\n\n**Disadvantage:** lookup involves an **additional level of indirection**: the system must access the bucket address table before the bucket itself. This has only a **minor** effect on performance. Static hash structures avoid the indirection but **lose that minor advantage as they become full**. Extendable hashing is highly attractive, provided we accept its **added implementation complexity**.\n\n**Linear hashing** is another form of dynamic hashing that **avoids the extra level of indirection**, at the possible cost of **more overflow buckets**.',
      uz: "Kengaytiriladigan hashlashning afzalligi: fayl o'sganda tezlik pasaymaydi va joy kam isrof bo'ladi. Kamchiligi: qo'shimcha bosqich — avval bucket manzillari jadvaliga murojaat qilish kerak, va amalga oshirish murakkabroq. Chiziqli hashlash (linear hashing) bu qo'shimcha bosqichsiz ishlaydi, lekin overflow bucketlar ko'proq bo'lishi mumkin."
    },
    {
      heading: 'Ordered indexing vs hashing (start of Section 11.8)',
      body:
        'Files can be organized with ordered indexing (index-sequential, B+-trees), with hashing, or as heap files. Most database systems support **B+-trees** and may additionally support some form of hash file organization or hash indices. To choose, the designer considers four issues:',
      points: [
        'Is the cost of **periodic reorganization** of the index or hash organization acceptable?',
        'What is the relative frequency of **insertion and deletion**?',
        'Is it desirable to optimize **average access time** at the expense of increasing the **worst-case** access time?',
        'What **types of queries** are users likely to pose? (critical for ordered indexing vs hashing)'
      ],
      callouts: [
        {
          tone: 'info',
          title: 'Equality vs range queries',
          text: 'For queries of the form select A1, ..., An from r where Ai = c (equality on Ai), **hashing** is attractive: one hash computation finds the bucket, and the average lookup time is constant. For **range queries** (Ai between two values), an **ordered index** is preferable, because a hash function scatters neighbouring values randomly over the buckets. (The slide pages stop just as this discussion starts; this is the standard conclusion of Section 11.8.)'
        }
      ],
      uz: "Tartiblangan indeks (B+-daraxt) yoki hashlashni tanlashda to'rt savol bor: qayta tashkil qilish narxi, qo'shish/o'chirish chastotasi, o'rtacha va eng yomon vaqt, so'rov turi. Tenglik so'rovlari (Ai = c) uchun hashlash yaxshi, oraliq (range) so'rovlari uchun tartiblangan indeks yaxshi."
    }
  ],
  keyTerms: [
    {
      term: 'Dynamic hashing',
      definition: 'Hashing techniques that allow the hash function to be modified dynamically to accommodate the growth or shrinkage of the database.'
    },
    {
      term: 'Extendable hashing',
      definition: 'A form of dynamic hashing that copes with changes in database size by splitting and coalescing buckets, using a prefix of the hash value to index a bucket address table.'
    },
    {
      term: 'Bucket address table',
      definition: 'The table of 2^i bucket pointers indexed by the first i bits of the hash value; several consecutive entries may point to the same bucket.'
    },
    {
      term: 'Hash prefix',
      definition: 'The first (high-order) i bits of h(K) used as an offset into the bucket address table.',
      example: 'h(Physics) = 1001 1000 ... ; with i = 3 the prefix is 100'
    },
    {
      term: 'Global depth (i)',
      definition: 'The number of bits of the hash value currently used to index the bucket address table; the table has 2^i entries. It grows and shrinks with the database (0 ≤ i ≤ b).'
    },
    {
      term: 'Local depth (ij)',
      definition: 'The length of the common hash prefix of the records in bucket j; 2^(i - ij) table entries point to bucket j.',
      example: 'i = 3, ij = 1 → 4 entries point to bucket j'
    },
    {
      term: 'Bucket split',
      definition: 'On overflow, allocating a new bucket z, setting both local depths to the new value, redirecting half of the pointers, and rehashing only the records of the overflowing bucket.'
    },
    {
      term: 'Table doubling',
      definition: 'When the overflowing bucket has ij = i, i is incremented and each table entry is replaced by two entries with the same pointer, doubling the table.'
    },
    {
      term: 'Coalescing',
      definition: 'Merging buckets (e.g. after deletions empty or shrink them), possibly allowing the bucket address table to be cut in half.'
    },
    {
      term: 'Linear hashing',
      definition: 'Another form of dynamic hashing that avoids the extra level of indirection of extendable hashing, at the possible cost of more overflow buckets.'
    },
    {
      term: 'Level of indirection',
      definition: 'The extra access to the bucket address table needed before reaching a bucket in extendable hashing; a minor performance cost.'
    },
    {
      term: 'Periodic reorganization',
      definition: 'Static-hashing option of choosing a new hash function and rehashing every record as the file grows; massive, time-consuming, and the file is unavailable meanwhile.'
    }
  ],
  frameworks: [
    {
      title: 'Three static-hashing options for a growing database (all flawed)',
      items: [
        { label: '1. Size for now', detail: 'performance degrades as the database grows' },
        { label: '2. Size for the future', detail: 'significant space wasted initially' },
        { label: '3. Reorganize periodically', detail: 'massive, slow, file access forbidden during it' }
      ],
      mnemonic: 'Now / Future / Rebuild = Slow / Waste / Downtime'
    },
    {
      title: 'Extendable hashing insertion algorithm',
      description: 'Apply on every insert; repeat if the reattempt overflows again.',
      items: [
        { label: '1. Lookup', detail: 'first i high-order bits of h(K) → table entry → bucket j' },
        { label: '2. Room?', detail: 'insert and stop' },
        { label: '3a. Full and ij = i', detail: 'i++ (double table, duplicate pointers), new bucket z, ij = iz = i, rehash j' },
        { label: '3b. Full and ij < i', detail: 'new bucket z, ij = iz = ij + 1, second half of j\'s entries → z, rehash j' },
        { label: '4. Reattempt', detail: 'may split again if all share the prefix' },
        { label: '5. Identical keys', detail: 'splitting cannot help → overflow bucket' }
      ],
      mnemonic: '"Equal depths Double; Less depth just spLit"'
    },
    {
      title: 'Formulas to memorize',
      items: [
        { label: 'Table size', detail: '2^i entries' },
        { label: 'Pointers to bucket j', detail: '2^(i - ij)' },
        { label: 'Constraint', detail: '0 ≤ ij ≤ i ≤ b (b typically 32)' },
        { label: 'Sanity check', detail: 'sum over buckets of 2^(i - ij) = 2^i' }
      ]
    },
    {
      title: 'Extendable vs static hashing',
      items: [
        { label: 'Pro: no degradation', detail: 'performance does not degrade as the file grows' },
        { label: 'Pro: little space overhead', detail: 'small table; no buckets reserved for future growth' },
        { label: 'Con: indirection', detail: 'extra access to the bucket address table (minor)' },
        { label: 'Con: complexity', detail: 'harder to implement' }
      ]
    },
    {
      title: 'Choosing ordered indexing vs hashing: four issues',
      items: [
        { label: 'Reorganization cost', detail: 'is periodic reorganization acceptable?' },
        { label: 'Update frequency', detail: 'relative frequency of insertion and deletion' },
        { label: 'Average vs worst case', detail: 'optimize average access time at the cost of worst case?' },
        { label: 'Query types', detail: 'equality → hashing; range → ordered index' }
      ]
    }
  ],
  examTips: [
    'Every overflow question reduces to one comparison: local depth ij vs global depth i. Equal → table doubles (i + 1); smaller → split without changing the table.',
    'Use 2^(i - ij) for "how many entries point to this bucket" and verify that the counts add up to 2^i.',
    'Always read hash prefixes from the LEFT (high-order bits). Write the prefix next to each record when tracing.',
    'After a split, rehash only the records of the overflowing bucket (plus the new one), never the whole file.',
    'If all records in the full bucket and the new record have identical hash values (same key), no number of splits helps: use an overflow bucket (Brandt in the book).',
    'A single insertion can cause more than one split (or doubling) if all records share a longer prefix.',
    'Know the book example milestones: doubling at Mozart (i: 0→1), Einstein (1→2), Gold (2→3); split without doubling at Katz and Kim; overflow bucket at Brandt. Final: i = 3, 6 buckets.',
    'Advantage: no degradation and little wasted space; disadvantage: extra indirection through the bucket address table. Linear hashing avoids the indirection but may use more overflow buckets.'
  ],
  quiz: [
    {
      id: 't11-dynamic-hashing-q1',
      type: 'mcq',
      question: 'In extendable hashing, what does the global depth i represent?',
      options: [
        'The number of buckets currently allocated',
        'The number of high-order bits of h(K) used to index the bucket address table',
        'The number of records each bucket can hold',
        'The number of overflow buckets in the longest chain'
      ],
      answer: 1,
      explanation: 'i is the number of bits of the hash value used as an offset into the bucket address table, which therefore has 2^i entries.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-q2',
      type: 'mcq',
      question: 'How many bucket-address-table entries point to bucket j with local depth ij when the global depth is i?',
      options: ['2^i', 'i - ij', '2^(i - ij)', '2^ij'],
      answer: 2,
      explanation: 'The book gives the number of entries pointing to bucket j as 2^(i - ij).',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-q3',
      type: 'mcq',
      question: 'The global depth is 3 and bucket j has local depth 1. How many table entries point to bucket j?',
      options: ['1', '2', '8', '4'],
      answer: 3,
      explanation: '2^(3 - 1) = 2^2 = 4 entries.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-q4',
      type: 'mcq',
      question: 'Global depth is 2. A bucket with local depth 1 is full and receives a new record. What happens?',
      options: [
        'The bucket splits without doubling the table; both resulting buckets get local depth 2 and the table keeps 4 entries',
        'The table doubles to 8 entries and the global depth becomes 3',
        'An overflow bucket is always added; no split happens',
        'The whole file is rehashed with a new hash function'
      ],
      answer: 0,
      explanation: 'ij = 1 < i = 2, so two entries point to the bucket. It can be split without increasing the table size; ij and iz become 1 + 1 = 2.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-q5',
      type: 'mcq',
      question: 'Global depth is 3. A bucket with local depth 3 is full and a record with a different prefix extension must be inserted into it. What happens?',
      options: [
        'The bucket splits and the table stays at 8 entries',
        'The table doubles to 16 entries and the global depth becomes 4, then the bucket splits',
        'The table is halved',
        'The record is rejected'
      ],
      answer: 1,
      explanation: 'ij = i = 3: only one entry points to the bucket, so i is incremented to 4, doubling the table to 2^4 = 16 entries, and then the bucket is split.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-q6',
      type: 'mcq',
      question: 'How does extendable hashing locate the bucket for search-key value Kl?',
      options: [
        'Binary search on the bucket address table',
        'Takes h(Kl) mod the number of buckets',
        'Takes the last i low-order bits of h(Kl) and scans all buckets with that suffix',
        'Takes the first i high-order bits of h(Kl), looks up that table entry and follows its pointer'
      ],
      answer: 3,
      explanation: 'Lookup uses the first i high-order bits of h(Kl) as the index into the bucket address table.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-q7',
      type: 'mcq',
      question: 'In the book example (bucket capacity 2), after inserting Srinivasan (Comp. Sci.), Wu (Finance) and Mozart (Music), which records are in the bucket for prefix 1?',
      options: [
        'Mozart only',
        'Srinivasan and Wu',
        'Mozart and Wu',
        'Srinivasan and Mozart'
      ],
      answer: 1,
      explanation: 'h(Comp. Sci.) starts with 1111 and h(Finance) with 1010, so both go to prefix 1. h(Music) starts with 0011, so Mozart is alone under prefix 0 (Figure 11.29).',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-q8',
      type: 'mcq',
      question: 'In the book example, why was an overflow bucket needed when inserting Brandt (Comp. Sci.)?',
      options: [
        'The bucket address table had reached its maximum size',
        'Local depth was smaller than global depth',
        'Three records had exactly the same hash value, so no split could separate them',
        'Extendable hashing never splits buckets after i = 3'
      ],
      answer: 2,
      explanation: 'Srinivasan, Katz and Brandt are all in Comp. Sci., so their hash values are identical. Increasing the number of bits cannot separate them, so an overflow bucket is used.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-q9',
      type: 'mcq',
      question: 'In the book example, inserting Katz (Comp. Sci.) when i = 3 caused an overflow that was handled WITHOUT increasing the number of bits. Why?',
      options: [
        'Katz was placed in an overflow bucket',
        'The bucket address table was already 16 entries',
        'Comp. Sci. hashes to a prefix starting with 0',
        'The full bucket (Comp. Sci. and History) had local depth 2 < 3, so two table entries pointed to it'
      ],
      answer: 3,
      explanation: 'With ij = 2 < i = 3, entries 110 and 111 both pointed to the bucket, so it was split: 110 → El Said (History), 111 → Srinivasan, Katz.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-q10',
      type: 'mcq',
      question: 'What is the main advantage of extendable hashing over static hashing?',
      options: [
        'Performance does not degrade as the file grows, with minimal space overhead',
        'It needs no hash function',
        'It has no level of indirection',
        'It never needs overflow buckets'
      ],
      answer: 0,
      explanation: 'The book names no performance degradation with growth and minimal space overhead (no buckets reserved for future growth) as the advantages.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-q11',
      type: 'mcq',
      question: 'What is the main disadvantage of extendable hashing mentioned in the book?',
      options: [
        'It wastes about 20 percent of space',
        'It must rehash the whole file on each split',
        'Lookup involves an additional level of indirection through the bucket address table',
        'It cannot support deletion'
      ],
      answer: 2,
      explanation: 'The system must access the bucket address table before the bucket itself; this extra reference has only a minor effect on performance. Added implementation complexity is also noted.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-q12',
      type: 'mcq',
      question: 'What does linear hashing trade off compared with extendable hashing?',
      options: [
        'It uses more bits of the hash value but needs no table',
        'It avoids the extra level of indirection, at the possible cost of more overflow buckets',
        'It avoids overflow buckets entirely, at the cost of a bigger table',
        'It supports range queries, at the cost of slower equality queries'
      ],
      answer: 1,
      explanation: 'The book: linear hashing avoids the extra level of indirection associated with extendable hashing, at the possible cost of more overflow buckets.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-q13',
      type: 'mcq',
      question: 'Bucket capacity 2, global depth 2. Entries 00 and 01 point to bucket X (local depth 1) = {0001, 0101}. Insert a key with hash 0010. What is the result?',
      options: [
        'Table doubles to 8 entries; X = {0001, 0010}, new bucket = {0101}',
        'X gets an overflow bucket containing 0010',
        'X = {0001, 0101}, new bucket = {0010}, table stays 4 entries',
        'No doubling; 00 → X = {0001, 0010} and 01 → new bucket = {0101}, both with local depth 2'
      ],
      answer: 3,
      explanation: 'ij = 1 < i = 2 → split without doubling. Rehash by 2 bits: 0001 → 00, 0101 → 01, 0010 → 00. So X (entry 00) holds 0001 and 0010; the new bucket (entry 01) holds 0101.',
      difficulty: 'hard'
    },
    {
      id: 't11-dynamic-hashing-q14',
      type: 'mcq',
      question: 'Bucket capacity 2, global depth 1. Entry 0 points to bucket X (local depth 1) = {0000, 0001}. Insert a key with hash 0010. What is the global depth after the insertion completes?',
      options: ['1', '2', '3', '4'],
      answer: 2,
      explanation: 'First doubling (i = 2): 0000, 0001 and 0010 all have prefix 00, so X overflows again. X has local depth 2 = i, so double again (i = 3): 0000, 0001 → 000 and 0010 → 001. The global depth ends at 3.',
      difficulty: 'hard'
    },
    {
      id: 't11-dynamic-hashing-q15',
      type: 'mcq',
      question: 'Which statement about periodically reorganizing a static hash structure is correct?',
      options: [
        'It only rehashes the records of one bucket',
        'It is a massive, time-consuming operation, and access to the file must be forbidden during it',
        'It wastes significant space initially',
        'It is the technique used by extendable hashing'
      ],
      answer: 1,
      explanation: 'Reorganization chooses a new hash function and recomputes it on every record; it is massive and time-consuming and forbids access during reorganization. (Wasting space initially is the drawback of sizing for future growth.)',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-q16',
      type: 'mcq',
      question: 'In extendable hashing, the hash function produces b-bit integers. What is a typical value for b?',
      options: ['8', '16', '32', '64'],
      answer: 2,
      explanation: 'A typical value for b is 32; 2^32 is over 4 billion, so buckets are not created for every hash value.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-q17',
      type: 'mcq',
      question: 'When a record is deleted in extendable hashing, when is its bucket removed?',
      options: [
        'When the bucket becomes empty',
        'Never; buckets are permanent',
        'Whenever its local depth equals the global depth',
        'Only when the bucket address table is halved'
      ],
      answer: 0,
      explanation: 'The book: the bucket too is removed if it becomes empty; buckets may then be coalesced and the table possibly halved.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-q18',
      type: 'mcq',
      question: 'In the final structure of the book example (Figure 11.34), how many buckets (not counting the overflow bucket) and how many table entries are there?',
      options: [
        '8 buckets and 8 entries',
        '4 buckets and 8 entries',
        '6 buckets and 16 entries',
        '6 buckets and 8 entries'
      ],
      answer: 3,
      explanation: 'i = 3 gives 8 entries. Buckets: {Mozart, Crick} local 2, {Kim} local 2, {Einstein, Gold}, {Wu, Singh}, {El Said, Califieri}, {Srinivasan, Katz} local 3 → 6 buckets. Check: 2 + 2 + 1 + 1 + 1 + 1 = 8.',
      difficulty: 'hard'
    },
    {
      id: 't11-dynamic-hashing-q19',
      type: 'mcq',
      question: 'Most queries on relation r are range queries on attribute Ai (values between c1 and c2). Which organization is preferable?',
      options: [
        'A static hash index on Ai',
        'An ordered index such as a B+-tree on Ai',
        'An extendable hash index on Ai',
        'Open hashing with linear probing on Ai'
      ],
      answer: 1,
      explanation: 'Hashing scatters neighbouring values randomly across buckets, so it suits equality queries (Ai = c). Range queries are better served by ordered indices.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-q20',
      type: 'mcq',
      question: 'In the book example (i = 3), Kim (Elec. Eng., hash starting 010) is inserted into the full bucket {Mozart, Crick}, which has local depth 1. What is the result?',
      options: [
        'The bucket splits into two local-depth-2 buckets: 000 and 001 → {Mozart, Crick}; 010 and 011 → {Kim}',
        'The table doubles to 16 entries',
        'Kim goes into an overflow bucket of {Mozart, Crick}',
        'Mozart moves to a new bucket and Kim joins Crick'
      ],
      answer: 0,
      explanation: 'ij = 1 < i = 3 → split without doubling, local depths become 2. Music (0011) and Biology (0010) both start with 00, so they stay; Kim (01..) gets the new bucket for entries 010 and 011.',
      difficulty: 'hard'
    },
    {
      id: 't11-dynamic-hashing-t1',
      type: 'tf',
      question: 'Extendable hashing creates a bucket for every possible hash value when the file is created.',
      answer: false,
      explanation: 'With b = 32 that would be over 4 billion buckets. Buckets are created on demand as records are inserted.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-t2',
      type: 'tf',
      question: 'The global depth i grows and shrinks with the size of the database.',
      answer: true,
      explanation: 'The value of i grows on table doubling and can shrink when the table is cut in half after deletions.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-t3',
      type: 'tf',
      question: 'If a full bucket has local depth smaller than the global depth, it can be split without increasing the size of the bucket address table.',
      answer: true,
      explanation: 'More than one entry points to the bucket, so the entries can be divided between the old and new bucket.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-t4',
      type: 'tf',
      question: 'When a bucket is split, the system rehashes every record in the file.',
      answer: false,
      explanation: 'In both cases the hash function is recomputed only for the records in the bucket being split (bucket j).',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-t5',
      type: 'tf',
      question: 'Several consecutive entries of the bucket address table may point to the same bucket.',
      answer: true,
      explanation: 'Such entries share a common hash prefix whose length (the local depth) is less than i.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-t6',
      type: 'tf',
      question: 'If all records in a full bucket have the same search-key value, splitting the bucket enough times will eventually solve the overflow.',
      answer: false,
      explanation: 'Identical keys have identical hash values, so no amount of splitting separates them; overflow buckets are used instead.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-t7',
      type: 'tf',
      question: 'In the book\'s extendable hashing scheme, lookup uses the low-order (rightmost) i bits of the hash value.',
      answer: false,
      explanation: 'The book uses the first i high-order bits of h(K).',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-t8',
      type: 'tf',
      question: 'Because changing the size of a large bucket address table is expensive, it may be worthwhile to halve the table only if the number of buckets reduces greatly.',
      answer: true,
      explanation: 'Unlike coalescing buckets, resizing the table is expensive when the table is large.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-t9',
      type: 'tf',
      question: 'The bucket address table is typically very large compared with the data, which is the main space cost of extendable hashing.',
      answer: false,
      explanation: 'The table holds one pointer per hash value for the current prefix length, so it is small; space overhead is minimal.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-t10',
      type: 'tf',
      question: 'With extendable hashing, no buckets need to be reserved for future growth.',
      answer: true,
      explanation: 'This is the main space saving over other forms of hashing: buckets are allocated dynamically.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-t11',
      type: 'tf',
      question: 'When the bucket address table doubles, each old entry is replaced by two entries that both contain the same pointer as the original entry.',
      answer: true,
      explanation: 'After doubling, two entries point to each old bucket; then the second entry of the splitting bucket is redirected to the new bucket.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-t12',
      type: 'tf',
      question: 'Static hash structures avoid the extra level of indirection, but they lose this minor performance advantage as they become full.',
      answer: true,
      explanation: 'The book says exactly this when comparing static and extendable hashing.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-t13',
      type: 'tf',
      question: 'When a bucket with ij < i is split, the first half of the entries that pointed to it are redirected to the new bucket.',
      answer: false,
      explanation: 'The first half of the entries are left pointing to bucket j; the remaining (second half) entries are set to point to the new bucket z.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-f1',
      type: 'fill',
      question: 'The table of pointers indexed by the first i bits of the hash value is called the bucket address ____.',
      answer: ['table'],
      explanation: 'Bucket address table.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-f2',
      type: 'fill',
      question: 'The number of hash bits i used to index the whole bucket address table is often called the global ____.',
      answer: ['depth'],
      explanation: 'i = global depth; ij = local depth of bucket j.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-f3',
      type: 'fill',
      question: 'If the global depth is 4 and a bucket has local depth 2, the number of table entries pointing to that bucket is ____.',
      answer: ['4', 'four'],
      explanation: '2^(4 - 2) = 2^2 = 4.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-f4',
      type: 'fill',
      question: 'Extendable hashing copes with changes in database size by splitting and ____ buckets.',
      answer: ['coalescing', 'merging', 'coalesce'],
      explanation: 'Buckets are split as the database grows and coalesced as it shrinks.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-f5',
      type: 'fill',
      question: 'When a full bucket has local depth equal to the global depth, the size of the bucket address table is ____.',
      answer: ['doubled', 'doubles', 'double'],
      explanation: 'i is incremented by 1, which doubles the table.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-f6',
      type: 'fill',
      question: 'With global depth 3, the bucket address table has ____ entries.',
      answer: ['8', 'eight'],
      explanation: '2^3 = 8.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-f7',
      type: 'fill',
      question: 'The form of dynamic hashing that avoids the extra level of indirection of extendable hashing is called ____ hashing.',
      answer: ['linear'],
      explanation: 'Linear hashing, at the possible cost of more overflow buckets.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-f8',
      type: 'fill',
      question: 'To find the bucket of a key, the system takes the first i ____-order bits of its hash value.',
      answer: ['high'],
      explanation: 'The first i high-order bits index the bucket address table.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-f9',
      type: 'fill',
      question: 'Global depth is 2 and a full bucket with local depth 2 receives a new record with a different 3-bit prefix; after the split the global depth is ____.',
      answer: ['3', 'three'],
      explanation: 'ij = i = 2 → i is incremented to 3 and the table doubles to 8 entries.',
      difficulty: 'medium'
    },
    {
      id: 't11-dynamic-hashing-f10',
      type: 'fill',
      question: 'In the book\'s extendable hashing example, each bucket is assumed to hold only ____ records.',
      answer: ['two', '2'],
      explanation: 'The unrealistic capacity of two records illustrates all features in a small structure.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-f11',
      type: 'fill',
      question: 'Ordered indices are preferable to hashing when most queries are ____ queries.',
      answer: ['range'],
      explanation: 'Hashing serves equality queries well; ordered indices serve range queries.',
      difficulty: 'easy'
    },
    {
      id: 't11-dynamic-hashing-f12',
      type: 'fill',
      question: 'h(Physics) begins with 1001; with global depth 3, Physics records are found through table entry ____.',
      answer: ['100'],
      explanation: 'Take the first 3 high-order bits: 100.',
      difficulty: 'medium'
    }
  ]
} satisfies Topic
