import type { Topic } from '@/types/content'

export default {
  id: 't08-indexing',
  order: 8,
  title: 'Indexing Basics',
  slideFile: '08_Indexing.pdf',
  summary:
    'An **index** lets the system find records with a given search-key value without reading the whole file. This topic (Ch. 11.1–11.2 plus bits of 11.9–11.10) covers ordered vs hash indices, **clustering (primary) vs nonclustering (secondary)** indices, **dense vs sparse** indices, **multilevel** indices, how indices are updated on insert/delete, composite search keys, bitmaps inside B+-tree leaves, and the SQL **create index** command. You must be able to count block accesses for lookups with each kind of index.',
  minutes: 60,
  objectives: [
    'Define search key and index entry, and name the two basic kinds of indices (ordered and hash).',
    'List the five factors used to evaluate an indexing technique (access types, access time, insertion time, deletion time, space overhead).',
    'Distinguish clustering (primary) from nonclustering (secondary) indices and explain what an index-sequential file is.',
    'Explain dense and sparse indices, perform a lookup with each, and state when a sparse index is allowed.',
    'Compute index sizes and the number of block reads for binary search on an index and for a multilevel index.',
    'Apply the insertion and deletion rules for dense and sparse single-level indices and extend them to multilevel indices.',
    'Explain why secondary indices must be dense and how buckets (extra indirection) handle nonunique secondary keys.',
    'Order composite search keys lexicographically, decide when a bitmap beats a record list in a B+-tree leaf, and write create/drop index statements.'
  ],
  sections: [
    {
      heading: 'Why indices? Basic concepts',
      body:
        'Many queries touch only a small part of a file, e.g. "find all instructors in the Physics department" or "find the student with ID 22201". Reading every tuple to check the condition is wasteful. An **index** works like the index at the back of a textbook: the words are sorted and the index is much smaller than the book, so you look up the word, get the page numbers, and read only those pages. A database index tells the system **on which disk block** a record lives, and the system then fetches that block.\n\nSimply keeping a sorted list of IDs does not scale (the list itself becomes huge and still slow to search), so more sophisticated techniques are used.\n\nAn attribute or set of attributes used to look up records in a file is called a **search key**. This is a different meaning of "key" from primary key / candidate key / superkey. A file can have several indices, hence several search keys (e.g. search books by author, by subject, or by title).',
      points: [
        '**Ordered indices** - based on a **sorted ordering** of the search-key values',
        '**Hash indices** - based on a **uniform distribution** of values across a range of **buckets**; the bucket is chosen by a **hash function**'
      ],
      callouts: [
        {
          tone: 'info',
          title: 'Five factors for evaluating an index technique',
          text: '1) **Access types** supported efficiently (specific value, range of values). 2) **Access time** to find an item or set of items. 3) **Insertion time** (find the place + update the index structure). 4) **Deletion time** (find the item + update the index structure). 5) **Space overhead** of the index structure. No single technique is best; each fits particular applications.'
        }
      ],
      uz: "Indeks - kitob oxiridagi mundarija kabi: kerakli yozuv qaysi disk blokida ekanini tez topishga yordam beradi. Qidiruv kaliti (search key) - yozuvni topish uchun ishlatiladigan atribut(lar). Indekslar ikki xil: tartiblangan (ordered) va xesh (hash) indekslar."
    },
    {
      heading: 'Clustering vs nonclustering indices; index-sequential files',
      body:
        'An **ordered index** stores the search-key values in sorted order and associates each value with the records that contain it.\n\nIf the file is stored sequentially sorted on some search key, the index on **that same** search key is a **clustering index** (also called a **primary index**). Despite the name, a primary index can be built on any search key, not only the primary key, although the clustering search key is often the primary key.\n\nAn index whose search key specifies an order **different** from the sequential order of the file is a **nonclustering index** or **secondary index**. "Clustered/nonclustered" are common synonyms.\n\nA file ordered sequentially on a search key **with a clustering index on that key** is an **index-sequential file** - one of the oldest index schemes, designed for applications needing both sequential processing of the whole file and random access to single records. The running example is the instructor file (Figure 11.1) sorted by ID: 10101 Srinivasan, 12121 Wu, 15151 Mozart, 22222 Einstein, 32343 El Said, 33456 Gold, 45565 Katz, 58583 Califieri, 76543 Singh, 76766 Crick, 83821 Brandt, 98345 Kim.',
      callouts: [
        {
          tone: 'warning',
          title: 'Common trap',
          text: '"Primary index" = clustering index (file sorted on its search key). It does NOT have to be on the primary key. "Secondary index" = nonclustering index.'
        },
        {
          tone: 'info',
          text: 'A file can be physically sorted on only one search key (except in rare special cases), so it has at most one clustering index but can have many secondary indices.'
        }
      ],
      uz: "Klasterlovchi (clustering, primary) indeks - fayl qaysi kalit bo'yicha tartiblangan bo'lsa, shu kalit bo'yicha qurilgan indeks. Boshqa tartibdagi kalit bo'yicha indeks - ikkilamchi (secondary, nonclustering) indeks. Fayl kalit bo'yicha tartiblangan va unda klasterlovchi indeks bo'lsa - index-sequential fayl deyiladi."
    },
    {
      heading: 'Dense and sparse indices',
      body:
        'An **index entry** (index record) = a search-key value + pointer(s) to one or more records with that value. A record pointer = disk block identifier + offset inside the block.\n\n**Dense index** - an index entry appears for **every search-key value** in the file. In a dense **clustering** index the entry points to the **first** record with that value; the other records with the same value follow it sequentially (file is sorted on that key). In a dense **nonclustering** index the entry must store a **list of pointers to all records** with that value.\n\n**Sparse index** - an index entry appears for **only some** search-key values. Allowed **only for a clustering index** (file sorted on the search key). To locate a record with value K: find the index entry with the **largest search-key value ≤ K**, go to the record it points to, and scan the file sequentially until the record is found.\n\nExample (Figures 11.2 and 11.3): look up ID 22222. With the dense index we follow the pointer straight to the record (ID is a primary key, so we are done). The sparse index has entries 10101, 32343, 76766 only; there is no entry for 22222, so we take the largest entry ≤ 22222, which is **10101**, and read the file sequentially from there.\n\nA printed dictionary is a sparse index: the header word on each page forms a sparse index on the dictionary pages.\n\nFigure 11.4 shows a **dense clustering index on dept_name** (the file is now sorted by dept_name). To find History instructors, follow the pointer to the first History record and keep reading the next records until the department is no longer History.',
      callouts: [
        {
          tone: 'tip',
          title: 'Trade-off: dense vs sparse',
          text: 'Dense: generally **faster** lookup. Sparse: **less space** and **less maintenance overhead** for insertions and deletions. A good compromise: a **sparse index with one entry per block**. The dominant cost is bringing a block from disk; once a block is in memory scanning it is negligible. So one entry per block finds the right block with minimal block accesses (unless the record is in an overflow block) while keeping the index as small as possible.'
        },
        {
          tone: 'example',
          title: 'Sparse lookup practice (entries 10101, 32343, 76766)',
          text: 'Find 58583: largest entry ≤ 58583 is 32343, then scan 32343, 33456, 45565, 58583.\nFind 76766: exact entry exists, follow it directly.\nFind 15151: largest entry ≤ 15151 is 10101, then scan forward.\nFind 98345: start from 76766 and scan.'
        }
      ],
      uz: "Zich (dense) indeksda har bir kalit qiymati uchun yozuv bor. Siyrak (sparse) indeksda faqat ba'zi qiymatlar uchun yozuv bor va u faqat fayl shu kalit bo'yicha tartiblangan bo'lsa ishlaydi: K dan kichik yoki teng bo'lgan eng katta yozuvni topib, fayl bo'ylab ketma-ket o'qiymiz. Yaxshi murosa - har bir blok uchun bitta yozuvli siyrak indeks."
    },
    {
      heading: 'Multilevel indices',
      body:
        'Indices can be large. Example: a dense index on a relation with **1,000,000 tuples**, with **100 index entries per 4 KB block**, occupies **10,000 blocks**. With 100,000,000 tuples it would be 1,000,000 blocks = 4 GB. Large indices are stored as sequential files on disk; if they do not fit in memory, index blocks must be read from disk.\n\n**Binary search** on an index of b blocks reads up to **⌈log2(b)⌉** blocks. For 10,000 blocks: ⌈log2 10,000⌉ = **14** reads. At 10 ms per block read that is **140 ms** per search, i.e. only about **7 searches per second**. If overflow blocks are used, binary search is impossible and a sequential search reads b blocks - even worse.\n\nSolution: treat the index like any sequential file and build a **sparse outer index** on it; the original index is now the **inner index** (Figure 11.5). The outer index can be sparse because index entries are always sorted. Search: binary search the outer index for the largest value ≤ the target; its pointer leads to an inner-index block; scan that block for the largest value ≤ the target; follow its pointer to the data block.\n\nWith a 10,000-block inner index, the outer index needs 10,000 entries = **100 blocks**. If the outer index is in main memory, a search reads only **1 index block** instead of 14, so we can do **14 times** as many searches per second.\n\nFor 100,000,000 tuples: inner index = 1,000,000 blocks, outer index = 10,000 blocks (**40 MB**), which may still be too big for memory, so add another level. Repeat as needed. Indices with **two or more levels** are **multilevel indices**; they need far fewer I/Os than binary search and are closely related to tree structures (leading to B+-trees).',
      callouts: [
        {
          tone: 'example',
          title: 'Level-by-level computation (100 entries per block)',
          text: 'Level 1 (inner, dense on 100,000,000 tuples): 100,000,000 / 100 = 1,000,000 blocks\nLevel 2: 1,000,000 entries / 100 = 10,000 blocks\nLevel 3: 10,000 / 100 = 100 blocks\nLevel 4: 100 / 100 = 1 block (fits in memory)\nEach level divides the number of blocks by the number of entries per block.'
        },
        {
          tone: 'tip',
          title: 'Counting block accesses',
          text: 'Single-level index of b blocks with binary search: ⌈log2 b⌉ index blocks + 1 data block.\nMultilevel index with k levels on disk: k index blocks + 1 data block (one block per level; levels kept in memory cost nothing).'
        }
      ],
      uz: "Indeks juda katta bo'lsa, ikkilik qidiruv (binary search) ⌈log2 b⌉ blok o'qiydi (10 000 blok uchun 14 ta). Yechim: indeksning o'zi ustiga siyrak tashqi (outer) indeks quramiz. Ikki va undan ko'p darajali indeks - ko'p darajali (multilevel) indeks; har bir daraja uchun faqat bitta blok o'qiladi."
    },
    {
      heading: 'Index update: insertion and deletion',
      body:
        'Every index must be updated when a record is inserted or deleted, and when an update changes the index\'s search-key attribute. An update is modeled as a **deletion of the old record followed by an insertion of the new one**, so only insertion and deletion need to be described. First the system looks up the search-key value of the record.\n\n**Insertion - dense index:**\n1. If the search-key value is not in the index, insert an index entry at the correct sorted position.\n2. Otherwise: (a) if the entry stores pointers to **all** records with that value, add a pointer to the new record; (b) if it stores a pointer only to the **first** record, place the new record after the other records with the same value.\n\n**Insertion - sparse index** (one entry per block): if a **new block** is created, insert the first search-key value of the new block into the index. Otherwise, if the new record has the **least search-key value in its block**, update the index entry pointing to that block; else make no change.\n\n**Deletion - dense index:**\n1. If the deleted record was the **only** record with its value, delete the index entry.\n2. Otherwise: (a) if the entry stores pointers to all records, delete the pointer to the deleted record; (b) if it points only to the first record and the deleted record **was** that first record, update the entry to point to the next record.\n\n**Deletion - sparse index:**\n1. If the index has **no entry** for the deleted record\'s value, do nothing.\n2. Otherwise: (a) if the deleted record was the only record with that value, **replace** the index entry with one for the **next search-key value** (in search-key order); if the next value **already has** an index entry, **delete** the entry instead of replacing it. (b) Otherwise, if the entry points to the deleted record, update it to point to the next record with the same value.\n\n**Multilevel indices:** update the lowest-level index as above; to the second level the lowest level is just a file of records, so any change there is propagated using the same rules, and so on upward.',
      callouts: [
        {
          tone: 'example',
          title: 'Sparse deletion example (entries 10101, 32343, 76766)',
          text: 'Delete record 33456: no index entry for 33456, index unchanged.\nDelete record 32343 (only record with that ID): entry 32343 is replaced by an entry for the next value, 33456.\nIf the next value already had its own entry, the entry for the deleted value would simply be removed.'
        }
      ],
      uz: "Yozuvni yangilash = eskisini o'chirish + yangisini qo'shish. Zich indeksda yangi qiymat bo'lsa indeksga yozuv qo'shiladi, yagona yozuv o'chirilsa indeks yozuvi ham o'chadi. Siyrak indeksda faqat yangi blok paydo bo'lganda yoki blokdagi eng kichik qiymat o'zgarganda indeks o'zgaradi. Ko'p darajali indeksda o'zgarish pastdan yuqoriga uzatiladi."
    },
    {
      heading: 'Secondary indices',
      body:
        'Secondary indices **must be dense**: an entry for every search-key value and a pointer to every record. A clustering index may be sparse because intermediate values can be found by scanning the sorted file; in a secondary index the records with intermediate values could be **anywhere** in the file, so a sparse secondary index would force a full file scan.\n\nA secondary index on a **candidate key** looks like a dense clustering index, except the records pointed to by successive entries are not stored sequentially. If the secondary search key is **not** a candidate key, pointing to the first record is not enough (the other records with the same value are scattered), so the index must point to **all** records. This is done with an **extra level of indirection**: each index entry points to a **bucket** that contains pointers to the file records (Figure 11.6: secondary index on the noncandidate key **salary**; e.g. 80000 points to a bucket with pointers to Singh and Kim).\n\nA sequential scan in clustering-index order is efficient. A scan in **secondary-key order** is slow, because reading each record is likely to need a **new block** from disk.\n\nInsertion/deletion on secondary indices use the rules for dense indices storing a pointer to every record. If a file has several indices, **every** index must be updated on every modification. Secondary indices speed up queries on keys other than the clustering key but add significant overhead to updates, so the designer chooses them based on the relative frequency of queries and modifications.',
      callouts: [
        {
          tone: 'info',
          title: 'Automatic creation of indices',
          text: 'If a relation declares a primary key, most databases automatically create an index on it. On every insert the index checks that the primary-key constraint is not violated (no duplicates). Without it, each insert would have to read the entire relation.'
        }
      ],
      uz: "Ikkilamchi (secondary) indeks albatta zich bo'lishi kerak, chunki fayl boshqa kalit bo'yicha tartiblangan va yozuvlar faylning istalgan joyida bo'lishi mumkin. Kalit noyob bo'lmasa, har bir indeks yozuvi ko'rsatkichlar to'plami (bucket)ga ishora qiladi. Ikkilamchi indeks so'rovlarni tezlashtiradi, lekin yangilashlarni sekinlashtiradi."
    },
    {
      heading: 'Indices on multiple keys (composite search keys)',
      body:
        'A search key with **more than one attribute** is a **composite search key**. The index structure is the same; the key is a tuple (a1, ..., an) of values for attributes A1, ..., An. Values are ordered **lexicographically**: for two attributes, (a1, a2) < (b1, b2) if **a1 < b1**, or **a1 = b1 and a2 < b2** - basically alphabetical ordering of words.\n\nExample: an index on takes with composite key (course_id, semester, year) is useful to find all students registered for a particular course in a particular semester and year.',
      callouts: [
        {
          tone: 'example',
          text: '(CS-101, Fall, 2009) < (CS-101, Spring, 2009) because the first attributes are equal and "Fall" < "Spring".\n(BIO-101, Summer, 2010) < (CS-101, Fall, 2009) because "BIO-101" < "CS-101" - later attributes are not even compared.'
        }
      ],
      uz: "Bir nechta atributdan iborat qidiruv kaliti - kompozit kalit. Ular leksikografik tartibda solishtiriladi: avval birinchi atribut, teng bo'lsa ikkinchisi va hokazo (lug'atdagi so'zlar tartibi kabi)."
    },
    {
      heading: 'From index-sequential files to B+-trees',
      body:
        'The main disadvantage of index-sequential file organization is that **performance degrades as the file grows**, both for index lookups and for sequential scans (more records go to overflow blocks and fall out of order). Reorganizing the file fixes this, but frequent reorganization is undesirable. The **B+-tree** (next topic) is the most widely used structure that keeps its efficiency despite insertions and deletions. Index-sequential files keep records stored sequentially and chain out-of-order records together; an index structure gives fast random access.',
      uz: "Index-sequential faylning kamchiligi: fayl o'sgan sari qidiruv va ketma-ket o'qish sekinlashadi. Qayta tashkil etish qimmat, shuning uchun B+-daraxt ishlatiladi."
    },
    {
      heading: 'Bitmaps combined with B+-tree leaves',
      body:
        'Normally a B+-tree leaf keeps, for each value, a **list of record identifiers** (at least 32 bits each, usually more). For a value that occurs in **very many** records, a **bitmap** can be stored instead.\n\nAnalysis: let the relation have N records and assume a **64-bit** record identifier. A bitmap always needs **1 bit per record = N bits**. Suppose value vi occurs in 1/16 of the records: the list needs 64 × N/16 = **4N bits**, so the bitmap is better. In general, with 64-bit identifiers: if **fewer than 1 in 64** records have the value, the **list** is smaller; if **more than 1 in 64**, the **bitmap** is smaller.\n\nThus bitmaps act as a **compressed storage mechanism at B+-tree leaf nodes** for very frequent values.',
      callouts: [
        {
          tone: 'example',
          title: 'Quick check',
          text: 'Value in 1/8 of N records: list = 64N/8 = 8N bits vs bitmap N bits: bitmap wins.\nValue in 1/100 of records: list = 0.64N bits vs bitmap N bits: list wins.\nValue in exactly 1/64: both need N bits (break-even).'
        }
      ],
      uz: "Juda ko'p yozuvlarda uchraydigan qiymat uchun B+-daraxt bargida yozuv identifikatorlari ro'yxati o'rniga bitmap saqlash foydali. 64 bitli identifikatorda: qiymat 64 tadan 1 tadan ko'p yozuvda uchrasa bitmap, kam bo'lsa ro'yxat tejamkorroq."
    },
    {
      heading: 'Index definition in SQL',
      body:
        'The SQL standard gives no way to control which indices are created: indices are **redundant** data structures, not needed for correctness, and the standard covers only the **logical** schema. But indices matter for efficient transactions (queries and updates) and for enforcing integrity constraints. Because of their space cost and update overhead it is hard for a system to choose indices automatically, so most implementations provide DDL commands (widely supported, but **not** part of the standard).\n\n**create index** <index-name> **on** <relation-name> (<attribute-list>);\nExample: create index dept_index on instructor (dept_name);\n\n**create unique index** dept_index on instructor (dept_name); declares dept_name to be a **candidate key**. If dept_name is not currently a candidate key, the command fails with an error; if it succeeds, any later insert violating the key fails. The unique feature is redundant if the system supports SQL\'s unique declaration.\n\nMany systems also let you choose the index type (B+-tree or hashing) and declare one index as **clustered** (the relation is then stored sorted on its search key).\n\n**drop index** <index-name>; - the index name is required to drop an index.',
      uz: "SQL standartida indeks yaratish yo'q, lekin ko'p tizimlarda create index nomi on jadval (atributlar); va drop index nomi; buyruqlari bor. create unique index kalitni nomzod kalit (candidate key) deb e'lon qiladi; agar takroriy qiymatlar bo'lsa, buyruq xato beradi."
    }
  ],
  keyTerms: [
    {
      term: 'Search key',
      definition: 'An attribute or set of attributes used to look up records in a file. Different from primary/candidate key; a file with several indices has several search keys.'
    },
    {
      term: 'Ordered index',
      definition: 'An index that stores search-key values in sorted order and associates each value with the records containing it.'
    },
    {
      term: 'Hash index',
      definition: 'An index based on a uniform distribution of values across buckets, the bucket being determined by a hash function.'
    },
    {
      term: 'Index entry (index record)',
      definition: 'A search-key value plus pointers to one or more records with that value; a record pointer is a disk-block identifier plus an offset within the block.'
    },
    {
      term: 'Clustering index (primary index)',
      definition: 'An index whose search key also defines the sequential order of the file. Can be on any search key, not necessarily the primary key.',
      example: 'Index on ID for the instructor file stored sorted by ID'
    },
    {
      term: 'Nonclustering index (secondary index)',
      definition: 'An index whose search key specifies an order different from the sequential order of the file. Must be dense.',
      example: 'Index on salary for the instructor file sorted by ID'
    },
    {
      term: 'Index-sequential file',
      definition: 'A file ordered sequentially on a search key, with a clustering index on that search key; supports both sequential processing and random access.'
    },
    {
      term: 'Dense index',
      definition: 'An index with an entry for every search-key value in the file.'
    },
    {
      term: 'Sparse index',
      definition: 'An index with entries for only some search-key values; usable only for clustering indices. Lookup uses the entry with the largest value ≤ the target, then scans sequentially.',
      example: 'Dictionary page headers'
    },
    {
      term: 'Multilevel index',
      definition: 'An index with two or more levels, where each outer level is a sparse index on the level below it.'
    },
    {
      term: 'Inner index / outer index',
      definition: 'In a two-level index, the inner index is the original index on the file; the outer index is a sparse index built on the inner index.'
    },
    {
      term: 'Bucket (indirection)',
      definition: 'In a secondary index on a noncandidate key, each index entry points to a bucket that holds pointers to all file records with that value.'
    },
    {
      term: 'Composite search key',
      definition: 'A search key containing more than one attribute; values are compared in lexicographic order.',
      example: '(course_id, semester, year) on takes'
    },
    {
      term: 'Lexicographic ordering',
      definition: '(a1, a2) < (b1, b2) if a1 < b1, or a1 = b1 and a2 < b2; like alphabetical ordering of words.'
    },
    {
      term: 'Space overhead',
      definition: 'The additional space occupied by an index structure; usually worth sacrificing if moderate.'
    },
    {
      term: 'Access types',
      definition: 'The kinds of access an index supports efficiently, such as finding records with a specified value or with values in a specified range.'
    },
    {
      term: 'create index',
      definition: 'Non-standard but widely supported SQL DDL command: create index <name> on <relation> (<attribute-list>).',
      example: 'create index dept_index on instructor (dept_name);'
    },
    {
      term: 'create unique index',
      definition: 'Creates an index and declares its search key a candidate key; fails if duplicates exist, and later violating inserts fail.'
    },
    {
      term: 'drop index',
      definition: 'SQL command to remove an index; requires the index name: drop index <index-name>.'
    },
    {
      term: 'Bitmap (in B+-tree leaf)',
      definition: 'A 1-bit-per-record representation used instead of a record-identifier list for very frequent values; with 64-bit IDs it is smaller when more than 1 in 64 records have the value.'
    }
  ],
  frameworks: [
    {
      title: 'Five factors for evaluating an indexing technique',
      items: [
        { label: 'Access types', detail: 'specific value / range of values' },
        { label: 'Access time', detail: 'time to find an item or set of items' },
        { label: 'Insertion time', detail: 'find place + update index' },
        { label: 'Deletion time', detail: 'find item + update index' },
        { label: 'Space overhead', detail: 'extra space of the index' }
      ],
      mnemonic: 'A-A-I-D-S: "All Answers In Database Systems"'
    },
    {
      title: 'Index classification',
      items: [
        { label: 'Ordered vs hash', detail: 'sorted values vs buckets chosen by a hash function' },
        { label: 'Clustering (primary) vs nonclustering (secondary)', detail: 'search key matches file order or not' },
        { label: 'Dense vs sparse', detail: 'entry for every value vs only some values (sparse only if clustering)' },
        { label: 'Single-level vs multilevel', detail: 'one index vs sparse outer index(es) on top' }
      ]
    },
    {
      title: 'Sparse index lookup',
      items: [
        { label: '1. Find entry', detail: 'largest search-key value ≤ target' },
        { label: '2. Follow pointer', detail: 'to the first record (block) for that entry' },
        { label: '3. Scan sequentially', detail: 'until the desired record is found' }
      ]
    },
    {
      title: 'Dense vs sparse trade-off',
      items: [
        { label: 'Dense', detail: 'faster lookup, more space, more maintenance' },
        { label: 'Sparse', detail: 'less space, less maintenance on insert/delete, slower lookup' },
        { label: 'Compromise', detail: 'sparse index with one entry per block' }
      ]
    },
    {
      title: 'Index update rules (single-level)',
      items: [
        { label: 'Dense insert', detail: 'new value: add entry; existing: add pointer, or place record after others' },
        { label: 'Sparse insert', detail: 'new block: add its first value; new least value in block: update entry; else nothing' },
        { label: 'Dense delete', detail: 'only record: delete entry; else delete pointer or move entry to next record' },
        { label: 'Sparse delete', detail: 'no entry: nothing; only record: replace with next value (or delete if next already indexed); else repoint entry' }
      ]
    },
    {
      title: 'Key multilevel-index numbers (100 entries per 4 KB block)',
      items: [
        { label: '1,000,000 tuples', detail: 'dense index = 10,000 blocks; binary search = 14 reads = 140 ms' },
        { label: 'Outer index', detail: '10,000 entries = 100 blocks; 1 read if outer index in memory (14x faster)' },
        { label: '100,000,000 tuples', detail: 'inner 1,000,000 blocks (4 GB); outer 10,000 blocks (40 MB)' }
      ]
    }
  ],
  examTips: [
    'Primary index means clustering index (file sorted on that key), NOT necessarily an index on the primary key. Secondary = nonclustering.',
    'Sparse indices are possible only for clustering indices; secondary indices must always be dense.',
    'For sparse lookup always take the entry with the LARGEST value LESS THAN OR EQUAL to the target, then scan forward.',
    'Block-access problems: index blocks = entries / entries-per-block (round up); binary search = ⌈log2 b⌉; multilevel = one block per level on disk + 1 data block.',
    'Memorize the book numbers: 1,000,000 tuples, 100 entries/block, 10,000 index blocks, 14 reads, 140 ms, outer index 100 blocks, 14 times more searches.',
    'Know the sparse deletion subtlety: replace the entry with the next value, but delete it if the next value already has an entry.',
    'Bitmap vs list in a B+-tree leaf with 64-bit IDs: the break-even point is 1 record in 64.',
    'create unique index declares a candidate key and fails if duplicates already exist; indices are not part of the SQL standard.'
  ],
  quiz: [
    {
      id: 't08-indexing-q1',
      type: 'mcq',
      question: 'A relation has 1,000,000 tuples. A dense index is built on it and 100 index entries fit in one 4 KB block. How many blocks does the index occupy?',
      options: ['1,000', '10,000', '100,000', '100'],
      answer: 1,
      explanation: '1,000,000 entries / 100 entries per block = 10,000 blocks (the book\'s example).',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-q2',
      type: 'mcq',
      question: 'Binary search is used on a 10,000-block index. What is the maximum number of index blocks read?',
      options: ['10', '13', '14', '100'],
      answer: 2,
      explanation: '⌈log2 10,000⌉ = 14, since 2^13 = 8,192 < 10,000 ≤ 16,384 = 2^14.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-q3',
      type: 'mcq',
      question: 'With 14 block reads per index search and 10 ms per block read, roughly how many index searches can be done per second?',
      options: ['7', '14', '70', '140'],
      answer: 0,
      explanation: '14 × 10 ms = 140 ms per search; 1000 / 140 ≈ 7 searches per second.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-q4',
      type: 'mcq',
      question: 'An inner index occupies 10,000 blocks and 100 entries fit per block. A sparse outer index has one entry per inner-index block. How many blocks does the outer index need?',
      options: ['10', '1,000', '10,000', '100'],
      answer: 3,
      explanation: '10,000 entries (one per inner block) / 100 per block = 100 blocks.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-q5',
      type: 'mcq',
      question: 'With a two-level index whose outer index is kept in main memory, how many index blocks must be read from disk for one search?',
      options: ['1', '2', '14', '0'],
      answer: 0,
      explanation: 'The outer index is searched in memory; its pointer leads to exactly one inner-index block, which is read from disk. That is 1 index block instead of 14 with binary search.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-q6',
      type: 'mcq',
      question: 'For a 100,000,000-tuple relation (100 entries per 4 KB block), how large is the outer index of a two-level index?',
      options: ['100 blocks, 400 KB', '1,000,000 blocks, 4 GB', '10,000 blocks, 40 MB', '1,000 blocks, 4 MB'],
      answer: 2,
      explanation: 'Inner index = 100,000,000/100 = 1,000,000 blocks (4 GB); outer = 1,000,000/100 = 10,000 blocks = 40 MB, possibly too big for memory, so a third level may be added.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-q7',
      type: 'mcq',
      question: 'A sparse index on the instructor file (sorted by ID) has entries 10101, 32343 and 76766. To find ID 58583, which entry is followed?',
      options: ['10101', '32343', '76766', 'No entry; the whole file is scanned'],
      answer: 1,
      explanation: 'Take the largest index value ≤ 58583, which is 32343, then scan forward: 32343, 33456, 45565, 58583.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-q8',
      type: 'mcq',
      question: 'Which statement about a clustering (primary) index is correct?',
      options: [
        'It must be built on the primary key of the relation',
        'Its search key also defines the sequential order of the file',
        'It must always be dense',
        'A file can have several clustering indices on different keys'
      ],
      answer: 1,
      explanation: 'A clustering index\'s search key matches the file\'s sort order. It can be on any search key (often, but not necessarily, the primary key), may be sparse, and a file is normally sorted on only one key.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-q9',
      type: 'mcq',
      question: 'Why must a secondary index be dense?',
      options: [
        'Because secondary indices are always on candidate keys',
        'Because sparse indices cannot be stored on disk',
        'Because records with intermediate key values may be anywhere in the file, so they cannot be found by a short sequential scan',
        'Because the SQL standard requires it'
      ],
      answer: 2,
      explanation: 'The file is sorted on a different key, so missing values could only be found by searching the entire file.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-q10',
      type: 'mcq',
      question: 'A secondary index on the noncandidate key salary (Figure 11.6) is implemented by:',
      options: [
        'Pointing each entry to the first record with that salary',
        'Pointing each entry to a bucket of pointers to all records with that salary',
        'Storing only every 100th salary value',
        'Sorting the file on salary as well as on ID'
      ],
      answer: 1,
      explanation: 'An extra level of indirection: each index entry points to a bucket containing pointers to all matching records, because those records are scattered.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-q11',
      type: 'mcq',
      question: 'A sparse index (one entry per block) currently has an entry for 32343, and 32343 is the only record with that value. Record 32343 is deleted and the next value 33456 has no index entry. What happens?',
      options: [
        'The index entry 32343 is deleted',
        'Nothing changes in the index',
        'The entry 32343 is replaced by an entry for 33456',
        'A new index block is created'
      ],
      answer: 2,
      explanation: 'Rule 2a for sparse deletion: replace the entry with one for the next search-key value; only if the next value already has an entry is the entry deleted instead.',
      difficulty: 'hard'
    },
    {
      id: 't08-indexing-q12',
      type: 'mcq',
      question: 'A record is inserted into a file with a sparse index (one entry per block). No new block is created, and the new record does not have the least search-key value in its block. What happens to the index?',
      options: ['A new entry is added', 'The block\'s entry is updated', 'No change', 'The index is rebuilt'],
      answer: 2,
      explanation: 'The sparse index changes only if a new block is created (add its first value) or the new record becomes the least value in its block (update the entry).',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-q13',
      type: 'mcq',
      question: 'A file has 5,000 data blocks. A sparse index has one entry per data block, with 100 entries per index block, and binary search is used on it. How many block accesses are needed to fetch one record (index + data)?',
      options: ['6', '7', '8', '51'],
      answer: 1,
      explanation: 'Index = 5,000/100 = 50 blocks; ⌈log2 50⌉ = 6 (2^5 = 32 < 50 ≤ 64); plus 1 data block = 7.',
      difficulty: 'hard'
    },
    {
      id: 't08-indexing-q14',
      type: 'mcq',
      question: 'A file has 50,000 records. A dense index stores 100 entries per block and binary search is used. How many block accesses to fetch one record by key (index + data)?',
      options: ['10', '9', '17', '501'],
      answer: 0,
      explanation: 'Index = 50,000/100 = 500 blocks; ⌈log2 500⌉ = 9 (256 < 500 ≤ 512); plus 1 data block = 10.',
      difficulty: 'hard'
    },
    {
      id: 't08-indexing-q15',
      type: 'mcq',
      question: 'With 64-bit record identifiers, a value occurs in 1/16 of the N records of a relation. How many bits does the record-list representation need, compared with a bitmap?',
      options: ['N bits vs 4N bits', '4N bits vs N bits', '16N bits vs N bits', 'N/16 bits vs N bits'],
      answer: 1,
      explanation: 'List: 64 × N/16 = 4N bits. Bitmap: 1 bit per record = N bits. So the bitmap is preferable.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-q16',
      type: 'mcq',
      question: 'Which composite key value comes FIRST in lexicographic order?',
      options: ['(CS-101, Spring, 2009)', '(CS-190, Fall, 2009)', '(CS-101, Fall, 2010)', '(CS-347, Fall, 2009)'],
      answer: 2,
      explanation: 'Compare course_id first: CS-101 is smallest. Between the two CS-101 values, "Fall" < "Spring", so (CS-101, Fall, 2010) is first; the year is not needed.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-q17',
      type: 'mcq',
      question: 'What is the main disadvantage of the index-sequential file organization?',
      options: [
        'It does not support range queries',
        'It cannot have a sparse index',
        'Performance degrades as the file grows, for both lookups and sequential scans',
        'It requires a hash function'
      ],
      answer: 2,
      explanation: 'As the file grows, records go out of order into overflow blocks; reorganization fixes it but is undesirable if frequent. B+-trees avoid this.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-q18',
      type: 'mcq',
      question: 'Which SQL statement declares dept_name to be a candidate key of instructor?',
      options: [
        'create index dept_index on instructor (dept_name);',
        'create clustered index dept_index on instructor (dept_name);',
        'drop index dept_index;',
        'create unique index dept_index on instructor (dept_name);'
      ],
      answer: 3,
      explanation: 'Adding unique declares the search key to be a candidate key; it fails if dept_name already has duplicates.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-q19',
      type: 'mcq',
      question: 'Why do most databases automatically create an index on a declared primary key?',
      options: [
        'To make the file clustered on the primary key',
        'To check efficiently on each insert that the primary-key constraint is not violated',
        'Because the SQL standard requires it',
        'To support hashing'
      ],
      answer: 1,
      explanation: 'Without the index, every insert would require reading the entire relation to ensure there is no duplicate key.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-q20',
      type: 'mcq',
      question: 'A dense index of 1,000,000 blocks has 100 entries per block. Sparse outer levels are added until the top level fits in a single block. How many index levels are there in total (counting the original index)?',
      options: ['2', '3', '4', '6'],
      answer: 2,
      explanation: 'Level 1: 1,000,000 blocks; level 2: 1,000,000/100 = 10,000 blocks; level 3: 10,000/100 = 100 blocks; level 4: 100/100 = 1 block. Including the original index that is 4 levels.',
      difficulty: 'hard'
    },
    {
      id: 't08-indexing-q21',
      type: 'mcq',
      question: 'Which is the best compromise between access time and space overhead for a clustering index, according to the book?',
      options: [
        'A dense index with a pointer to every record',
        'A sparse index with one entry per block',
        'A sparse index with one entry per 100 blocks',
        'No index; binary search on the file'
      ],
      answer: 1,
      explanation: 'The dominant cost is reading a block; once in memory scanning it is negligible. One entry per block locates the right block while keeping the index small.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-t1',
      type: 'tf',
      question: 'A sparse index can be used only if the relation is stored sorted on the search key of the index.',
      answer: true,
      explanation: 'Sparse indices are possible only for clustering indices, because intermediate values are found by scanning the sorted file.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-t2',
      type: 'tf',
      question: 'A primary index must always be built on the primary key of the relation.',
      answer: false,
      explanation: 'Primary index is another name for clustering index; it can be built on any search key that defines the file order.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-t3',
      type: 'tf',
      question: 'Sparse indices require less space and impose less maintenance overhead for insertions and deletions than dense indices.',
      answer: true,
      explanation: 'That is their advantage; dense indices are generally faster for locating records.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-t4',
      type: 'tf',
      question: 'In a dense nonclustering index on a nonunique key, it is enough for each entry to point to the first record with that value.',
      answer: false,
      explanation: 'The other records with the same value may be anywhere in the file, so the entry must store pointers to all of them (e.g. via a bucket).',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-t5',
      type: 'tf',
      question: 'If overflow blocks have been used in an index file, binary search on the index is not possible and a sequential search of b blocks is typically used.',
      answer: true,
      explanation: 'The book notes this makes searching a large index even more costly.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-t6',
      type: 'tf',
      question: 'The outer index of a two-level index can be sparse because the entries of the inner index are always in sorted order.',
      answer: true,
      explanation: 'The inner index is just a sorted sequential file, so a sparse index on it works.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-t7',
      type: 'tf',
      question: 'A record update that changes an indexed attribute is handled as a deletion of the old record followed by an insertion of the new record.',
      answer: true,
      explanation: 'This is why only insertion and deletion algorithms are needed for indices.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-t8',
      type: 'tf',
      question: 'When a record is deleted and the sparse index has no entry for its search-key value, the index must still be updated.',
      answer: false,
      explanation: 'Rule 1 of sparse deletion: if the index has no entry with the deleted record\'s value, nothing needs to be done.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-t9',
      type: 'tf',
      question: 'Scanning a file sequentially in secondary-key order is efficient because the secondary index is sorted.',
      answer: false,
      explanation: 'The records are physically in clustering-key order, so reading each record in secondary-key order is likely to need a new disk block, which is very slow.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-t10',
      type: 'tf',
      question: 'Secondary indices improve query performance but impose significant overhead on database modifications.',
      answer: true,
      explanation: 'Every index must be updated on every modification; designers choose secondary indices based on the relative frequency of queries and modifications.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-t11',
      type: 'tf',
      question: 'The SQL standard defines the create index command.',
      answer: false,
      explanation: 'The create index syntax is widely supported but not part of the standard, which covers only the logical schema.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-t12',
      type: 'tf',
      question: 'With 64-bit record identifiers, if fewer than 1 in 64 records have a particular value, the list representation uses fewer bits than a bitmap.',
      answer: true,
      explanation: 'List = 64 × (fraction × N) bits, which is less than N bits exactly when the fraction is below 1/64.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-t13',
      type: 'tf',
      question: 'Indices are required for the correctness of query results.',
      answer: false,
      explanation: 'Indices are redundant data structures; they matter only for efficiency (and efficient constraint enforcement).',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-t14',
      type: 'tf',
      question: 'In a dense clustering index on dept_name, to find all History instructors we follow the pointer to the first History record and then read following records until the department changes.',
      answer: true,
      explanation: 'The file is sorted on dept_name, so all History records are consecutive (Figure 11.4).',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-t15',
      type: 'tf',
      question: 'The composite key (a1, a2) is less than (b1, b2) if a2 < b2, regardless of a1 and b1.',
      answer: false,
      explanation: 'Lexicographic order: (a1, a2) < (b1, b2) iff a1 < b1, or a1 = b1 and a2 < b2. The second attribute matters only when the first ones are equal.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-t16',
      type: 'tf',
      question: 'For multilevel indices, a change to the lowest-level index is propagated to the second level using the same insertion/deletion rules, because to the second level the lowest level is just a file of records.',
      answer: true,
      explanation: 'The same technique applies to further levels.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-f1',
      type: 'fill',
      question: 'An attribute or set of attributes used to look up records in a file is called a ____.',
      answer: ['search key', 'search-key'],
      explanation: 'This meaning of "key" differs from primary key, candidate key and superkey.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-f2',
      type: 'fill',
      question: 'An index whose search key specifies an order different from the sequential order of the file is called a nonclustering index or a ____ index.',
      answer: ['secondary'],
      explanation: 'Nonclustering = secondary; clustering = primary.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-f3',
      type: 'fill',
      question: 'A file ordered sequentially on a search key, together with a clustering index on that key, is called an ____ file.',
      answer: ['index-sequential', 'index sequential'],
      explanation: 'One of the oldest index schemes, for sequential processing plus random access.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-f4',
      type: 'fill',
      question: 'An index in which an index entry appears for every search-key value in the file is a ____ index.',
      answer: ['dense'],
      explanation: 'A sparse index has entries for only some values.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-f5',
      type: 'fill',
      question: 'To locate a record with a sparse index, we find the index entry with the ____ search-key value that is less than or equal to the value we are looking for.',
      answer: ['largest', 'greatest', 'biggest', 'highest'],
      explanation: 'Then start at the record it points to and scan sequentially.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-f6',
      type: 'fill',
      question: 'If an index occupies b blocks, binary search on it reads as many as ____ blocks.',
      answer: ['⌈log2(b)⌉', 'log2(b)', 'log2 b', 'log2b', 'log b', 'ceil(log2(b))'],
      explanation: 'Rounded up: e.g. 14 reads for a 10,000-block index.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-f7',
      type: 'fill',
      question: 'In a two-level index, the sparse index built on top of the original index is called the ____ index.',
      answer: ['outer'],
      explanation: 'The original index becomes the inner index.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-f8',
      type: 'fill',
      question: 'A search key that contains more than one attribute is called a ____ search key.',
      answer: ['composite'],
      explanation: 'Values are compared in lexicographic order.',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-f9',
      type: 'fill',
      question: 'In a secondary index on a noncandidate key, each index entry can point to a ____ that contains pointers to all matching records.',
      answer: ['bucket'],
      explanation: 'This extra level of indirection is shown in Figure 11.6 for salary.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-f10',
      type: 'fill',
      question: 'With 64-bit record identifiers, a bitmap is preferable to a list in a B+-tree leaf when more than 1 in ____ records have the value.',
      answer: ['64', 'sixty-four'],
      explanation: 'A bitmap needs N bits; a list needs 64 bits per matching record.',
      difficulty: 'medium'
    },
    {
      id: 't08-indexing-f11',
      type: 'fill',
      question: 'The SQL command used to remove an index, which requires the index name, is ____.',
      answer: ['drop index', 'DROP INDEX'],
      explanation: 'Syntax: drop index <index-name>;',
      difficulty: 'easy'
    },
    {
      id: 't08-indexing-f12',
      type: 'fill',
      question: 'A dense index on 1,000,000 tuples with 100 entries per block occupies 10,000 blocks; with a sparse outer index kept in memory, a search reads ____ index block(s) from disk.',
      answer: ['1', 'one'],
      explanation: 'Only one inner-index block is read, compared with 14 for binary search: 14 times as many searches per second.',
      difficulty: 'medium'
    }
  ]
} satisfies Topic
