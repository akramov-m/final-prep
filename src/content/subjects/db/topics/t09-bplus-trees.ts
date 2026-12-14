import type { Topic } from '@/types/content'

export default {
  id: 't09-bplus-trees',
  order: 9,
  title: 'B+-Tree Index Files',
  slideFile: '09_B+_Trees.pdf',
  summary:
    'The **B+-tree** is a **balanced** multilevel index (every root-to-leaf path has the same length) that stays efficient under insertions and deletions, so the file never needs reorganizing. This topic (Ch. 11.3–11.4) covers node structure and occupancy rules for order n, lookup and range queries, the height bound ⌈log⌈n/2⌉(N)⌉, insertion with **leaf and nonleaf splits**, deletion with **redistribution and merging (coalescing)**, nonunique keys, update cost, B+-tree file organization, bulk loading, **B-trees** and flash memory.',
  minutes: 90,
  objectives: [
    'Describe the structure of leaf and nonleaf B+-tree nodes (P1, K1, ..., Kn−1, Pn) and the role of the last leaf pointer Pn.',
    'State the occupancy rules for order n: leaf ⌈(n−1)/2⌉ to n−1 values; nonleaf ⌈n/2⌉ to n pointers; root at least 2 pointers (unless it is the only node).',
    'Trace the find() procedure, printAll and range queries on a given tree.',
    'Compute the maximum path length ⌈log⌈n/2⌉(N)⌉, the order n from block/key/pointer sizes, and min/max keys a tree of given height can hold.',
    'Insert keys step by step, splitting leaves (first ⌈n/2⌉ values stay, smallest key of new leaf copied up) and nonleaf nodes (middle key moved up).',
    'Delete keys step by step, using redistribution (borrowing) or coalescing (merging), including root removal when the root is left with one child.',
    'Explain nonunique search keys (uniquifier vs buckets) and the I/O cost of B+-tree updates in theory and practice.',
    'Compare B+-trees with B-trees, and explain B+-tree file organization, bottom-up bulk loading, and B+-trees on flash memory.'
  ],
  sections: [
    {
      heading: 'Why B+-trees?',
      body:
        'Index-sequential files degrade as they grow (lookups and sequential scans get slower), and fixing that needs frequent reorganization. The **B+-tree** is the most widely used index structure that **maintains its efficiency despite insertion and deletion**.\n\nA B+-tree is a **balanced tree**: every path from the root to a leaf has the **same length** ("B" stands for **balanced**). Each nonleaf node has between **⌈n/2⌉ and n children**, where n is fixed for the tree. Balance is what guarantees good performance for lookup, insertion and deletion.\n\nCosts: some overhead on insertion and deletion, and some wasted space (nodes may be up to half empty). Both are acceptable because file reorganization is avoided and performance is good.',
      uz: "B+-daraxt - muvozanatlangan (balanced) daraxt: ildizdan har bir bargacha yo'l uzunligi bir xil. U qo'shish va o'chirishlarda ham samaradorligini yo'qotmaydi, shuning uchun faylni qayta tashkil qilish kerak emas. Kamchiligi - biroz qo'shimcha joy va yangilash xarajati."
    },
    {
      heading: 'Node structure and occupancy rules',
      body:
        'A typical node (Figure 11.7) holds up to **n − 1 search-key values** K1 < K2 < ... < Kn−1 and up to **n pointers** P1, ..., Pn, laid out as P1 K1 P2 K2 ... Pn−1 Kn−1 Pn.\n\n**Leaf nodes:** for i = 1..n−1, Pi points to a file record with key Ki (or, for nonunique keys, records). The last pointer **Pn chains the leaves together** in search-key order, allowing efficient sequential processing. A leaf holds from **⌈(n−1)/2⌉ to n−1 values**. Leaf ranges do not overlap (except for duplicate keys): if i < j, every value in Li ≤ every value in Lj. If the B+-tree is used as a dense index (the usual case), **every search-key value appears in some leaf**.\n\n**Nonleaf (internal) nodes** form a multilevel **sparse** index on the leaves. Same structure, but all pointers point to tree nodes. A nonleaf node holds from **⌈n/2⌉ to n pointers**. The number of pointers in a node is its **fanout**. For a node with m pointers: P1 leads to keys **< K1**; Pi (2 ≤ i ≤ m−1) leads to keys **≥ Ki−1 and < Ki**; Pm leads to keys **≥ Km−1**.\n\n**Root:** may have fewer than ⌈n/2⌉ pointers but must have **at least 2 pointers**, unless the tree has only one node.',
      callouts: [
        {
          tone: 'tip',
          title: 'Occupancy table (memorize the formulas)',
          text: 'Order n | leaf values | nonleaf pointers (keys)\nn = 3 | 1..2 | 2..3 (1..2 keys)\nn = 4 | 2..3 | 2..4 (1..3 keys)\nn = 5 | 2..4 | 3..5 (2..4 keys)\nn = 6 | 3..5 | 3..6 (2..5 keys)\nn = 7 | 3..6 | 4..7 (3..6 keys)\nn = 10 | 5..9 | 5..10 (4..9 keys)\nLeaf min = ⌈(n−1)/2⌉, nonleaf min = ⌈n/2⌉ pointers; a nonleaf node with p pointers has p − 1 keys. Root: at least 2 pointers.'
        },
        {
          tone: 'example',
          title: 'Book example, n = 4 (Figure 11.9, search key = name)',
          text: 'Root: [Mozart]\nInternal: [Einstein | Gold]   [Srinivasan]\nLeaves: [Brandt, Califieri, Crick] → [Einstein, El Said] → [Gold, Katz, Kim] → [Mozart, Singh] → [Srinivasan, Wu]\nEach leaf has 2 or 3 values; each internal node 2–4 pointers; the root has 2 pointers.'
        },
        {
          tone: 'example',
          title: 'Same data, n = 6 (Figure 11.10)',
          text: 'Root: [El Said | Mozart]\nLeaves: [Brandt, Califieri, Crick, Einstein] → [El Said, Gold, Katz, Kim] → [Mozart, Singh, Srinivasan, Wu]\nThe tree is shorter (2 levels instead of 3) because nodes are larger.'
        }
      ],
      uz: "Tugunda n tagacha ko'rsatkich va n−1 tagacha kalit bor. Barg (leaf) tugunda ⌈(n−1)/2⌉ dan n−1 gacha qiymat bo'ladi, oxirgi ko'rsatkich Pn keyingi bargga ishora qiladi. Ichki tugunda ⌈n/2⌉ dan n gacha ko'rsatkich bo'ladi. Ildizda kamida 2 ta ko'rsatkich bo'lishi shart (agar daraxt bitta tugundan iborat bo'lmasa)."
    },
    {
      heading: 'Queries: find, printAll and range queries',
      body:
        '**find(V)** starts at the root and goes down until it reaches a leaf. At each nonleaf node C: let i be the **smallest i such that V ≤ C.Ki**.\n- If no such i exists (V is larger than every key), follow the **last non-null pointer** Pm.\n- Else if **V = C.Ki**, follow **Pi+1** (equal keys go right).\n- Else (V < C.Ki) follow **Pi**.\nAt the leaf, if some Ki = V, return (leaf, i) for the first such i; otherwise return null (no record with key V).\n\n**printAll(V)** fetches all records with key V (nonunique keys): starting from find(V), step through the remaining keys in the leaf; if the leaf has a key > V we are done, otherwise continue to the next leaf via **Pn**, possibly across several leaves. A real system offers an iterator interface with next(), like JDBC ResultSet.\n\n**Range query** printRange(L, U), e.g. salary between 50000 and 100000: call **find(L)**, then step through leaf entries like printAll but stop when **Ki > U**.',
      callouts: [
        {
          tone: 'example',
          title: 'Trace: find("Katz") in Figure 11.14 (n = 4)',
          text: 'Tree: root [Gold | Mozart]; internal [Califieri | Einstein], [Kim], [Srinivasan]; leaves [Adams, Brandt] [Califieri, Crick] [Einstein, El Said] [Gold, Katz] [Kim, Lamport] [Mozart, Singh] [Srinivasan, Wu].\nRoot: smallest Ki ≥ Katz is Mozart (K2), Katz < Mozart → follow P2.\nNode [Kim]: Kim ≥ Katz and Katz < Kim → follow P1.\nLeaf [Gold, Katz]: Katz found. 3 nodes accessed.'
        },
        {
          tone: 'example',
          title: 'Trace: find("Gold") in the same tree',
          text: 'Root: K1 = Gold = V → follow P2 (equal goes right).\nNode [Kim]: Gold < Kim → P1.\nLeaf [Gold, Katz]: found.'
        }
      ],
      uz: "Qidiruv ildizdan boshlanadi: V ≤ Ki bo'lgan eng kichik Ki topiladi; teng bo'lsa o'ngdagi Pi+1 ga, kichik bo'lsa Pi ga o'tiladi; bunday Ki bo'lmasa oxirgi ko'rsatkichga o'tiladi. Bargda qiymat topilsa yozuvga boriladi. Oraliq so'rovi (range query) find(L) dan boshlab barglar bo'ylab Ki > U bo'lguncha yuradi."
    },
    {
      heading: 'Height of the tree and cost of a lookup',
      body:
        'A lookup traverses one path from root to leaf. With N records (search-key values) in the file, the path is no longer than **⌈log⌈n/2⌉(N)⌉**.\n\nA node is usually the size of a disk block, typically **4 KB**. With a **12-byte** search key and **8-byte** pointer, n is about **200**; with a conservative **32-byte** key, n is about **100**. With n = 100 and **1,000,000** keys: ⌈log50(1,000,000)⌉ = **4** nodes, i.e. at most 4 block reads. The root is heavily used and usually in the buffer, so typically **3 or fewer** reads.\n\nB+-trees are **fat and short**; binary trees are **thin and tall**. A balanced binary tree on 1,000,000 records needs about log2(1,000,000) ≈ **20** node accesses; if each node is a different block that is 20 reads versus 4, and each random block read with seek costs about **10 ms**.',
      callouts: [
        {
          tone: 'example',
          title: 'Computing n from block size',
          text: 'A node with n pointers has n − 1 keys: n × (pointer size) + (n − 1) × (key size) ≤ block size.\n4096-byte block, 12-byte key, 8-byte pointer: 8n + 12(n − 1) ≤ 4096 → 20n ≤ 4108 → n = 205 (about 200).\n4096-byte block, 32-byte key, 8-byte pointer: 40n ≤ 4128 → n = 103 (about 100).'
        },
        {
          tone: 'example',
          title: 'Height bound practice',
          text: 'n = 100, N = 1,000,000: log50 → 50^3 = 125,000 < 10^6 ≤ 50^4 → 4.\nn = 200, N = 1,000,000: log100(10^6) = 3 → 3.\nn = 4, N = 10,000: log2 → 2^13 < 10,000 ≤ 2^14 → 14.\nn = 6, N = 1,000: log3 → 3^6 = 729 < 1,000 ≤ 2,187 = 3^7 → 7.'
        },
        {
          tone: 'tip',
          title: 'Min/max keys for a given height (n = 4)',
          text: 'Height 2 (root + leaves): max 4 leaves × 3 = 12 keys; min 2 leaves × 2 = 4 keys.\nHeight 3: max 4 × 4 × 3 = 48 keys; min root 2 × internal 2 × leaf 2 = 8 keys.\nGeneral: max = n^(h−1) × (n − 1); min = 2 × ⌈n/2⌉^(h−2) × ⌈(n−1)/2⌉ for h ≥ 2.'
        }
      ],
      uz: "Qidiruvda ildizdan bargacha bitta yo'l o'tiladi, uning uzunligi ⌈log⌈n/2⌉(N)⌉ dan oshmaydi. 4 KB blokda n taxminan 100–200, shuning uchun million yozuvda ham 3–4 ta blok o'qish yetarli. Ikkilik daraxt esa ~20 marta o'qiydi: B+-daraxt 'semiz va past', ikkilik daraxt 'ingichka va baland'."
    },
    {
      heading: 'Insertion and node splits',
      body:
        'Without overflow, insertion just finds the leaf with find() and inserts the (key, record pointer) pair in sorted position. If the leaf is full we must **split** it.\n\n**Leaf split:** take the n values (n − 1 old + the new one), keep the **first ⌈n/2⌉** in the existing node and put the rest in a **new node**. Then insert (smallest key of the new node, pointer to new node) into the **parent**. The key is **copied** up - it stays in the leaf. Fix the chain: new.Pn = old.Pn; old.Pn = new.\n\n**Nonleaf split:** the parent is conceptually expanded to hold n + 1 pointers and n keys. The first **⌈(n+1)/2⌉ pointers** stay in the original node, the rest go to the new node. Keys between pointers that stay remain; keys between pointers that move go along with them; the **single key between the two groups is moved up** to the parent and appears in **neither** split node.\n\nSplits propagate recursively upward until an insertion does not cause a split or a new root is created. If the **root splits**, a new root with 2 pointers is created and the tree grows **one level deeper** - this is the only way the height increases.',
      callouts: [
        {
          tone: 'example',
          title: 'Insert "Adams" into Figure 11.9 (n = 4)',
          text: 'find: Adams < Mozart → left; Adams < Einstein → leaf [Brandt, Califieri, Crick] - full (3 = n − 1).\nTemporary: [Adams, Brandt, Califieri, Crick]; first ⌈4/2⌉ = 2 stay: [Adams, Brandt]; new leaf [Califieri, Crick].\nInsert (Califieri, new leaf) into parent [Einstein | Gold] → [Califieri | Einstein | Gold] (4 pointers, still fits).\nResult (Figure 11.13): root [Mozart]; internal [Califieri | Einstein | Gold], [Srinivasan]; leaves [Adams, Brandt] [Califieri, Crick] [Einstein, El Said] [Gold, Katz, Kim] [Mozart, Singh] [Srinivasan, Wu].'
        },
        {
          tone: 'example',
          title: 'Insert "Lamport" into Figure 11.13 (nonleaf split)',
          text: 'Leaf [Gold, Katz, Kim] is full → temporary [Gold, Katz, Kim, Lamport] → [Gold, Katz] and new [Kim, Lamport].\nInsert (Kim, n1) into parent [Califieri | Einstein | Gold] - already 4 pointers, so split it.\nTemporary parent: 5 pointers with keys Califieri, Einstein, Gold, Kim.\nFirst 3 pointers stay with keys [Califieri | Einstein]; last 2 pointers go to new node with key [Kim]; "Gold" (between the groups) moves up.\nInsert (Gold, n2) into root [Mozart] → root [Gold | Mozart].\nResult (Figure 11.14): root [Gold | Mozart]; internal [Califieri | Einstein], [Kim], [Srinivasan]; leaves [Adams, Brandt] [Califieri, Crick] [Einstein, El Said] [Gold, Katz] [Kim, Lamport] [Mozart, Singh] [Srinivasan, Wu].'
        },
        {
          tone: 'example',
          title: 'Practice: insert "Lee" into Figure 11.9',
          text: 'find: Lee < Mozart → [Einstein | Gold]; Lee > Gold → last pointer → leaf [Gold, Katz, Kim] (full).\nSplit: [Gold, Katz] and [Kim, Lee]; insert Kim into parent → [Einstein | Gold | Kim] (4 pointers, fits). Root unchanged, no further split.'
        },
        {
          tone: 'warning',
          title: 'Leaf split vs nonleaf split',
          text: 'Leaf split: smallest key of the new leaf is COPIED up (it remains in the leaf).\nNonleaf split: the middle key is MOVED up (it is removed from both halves).'
        }
      ],
      uz: "Barg to'lib qolsa, u ikkiga bo'linadi: birinchi ⌈n/2⌉ qiymat eski tugunda qoladi, qolgani yangi tugunga o'tadi va yangi tugunning eng kichik kaliti ota tugunga nusxalanadi. Ichki tugun bo'linganda esa o'rtadagi kalit yuqoriga ko'chiriladi va hech bir yarmida qolmaydi. Ildiz bo'linsa, daraxt balandligi 1 ga oshadi."
    },
    {
      heading: 'Deletion: redistribution and coalescing',
      body:
        'Find the leaf containing the entry (for duplicates, search across entries until the one pointing to the deleted record) and remove it, shifting later entries left. A node has **too few** entries if a leaf has **< ⌈(n−1)/2⌉ values** or a nonleaf has **< ⌈n/2⌉ pointers**. Then look at a sibling N\' (previous or next child of the same parent):\n\n**Coalesce (merge)** if the entries of N and N\' **fit in a single node**: move everything into the left node, delete the right node, and delete the entry pointing to it from the parent (recursively). When merging **nonleaf** nodes, the separating key K\' from the parent is **pulled down** into the merged node.\n\n**Redistribute (borrow)** otherwise: move one entry from the sibling so both are at least half full, and update the separating key in the parent. For leaves, the parent key becomes the new smallest key of the right node. For nonleaf nodes, the borrowed pointer brings a rotation: the parent key moves **down** into the underfull node and the sibling\'s boundary key moves **up** into the parent.\n\nIf the **root** is left with only **one child** (no keys), the root is deleted and its child becomes the new root: the tree gets **one level shorter** - the only way height decreases.\n\nAfter deletions, a key may remain in a nonleaf node even though it no longer exists in any leaf (it still correctly separates ranges).',
      callouts: [
        {
          tone: 'example',
          title: 'Delete "Srinivasan" from Figure 11.13 (n = 4) → Figure 11.16',
          text: 'Leaf [Srinivasan, Wu] → [Wu]: 1 value < ⌈3/2⌉ = 2, underfull.\nLeft sibling [Mozart, Singh]: 2 + 1 = 3 values fit in one leaf → merge into [Mozart, Singh, Wu]; delete the right leaf.\nDelete (Srinivasan, ptr) from parent [Srinivasan] → it has 1 pointer, 0 keys: underfull (1 < 2).\nSibling [Califieri | Einstein | Gold] has 4 pointers; 4 + 1 = 5 > 4 → cannot merge → redistribute.\nMove the sibling\'s rightmost pointer (to leaf [Gold, Katz, Kim]) into the underfull node; parent key Mozart moves down, Gold moves up.\nResult: root [Gold]; internal [Califieri | Einstein], [Mozart]; leaves [Adams, Brandt] [Califieri, Crick] [Einstein, El Said] [Gold, Katz, Kim] [Mozart, Singh, Wu].'
        },
        {
          tone: 'example',
          title: 'Delete "Singh" and "Wu" from Figure 11.16 → Figure 11.17',
          text: 'Delete Singh: [Mozart, Wu] - still 2 values, OK.\nDelete Wu: [Mozart] - underfull.\nSibling [Gold, Katz, Kim]: 3 + 1 = 4 > 3 → cannot merge → redistribute: borrow Kim → [Gold, Katz] and [Kim, Mozart].\nParent separator changes from Mozart to Kim.\nResult: root [Gold]; internal [Califieri | Einstein], [Kim]; leaves [Adams, Brandt] [Califieri, Crick] [Einstein, El Said] [Gold, Katz] [Kim, Mozart].'
        },
        {
          tone: 'example',
          title: 'Delete "Gold" from Figure 11.17 → Figure 11.18',
          text: 'Leaf [Gold, Katz] → [Katz]: underfull.\nSibling [Kim, Mozart]: 1 + 2 = 3 fits → merge → [Katz, Kim, Mozart].\nDelete the Kim entry from parent [Kim] → 1 pointer, underfull.\nSibling [Califieri | Einstein] has 3 pointers; 3 + 1 = 4 fits → merge, pulling separator Gold down from the root: [Califieri | Einstein | Gold].\nRoot [Gold] loses its only key → 1 child → root deleted; merged node becomes the root. Height decreases by 1.\nResult: root [Califieri | Einstein | Gold]; leaves [Adams, Brandt] [Califieri, Crick] [Einstein, El Said] [Katz, Kim, Mozart]. Note "Gold" stays in a nonleaf node though it is no longer in any leaf.'
        }
      ],
      uz: "O'chirishdan keyin tugun juda bo'sh qolsa (barg < ⌈(n−1)/2⌉ qiymat, ichki tugun < ⌈n/2⌉ ko'rsatkich), qo'shni tugun bilan birlashtiriladi (agar hammasi bitta tugunga sig'sa) yoki undan bitta yozuv qarzga olinadi (qayta taqsimlash). Ildizda bitta farzand qolsa, ildiz o'chiriladi va daraxt balandligi 1 ga kamayadi."
    },
    {
      heading: 'Nonunique search keys',
      body:
        'A search key is **nonunique** if two or more records can have the same value. Problem: deleting one specific record may require searching through many entries with that value, possibly across many leaves.\n\nSolution used by most databases: make the key unique by building a **composite search key** = original key + an extra attribute that makes it unique, called the **uniquifier** (e.g. a record-id). Deletion then finds the exact leaf entry with one root-to-leaf traversal. Searches on the original key simply ignore the uniquifier when comparing.\n\nAlternative: store each key value **once** with a **bucket (list) of record pointers**. More space-efficient, but complicated: variable-size buckets in leaves, buckets bigger than a leaf, an extra I/O if buckets are in separate blocks, and deletion is still inefficient when a value occurs many times.',
      uz: "Kalit noyob bo'lmasa, aniq bir yozuvni o'chirish uchun ko'p yozuvlarni ko'rib chiqish kerak bo'ladi. Ko'p tizimlar kalitga qo'shimcha noyob atribut (uniquifier, masalan record-id) qo'shib, uni noyob qiladi. Muqobil yo'l - har bir qiymat uchun bitta kalit va ko'rsatkichlar ro'yxati (bucket)."
    },
    {
      heading: 'Complexity of B+-tree updates',
      body:
        'Worst-case I/O for an **insertion** is proportional to **log⌈n/2⌉(N)** (n = max pointers per node, N = number of records). **Deletion** has the same worst case provided there are no duplicate keys (or a uniquifier is used). So update cost is proportional to the **height** of the tree, i.e. low.\n\nIn practice it is even better: with fanout 100, a leaf\'s parent is accessed 100 times more often than the leaf, and nonleaf nodes are only a little more than **1/100** of the leaves, so most nonleaf nodes are already in the buffer. A lookup typically needs only **1 or 2 I/Os**. Only **1 in 100 to 1 in 50** insertions cause a node split, so an insert needs on average just over **one I/O** to write blocks.\n\nNodes are guaranteed only half full, but with **random-order** inserts they are on average **more than two-thirds full**; with **sorted-order** inserts they are only **half full** (each split leaves the left node half full and it never receives more keys).',
      uz: "Qo'shish va o'chirishning eng yomon holatdagi narxi daraxt balandligiga, ya'ni log⌈n/2⌉(N) ga proporsional. Amalda ichki tugunlar xotirada bo'lgani uchun qidiruv 1–2 ta I/O talab qiladi. Tasodifiy tartibda qo'shilsa tugunlar o'rtacha 2/3 dan ko'proq to'la, tartiblangan holda qo'shilsa - yarim to'la bo'ladi."
    },
    {
      heading: 'B+-tree file organization and bulk loading',
      body:
        '**B+-tree file organization** fixes the degradation of the stored records too: the **leaf nodes store the records themselves** instead of pointers to records (Figure 11.20). Since records are larger than pointers, a leaf holds fewer records than a nonleaf node holds pointers, but leaves must still be **at least half full**.\n\n**Bulk loading** (building an index on a large existing relation): inserting entries one at a time in random order costs a random I/O per entry. Sorting the entries first makes leaf accesses sequential. E.g. with 100 entries per leaf, a leaf level of 1 million nodes needs about 1 million mostly sequential I/Os (about **1 ms** per block sequential vs **10 ms** random); an index that would take about a million seconds by random insertion can be built in **well under 1000 seconds**.\n\n**Bottom-up construction** for an empty tree: sort the entries, pack them into blocks (as many as fit) to form the leaf level; the minimum value of each block plus a pointer forms the entries of the next level; repeat until the root is created. Databases use sorting + bottom-up construction when creating an index; some recommend **dropping indices** (except the primary-key index) before a very large batch insert and re-creating them afterwards.',
      uz: "B+-daraxt fayl tashkilotida barglar yozuvlarning o'zini saqlaydi. Katta jadvalga indeks qurishda yozuvlarni avval saralab, so'ng pastdan yuqoriga (bottom-up) qurish ancha tez: barglar ketma-ket yoziladi va tasodifiy o'qishlar kamayadi."
    },
    {
      heading: 'B-tree index files',
      body:
        'A **B-tree** is like a B+-tree but **eliminates redundant storage** of search-key values: each key appears **only once** (if unique). In the B+-tree of Figure 11.13, Califieri, Einstein, Gold, Mozart and Srinivasan appear both in nonleaf nodes and in leaves; the equivalent B-tree (Figure 11.21) has root [Einstein | Katz | Singh] and those keys appear nowhere else.\n\nBecause a key in a nonleaf node appears nowhere else, each nonleaf key needs an **extra pointer Bi** to the file record or bucket. Nonleaf nodes therefore hold only **m − 1 keys with m < n** (P1 B1 K1 P2 B2 K2 ... ), giving a **smaller fanout**.\n\nComparison:\n- B-tree may use **fewer nodes** (no repeated keys).\n- Lookup can sometimes finish **before reaching a leaf**, but roughly n times more keys are in the leaf level than in nonleaf levels, so the benefit is small.\n- Smaller fanout can make the B-tree **deeper**; lookup is faster for some keys, slower for others, still logarithmic overall.\n- **Deletion is more complicated**: the deleted key may be in a nonleaf node; it is replaced by the **smallest key in the subtree of Pi+1**, and the leaf may then need fixing. Insertion is only slightly more complicated.\n\nThe space advantage is marginal for large indices, so almost all database systems use B+-trees, even when their manuals call them "B-trees".',
      uz: "B-daraxtda har bir kalit faqat bir marta saqlanadi, shuning uchun ichki tugunlarda yozuvga qo'shimcha ko'rsatkich kerak va tarmoqlanish (fanout) kichikroq bo'ladi. O'chirish murakkabroq. Joy tejash kam bo'lgani uchun deyarli barcha tizimlar B+-daraxtdan foydalanadi."
    },
    {
      heading: 'B+-trees on flash memory',
      body:
        'Flash storage is also block-structured, so B+-trees work on it. Lookups are much faster: a random block read takes about **a microsecond** instead of about 10 ms on disk. The optimum B+-tree node size for flash is typically **smaller** than for disk.\n\nDrawback: flash does **not allow in-place updates** physically. Every update becomes a copy + write of a whole flash block, and the old block must later be **erased** (about **1 ms** per erase). Research aims to reduce erases, but standard B+-trees still work with acceptable update performance and much better lookup performance.',
      uz: "Flesh xotirada B+-daraxt ishlaydi va qidiruv ancha tez (mikrosekund). Kamchiligi - joyida yangilab bo'lmaydi: har bir yangilash blokni nusxalab yozishni va eski blokni o'chirishni (~1 ms) talab qiladi."
    }
  ],
  keyTerms: [
    {
      term: 'B+-tree',
      definition: 'A balanced multilevel tree index in which every root-to-leaf path has the same length and each nonleaf node has between ⌈n/2⌉ and n children.'
    },
    {
      term: 'Balanced tree',
      definition: 'A tree in which every path from the root to a leaf has the same length; the "B" in B+-tree.'
    },
    {
      term: 'Order n (of a B+-tree)',
      definition: 'The maximum number of pointers in a node; a node holds at most n − 1 keys.',
      example: 'n = 4: leaves 2–3 values, internal nodes 2–4 pointers'
    },
    {
      term: 'Leaf node',
      definition: 'Bottom-level node holding ⌈(n−1)/2⌉ to n−1 search-key values with record pointers; its last pointer Pn points to the next leaf.'
    },
    {
      term: 'Nonleaf (internal) node',
      definition: 'A node whose pointers all point to tree nodes; holds ⌈n/2⌉ to n pointers. Nonleaf nodes form a sparse multilevel index on the leaves.'
    },
    {
      term: 'Fanout',
      definition: 'The number of pointers in a node.'
    },
    {
      term: 'Root node rule',
      definition: 'The root may have fewer than ⌈n/2⌉ pointers but must have at least 2, unless the tree consists of a single node.'
    },
    {
      term: 'Range query',
      definition: 'A query for all records with search-key values in a range [L, U]; done by find(L) then scanning leaves until a key > U.',
      example: 'Instructors with salary between 50000 and 100000'
    },
    {
      term: 'Node split',
      definition: 'Dividing an overfull node into two on insertion. Leaf: first ⌈n/2⌉ values stay, the new node\'s smallest key is copied to the parent. Nonleaf: first ⌈(n+1)/2⌉ pointers stay and the middle key moves up.'
    },
    {
      term: 'Coalescing (merging)',
      definition: 'Combining an underfull node with a sibling when their entries fit in one node; the parent entry for the removed node is deleted.'
    },
    {
      term: 'Redistribution',
      definition: 'Borrowing entries from a sibling when an underfull node cannot be merged; the separating key in the parent is updated.'
    },
    {
      term: 'Nonunique search key',
      definition: 'A search key for which two or more records can have the same value.'
    },
    {
      term: 'Uniquifier',
      definition: 'An extra attribute (such as a record-id) added to a nonunique search key to make the composite key unique, so deletions need one traversal.'
    },
    {
      term: 'B+-tree file organization',
      definition: 'Using the leaf level of a B+-tree to store the records themselves instead of pointers to them; leaves must still be at least half full.'
    },
    {
      term: 'Bulk loading',
      definition: 'Efficiently inserting a large number of entries into an index at once, typically by sorting entries first.'
    },
    {
      term: 'Bottom-up B+-tree construction',
      definition: 'Building a B+-tree from sorted entries: pack leaves fully, then build each higher level from the minimum value of each node below, up to the root.'
    },
    {
      term: 'B-tree',
      definition: 'A tree index like a B+-tree in which each search key appears only once; nonleaf nodes carry extra record/bucket pointers Bi, so fanout is smaller.'
    },
    {
      term: 'find(V)',
      definition: 'B+-tree lookup: at each nonleaf node choose the smallest Ki ≥ V; follow Pi+1 if V = Ki, Pi if V < Ki, or the last non-null pointer if no such Ki.'
    }
  ],
  frameworks: [
    {
      title: 'B+-tree occupancy rules (order n)',
      items: [
        { label: 'Leaf', detail: '⌈(n−1)/2⌉ to n−1 values; Pn → next leaf' },
        { label: 'Nonleaf', detail: '⌈n/2⌉ to n pointers (one fewer keys)' },
        { label: 'Root', detail: 'at least 2 pointers (unless the only node)' },
        { label: 'Height bound', detail: 'path length ≤ ⌈log⌈n/2⌉(N)⌉' }
      ],
      mnemonic: 'Leaves count VALUES from n−1, internal nodes count POINTERS from n; both minimums are "half, rounded up".'
    },
    {
      title: 'find(V) at a nonleaf node',
      items: [
        { label: 'Find smallest Ki with V ≤ Ki' },
        { label: 'V = Ki', detail: 'go to Pi+1 (equal goes right)' },
        { label: 'V < Ki', detail: 'go to Pi' },
        { label: 'No such Ki', detail: 'go to last non-null pointer Pm' }
      ]
    },
    {
      title: 'Insertion algorithm',
      items: [
        { label: '1. Find leaf', detail: 'with find()' },
        { label: '2. Room in leaf?', detail: 'insert in sorted order, done' },
        { label: '3. Split leaf', detail: 'first ⌈n/2⌉ values stay; rest to new leaf; fix leaf chain' },
        { label: '4. Copy up', detail: 'insert (smallest key of new leaf, pointer) into parent' },
        { label: '5. Split parent if full', detail: 'first ⌈(n+1)/2⌉ pointers stay; middle key moves up' },
        { label: '6. Repeat upward', detail: 'root split creates a new root; tree grows one level' }
      ]
    },
    {
      title: 'Deletion algorithm',
      items: [
        { label: '1. Find and remove entry', detail: 'shift remaining entries left' },
        { label: '2. Underfull?', detail: 'leaf < ⌈(n−1)/2⌉ values or nonleaf < ⌈n/2⌉ pointers' },
        { label: '3. Coalesce if fits', detail: 'merge into left node; delete parent entry (recursively); nonleaf merge pulls down the parent key' },
        { label: '4. Else redistribute', detail: 'borrow one entry from sibling; update parent separator' },
        { label: '5. Root with one child', detail: 'delete root; child becomes root; tree shrinks one level' }
      ]
    },
    {
      title: 'Practical B+-tree numbers',
      items: [
        { label: 'Node size', detail: '4 KB block; n ≈ 200 (12-byte key) or ≈ 100 (32-byte key)' },
        { label: 'Lookup', detail: 'n = 100, 1,000,000 keys: ≤ 4 nodes (3 if root cached); binary tree ≈ 20' },
        { label: 'Splits', detail: '1 in 100 to 1 in 50 inserts (fanout 100)' },
        { label: 'Fill factor', detail: 'random inserts > 2/3 full; sorted inserts 1/2 full' },
        { label: 'Bulk load', detail: '1 ms sequential vs 10 ms random I/O per block' }
      ]
    },
    {
      title: 'B+-tree vs B-tree',
      items: [
        { label: 'Key storage', detail: 'B+: keys repeated in nonleaf nodes; B: each key once' },
        { label: 'Nonleaf node', detail: 'B: extra record pointers Bi, so m − 1 keys with m < n (smaller fanout)' },
        { label: 'Lookup', detail: 'B: may stop early, but may be deeper; both logarithmic' },
        { label: 'Deletion', detail: 'B: harder (replace with smallest key in subtree of Pi+1)' },
        { label: 'Practice', detail: 'almost all systems use B+-trees' }
      ]
    }
  ],
  examTips: [
    'Write down the occupancy limits first for the given n: leaf ⌈(n−1)/2⌉..n−1 values, internal ⌈n/2⌉..n pointers, root ≥ 2 pointers. Most mistakes come from mixing values with pointers.',
    'On a leaf split, the new right leaf\'s smallest key is COPIED to the parent; on an internal split, the middle key is MOVED up and appears in neither half.',
    'In find(), equality goes RIGHT: if V = Ki follow Pi+1.',
    'For deletion, first try to merge (do the entries fit in one node?), otherwise redistribute; then fix the parent and recurse. Watch the root: one child left means the tree gets shorter.',
    'Height questions: compute ⌈log⌈n/2⌉(N)⌉ by powers (e.g. 50^3 = 125,000 < 10^6 ≤ 50^4 → 4). Remember the book: n = 100, 10^6 keys → 4 nodes; binary tree → 20.',
    'Be ready to redraw the book sequence: Fig 11.9 → insert Adams (11.13) → insert Lamport (11.14); 11.13 → delete Srinivasan (11.16) → delete Singh, Wu (11.17) → delete Gold (11.18).',
    'After deletions a key (like Gold) can stay in an internal node even though it is gone from the leaves - this is legal.',
    'B-tree vs B+-tree: B-tree stores each key once with extra pointers, smaller fanout, harder deletion; real systems use B+-trees.'
  ],
  quiz: [
    {
      id: 't09-bplus-trees-q1',
      type: 'mcq',
      question: 'In a B+-tree with n = 4, how many search-key values can a leaf node (not the root) hold?',
      options: ['1 to 3', '2 to 4', '2 to 3', '1 to 4'],
      answer: 2,
      explanation: 'Leaf: ⌈(n−1)/2⌉ = ⌈1.5⌉ = 2 to n − 1 = 3 values.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-q2',
      type: 'mcq',
      question: 'In a B+-tree with n = 6, a nonleaf node that is not the root must have how many child pointers?',
      options: ['3 to 6', '2 to 6', '3 to 5', '2 to 5'],
      answer: 0,
      explanation: 'Nonleaf: ⌈n/2⌉ = 3 to n = 6 pointers (2 to 5 keys).',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-q3',
      type: 'mcq',
      question: 'In a B+-tree with n = 7, what is the minimum number of values in a non-root leaf node?',
      options: ['2', '4', '3', '6'],
      answer: 2,
      explanation: '⌈(n−1)/2⌉ = ⌈6/2⌉ = 3. (Max is 6.)',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-q4',
      type: 'mcq',
      question: 'In a B+-tree with n = 5, how many search keys can a non-root internal node contain?',
      options: ['3 to 5', '2 to 4', '2 to 5', '1 to 4'],
      answer: 1,
      explanation: 'Internal nodes have ⌈5/2⌉ = 3 to 5 pointers, and keys = pointers − 1, so 2 to 4 keys.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-q5',
      type: 'mcq',
      question: 'A B+-tree has n = 100 and indexes 1,000,000 search-key values. What is the maximum number of nodes on a root-to-leaf path?',
      options: ['3', '4', '6', '20'],
      answer: 1,
      explanation: '⌈log50(1,000,000)⌉: 50^3 = 125,000 < 10^6 ≤ 6,250,000 = 50^4, so 4.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-q6',
      type: 'mcq',
      question: 'A B+-tree has n = 200 and 1,000,000 search-key values. Upper bound on the path length?',
      options: ['2', '4', '3', '5'],
      answer: 2,
      explanation: '⌈n/2⌉ = 100; log100(1,000,000) = 3 exactly.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-q7',
      type: 'mcq',
      question: 'A B+-tree node must fit in a 4096-byte block. Search keys are 12 bytes and pointers 8 bytes. What is the largest possible n (number of pointers)?',
      options: ['205', '204', '341', '512'],
      answer: 0,
      explanation: 'n pointers + (n − 1) keys: 8n + 12(n − 1) ≤ 4096 → 20n ≤ 4108 → n ≤ 205.4, so n = 205 ("around 200" in the book).',
      difficulty: 'hard'
    },
    {
      id: 't09-bplus-trees-q8',
      type: 'mcq',
      question: 'A node must fit in a 1024-byte block with 8-byte keys and 4-byte pointers. What is the largest n?',
      options: ['85', '128', '86', '256'],
      answer: 2,
      explanation: '4n + 8(n − 1) ≤ 1024 → 12n ≤ 1032 → n = 86 (86 × 4 + 85 × 8 = 344 + 680 = 1024).',
      difficulty: 'hard'
    },
    {
      id: 't09-bplus-trees-q9',
      type: 'mcq',
      question: 'What is the maximum number of search-key values a B+-tree with n = 4 and height 3 (root, one internal level, leaves) can hold?',
      options: ['64', '36', '27', '48'],
      answer: 3,
      explanation: 'Root up to 4 children, each internal node up to 4 leaves, each leaf up to 3 values: 4 × 4 × 3 = 48.',
      difficulty: 'hard'
    },
    {
      id: 't09-bplus-trees-q10',
      type: 'mcq',
      question: 'What is the minimum number of search-key values in a B+-tree with n = 4 and height 3 (root, one internal level, leaves)?',
      options: ['8', '4', '16', '12'],
      answer: 0,
      explanation: 'Root at least 2 pointers, each internal node at least ⌈4/2⌉ = 2 pointers, each leaf at least 2 values: 2 × 2 × 2 = 8.',
      difficulty: 'hard'
    },
    {
      id: 't09-bplus-trees-q11',
      type: 'mcq',
      question: 'In Figure 11.9 (root [Mozart]; internal [Einstein | Gold], [Srinivasan]; leaves [Brandt, Califieri, Crick] [Einstein, El Said] [Gold, Katz, Kim] [Mozart, Singh] [Srinivasan, Wu]), "Adams" is inserted with n = 4. What are the two leaves after the split?',
      options: [
        '[Adams] and [Brandt, Califieri, Crick]',
        '[Adams, Brandt] and [Califieri, Crick]',
        '[Adams, Brandt, Califieri] and [Crick]',
        '[Brandt, Califieri] and [Adams, Crick]'
      ],
      answer: 1,
      explanation: 'The 4 values Adams, Brandt, Califieri, Crick are split: the first ⌈4/2⌉ = 2 stay, the rest go to the new leaf. Califieri is then inserted into the parent.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-q12',
      type: 'mcq',
      question: 'After inserting "Adams" into Figure 11.9 (n = 4), what does the left internal node look like?',
      options: ['[Einstein | Gold]', '[Califieri | Einstein | Gold]', '[Adams | Einstein | Gold]', 'It splits into [Califieri] and [Gold]'],
      answer: 1,
      explanation: 'The new leaf\'s smallest key, Califieri, is inserted into the parent [Einstein | Gold], which had 3 pointers, so it fits: 4 pointers, keys Califieri, Einstein, Gold (Figure 11.13).',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-q13',
      type: 'mcq',
      question: 'Inserting "Lamport" into Figure 11.13 splits the internal node [Califieri | Einstein | Gold]. Which key moves up into the root?',
      options: ['Kim', 'Einstein', 'Gold', 'Lamport'],
      answer: 2,
      explanation: 'The temporary node has keys Califieri, Einstein, Gold, Kim and 5 pointers. The first 3 pointers stay ([Califieri | Einstein]), the last 2 move ([Kim]), and Gold, between the two groups, moves up. Root becomes [Gold | Mozart].',
      difficulty: 'hard'
    },
    {
      id: 't09-bplus-trees-q14',
      type: 'mcq',
      question: '"Lee" is inserted into Figure 11.9 (n = 4). What is the final state of the internal node that was [Einstein | Gold]?',
      options: ['[Einstein | Gold | Kim]', '[Einstein | Gold | Lee]', 'Split into [Einstein] and [Kim]', '[Einstein | Gold] unchanged'],
      answer: 0,
      explanation: 'Lee goes to the full leaf [Gold, Katz, Kim]; it splits into [Gold, Katz] and [Kim, Lee]; Kim (smallest of the new leaf) is copied into the parent, which had 3 pointers and now has 4.',
      difficulty: 'hard'
    },
    {
      id: 't09-bplus-trees-q15',
      type: 'mcq',
      question: 'In find(V), at a nonleaf node, V equals key Ki. Which pointer is followed?',
      options: ['Pi', 'Pi−1', 'The last non-null pointer', 'Pi+1'],
      answer: 3,
      explanation: 'Pi+1 leads to keys ≥ Ki, so equal values go right.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-q16',
      type: 'mcq',
      question: 'Deleting "Srinivasan" from Figure 11.13 (n = 4) leaves the leaf [Wu]. What happens to this leaf?',
      options: [
        'It borrows Singh from its left sibling',
        'It is merged with its left sibling, giving [Mozart, Singh, Wu]',
        'Nothing; one value is allowed',
        'The tree is rebuilt'
      ],
      answer: 1,
      explanation: '1 < ⌈3/2⌉ = 2, so it is underfull. Left sibling [Mozart, Singh] + [Wu] = 3 values fit in one leaf, so they are merged and the right leaf is deleted.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-q17',
      type: 'mcq',
      question: 'Continuing the deletion of "Srinivasan": the internal node that held [Srinivasan] is left with one pointer, and its sibling [Califieri | Einstein | Gold] has 4 pointers. Why is redistribution used instead of merging?',
      options: [
        'Because siblings are never merged at the internal level',
        'Because together they have 5 pointers, more than the maximum of 4',
        'Because the root cannot change',
        'Because Gold is not in a leaf'
      ],
      answer: 1,
      explanation: '1 + 4 = 5 pointers > n = 4, so they cannot fit in one node. A pointer is borrowed; Gold moves up to the root and Mozart moves down.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-q18',
      type: 'mcq',
      question: 'After deleting "Singh" and "Wu" from Figure 11.16 (leaves ... [Gold, Katz, Kim] [Mozart, Singh, Wu], parent [Mozart]), what are the last two leaves and the parent key?',
      options: [
        '[Gold, Katz, Kim, Mozart], parent removed',
        '[Gold, Katz] [Kim, Mozart], parent key Kim',
        '[Gold] [Katz, Kim, Mozart], parent key Katz',
        '[Gold, Katz, Kim] [Mozart], parent key Mozart'
      ],
      answer: 1,
      explanation: '[Mozart] is underfull; 3 + 1 = 4 values do not fit in one leaf, so Kim is borrowed: [Gold, Katz] and [Kim, Mozart], and the separator changes from Mozart to Kim (Figure 11.17).',
      difficulty: 'hard'
    },
    {
      id: 't09-bplus-trees-q19',
      type: 'mcq',
      question: 'Deleting "Gold" from Figure 11.17 causes merges up to the root. What is the final root?',
      options: ['[Gold]', '[Kim]', '[Califieri | Einstein | Gold]', '[Califieri | Einstein | Katz]'],
      answer: 2,
      explanation: '[Katz] merges with [Kim, Mozart]; the parent [Kim] becomes underfull and merges with [Califieri | Einstein], pulling Gold down; the old root is left with one child and is removed (Figure 11.18).',
      difficulty: 'hard'
    },
    {
      id: 't09-bplus-trees-q20',
      type: 'mcq',
      question: 'Roughly how many node accesses does a balanced binary tree need for a lookup among 1,000,000 records?',
      options: ['4', '10', '20', '1,000'],
      answer: 2,
      explanation: 'log2(1,000,000) ≈ 20 (2^20 = 1,048,576), versus about 4 for a B+-tree with n = 100.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-q21',
      type: 'mcq',
      question: 'How does a B-tree differ from a B+-tree?',
      options: [
        'A B-tree is unbalanced',
        'A B-tree stores each search key only once, with extra record pointers in nonleaf nodes',
        'A B-tree stores records only in nonleaf nodes',
        'A B-tree has no leaf chaining and no nonleaf nodes'
      ],
      answer: 1,
      explanation: 'A B-tree eliminates redundant key storage; nonleaf nodes therefore need extra pointers Bi to records/buckets, reducing fanout.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-q22',
      type: 'mcq',
      question: 'In a B-tree, when key Ki in a nonleaf node is deleted, what replaces it?',
      options: [
        'The largest key in the subtree of Pi',
        'Nothing; the slot is left empty',
        'The smallest key in the subtree of Pi+1',
        'The key from the parent node'
      ],
      answer: 2,
      explanation: 'The book: the smallest search key appearing in the subtree of pointer Pi+1 is moved into the field formerly occupied by Ki.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-q23',
      type: 'mcq',
      question: 'With n = 5, a full leaf (4 values) receives a new value and splits. How many values are in the original and in the new leaf?',
      options: ['2 and 3', '3 and 2', '4 and 1', '1 and 4'],
      answer: 1,
      explanation: 'n = 5 values in total; the first ⌈5/2⌉ = 3 stay, the remaining 2 go to the new leaf (both ≥ the minimum of 2).',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-t1',
      type: 'tf',
      question: 'In a B+-tree every path from the root to a leaf has the same length.',
      answer: true,
      explanation: 'That is the balance property; "B" stands for balanced.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-t2',
      type: 'tf',
      question: 'The root of a B+-tree with n = 10 must contain at least 5 pointers.',
      answer: false,
      explanation: 'The root only needs at least 2 pointers (unless it is the only node); the ⌈n/2⌉ rule applies to other nonleaf nodes.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-t3',
      type: 'tf',
      question: 'The last pointer Pn of a leaf node points to the next leaf in search-key order.',
      answer: true,
      explanation: 'Chaining the leaves allows efficient sequential processing and range queries.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-t4',
      type: 'tf',
      question: 'When a leaf node splits, the smallest key of the new leaf is moved to the parent and removed from the leaf.',
      answer: false,
      explanation: 'For leaves the key is copied: it stays in the leaf (every key must appear in a leaf). Only in a nonleaf split is the middle key moved up and removed.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-t5',
      type: 'tf',
      question: 'A B+-tree grows taller only when the root node is split.',
      answer: true,
      explanation: 'A root split creates a new root with two children, making the tree one level deeper; this keeps the tree balanced.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-t6',
      type: 'tf',
      question: 'After deletions, a search-key value may appear in a nonleaf node of a B+-tree even though it is not present in any leaf.',
      answer: true,
      explanation: 'In Figure 11.18, Gold has been deleted from the leaves but still appears in the root.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-t7',
      type: 'tf',
      question: 'If entries are inserted into a B+-tree in sorted order, nodes end up more than two-thirds full on average.',
      answer: false,
      explanation: 'Random-order insertion gives more than 2/3 full on average; sorted-order insertion leaves nodes only half full.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-t8',
      type: 'tf',
      question: 'The worst-case number of I/O operations for an insertion into a B+-tree is proportional to log⌈n/2⌉(N).',
      answer: true,
      explanation: 'Cost is proportional to the tree height; deletion has the same bound if keys are unique (or a uniquifier is used).',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-t9',
      type: 'tf',
      question: 'Making a nonunique search key unique by adding a uniquifier attribute lets a record\'s leaf entry be found with a single root-to-leaf traversal on deletion.',
      answer: true,
      explanation: 'The composite (key, uniquifier) value is unique, so no scan across many leaf entries is needed.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-t10',
      type: 'tf',
      question: 'In a B+-tree file organization the leaf nodes store pointers to records, just as in a B+-tree index.',
      answer: false,
      explanation: 'In B+-tree file organization, leaf nodes store the records themselves; leaves still must be at least half full.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-t11',
      type: 'tf',
      question: 'Because each key appears only once, a B-tree always has smaller height than the equivalent B+-tree.',
      answer: false,
      explanation: 'B-tree nonleaf nodes have extra pointers, so fanout is smaller and the B-tree may be deeper. Lookup is faster for some keys and slower for others.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-t12',
      type: 'tf',
      question: 'Flash memory permits in-place physical updates of data, so B+-tree updates on flash are cheaper than on disk.',
      answer: false,
      explanation: 'Flash does not allow in-place physical updates: each update is a copy + write of a block, and the old block must be erased (about 1 ms).',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-t13',
      type: 'tf',
      question: 'With fanout 100, only about 1 in 100 to 1 in 50 insertions cause a node split.',
      answer: true,
      explanation: 'So on average an insert needs just a little more than one I/O to write updated blocks.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-t14',
      type: 'tf',
      question: 'When a B+-tree node becomes underfull on deletion, merging with a sibling is attempted when the entries of both fit into a single node; otherwise entries are redistributed.',
      answer: true,
      explanation: 'That is the logic of delete_entry in Figure 11.19.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-t15',
      type: 'tf',
      question: 'Some database systems recommend dropping secondary indices before inserting a very large number of tuples and re-creating them afterwards.',
      answer: true,
      explanation: 'This takes advantage of efficient bulk-loading (sort + bottom-up construction); the primary-key index is kept.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-f1',
      type: 'fill',
      question: 'The number of pointers in a B+-tree node is called the ____ of the node.',
      answer: ['fanout', 'fan-out'],
      explanation: 'B+-trees have large fanout, which makes them fat and short.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-f2',
      type: 'fill',
      question: 'In a B+-tree of order n, each non-root leaf holds at least ____ values.',
      answer: ['⌈(n−1)/2⌉', '⌈(n-1)/2⌉', 'ceil((n-1)/2)', '(n-1)/2', '(n−1)/2'],
      explanation: 'Leaves hold ⌈(n−1)/2⌉ to n−1 values.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-f3',
      type: 'fill',
      question: 'Each non-root nonleaf node of a B+-tree of order n has at least ____ pointers.',
      answer: ['⌈n/2⌉', 'ceil(n/2)', 'n/2'],
      explanation: 'Nonleaf nodes hold ⌈n/2⌉ to n pointers.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-f4',
      type: 'fill',
      question: 'Combining an underfull node with a sibling node during deletion is called ____.',
      answer: ['coalescing', 'merging', 'coalesce', 'merge'],
      explanation: 'If the entries do not fit in one node, redistribution is used instead.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-f5',
      type: 'fill',
      question: 'An extra attribute such as a record-id added to a nonunique search key to make it unique is called a ____ attribute.',
      answer: ['uniquifier'],
      explanation: 'Searches on the original key ignore the uniquifier.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-f6',
      type: 'fill',
      question: 'A query that finds all records with search-key values between L and U is called a ____ query.',
      answer: ['range'],
      explanation: 'printRange(L, U) calls find(L) and scans the leaves until a key > U.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-f7',
      type: 'fill',
      question: 'For a B+-tree with n = 100 and 1,000,000 keys, a lookup accesses at most ____ nodes.',
      answer: ['4', 'four'],
      explanation: '⌈log50(1,000,000)⌉ = 4; with the root cached, typically 3 or fewer disk reads.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-f8',
      type: 'fill',
      question: 'Building a B+-tree from sorted entries by first creating the leaf level and then each higher level from the minimum values of the level below is called ____ construction.',
      answer: ['bottom-up', 'bottom up'],
      explanation: 'It is much faster than inserting entries one by one, especially in random order.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-f9',
      type: 'fill',
      question: 'With n = 6, the largest number of search-key values a two-level B+-tree (root plus leaves) can hold is ____.',
      answer: ['30', 'thirty'],
      explanation: 'Root up to 6 pointers × up to 5 values per leaf = 30.',
      difficulty: 'hard'
    },
    {
      id: 't09-bplus-trees-f10',
      type: 'fill',
      question: 'For n = 4 and N = 10,000 search keys, the upper bound on the B+-tree path length is ____.',
      answer: ['14', 'fourteen'],
      explanation: '⌈log2(10,000)⌉ = 14 since 2^13 = 8,192 < 10,000 ≤ 16,384.',
      difficulty: 'medium'
    },
    {
      id: 't09-bplus-trees-f11',
      type: 'fill',
      question: 'A tree index in which each search-key value appears only once and nonleaf nodes carry extra record pointers is called a ____.',
      answer: ['B-tree', 'B tree', 'btree'],
      explanation: 'In practice most systems use B+-trees, even if they call them B-trees.',
      difficulty: 'easy'
    },
    {
      id: 't09-bplus-trees-f12',
      type: 'fill',
      question: 'When an overfull nonleaf node with n = 4 splits (5 pointers), the original node keeps the first ____ pointers.',
      answer: ['3', 'three'],
      explanation: '⌈(n+1)/2⌉ = ⌈5/2⌉ = 3 pointers stay, 2 move to the new node, and the key between the groups moves up (Gold in the Lamport example).',
      difficulty: 'hard'
    }
  ]
} satisfies Topic
