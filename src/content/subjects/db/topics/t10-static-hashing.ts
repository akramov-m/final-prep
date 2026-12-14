import type { Topic } from '@/types/content'

export default {
  id: 't10-static-hashing',
  order: 10,
  title: 'Static Hashing',
  slideFile: '10_Static_Hashing.pdf',
  summary:
    'Hashing lets the system find a record by **computing** the address of its bucket from the search key, h(K), instead of walking an index or doing binary search. A good hash function is **uniform** and **random**; even so, buckets can overflow because of **insufficient buckets** or **skew**, so we allocate (nr / fr) × (1 + d) buckets and handle the rest with **overflow chaining** (closed hashing). Static hashing fixes the set of buckets B in advance, which is its main deficiency when the file grows or shrinks.',
  minutes: 50,
  objectives: [
    'Define bucket, hash function h: K → B, hash file organization and hash index.',
    'Describe insertion, lookup and deletion in a static hash file, including why every record in a bucket must be checked on lookup.',
    'Explain the two desirable properties of a hash function (uniform, random) and judge example hash functions against them.',
    'Compute the bucket of a key with simple hash functions (sum of characters or digits modulo the number of buckets, the 31-multiplier string hash).',
    'Name the causes of bucket overflow (insufficient buckets, skew and its two reasons) and compute the number of buckets with the fudge factor: nB = (nr / fr) × (1 + d).',
    'Explain overflow chaining (closed hashing) vs open hashing (linear probing) and why closed hashing is preferred in databases.',
    'Explain hash indices and why static hashing performs poorly when the database grows or shrinks.'
  ],
  sections: [
    {
      heading: 'Why hashing? Buckets and the hash function',
      body:
        'With a sequential file organization we must access an **index structure** or use **binary search** to locate data, which costs extra I/O. **Hashing** avoids the index: the address of the disk block holding a record is obtained **directly by computing a function** on the record\'s search key. Hashing can also be used to build indices.\n\nA **bucket** is a unit of storage that can store one or more records. It is **typically a disk block**, but could be smaller or larger. Let **K** be the set of all search-key values and **B** the set of all bucket addresses. A **hash function h** is a function **from K to B**.',
      points: [
        '**Insert** a record with key Ki: compute h(Ki), which gives the bucket address; store the record there (assuming there is space).',
        '**Lookup** Ki: compute h(Ki), then search that bucket. Two different keys can collide: if h(K5) = h(K7), bucket h(K5) holds records of **both** K5 and K7, so we must **check the search-key value of every record** in the bucket.',
        '**Delete** Ki: compute h(Ki), search that bucket for the record and delete it from the bucket.'
      ],
      callouts: [
        {
          tone: 'info',
          title: 'Two uses of hashing',
          text: '**Hash file organization**: the address of the disk block containing the record is obtained directly by computing a function on the search key. **Hash index organization**: the search keys, with their associated pointers, are organized into a hash file structure.'
        }
      ],
      uz: "Hashlashda yozuv qayerda turganini indeks orqali qidirmaymiz, balki kalitdan h(K) funksiyasi bilan bucket (savat, odatda bitta disk bloki) manzilini hisoblaymiz. Bir bucketga turli kalitlar tushishi mumkin, shuning uchun qidirishda bucketdagi har bir yozuvning kalitini tekshiramiz."
    },
    {
      heading: 'Hash functions: uniform and random',
      body:
        'The **worst** hash function maps all search-key values to the **same bucket**: every lookup must examine every record. The **ideal** hash function distributes stored keys **uniformly across all buckets**, so every bucket has the same number of records.\n\nWe do not know at design time exactly which key values will be stored, so we want a distribution with two qualities:\n\n**Uniform**: the hash function assigns each bucket the **same number of search-key values from the set of all possible** search-key values.\n\n**Random**: in the average case each bucket gets nearly the same number of values **regardless of the actual distribution** of key values. The hash value must **not be correlated** to any externally visible ordering of the keys (alphabetic order, length of the key); the function should appear random.',
      callouts: [
        {
          tone: 'example',
          title: 'Bad example 1: first letter of dept name (26 buckets)',
          text: 'Names beginning with the ith letter go to the ith bucket. Simple, but **not uniform**: many more names begin with B or R than with Q or X.'
        },
        {
          tone: 'example',
          title: 'Bad example 2: salary ranges (10 buckets)',
          text: 'Salaries from $30,000 to $130,000 are divided into 10 ranges ($30,000 to $40,000, $40,001 to $50,000, ...). This is **uniform** (each bucket gets the same number of possible salary values) but **not random**: salaries between $60,001 and $70,000 are far more common than between $30,001 and $40,000, so some buckets receive many more records.'
        },
        {
          tone: 'warning',
          text: 'Randomness spreads records evenly only as long as **each search key occurs in a small fraction of the records**. If one key value occurs in a large fraction of the records, its bucket will be bigger than the others **regardless of the hash function**.'
        }
      ],
      uz: "Yaxshi hash funksiya ikki xususiyatga ega: bir tekis (uniform) — har bir bucketga mumkin bo'lgan kalitlar soni teng tushadi; tasodifiy (random) — kalitlarning tartibi (alifbo, uzunlik) bilan bog'liq emas. Masalan, maosh oraliqlari bo'yicha hashlash bir tekis, lekin tasodifiy emas."
    },
    {
      heading: 'Practical hash functions (with worked computations)',
      body:
        'Typical hash functions compute on the **internal binary representation** of the characters of the key. A simple one: **add up the codes of the characters, then take the sum modulo the number of buckets**.\n\nFigure 11.23 applies this to the instructor file with **8 buckets**, key **dept name**, and the ith letter of the alphabet represented by the integer i (a = 1, ..., z = 26; spaces and dots ignored).\n\n**Worked computation: h(Music)**\nM + u + s + i + c = 13 + 21 + 19 + 9 + 3 = 65\n65 mod 8 = 1 → bucket 1\n\n**h(Physics)** = 16 + 8 + 25 + 19 + 9 + 3 + 19 = 99; 99 mod 8 = 3 → bucket 3\n**h(Elec. Eng.)** = 5 + 12 + 5 + 3 + 5 + 14 + 7 = 51; 51 mod 8 = 3 → bucket 3 (collides with Physics)\n**h(History)** = 8 + 9 + 19 + 20 + 15 + 18 + 25 = 114; 114 mod 8 = 2\n**h(Finance)** = 6 + 9 + 14 + 1 + 14 + 3 + 5 = 52; 52 mod 8 = 4\n**h(Biology)** = 2 + 9 + 15 + 12 + 15 + 7 + 25 = 85; 85 mod 8 = 5\n**h(Comp. Sci.)** = 3 + 15 + 13 + 16 + 19 + 3 + 9 = 78; 78 mod 8 = 6\n\nResulting buckets: 0 empty; 1 Mozart (Music); 2 El Said, Califieri (History); 3 Einstein, Gold (Physics) and Kim (Elec. Eng.); 4 Wu, Singh (Finance); 5 Crick (Biology); 6 Srinivasan, Katz, Brandt (Comp. Sci.); 7 empty.',
      callouts: [
        {
          tone: 'info',
          title: 'A better string hash: the 31-multiplier',
          text: 'For a string s of length n: h(s) = s[0]·31^(n-1) + s[1]·31^(n-2) + ... + s[n-1]. Implementation: start with 0; for each character from first to last, **multiply the hash by 31 and add the character** (as an integer). It is computed with fixed-size integers, so it is automatically taken modulo (largest integer + 1). Finally take the result **modulo the number of buckets**.'
        },
        {
          tone: 'example',
          title: 'Worked: 31-hash of "ab" with 8 buckets (ASCII a = 97, b = 98)',
          text: 'Start 0.\nAfter a: 0 × 31 + 97 = 97\nAfter b: 97 × 31 + 98 = 3007 + 98 = 3105\n3105 mod 8 = 1 (3104 = 388 × 8) → bucket 1'
        },
        {
          tone: 'tip',
          text: 'A **bad** hash function can make lookup take time **proportional to the number of search keys** in the file. A well-designed one gives an **average-case lookup time that is a small constant**, independent of the number of keys.'
        }
      ],
      uz: "Oddiy hash funksiya: kalitdagi harflar kodlarini qo'shib, yig'indini bucketlar soniga bo'lgandagi qoldiqni olamiz (mod). Masalan, Music: 13+21+19+9+3=65, 65 mod 8 = 1, demak 1-bucket. Satrlar uchun yaxshiroq usul — har qadamda 31 ga ko'paytirib, keyingi belgini qo'shish."
    },
    {
      heading: 'Bucket overflow: insufficient buckets and skew',
      body:
        'If the bucket a record maps to has no space, a **bucket overflow** occurs. Reasons:\n\n**1. Insufficient buckets.** The number of buckets nB must be chosen so that **nB > nr / fr**, where **nr** is the total number of records to be stored and **fr** is the number of records that fit in one bucket. This assumes nr is known when the hash function is chosen.\n\n**2. Skew.** Some buckets are assigned more records than others, so a bucket can overflow while others still have space (**bucket skew**). Skew has two causes: (a) **multiple records may have the same search key**; (b) the chosen hash function gives a **nonuniform distribution** of search keys.\n\nTo reduce the probability of overflow, the number of buckets is chosen as\n**nB = (nr / fr) × (1 + d)**\nwhere **d is a fudge factor, typically around 0.2**. Some space is wasted (about 20 percent of bucket space is empty), but the probability of overflow is reduced.',
      callouts: [
        {
          tone: 'example',
          title: 'Worked: number of buckets with a fudge factor',
          text: 'nr = 10,000 records, fr = 20 records per bucket, d = 0.2\nStep 1: nr / fr = 10,000 / 20 = 500 (the bare minimum)\nStep 2: × (1 + d) = 500 × 1.2 = 600\nAnswer: nB = 600 buckets'
        },
        {
          tone: 'example',
          title: 'Worked: another one',
          text: 'nr = 24,000, fr = 40, d = 0.25\nnr / fr = 600\n600 × 1.25 = 750 buckets'
        },
        {
          tone: 'warning',
          text: 'Even with extra buckets, overflow **can still occur** (skew, duplicates). The fudge factor reduces the probability; it does not eliminate overflow.'
        }
      ],
      uz: "Bucket to'lib qolsa — overflow (to'lib ketish). Sabablari: bucketlar yetarli emas yoki skew (ba'zi bucketlarga ko'p yozuv tushadi: bir xil kalitli yozuvlar ko'p yoki hash funksiya notekis). Bucketlar soni: nB = (nr / fr) × (1 + d), bunda d ≈ 0.2 zaxira koeffitsienti."
    },
    {
      heading: 'Overflow chaining (closed hashing) vs open hashing',
      body:
        'Overflow is handled with **overflow buckets**. If record must go into bucket b and b is full, the system provides an **overflow bucket for b** and inserts the record there; if that is also full, another overflow bucket, and so on. All overflow buckets of a given bucket are **chained together in a linked list** (Figure 11.24). This is **overflow chaining**.\n\nLookup changes slightly: hash the key to bucket b, examine **all records in b** and, if b has overflow buckets, **all records in all its overflow buckets** too.\n\nThis structure is called **closed hashing**. In the alternative, **open hashing**, the set of buckets is fixed and there are **no overflow chains**: if a bucket is full, the record is inserted into **some other bucket in the initial set B**. One policy is **linear probing**: use the **next bucket in cyclic order** that has space. Other policies compute further hash functions.',
      callouts: [
        {
          tone: 'example',
          title: 'Worked: linear probing',
          text: 'Buckets 0 to 7, each holding one record. Buckets 6 and 7 are full. A new key hashes to 6.\nTry 6: full\nTry 7: full\nTry 0 (wrap around, cyclic order): free → insert into bucket 0'
        },
        {
          tone: 'tip',
          title: 'Why databases prefer closed hashing',
          text: 'Open hashing is used for compiler and assembler **symbol tables**, which mostly need only lookup and insertion. In open hashing **deletion is troublesome**, and a database must handle deletion as well as insertion. So open hashing is of only minor importance in database implementation.'
        }
      ],
      uz: "Yopiq hashlash (closed hashing): to'lgan bucketga qo'shimcha overflow bucketlar bog'langan ro'yxat sifatida ulanadi (overflow chaining). Ochiq hashlash (open hashing): zanjir yo'q, yozuv boshqa bo'sh bucketga qo'yiladi, masalan keyingi bo'sh bucket (linear probing). Bazalarda yopiq hashlash afzal, chunki ochiqda o'chirish qiyin."
    },
    {
      heading: 'Hash indices',
      body:
        'Hashing can build **index structures** too. A **hash index** organizes the **search keys with their associated pointers** into a hash file structure: apply a hash function to the key to find a bucket, and store the key and its pointers in that bucket (or its overflow buckets).\n\nFigure 11.25 shows a **secondary hash index** on the instructor file for search key **ID**. The hash function is the **sum of the digits of the ID modulo 8**; there are **8 buckets, each of size 2** (realistic indices have far larger buckets). One bucket has three keys mapped to it, so it has an **overflow bucket**. ID is a primary key, so each key has only **one** pointer; in general a key can have several.\n\n**Worked: which bucket?**\nID 76766: 7 + 6 + 7 + 6 + 6 = 32; 32 mod 8 = 0 → bucket 0\nID 10101: 1 + 0 + 1 + 0 + 1 = 3 → bucket 3\nID 83821: 8 + 3 + 8 + 2 + 1 = 22; 22 mod 8 = 6 → bucket 6\nID 12121: 1 + 2 + 1 + 2 + 1 = 7 → bucket 7\nID 22222: 10; 10 mod 8 = 2 → bucket 2',
      callouts: [
        {
          tone: 'info',
          text: 'Strictly speaking, hash indices are only **secondary** index structures. A hash index is **never needed as a clustering index**: if the file itself is organized by hashing, no separate hash index is needed. Because a hash file gives the same direct access, we **pretend** a hash-organized file has a clustering hash index on it. "Hash index" is used for both hash file structures and secondary hash indices.'
        }
      ],
      uz: "Hash indeks — kalit va uning ko'rsatkichlarini (pointer) hash fayl ichida saqlash. Kitob misolida ID raqamlari yig'indisi mod 8 olinadi, 8 ta bucket, har biri 2 ta joyli. Hash indeks aslida faqat ikkilamchi (secondary) indeks bo'ladi."
    },
    {
      heading: 'Deficiencies of static hashing',
      body:
        'The important drawback: the hash function must be chosen **when the system is implemented** and **cannot easily be changed** if the indexed file grows or shrinks. Since h maps keys to a **fixed set B** of bucket addresses:\n\n- If B is made **large** to handle future growth, **space is wasted** now.\n- If B is **too small**, buckets hold records of many different key values, **bucket overflows occur**, and as the file grows **performance suffers** (longer overflow chains).\n\nThis motivates **dynamic hashing** (Section 11.7, next topic), where the number of buckets and the hash function change dynamically.',
      callouts: [
        {
          tone: 'tip',
          text: 'Exam phrasing: "What is the main problem of static hashing?" → the set of bucket addresses B is fixed, so the structure cannot adapt to database growth or shrinkage (wasted space or overflows).'
        }
      ],
      uz: "Statik hashlashning asosiy kamchiligi: bucketlar to'plami B oldindan belgilanadi. B katta bo'lsa joy isrof bo'ladi, kichik bo'lsa fayl o'sgan sari overflow zanjirlari uzayib, ishlash sekinlashadi."
    },
    {
      heading: 'Covering indices (end of Section 11.5 on the first slide page)',
      body:
        'The first page of the slide file also finishes Section 11.5. **Covering indices** store the values of **some extra attributes** (other than the search key) along with the record pointers. This helps secondary indices: some queries can be answered **using just the index**, without fetching the records.\n\nExample: a nonclustering index on instructor ID that also stores **salary** can answer queries needing only the salary without accessing the instructor record. An index on the search key (ID, salary) would do the same, but a covering index keeps the **search key smaller**, giving a larger fanout in nonleaf nodes and possibly a lower index height.',
      uz: "Qoplovchi indeks (covering index) — indeksda kalitdan tashqari boshqa atribut qiymatlari ham saqlanadi, shuning uchun ba'zi so'rovlarga yozuvning o'ziga murojaat qilmasdan javob berish mumkin."
    }
  ],
  keyTerms: [
    {
      term: 'Bucket',
      definition: 'A unit of storage that can store one or more records; typically a disk block, but may be smaller or larger.'
    },
    {
      term: 'Hash function',
      definition: 'A function h from the set K of all search-key values to the set B of all bucket addresses.',
      example: 'h(dept name) = (sum of letter positions) mod 8; h(Music) = 65 mod 8 = 1'
    },
    {
      term: 'Hash file organization',
      definition: 'File organization where the address of the disk block containing a record is obtained directly by computing a function on the record\'s search key.'
    },
    {
      term: 'Hash index',
      definition: 'An index that organizes the search keys, with their associated pointers, into a hash file structure. Strictly a secondary index structure.',
      example: 'Secondary hash index on instructor ID: sum of digits mod 8, 8 buckets of size 2'
    },
    {
      term: 'Uniform distribution',
      definition: 'Property of a hash function: each bucket is assigned the same number of search-key values from the set of all possible search-key values.'
    },
    {
      term: 'Random distribution',
      definition: 'Property of a hash function: in the average case each bucket gets nearly the same number of values regardless of the actual distribution of keys; the hash value is not correlated with any visible ordering of keys.'
    },
    {
      term: 'Bucket overflow',
      definition: 'The situation where the bucket to which a record is mapped does not have enough space to store it.'
    },
    {
      term: 'Insufficient buckets',
      definition: 'Overflow cause: too few buckets; nB must satisfy nB > nr / fr (nr = number of records, fr = records per bucket).'
    },
    {
      term: 'Bucket skew',
      definition: 'Some buckets are assigned more records than others, so a bucket may overflow while others still have space. Caused by multiple records with the same search key or by a nonuniform hash function.'
    },
    {
      term: 'Fudge factor',
      definition: 'The extra fraction d of buckets allocated to reduce overflow probability: nB = (nr / fr) × (1 + d); typically d ≈ 0.2.',
      example: 'nr = 10,000, fr = 20, d = 0.2 → 500 × 1.2 = 600 buckets'
    },
    {
      term: 'Overflow bucket',
      definition: 'An extra bucket provided for a full bucket b, into which records hashing to b are inserted.'
    },
    {
      term: 'Overflow chaining',
      definition: 'Overflow handling in which all the overflow buckets of a given bucket are chained together in a linked list.'
    },
    {
      term: 'Closed hashing',
      definition: 'The hash structure with overflow chains: each key goes to bucket h(K) or that bucket\'s overflow chain. Preferred for database systems.'
    },
    {
      term: 'Open hashing',
      definition: 'Hashing with a fixed set of buckets and no overflow chains; if a bucket is full the record goes into some other bucket of the initial set B. Deletion is troublesome.'
    },
    {
      term: 'Linear probing',
      definition: 'An open-hashing policy: insert into the next bucket in cyclic order that has space.',
      example: 'Key hashes to 6; 6 and 7 full → bucket 0'
    },
    {
      term: 'Covering index',
      definition: 'An index that stores values of some attributes besides the search key along with the record pointers, so some queries can be answered from the index alone.'
    }
  ],
  frameworks: [
    {
      title: 'Desirable properties of a hash function',
      description: 'What we want from the distribution of keys to buckets.',
      items: [
        { label: 'Uniform', detail: 'each bucket gets the same number of POSSIBLE key values' },
        { label: 'Random', detail: 'each bucket gets about the same number of ACTUAL values, no correlation with key ordering' }
      ],
      mnemonic: 'U-R: "You aRe" a good hash function only if Uniform AND Random (salary ranges = U but not R).'
    },
    {
      title: 'Causes of bucket overflow',
      items: [
        { label: '1. Insufficient buckets', detail: 'nB must exceed nr / fr' },
        { label: '2. Skew (a)', detail: 'multiple records with the same search key' },
        { label: '2. Skew (b)', detail: 'hash function gives a nonuniform distribution' }
      ],
      mnemonic: 'I-S: "Insufficient or Skewed"'
    },
    {
      title: 'Recipe: number of buckets',
      description: 'For bucket-count problems.',
      items: [
        { label: '1. Divide', detail: 'nr / fr = minimum buckets if perfectly packed' },
        { label: '2. Multiply', detail: 'by (1 + d), d = fudge factor (≈ 0.2)' },
        { label: '3. Round up', detail: 'to a whole number of buckets' }
      ]
    },
    {
      title: 'Operations in a static hash file',
      items: [
        { label: 'Insert', detail: 'compute h(K); put record in that bucket (or its overflow chain)' },
        { label: 'Lookup', detail: 'compute h(K); scan the bucket AND all its overflow buckets, checking each record\'s key' },
        { label: 'Delete', detail: 'compute h(K); find the record in that bucket and remove it' }
      ]
    },
    {
      title: 'Closed vs open hashing',
      items: [
        { label: 'Closed hashing', detail: 'overflow chains (linked lists of overflow buckets); good for databases' },
        { label: 'Open hashing', detail: 'fixed bucket set, no chains; linear probing or rehashing; used for compiler symbol tables; deletion troublesome' }
      ],
      mnemonic: 'Closed = Chains; Open = Other bucket.'
    }
  ],
  examTips: [
    'Bucket count problems: compute nr / fr first, then multiply by (1 + d). With d = 0.2 just multiply by 1.2. Show both steps.',
    'Know the two salary/first-letter examples: first letter of name = NOT uniform; salary ranges = uniform but NOT random.',
    'Skew has exactly two causes: duplicate search keys and a nonuniform hash function. "Insufficient buckets" is a separate cause of overflow, not a cause of skew.',
    'Be able to compute "sum of characters (or digits) mod n" quickly: e.g. Music → 65 mod 8 = 1; ID 83821 → 22 mod 8 = 6.',
    'Closed hashing = overflow chaining (counter-intuitive naming!). Open hashing = linear probing, no chains. Databases prefer closed hashing because deletion is hard in open hashing.',
    'Lookup with overflow chaining scans the home bucket AND every overflow bucket in its chain, checking each record\'s key (different keys can share a bucket).',
    'Hash indices are strictly secondary; a hash-organized file is treated as having a "clustering hash index".',
    'Main deficiency of static hashing: fixed set of bucket addresses B; large B wastes space, small B causes overflows as the file grows.'
  ],
  quiz: [
    {
      id: 't10-static-hashing-q1',
      type: 'mcq',
      question: 'In hashing, what is a bucket?',
      options: [
        'A pointer from an index entry to a record',
        'A unit of storage that can store one or more records, typically a disk block',
        'The set of all search-key values',
        'A linked list of records with the same search key'
      ],
      answer: 1,
      explanation: 'A bucket is a unit of storage holding one or more records; it is typically a disk block but can be smaller or larger.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-q2',
      type: 'mcq',
      question: 'A file will hold nr = 10,000 records and a bucket holds fr = 20 records. Using a fudge factor d = 0.2, how many buckets should be allocated?',
      options: ['500', '520', '600', '1,200'],
      answer: 2,
      explanation: 'nB = (nr / fr) × (1 + d) = (10,000 / 20) × 1.2 = 500 × 1.2 = 600.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-q3',
      type: 'mcq',
      question: 'Which two qualities should the distribution produced by a hash function have?',
      options: [
        'Uniform and random',
        'Ordered and dense',
        'Sparse and clustered',
        'Sequential and balanced'
      ],
      answer: 0,
      explanation: 'The book asks for a uniform distribution (equal number of possible key values per bucket) and a random one (no correlation with any visible ordering of keys).',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-q4',
      type: 'mcq',
      question: 'A hash function with 26 buckets maps department names beginning with the ith letter of the alphabet to the ith bucket. What is wrong with it?',
      options: [
        'It is too expensive to compute',
        'It needs overflow chains for every bucket',
        'It cannot handle deletion',
        'It is not uniform: more names begin with letters like B and R than Q and X'
      ],
      answer: 3,
      explanation: 'The function is simple, but it fails to provide a uniform distribution because letter frequencies at the start of names are very unequal.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-q5',
      type: 'mcq',
      question: 'Salaries range from $30,000 to $130,000 and are hashed into 10 equal ranges ($30,000 to $40,000, $40,001 to $50,000, ...). How does the book classify this hash function?',
      options: [
        'Random but not uniform',
        'Uniform but not random',
        'Both uniform and random',
        'Neither uniform nor random'
      ],
      answer: 1,
      explanation: 'Each bucket gets the same number of possible salary values (uniform), but actual salaries cluster (e.g. $60,001 to $70,000 is far more common), so the distribution of records is not random.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-q6',
      type: 'mcq',
      question: 'With 8 buckets, the hash function adds the alphabet positions of the letters (a = 1, ..., z = 26) and takes the sum mod 8. Into which bucket does "Music" go?',
      options: ['Bucket 0', 'Bucket 5', 'Bucket 7', 'Bucket 1'],
      answer: 3,
      explanation: 'M + u + s + i + c = 13 + 21 + 19 + 9 + 3 = 65, and 65 mod 8 = 1 (64 = 8 × 8). This matches Figure 11.23, where Mozart (Music) is in bucket 1.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-q7',
      type: 'mcq',
      question: 'A hash index uses h(ID) = (sum of the digits of ID) mod 8. In which bucket is ID 83821 placed?',
      options: ['Bucket 2', 'Bucket 4', 'Bucket 6', 'Bucket 7'],
      answer: 2,
      explanation: '8 + 3 + 8 + 2 + 1 = 22, and 22 mod 8 = 6.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-q8',
      type: 'mcq',
      question: 'With overflow chaining, what must a lookup on key K examine?',
      options: [
        'Only the first record of bucket h(K)',
        'Every bucket in the file',
        'Bucket h(K) and the next bucket in cyclic order',
        'All records in bucket h(K) and in all overflow buckets chained to it'
      ],
      answer: 3,
      explanation: 'The system hashes to bucket b, examines all records in b, and, if b has overflow buckets, all records in all of them too.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-q9',
      type: 'mcq',
      question: 'Linear probing is a policy of which kind of hashing?',
      options: ['Open hashing', 'Closed hashing', 'Extendable hashing', 'Overflow chaining'],
      answer: 0,
      explanation: 'In open hashing there are no overflow chains; if a bucket is full, the next bucket in cyclic order with space is used (linear probing).',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-q10',
      type: 'mcq',
      question: 'Why is closed hashing preferable to open hashing in database systems?',
      options: [
        'Closed hashing never overflows',
        'Open hashing needs a bucket address table',
        'Deletion under open hashing is troublesome, and databases must support deletion',
        'Open hashing cannot handle insertions'
      ],
      answer: 2,
      explanation: 'Compilers mostly do lookups and insertions on symbol tables, so open hashing suits them. Databases need deletion as well, and deletion under open hashing is troublesome.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-q11',
      type: 'mcq',
      question: 'Which of the following is NOT a cause of bucket skew?',
      options: [
        'Multiple records have the same search key',
        'Too many buckets were allocated',
        'The hash function distributes search keys nonuniformly',
        'Many instructors share the same dept name value used as the search key'
      ],
      answer: 1,
      explanation: 'Skew has two causes: duplicate search keys and a nonuniform hash function. Allocating many buckets wastes space; it does not cause skew.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-q12',
      type: 'mcq',
      question: 'nr = 24,000 records, fr = 40 records per bucket, fudge factor d = 0.25. How many buckets?',
      options: ['600', '720', '960', '750'],
      answer: 3,
      explanation: 'nr / fr = 24,000 / 40 = 600; 600 × (1 + 0.25) = 750.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-q13',
      type: 'mcq',
      question: 'Using the 31-multiplier string hash (start at 0; for each character, hash = hash × 31 + code), what is the bucket of "ab" when there are 8 buckets? (ASCII: a = 97, b = 98)',
      options: ['1', '3', '5', '0'],
      answer: 0,
      explanation: 'After a: 97. After b: 97 × 31 + 98 = 3007 + 98 = 3105. 3105 mod 8 = 1 because 388 × 8 = 3104.',
      difficulty: 'hard'
    },
    {
      id: 't10-static-hashing-q14',
      type: 'mcq',
      question: 'Strictly speaking, what kind of index structure is a hash index?',
      options: [
        'Only a clustering index',
        'A multilevel sparse index',
        'Only a secondary index',
        'A B+-tree index'
      ],
      answer: 2,
      explanation: 'Hash indices are only secondary index structures. A hash index is never needed as a clustering index, since a file organized by hashing needs no separate hash index.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-q15',
      type: 'mcq',
      question: 'A static hash file was designed for 1,000 records but grows to 10,000. What is the most likely effect?',
      options: [
        'The hash function automatically uses more bits',
        'Buckets overflow, overflow chains get long and lookups slow down',
        'Records are automatically moved to new buckets',
        'Nothing changes because a good hash function is uniform'
      ],
      answer: 1,
      explanation: 'The set of buckets B is fixed in static hashing. If B is too small, buckets contain many keys, overflows occur, and performance suffers as the file grows.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-q16',
      type: 'mcq',
      question: 'What average-case lookup time does a well-designed hash function give?',
      options: [
        'Proportional to the number of search keys',
        'Logarithmic in the number of records',
        'Proportional to the number of buckets',
        'A small constant, independent of the number of search keys'
      ],
      answer: 3,
      explanation: 'A bad hash function may make lookup proportional to the number of keys; a good one gives a small constant average-case lookup time.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-q17',
      type: 'mcq',
      question: 'Open hashing with linear probing: buckets 0 to 7, each holding one record. Buckets 6 and 7 are full and bucket 0 is free. A new key hashes to 6. Where is it inserted?',
      options: [
        'An overflow bucket chained to bucket 6',
        'Bucket 5',
        'Bucket 0',
        'The insertion fails'
      ],
      answer: 2,
      explanation: 'Linear probing tries the next bucket in cyclic order: 6 full, 7 full, then wrap to 0, which has space.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-q18',
      type: 'mcq',
      question: 'What is the benefit of a covering index?',
      options: [
        'Some queries can be answered from the index alone, without fetching the records',
        'It removes the need for a hash function',
        'It guarantees no bucket overflow',
        'It stores the whole relation sorted on every attribute'
      ],
      answer: 0,
      explanation: 'A covering index stores extra attribute values (e.g. salary) along with pointers, so queries needing only those attributes do not access the records.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-q19',
      type: 'mcq',
      question: 'In Figure 11.23 (8 buckets, letter sum mod 8 on dept name), Physics and Elec. Eng. are in the same bucket. Which bucket?',
      options: ['Bucket 2', 'Bucket 3', 'Bucket 4', 'Bucket 6'],
      answer: 1,
      explanation: 'Physics: 16+8+25+19+9+3+19 = 99, 99 mod 8 = 3. Elec. Eng.: 5+12+5+3+5+14+7 = 51, 51 mod 8 = 3. Both collide in bucket 3.',
      difficulty: 'hard'
    },
    {
      id: 't10-static-hashing-t1',
      type: 'tf',
      question: 'In a hash file organization, an index structure must be accessed to locate a record.',
      answer: false,
      explanation: 'Hashing avoids accessing an index structure: the bucket address is computed directly from the search key.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-t2',
      type: 'tf',
      question: 'If h(K5) = h(K7), a lookup on K5 must check the search-key value of every record in bucket h(K5).',
      answer: true,
      explanation: 'The bucket holds records of both K5 and K7, so each record\'s key must be checked to find the wanted ones.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-t3',
      type: 'tf',
      question: 'A uniform hash function always spreads the actual records evenly among the buckets.',
      answer: false,
      explanation: 'Uniform means equal numbers of possible key values per bucket. Actual records can still cluster (the salary-range example is uniform but not random).',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-t4',
      type: 'tf',
      question: 'The fudge factor d is typically around 0.2, so about 20 percent of bucket space is empty.',
      answer: true,
      explanation: 'The book states d is typically around 0.2 and that about 20 percent of the space in the buckets will be empty, in exchange for less overflow.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-t5',
      type: 'tf',
      question: 'Allocating (nr / fr) × (1 + d) buckets guarantees that no bucket overflow occurs.',
      answer: false,
      explanation: 'It only reduces the probability of overflow. Overflow can still occur (e.g. because of skew), so overflow buckets are needed.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-t6',
      type: 'tf',
      question: 'The hash structure that uses overflow chaining is called closed hashing.',
      answer: true,
      explanation: 'The book calls the overflow-chaining structure closed hashing; open hashing has no overflow chains.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-t7',
      type: 'tf',
      question: 'Open hashing stores overflowing records in linked lists of overflow buckets.',
      answer: false,
      explanation: 'Open hashing has a fixed set of buckets and no overflow chains; it puts the record into another bucket of B (e.g. by linear probing).',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-t8',
      type: 'tf',
      question: 'If one search-key value occurs in a large fraction of the records, a well-chosen random hash function still keeps all buckets about equal in size.',
      answer: false,
      explanation: 'All records with the same key go to the same bucket, so that bucket will be larger than the others regardless of the hash function.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-t9',
      type: 'tf',
      question: 'A hash index is never needed as a clustering index structure.',
      answer: true,
      explanation: 'If the file itself is organized by hashing, there is no need for a separate hash index on it; we simply pretend it has a clustering hash index.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-t10',
      type: 'tf',
      question: 'In static hashing, the hash function can easily be changed when the file grows.',
      answer: false,
      explanation: 'The hash function is chosen when the system is implemented and cannot be changed easily afterwards; this is the main drawback of static hashing.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-t11',
      type: 'tf',
      question: 'A bucket must always be exactly one disk block.',
      answer: false,
      explanation: 'A bucket is typically a disk block, but it could be chosen smaller or larger than a disk block.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-t12',
      type: 'tf',
      question: 'Typical hash functions perform computation on the internal binary machine representation of the characters of the search key.',
      answer: true,
      explanation: 'For example, they sum the binary representations of the characters and take the result modulo the number of buckets.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-t13',
      type: 'tf',
      question: 'In the hash index of Figure 11.25, each search key has only one associated pointer because ID is a primary key of instructor.',
      answer: true,
      explanation: 'ID is a primary key, so each key points to one record. In general, multiple pointers can be associated with a key.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-f1',
      type: 'fill',
      question: 'A ____ is a unit of storage that can store one or more records and is typically a disk block.',
      answer: ['bucket'],
      explanation: 'This is the book\'s definition of a bucket.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-f2',
      type: 'fill',
      question: 'When the bucket to which a new record is mapped has no space, a bucket ____ is said to occur.',
      answer: ['overflow'],
      explanation: 'Not enough space in the target bucket = bucket overflow.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-f3',
      type: 'fill',
      question: 'Linking all the overflow buckets of a given bucket together in a linked list is called overflow ____.',
      answer: ['chaining'],
      explanation: 'Overflow chaining (closed hashing).',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-f4',
      type: 'fill',
      question: 'The open-hashing policy that inserts a record into the next bucket in cyclic order that has space is called linear ____.',
      answer: ['probing'],
      explanation: 'Linear probing.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-f5',
      type: 'fill',
      question: 'In nB = (nr / fr) × (1 + d), the value d (typically around 0.2) is called the ____ factor.',
      answer: ['fudge'],
      explanation: 'd is the fudge factor that adds spare buckets to reduce overflow.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-f6',
      type: 'fill',
      question: 'When some buckets are assigned more records than others, so that one bucket overflows while others still have space, this is called bucket ____.',
      answer: ['skew'],
      explanation: 'Bucket skew, caused by duplicate keys or a nonuniform hash function.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-f7',
      type: 'fill',
      question: 'With nr = 1,000 records, fr = 10 records per bucket and fudge factor 0.2, the number of buckets is ____.',
      answer: ['120'],
      explanation: '(1,000 / 10) × 1.2 = 100 × 1.2 = 120.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-f8',
      type: 'fill',
      question: 'The recommended string hash function multiplies the running hash value by ____ before adding the next character.',
      answer: ['31'],
      explanation: 'h(s) = s[0]·31^(n-1) + s[1]·31^(n-2) + ... + s[n-1], computed by repeatedly multiplying by 31 and adding the next character.',
      difficulty: 'medium'
    },
    {
      id: 't10-static-hashing-f9',
      type: 'fill',
      question: 'A hash function maps the set K of all search-key values to the set B of all bucket ____.',
      answer: ['addresses', 'address'],
      explanation: 'h: K → B, where B is the set of all bucket addresses.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-f10',
      type: 'fill',
      question: 'Indices that store values of some attributes other than the search key along with the record pointers are called ____ indices.',
      answer: ['covering', 'covering index'],
      explanation: 'Covering indices let some queries be answered from the index alone.',
      difficulty: 'easy'
    },
    {
      id: 't10-static-hashing-f11',
      type: 'fill',
      question: 'With h(ID) = (sum of digits of ID) mod 8, the ID 12121 is placed in bucket ____.',
      answer: ['7'],
      explanation: '1 + 2 + 1 + 2 + 1 = 7, and 7 mod 8 = 7.',
      difficulty: 'medium'
    }
  ]
} satisfies Topic
