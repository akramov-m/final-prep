import type { Topic } from '@/types/content'

export default {
  id: 't05-storage',
  order: 5,
  title: 'Storage and File Structure',
  slideFile: '05_Storage.pdf',
  summary:
    'Below the logical model, a database lives on physical storage media that differ in **speed, cost per byte and reliability**. This topic (Silberschatz Ch. 10) covers the storage hierarchy, magnetic disks and flash, disk performance measures (seek time, rotational latency, access time, transfer rate, MTTF), techniques for faster block access, the reliability motivation for RAID, and how records are laid out in files: fixed- and variable-length records, the slotted page, heap/sequential/hashing/multitable clustering file organizations, and the data dictionary.',
  minutes: 60,
  objectives: [
    'Order the storage media hierarchy (cache, main memory, flash, magnetic disk, optical disk, tape) by speed and cost, and classify them as primary/secondary/tertiary and volatile/nonvolatile.',
    'Describe the physical structure of a magnetic disk: platter, track, sector, cylinder, read-write head, disk arm, disk controller.',
    'Compute average rotational latency, access time and MTTF-based failure estimates from given disk parameters.',
    'Explain buffering, read-ahead, scheduling (elevator algorithm), file organization/extents, nonvolatile write buffers and log disks as ways to speed up block access.',
    'Explain how NAND flash differs from disks: page reads, erase blocks, remapping, wear leveling and the flash translation layer.',
    'Explain why a large array of disks needs redundancy and what mirroring is.',
    'Lay out fixed-length records (records per block, deletion, free list) and variable-length records (offset/length pairs, null bitmap, slotted-page structure).',
    'Compare heap, sequential, hashing and multitable clustering file organizations and list what the data dictionary stores.'
  ],
  sections: [
    {
      heading: 'Overview of physical storage media',
      body:
        'Storage media are classified by **speed of access**, **cost per unit of data**, and **reliability**. The media typically available are:\n\n**Cache** - fastest and most costly; small; managed by the computer hardware (the DBMS does not manage it, but implementors design query-processing data structures with cache effects in mind).\n\n**Main memory** - where data being operated on reside; machine instructions operate on it. It may hold several GB (or hundreds of GB on servers) but is usually too small or too expensive for the whole database, and its contents are **lost on power failure or system crash**.\n\n**Flash memory** - **nonvolatile** (retains data when power is off), cheaper per byte than main memory. Two types: **NAND** (much higher capacity per cost; used in cameras, phones, USB keys, laptops) and **NOR**. Disk-drive replacements built from flash are **solid-state drives (SSDs)**; flash is also used in servers to cache frequently used data.\n\n**Magnetic-disk storage** - the **primary medium for long-term online storage**; usually the entire database is on disk. Data must be moved from disk to main memory to be accessed, and modified data must be written back. Disk storage survives power failures and system crashes (disk failures themselves are much rarer than system crashes).\n\n**Optical storage** - CD (about 700 MB), DVD (4.7 or 8.5 GB per side, up to 17 GB two-sided), Blu-ray (27 GB per layer, 54 GB double-layer); read by a laser. CD-ROM/DVD-ROM are read-only; CD-R, DVD-R, DVD+R are **write-once, read-many (WORM)**; CD-RW, DVD-RW, DVD+RW, DVD-RAM can be rewritten. **Jukeboxes** load disks into drives with a robot arm.\n\n**Tape storage** - used mainly for **backup and archival** data; cheaper than disk but much slower because it must be read **sequentially** from the beginning, so it is called **sequential-access storage** (disk is **direct-access storage**). Tapes hold 40-300 GB, are removable, and tape libraries hold hundreds of terabytes or even petabytes (e.g., satellite data).',
      callouts: [
        {
          tone: 'info',
          title: 'Units',
          text: '1 terabyte = 10^12 bytes; 1 petabyte = 10^15 bytes.'
        }
      ],
      uz: "Saqlash vositalari tezlik, narx va ishonchlilik bo'yicha farqlanadi. Kesh va asosiy xotira eng tez, lekin qimmat va elektr o'chsa ma'lumot yo'qoladi. Disk - butun bazani uzoq saqlash uchun asosiy vosita. Lenta (tape) arzon, lekin ketma-ket o'qiladi, shuning uchun zaxira (backup) uchun ishlatiladi."
    },
    {
      heading: 'The storage hierarchy and volatility',
      body:
        'The media form a hierarchy (Figure 10.1), from top to bottom: **cache -> main memory -> flash memory -> magnetic disk -> optical disk -> magnetic tapes**. Higher levels are **faster but more expensive**; moving down, **cost per bit decreases while access time increases**. This trade-off is reasonable: if one device were both faster and cheaper than another, nobody would use the slower, more expensive one (paper tape and core memory are now in museums).\n\nThe hierarchy is also split into three levels:\n\n**Primary storage** - the fastest media: cache and main memory.\n\n**Secondary storage (online storage)** - the next level: magnetic disks (and flash).\n\n**Tertiary storage (offline storage)** - the lowest level: magnetic tape and optical-disk jukeboxes.\n\n**Volatility**: **volatile storage** loses its contents when power is removed. In the hierarchy, everything **from main memory up is volatile**; everything **below main memory (flash and down) is nonvolatile**. Data must be written to nonvolatile storage for safekeeping.',
      callouts: [
        {
          tone: 'tip',
          title: 'Remember',
          text: 'Primary = cache + main memory (volatile). Secondary/online = disk. Tertiary/offline = tape + optical jukeboxes. Flash is nonvolatile even though it is "memory".'
        }
      ],
      uz: "Ierarxiya: kesh, asosiy xotira, flesh, magnit disk, optik disk, lenta. Yuqoriga chiqqan sari tezroq va qimmatroq. Birlamchi (primary) - kesh va xotira; ikkilamchi (online) - disk; uchlamchi (offline) - lenta va optik jukebox. Asosiy xotira va undan yuqorisi volatile (tok o'chsa o'chadi)."
    },
    {
      heading: 'Physical characteristics of magnetic disks',
      body:
        'Each **platter** is flat and circular; both surfaces are covered with magnetic material and made of rigid metal or glass. A drive motor spins it at constant high speed (usually 60, 90 or 120 revolutions per second; 250 rps disks exist). A **read-write head** sits just above the surface.\n\nThe surface is divided into **tracks**, which are subdivided into **sectors**. A **sector is the smallest unit of information that can be read from or written to the disk** (typically **512 bytes**). Typical numbers: 50,000-100,000 tracks per platter, 1-5 platters per disk, 500-1000 sectors per inner track and 1000-2000 per outer track (outer tracks are longer and hold more sectors).\n\nAll heads are mounted on a single **disk arm** and move together. Platters on a spindle plus heads on the arm form the **head-disk assembly**. When one head is on track i, all heads are on track i of their platters, so the **i-th tracks of all platters form the i-th cylinder**. Today 3.5-inch platters dominate: cheaper and faster seeks (shorter seek distances) than older large disks (up to 14 inches).\n\nThe head floats only **microns** above the surface on the breeze of the spinning disk. A **head crash** (head touching the surface) can scrape off the recording medium and destroy data; thin-film metal media in current disks are much less susceptible than old oxide-coated disks.',
      points: [
        '**Disk controller** - interface between computer and disk hardware (built into the drive today). Accepts high-level read/write-sector commands and moves the arm.',
        '**Checksums** - the controller attaches a checksum to every written sector and recomputes it on read; on mismatch it retries, and signals a **read failure** if the error persists.',
        '**Remapping of bad sectors** - a damaged sector is logically mapped to a different physical location from a pool of spare sectors.',
        '**Interfaces** - SATA (Serial ATA; older PATA/IDE), SCSI ("scuzzy"), SAS (Serial Attached SCSI), Fibre Channel; external disks use USB or IEEE 1394 FireWire.',
        '**Storage area network (SAN)** - many disks connected by a high-speed network to many servers, usually organized as RAID; still uses SCSI/SAS/Fibre Channel protocols. Disks can be shared and kept in a central server room.',
        '**Network attached storage (NAS)** - like SAN but provides a **file system interface** (NFS or CIFS) instead of appearing as a large disk.'
      ],
      uz: "Disk plastinalardan (platter) iborat; sirt treklarga, treklar sektorlarga bo'linadi. Sektor - o'qish/yozishning eng kichik birligi (odatda 512 bayt). Barcha plastinalardagi bir xil raqamli treklar silindr deyiladi. Disk kontrolleri checksum hisoblaydi va buzilgan sektorlarni boshqa joyga ko'chiradi."
    },
    {
      heading: 'Performance measures of disks',
      body:
        'The main measures are **capacity, access time, data-transfer rate and reliability**.\n\n**Access time** = time from issuing a read/write request until data transfer begins = **seek time + rotational latency**. Typical access time: **8 to 20 ms**.\n\n**Seek time** - time to reposition the arm over the correct track; grows with distance; 2 to 30 ms. **Average seek time** is the average over uniformly distributed random requests. Ignoring start/stop time and assuming equal sectors per track, it is **one-third of the worst-case seek time**; taking those factors into account it is about **one-half of the maximum seek time**. Typical average seek: 4 to 10 ms.\n\n**Rotational latency** - time waiting for the desired sector to rotate under the head. Speeds range from 5400 rpm (90 rps) to 15,000 rpm (250 rps), i.e. **11.1 ms to 4 ms per rotation**. On average half a rotation is needed, so **average latency = one-half of the time for a full rotation**.\n\n**Data-transfer rate** - rate at which data can be read or written once transfer begins: max 25 to 100 MB/s; much lower on inner tracks (a 100 MB/s disk may sustain about 30 MB/s on inner tracks).\n\n**Mean time to failure (MTTF)** - average time the system is expected to run continuously without failure. Vendors claim 500,000 to 1,200,000 hours (about 57 to 136 years), but this is computed from the failure probability of **new** disks: with 1000 new disks and MTTF 1,200,000 hours, on average **one of them fails within 1200 hours**. It does **not** mean a disk lasts 136 years; expected life is about **5 years**.',
      callouts: [
        {
          tone: 'example',
          title: 'Worked example: access time',
          text: 'A 15,000 rpm disk turns 250 times per second, so one rotation = 1/250 s = 4 ms and average latency = 2 ms. With average seek time 4 ms, average access time = 4 + 2 = 6 ms.\n\nA 5400 rpm disk: 5400/60 = 90 rps, rotation = 11.1 ms, average latency = 5.55 ms. With average seek 8 ms, access time = 8 + 5.55 = 13.55 ms.\n\nA 7200 rpm disk: 120 rps, rotation = 8.33 ms, average latency = 4.17 ms.'
        },
        {
          tone: 'example',
          title: 'Worked example: MTTF of new disks',
          text: 'MTTF / number of disks = expected time until the first failure in the group. 1,200,000 hours / 1000 disks = 1200 hours.'
        },
        {
          tone: 'info',
          title: 'Interface transfer rates (from the text)',
          text: 'SATA 150 MB/s; SATA-II 3Gb 300 MB/s; PATA 5 133 MB/s; Ultra320 SCSI 320 MB/s; SAS 3 or 6 Gb/s; Fibre Channel FC 2-Gb / 4-Gb up to 256 / 512 MB/s. An interface rate is shared among all disks attached to it, except serial interfaces, which allow only one disk per interface.'
        }
      ],
      uz: "Kirish vaqti (access time) = qidirish vaqti (seek) + aylanish kechikishi (rotational latency). O'rtacha kechikish - bitta to'liq aylanish vaqtining yarmi. MTTF - disk o'rtacha qancha vaqt buzilmasdan ishlashi; lekin 1 200 000 soat disk 136 yil ishlaydi degani emas, bu yangi disklar uchun hisoblangan."
    },
    {
      heading: 'Optimization of disk-block access',
      body:
        'Disk I/O requests come from the file system and the OS virtual memory manager and address a **block number**. A **block** is a logical unit of a fixed number of **contiguous sectors** (512 bytes to several KB); data move between disk and memory in blocks. **Page** is often used as a synonym for block (but not in flash).\n\nIn a **sequential access pattern**, successive requests are for successive blocks on the same or adjacent tracks: only the first block needs a full seek. In a **random access pattern**, each request needs a seek; a single disk can serve only about **100 to 200 random block accesses per second**, so the effective transfer rate is far lower than for sequential access.\n\nTechniques for faster access:',
      points: [
        '**Buffering** - blocks read from disk are kept in an in-memory buffer to satisfy future requests (done by both OS and DBMS).',
        '**Read-ahead** - when a block is accessed, consecutive blocks from the same track are also read into memory even without a pending request; great for sequential access, not useful for random access.',
        '**Scheduling** - order requests to minimize arm movement. The **elevator algorithm**: the arm moves in one direction, stopping at every track with a request, until no requests remain farther in that direction; then it reverses. Disk controllers usually do this reordering.',
        '**File organization** - place blocks the way they are expected to be accessed (sequential files on adjacent cylinders). Modern OSes allocate several consecutive blocks at a time (an **extent**), so sequential access needs one seek per extent. Small appends cause **fragmentation**; backup-and-restore or defragmentation utilities fix it.',
        '**Nonvolatile write buffers (NVRAM)** - battery-backed RAM or flash. The controller writes the block to NVRAM and immediately reports success; the data go to disk later (when idle or when NVRAM is full). After a crash, pending NVRAM writes are flushed. Common in RAID controllers.',
        '**Log disk** - a disk devoted to a **sequential log**; no seeks, so writes are several times faster than random writes. Data are written to their real location later, possibly reordered. File systems that do this are **journaling file systems**; they allow quick restart without a full file-system consistency check.'
      ],
      callouts: [
        {
          tone: 'warning',
          title: 'Why journaling matters',
          text: 'Older file systems allowed write reordering without a log. If a linked-list pointer was written before the new node and the system crashed, the pointer would point to junk, corrupting the structure; a slow consistency check was needed on every restart. Note that applications\' own writes are usually not journaled; DBMSs do their own logging (Ch. 16).'
        }
      ],
      uz: "Blok - bir nechta ketma-ket sektorlardan iborat mantiqiy birlik. Tezlashtirish usullari: buferlash, oldindan o'qish (read-ahead), so'rovlarni tartiblash (lift algoritmi), fayl bloklarini ketma-ket joylash, NVRAM yozish buferi va log disk. Tasodifiy kirishda disk sekundiga faqat 100-200 ta blokni o'qiy oladi."
    },
    {
      heading: 'Flash storage',
      body:
        '**NOR flash** allows random access to individual words with read time comparable to main memory. **NAND flash** reads a whole **page** (512 to 4096 bytes) at a time, like a disk sector, but is much cheaper and higher-capacity, so it is by far the more widely used.\n\nNAND storage offers the same block interface as disk. A page read takes about **1-2 microseconds** versus **5-10 ms** for a random disk access. Plain flash transfer rates are lower than disks (about 20 MB/s; newer 100-200 MB/s), but SSDs use many chips in parallel to exceed 200 MB/s.\n\n**Writes are complicated**: writing a page takes a few microseconds, but a written page **cannot be overwritten directly**; it must be **erased** first. Erasing works on an **erase block** (many pages) and takes about **1-2 ms**. Each page can be erased only about **100,000 to 1,000,000 times**.',
      points: [
        '**Remapping** - logical page numbers map to physical pages; an updated logical page is written to an already-erased physical page and the old one is marked deleted. The mapping is kept in an in-memory **translation table**.',
        '**Garbage collection of blocks** - blocks with many deleted pages are periodically erased after copying their live pages elsewhere.',
        '**Wear leveling** - spread erase operations evenly: heavily erased pages get **cold data** (rarely updated), lightly erased pages get **hot data** (frequently updated).',
        '**Flash translation layer** - software layer doing all the above, so flash looks identical to a (much faster) magnetic disk to file systems and the DBMS.',
        '**Hybrid disk drives** - hard disks with a small flash cache for frequently accessed, rarely updated data.'
      ],
      uz: "NAND flesh sahifa bo'yicha o'qiladi va diskdan ancha tez (mikrosekundlar). Lekin yozilgan sahifani to'g'ridan-to'g'ri qayta yozib bo'lmaydi - avval butun erase block o'chiriladi. Har sahifani cheklangan marta o'chirish mumkin, shuning uchun wear leveling va flash translation layer ishlatiladi."
    },
    {
      heading: 'RAID: reliability via redundancy',
      body:
        '**RAID (redundant arrays of independent disks)** is a family of disk-organization techniques for better **performance** (parallel reads/writes across many disks) and **reliability** (redundant information on multiple disks). The I originally meant **inexpensive**; today RAID is used for reliability, performance and easier management, not for cost.\n\n**Reliability problem**: the chance that **some** disk in a set of N fails is much higher than for one disk. If one disk has MTTF 100,000 hours (about 11 years), then in an array of 100 disks the MTTF of **some** disk is **100,000 / 100 = 1000 hours, about 42 days**. Without redundancy, that is an unacceptable rate of data loss.\n\n**Solution: redundancy** - store extra information, not needed normally, that can rebuild lost data after a disk failure. This raises the **effective** MTTF (counting only failures that lose data or make it unavailable).\n\nThe simplest but most expensive redundancy is **mirroring (shadowing)**: duplicate every disk, so one logical disk consists of two physical disks and every write is carried out on both.',
      callouts: [
        {
          tone: 'example',
          title: 'Formula',
          text: 'MTTF of some disk in an array of N independent disks = MTTF of one disk / N.\n100,000 h / 100 = 1000 h (about 42 days).'
        },
        {
          tone: 'info',
          title: 'Coverage note',
          text: 'The pages in this slide pack stop right after mirroring is introduced (Section 10.3.1); the RAID levels and the buffer manager (Section 10.8) are not included here. The Week 12 lecture slides may cover more.'
        }
      ],
      uz: "Ko'p diskli tizimda biror diskning buzilish ehtimoli katta: 100 000 soatlik 100 ta diskdan biri o'rtacha 1000 soatda (42 kun) buziladi. Yechim - ortiqcha ma'lumot (redundancy) saqlash. Eng oddiy usul - ko'zgulash (mirroring): har bir disk nusxalanadi va har yozish ikkala diskka bajariladi."
    },
    {
      heading: 'Tertiary storage: magnetic tape',
      body:
        'Once positioned, tape drives write at densities and speeds approaching disks, but positioning is slow. Formats: DAT (a few GB), DLT (10-40 GB), Ultrium (100 GB+), Ampex helical scan (330 GB). Transfer rates are a few to tens of MB/s. Good tape drives read back just-written data to verify it, but tapes can be read/written reliably only a limited number of times.\n\n**Tape jukeboxes** hold many tapes and a few drives; they store up to many **petabytes** with access times of **seconds to a few minutes** (satellite imaging, TV video libraries). Some formats (Accelis) seek faster (tens of seconds); most trade speed for capacity, ideal for backup. Tape drives and libraries are expensive, so **backing up to disk** has become a cost-effective alternative.',
      uz: "Lenta katta hajmli va arzon, lekin joylashtirish sekin. Lenta jukeboxlari petabaytlab ma'lumot saqlaydi, kirish vaqti sekundlardan daqiqalargacha. Hozir zaxira nusxani diskka olish ham arzon muqobil bo'lib qoldi."
    },
    {
      heading: 'File organization and fixed-length records',
      body:
        'A database is mapped to OS **files** on disk. A file is a **sequence of records**, mapped onto **blocks** (the unit of storage allocation and data transfer; most DBs use **4 to 8 KB** blocks). Assumptions: **no record is larger than a block**, and **each record is entirely contained in one block**.\n\nExample: instructor(ID varchar(5), name varchar(20), dept_name varchar(20), salary numeric(8,2)). With 1 byte per character, 8 bytes for numeric(8,2), and the maximum size allocated for each field, a record is **5 + 20 + 20 + 8 = 53 bytes**. Storing records back to back has two problems: (1) unless the block size is a multiple of 53, some records **cross block boundaries** (two block accesses), and (2) **deletion** is hard.\n\nFix for (1): store only **floor(block size / record size)** records per block and leave the remainder unused.\n\nFor deletion: moving every following record up is expensive; moving the **last record** into the hole is cheaper; but moving records at all costs block accesses. Since insertions are more frequent than deletions, leave the hole open and reuse it later. A simple deleted-marker is not enough (holes are hard to find), so the **file header** stores the address of the first deleted record, which stores the address of the next, and so on: a linked list called the **free list**. Insertion takes the record the header points to and advances the header; if the list is empty the record goes at the end of the file. This works neatly because a freed slot is exactly the size of a new record.',
      callouts: [
        {
          tone: 'example',
          title: 'Practice: records per block',
          text: 'Block 4096 bytes, record 53 bytes: floor(4096 / 53) = 77 records per block (77 x 53 = 4081), 15 bytes unused per block. A file of 10,000 records needs ceil(10,000 / 77) = 130 blocks.'
        }
      ],
      uz: "Fayl - yozuvlar ketma-ketligi; yozuvlar bloklarga joylanadi. Qat'iy uzunlikdagi yozuvda (masalan 53 bayt) blokka butun sondagi yozuv sig'diriladi: blok hajmi / yozuv hajmi (pastga yaxlitlab). O'chirilgan yozuvlar fayl sarlavhasidan boshlanuvchi bog'langan ro'yxatda - free list - saqlanadi."
    },
    {
      heading: 'Variable-length records',
      body:
        'Variable-length records arise from: **multiple record types in one file**, **variable-length fields** (varchar), and **repeating fields** (arrays, multisets). Two problems: represent one record so attributes are easy to extract, and store variable-length records in a block so records are easy to extract.\n\n**Record representation**: an initial **fixed-length part** followed by the variable-length data. Fixed-length attributes (numbers, dates, char(n)) are stored directly. Each variable-length attribute is represented in the fixed part by an **(offset, length)** pair: where its data begin within the record and how many bytes it takes. The actual strings follow the fixed part.\n\nA **null bitmap** shows which attributes are null (bit = 1 means null; that attribute\'s stored value is ignored). Some representations put the bitmap first and store nothing at all for null attributes: saves space at the cost of more work to extract attributes, useful when records have many mostly-null fields.',
      callouts: [
        {
          tone: 'example',
          title: 'Figure 10.8 decoded',
          text: 'Record (10101, Srinivasan, Comp. Sci., 65000), offset and length 2 bytes each (4 bytes per pair):\nBytes 0-3: (21, 5) for ID\nBytes 4-7: (26, 10) for name\nBytes 8-11: (36, 10) for dept_name\nBytes 12-19: salary 65000 (8 bytes)\nByte 20: null bitmap 0000\nBytes 21-25: "10101"; 26-35: "Srinivasan"; 36-45: "Comp. Sci."\nIf salary were null, the 4th bit would be 1 and bytes 12-19 would be ignored.'
        }
      ],
      uz: "O'zgaruvchan uzunlikdagi yozuvda avval qat'iy qism keladi: har bir varchar maydon uchun (offset, length) jufti va qat'iy maydonlar qiymati. Keyin null bitmap va satrlarning o'zi. Null bitmapda 1 bo'lgan bit o'sha atribut null ekanini bildiradi."
    },
    {
      heading: 'Slotted-page structure and large objects',
      body:
        'The **slotted-page structure** organizes variable-length records inside a block (page = block). The **block header** contains: (1) the **number of record entries**, (2) the **end of free space**, and (3) an **array of entries with the location and size of each record**.\n\nRecords are allocated **contiguously from the end of the block** backwards; the **free space is contiguous** between the last header entry and the first record. **Insert**: allocate space at the end of free space and add a (size, location) entry to the header. **Delete**: free the space, mark the entry deleted (e.g., size = -1), and **move the records before it** so free space is again contiguous; update the end-of-free-space pointer. Records can grow or shrink the same way. Moving is cheap because blocks are small (4-8 KB).\n\n**No pointer may point directly to a record**; pointers point to the record\'s **header entry**. This **indirection** lets records move within the block (to avoid fragmentation) without breaking pointers.\n\n**Large objects** (images, audio, video; SQL **blob** and **clob**) can be far larger than a block. Most relational DBs limit a record to one block (simplifying buffer and free-space management), so large objects are stored in a **separate file** and the record keeps a **logical pointer** to them; they are often organized as **B+-tree file organizations** so whole objects or byte ranges can be read, inserted or deleted.',
      uz: "Slotted page - blok sarlavhasida yozuvlar soni, bo'sh joy oxiri va har bir yozuvning joyi/hajmi saqlanadi. Yozuvlar blok oxiridan boshlab joylanadi, bo'sh joy o'rtada. Ko'rsatkichlar yozuvning o'ziga emas, sarlavhadagi yozuvga ishora qiladi - shuning uchun yozuvlarni blok ichida siljitish mumkin. Katta obyektlar (blob/clob) alohida faylda saqlanadi."
    },
    {
      heading: 'Organization of records in files',
      body:
        'Ways to organize a relation\'s records in a file:\n\n**Heap file organization** - any record can be placed anywhere there is space; **no ordering**; typically one file per relation.\n\n**Sequential file organization** - records stored in sequential order of a **search key**.\n\n**Hashing file organization** - a **hash function** on some attribute decides which block holds the record (Chapter 11).\n\n**Multitable clustering file organization** - records of **several relations** in the same file, with **related records** (e.g., those that would match in a join) on the **same block**, so one I/O fetches related records of all relations.',
      uz: "Yozuvlarni faylda tartiblash usullari: heap (tartibsiz, istalgan bo'sh joyga), ketma-ket (qidiruv kaliti bo'yicha tartiblangan), xesh (xesh funksiya blokni tanlaydi) va ko'p jadvalli klasterlash (bog'liq yozuvlar bitta blokda)."
    },
    {
      heading: 'Sequential file organization',
      body:
        'A **sequential file** is designed for efficient processing of records **in sorted order of a search key**. A **search key** is any attribute or set of attributes; it **need not be the primary key or even a superkey**. Records are **chained by pointers** in search-key order, and are also stored **physically** in (or close to) search-key order to minimize block accesses. Benefits: sorted output for display and for some query-processing algorithms (Ch. 12).\n\nMaintaining physical order under insertions and deletions is hard. **Deletion**: use pointer chains. **Insertion**:\n1. Locate the record that comes **before** the new record in search-key order.\n2. If there is a **free record slot in the same block**, insert there; otherwise insert into an **overflow block**. Either way, **adjust pointers** to keep search-key order.\n\nExample: inserting (32222, Verdi, Music, 48000) into the instructor file sorted by ID puts Verdi in an overflow block, chained between 22222 Einstein and 32343 El Said.\n\nThis works well while few records are in overflow blocks; over time physical order and search-key order diverge and sequential processing slows, so the file must be **reorganized** (costly; do it when system load is low). If insertions are rare, the file can always be kept physically sorted and the pointer field is not needed.',
      uz: "Ketma-ket faylda yozuvlar qidiruv kaliti bo'yicha tartiblanadi va ko'rsatkichlar bilan zanjirlanadi. Qidiruv kaliti birlamchi kalit bo'lishi shart emas. Yangi yozuv o'zidan oldingi yozuv blokida joy bo'lsa o'sha yerga, aks holda overflow blokga qo'yiladi. Vaqt o'tib faylni qayta tartiblash (reorganization) kerak bo'ladi."
    },
    {
      heading: 'Multitable clustering file organization',
      body:
        'Small/embedded systems store each relation in its own OS file with simple fixed-length records: little code, fine for small data. Large DBMSs often take **one large OS file** and manage all relations inside it themselves. Even then, by default a block holds records of only one relation.\n\nFor the query **select dept_name, building, budget, ID, name, salary from department natural join instructor**, the worst case is one block read per record. A **multitable clustering file** stores each department tuple followed by the instructor tuples of that department (e.g., Comp. Sci./Taylor/100000 followed by Katz, Srinivasan, Brandt; then Physics/Watson/70000 followed by Gold). Reading one block brings in the department and its matching instructors, so the join needs far fewer block reads. The dept_name can be omitted from instructor records (inferred from the department record), and each record carries an identifier of its relation.\n\n**Trade-off**: other queries get slower. **select ∗ from department** now needs **more block accesses**, because each block holds fewer department records. To find all department records efficiently they can be **chained with pointers** (Figure 10.15). Whether to cluster depends on which queries the designer expects to be most frequent.',
      callouts: [
        {
          tone: 'tip',
          text: 'Clustering helps the join it was designed for and hurts scans of a single relation. That trade-off is the usual exam question.'
        }
      ],
      uz: "Ko'p jadvalli klasterlashda ikki jadvalning bog'liq yozuvlari (masalan bo'lim va uning o'qituvchilari) bitta blokda saqlanadi, shuning uchun join tez bajariladi. Lekin faqat bitta jadvalni o'qish (select ∗ from department) sekinlashadi, chunki har blokda o'sha jadval yozuvlari kamroq."
    },
    {
      heading: 'Data-dictionary storage',
      body:
        'Besides the relations themselves, the DBMS must keep **metadata** ("data about data"), such as relation schemas. Metadata are stored in the **data dictionary**, also called the **system catalog**.',
      points: [
        'Names of the relations',
        'Names of the attributes of each relation',
        'Domains and lengths of attributes',
        'Names of views defined on the database, and definitions of those views',
        'Integrity constraints (e.g., key constraints)',
        'Data on users: names of authorized users, and authorization and accounting information about users'
      ],
      uz: "Ma'lumotlar haqidagi ma'lumot - metadata. U data dictionary (tizim katalogi) da saqlanadi: jadval nomlari, atribut nomlari, domen va uzunliklar, view'lar, butunlik cheklovlari va foydalanuvchilar haqida ma'lumot."
    }
  ],
  keyTerms: [
    {
      term: 'Primary storage',
      definition: 'The fastest storage media at the top of the hierarchy: cache and main memory. Volatile.'
    },
    {
      term: 'Secondary storage',
      definition: 'The next level of the hierarchy, e.g. magnetic disks; also called online storage. Nonvolatile.'
    },
    {
      term: 'Tertiary storage',
      definition: 'The lowest level of the hierarchy, e.g. magnetic tape and optical-disk jukeboxes; also called offline storage.'
    },
    {
      term: 'Volatile storage',
      definition: 'Storage that loses its contents when power is removed: main memory and cache.',
      example: 'Main memory contents are lost on a power failure or crash; flash and disk are nonvolatile.'
    },
    {
      term: 'Flash memory',
      definition: 'Nonvolatile semiconductor memory, cheaper per byte than main memory; NAND (page-based, high capacity) and NOR (word-addressable) types.',
      example: 'USB keys, solid-state drives'
    },
    {
      term: 'Solid-state drive (SSD)',
      definition: 'A disk-drive replacement built from flash memory chips, often used in parallel for high transfer rates.'
    },
    {
      term: 'Sequential-access storage',
      definition: 'Storage that must be read in order from the beginning, such as tape; contrasted with direct-access storage such as disk.'
    },
    {
      term: 'WORM disk',
      definition: 'Write-once, read-many optical disk that can be written only once.',
      example: 'CD-R, DVD-R, DVD+R'
    },
    {
      term: 'Track',
      definition: 'A circular ring on a platter surface; tracks are subdivided into sectors.'
    },
    {
      term: 'Sector',
      definition: 'The smallest unit of information that can be read from or written to a disk; typically 512 bytes.'
    },
    {
      term: 'Cylinder',
      definition: 'The set of the i-th tracks of all platters, which the heads reach simultaneously because they move together on one arm.'
    },
    {
      term: 'Head crash',
      definition: 'Contact of the read-write head with the disk surface, which can scrape off the recording medium and destroy data.'
    },
    {
      term: 'Disk controller',
      definition: 'Interface between the computer and the disk hardware; executes read/write sector commands, computes checksums and remaps bad sectors.'
    },
    {
      term: 'Checksum',
      definition: 'A value computed from the data written to a sector and stored with it; recomputed on read to detect corruption.'
    },
    {
      term: 'Storage area network (SAN)',
      definition: 'Architecture where many disks are connected by a high-speed network to a number of servers, appearing as a large disk.'
    },
    {
      term: 'Network attached storage (NAS)',
      definition: 'Like SAN, but the networked storage provides a file-system interface using protocols such as NFS or CIFS.'
    },
    {
      term: 'Access time',
      definition: 'Time from when a read or write request is issued to when data transfer begins; seek time plus rotational latency (8 to 20 ms).'
    },
    {
      term: 'Seek time',
      definition: 'Time to reposition the disk arm over the correct track; 2 to 30 ms, average 4 to 10 ms.',
      example: 'Average seek is about 1/3 of worst case in theory, about 1/2 in practice.'
    },
    {
      term: 'Rotational latency',
      definition: 'Time spent waiting for the desired sector to rotate under the head; on average half a rotation.',
      example: '15,000 rpm = 4 ms per rotation, average latency 2 ms.'
    },
    {
      term: 'Data-transfer rate',
      definition: 'Rate at which data can be retrieved from or stored to the disk once transfer starts (25 to 100 MB/s max).'
    },
    {
      term: 'Mean time to failure (MTTF)',
      definition: 'Average time a disk (or system) is expected to run continuously without failure; a measure of reliability.',
      example: '1000 new disks with MTTF 1,200,000 h: one fails on average in 1200 h.'
    },
    {
      term: 'Block',
      definition: 'A logical unit of a fixed number of contiguous sectors; the unit of storage allocation and of data transfer between disk and memory.'
    },
    {
      term: 'Read-ahead',
      definition: 'Reading consecutive blocks into memory before they are requested, anticipating sequential access.'
    },
    {
      term: 'Elevator algorithm',
      definition: 'Disk-arm scheduling: the arm sweeps in one direction servicing every requested track, then reverses when no requests remain ahead.'
    },
    {
      term: 'Extent',
      definition: 'Multiple consecutive blocks allocated to a file at one time, so sequential access needs one seek per extent.'
    },
    {
      term: 'Fragmentation',
      definition: 'Scattering of a file\'s blocks all over the disk, e.g. after many small appends.'
    },
    {
      term: 'Nonvolatile RAM (NVRAM)',
      definition: 'Memory whose contents survive power failure (battery-backed RAM or flash), used as a write buffer so writes complete immediately.'
    },
    {
      term: 'Log disk',
      definition: 'A disk devoted to writing a sequential log, making writes fast because no seeks are needed.'
    },
    {
      term: 'Journaling file system',
      definition: 'A file system that writes a log (on a log disk or the same disk) so it can restart quickly without a full consistency check.'
    },
    {
      term: 'Erase block',
      definition: 'The group of flash pages erased together (about 1-2 ms); a flash page must be erased before it can be rewritten.'
    },
    {
      term: 'Wear leveling',
      definition: 'Evenly distributing erase operations across flash blocks by putting cold data on heavily erased pages and hot data on lightly erased ones.'
    },
    {
      term: 'Flash translation layer',
      definition: 'Software layer that handles remapping, erasing and wear leveling so flash looks like a magnetic disk to higher layers.'
    },
    {
      term: 'RAID',
      definition: 'Redundant arrays of independent (originally inexpensive) disks: disk organizations that improve performance and reliability.'
    },
    {
      term: 'Redundancy',
      definition: 'Extra information, not normally needed, stored so that data lost in a disk failure can be rebuilt.'
    },
    {
      term: 'Mirroring',
      definition: 'Duplicating every disk (also called shadowing): one logical disk is two physical disks and every write goes to both.'
    },
    {
      term: 'Free list',
      definition: 'Linked list of deleted (free) record slots in a file of fixed-length records, starting from an address in the file header.'
    },
    {
      term: 'Null bitmap',
      definition: 'Bits in a record showing which attributes are null; a 1 bit means the corresponding value is ignored.'
    },
    {
      term: 'Slotted-page structure',
      definition: 'Block layout with a header (number of entries, end of free space, array of record locations and sizes) and records packed from the end of the block.'
    },
    {
      term: 'Heap file organization',
      definition: 'Records can be placed anywhere in the file where there is space; no ordering.'
    },
    {
      term: 'Sequential file organization',
      definition: 'Records stored in order of a search key, chained by pointers, for efficient sorted processing.'
    },
    {
      term: 'Hashing file organization',
      definition: 'A hash function computed on an attribute determines the block in which a record is placed.'
    },
    {
      term: 'Search key',
      definition: 'Any attribute or set of attributes used to order a sequential file; need not be a primary key or superkey.'
    },
    {
      term: 'Overflow block',
      definition: 'Block where a new record goes in a sequential file when there is no free space in the block of its predecessor.'
    },
    {
      term: 'Multitable clustering file organization',
      definition: 'File organization that stores related records of two or more relations in each block, so a join can be processed with fewer block reads.'
    },
    {
      term: 'Metadata',
      definition: 'Data about data, such as relation schemas.'
    },
    {
      term: 'Data dictionary',
      definition: 'The structure, also called the system catalog, that stores relational schemas and other metadata.'
    }
  ],
  frameworks: [
    {
      title: 'Storage device hierarchy (fast/expensive to slow/cheap)',
      description: 'Moving down, cost per bit decreases and access time increases.',
      items: [
        { label: 'Cache', detail: 'primary, volatile' },
        { label: 'Main memory', detail: 'primary, volatile' },
        { label: 'Flash memory', detail: 'nonvolatile' },
        { label: 'Magnetic disk', detail: 'secondary / online' },
        { label: 'Optical disk', detail: 'jukeboxes are tertiary / offline' },
        { label: 'Magnetic tapes', detail: 'tertiary / offline, sequential access' }
      ],
      mnemonic: 'C-M-F-D-O-T: "Cats May Find Dogs On Tables"'
    },
    {
      title: 'Main measures of disk quality',
      items: [
        { label: 'Capacity' },
        { label: 'Access time', detail: 'seek time + rotational latency' },
        { label: 'Data-transfer rate', detail: 'MB/s once transfer begins' },
        { label: 'Reliability', detail: 'mean time to failure (MTTF)' }
      ]
    },
    {
      title: 'Disk performance formulas',
      items: [
        { label: 'Rotation time', detail: '60 / rpm seconds (e.g. 60/15000 = 4 ms)' },
        { label: 'Average rotational latency', detail: '1/2 x rotation time' },
        { label: 'Average seek time', detail: '1/3 of worst case (ideal), about 1/2 of maximum in practice' },
        { label: 'Access time', detail: 'seek time + rotational latency' },
        { label: 'MTTF of some disk among N', detail: 'MTTF of one disk / N' },
        { label: 'Records per block (fixed length)', detail: 'floor(block size / record size)' }
      ]
    },
    {
      title: 'Techniques to optimize disk-block access',
      items: [
        { label: 'Buffering', detail: 'keep blocks in memory for future requests' },
        { label: 'Read-ahead', detail: 'prefetch consecutive blocks' },
        { label: 'Scheduling', detail: 'elevator algorithm minimizes arm movement' },
        { label: 'File organization', detail: 'contiguous placement, extents, defragmentation' },
        { label: 'Nonvolatile write buffers', detail: 'NVRAM acknowledges writes immediately' },
        { label: 'Log disk', detail: 'sequential log writes; journaling file systems' }
      ],
      mnemonic: 'B-R-S-F-N-L: "Big Rocks Sink Fast, Not Leaves"'
    },
    {
      title: 'Flash memory mechanisms',
      items: [
        { label: 'Page read', detail: '1-2 microseconds; NAND reads whole pages' },
        { label: 'Erase before rewrite', detail: 'erase block, 1-2 ms; 100,000 to 1,000,000 erases per page' },
        { label: 'Logical-to-physical remapping', detail: 'in-memory translation table' },
        { label: 'Wear leveling', detail: 'cold data on worn pages, hot data on fresh pages' },
        { label: 'Flash translation layer', detail: 'makes flash look like a disk' }
      ]
    },
    {
      title: 'Slotted-page block header',
      items: [
        { label: 'Number of record entries' },
        { label: 'End of free space' },
        { label: 'Array of (location, size) for each record' }
      ]
    },
    {
      title: 'Sources of variable-length records',
      items: [
        { label: 'Multiple record types in one file' },
        { label: 'Variable-length fields', detail: 'e.g. varchar' },
        { label: 'Repeating fields', detail: 'arrays, multisets' }
      ]
    },
    {
      title: 'File organizations',
      items: [
        { label: 'Heap', detail: 'anywhere there is space; no order' },
        { label: 'Sequential', detail: 'sorted by search key, pointer chain, overflow blocks' },
        { label: 'Hashing', detail: 'hash function picks the block' },
        { label: 'Multitable clustering', detail: 'related records of several relations in one block' }
      ],
      mnemonic: 'H-S-H-M: "Heap, Sorted, Hashed, Mixed"'
    },
    {
      title: 'Data dictionary contents',
      items: [
        { label: 'Relation names' },
        { label: 'Attribute names of each relation' },
        { label: 'Domains and lengths of attributes' },
        { label: 'View names and definitions' },
        { label: 'Integrity constraints', detail: 'e.g. key constraints' },
        { label: 'User data', detail: 'authorized users, authorization and accounting information' }
      ]
    }
  ],
  examTips: [
    'Expect a numeric access-time problem: convert rpm to ms per rotation (60,000 / rpm ms), halve it for average latency, add the average seek time.',
    'MTTF problems: MTTF of some disk in an array = single-disk MTTF / N (100,000 h / 100 = 1000 h, about 42 days). Also know that a 1,200,000-hour MTTF does not mean a disk lives 136 years.',
    'Records-per-block problems: floor(block size / record size); number of blocks = ceil(records / records per block). Know why the instructor record is 53 bytes (5 + 20 + 20 + 8).',
    'Know the hierarchy order and which levels are primary/secondary/tertiary and volatile/nonvolatile; flash is nonvolatile and sits between main memory and disk.',
    'Sector = smallest readable/writable unit on disk; block = logical unit of several contiguous sectors and the unit of transfer; cylinder = i-th tracks of all platters.',
    'Be able to decode a variable-length record (offset, length pairs, fixed part, null bitmap) like Figure 10.8, and to list the three things in a slotted-page header.',
    'Why must pointers point to the slotted-page header entry rather than the record? So records can be moved inside the block without breaking pointers.',
    'Sequential file insertion: find the predecessor, use free space in its block or an overflow block, fix the pointer chain; eventually reorganize.',
    'Multitable clustering speeds up the clustered join but slows queries over a single relation such as select ∗ from department.',
    'Flash: pages cannot be overwritten in place; know erase block, remapping, wear leveling (hot vs cold data) and the flash translation layer.'
  ],
  quiz: [
    {
      id: 't05-storage-q1',
      type: 'mcq',
      question: 'Which ordering of storage media goes from fastest/most expensive to slowest/cheapest?',
      options: [
        'Main memory, cache, magnetic disk, flash, tape, optical disk',
        'Cache, main memory, flash memory, magnetic disk, optical disk, magnetic tape',
        'Cache, flash memory, main memory, optical disk, magnetic disk, tape',
        'Main memory, flash memory, cache, magnetic disk, tape, optical disk'
      ],
      answer: 1,
      explanation: 'Figure 10.1: cache, main memory, flash memory, magnetic disk, optical disk, magnetic tapes.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-q2',
      type: 'mcq',
      question: 'Magnetic tape and optical-disk jukeboxes are examples of:',
      options: ['Primary storage', 'Secondary storage', 'Tertiary storage', 'Volatile storage'],
      answer: 2,
      explanation: 'The lowest level of the hierarchy (tape, optical jukeboxes) is tertiary or offline storage.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-q3',
      type: 'mcq',
      question: 'What is the smallest unit of information that can be read from or written to a disk?',
      options: ['Block', 'Track', 'Cylinder', 'Sector'],
      answer: 3,
      explanation: 'A sector (typically 512 bytes) is the smallest unit; a block is a logical unit made of several contiguous sectors.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-q4',
      type: 'mcq',
      question: 'The i-th tracks of all the platters of a disk together are called the i-th:',
      options: ['Cylinder', 'Sector', 'Extent', 'Erase block'],
      answer: 0,
      explanation: 'Because all heads move together on one arm, they are all over track i at once; these tracks form cylinder i.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-q5',
      type: 'mcq',
      question: 'Access time of a disk is defined as:',
      options: [
        'Seek time plus data-transfer time',
        'Rotational latency plus transfer time',
        'Seek time plus rotational latency',
        'Seek time only'
      ],
      answer: 2,
      explanation: 'Access time is the time from issuing a request until transfer begins: seek time + rotational latency (8 to 20 ms).',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-q6',
      type: 'mcq',
      question: 'A disk spins at 15,000 rpm and has an average seek time of 4 ms. What is its average access time?',
      options: ['4 ms', '6 ms', '8 ms', '19 ms'],
      answer: 1,
      explanation: '15,000 rpm = 250 rps, so one rotation = 4 ms and average latency = 2 ms. Access time = 4 + 2 = 6 ms.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q7',
      type: 'mcq',
      question: 'A 5400 rpm disk has an average rotational latency of about:',
      options: ['2.8 ms', '4 ms', '11.1 ms', '5.6 ms'],
      answer: 3,
      explanation: '5400 rpm = 90 rps, so a rotation takes 11.1 ms; the average latency is half of that, about 5.55 ms.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q8',
      type: 'mcq',
      question: 'Each disk has an MTTF of 100,000 hours. What is the MTTF of some disk in an array of 100 disks?',
      options: ['1000 hours (about 42 days)', '100,000 hours', '10,000,000 hours', '100 hours'],
      answer: 0,
      explanation: 'The chance that some disk fails grows with N: 100,000 / 100 = 1000 hours, about 42 days.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q9',
      type: 'mcq',
      question: 'Given 1000 relatively new disks with an MTTF of 1,200,000 hours, on average one of them will fail within:',
      options: ['136 years', '1,200,000 hours', '1200 hours', '5 years'],
      answer: 2,
      explanation: '1,200,000 / 1000 = 1200 hours. MTTF is computed from the failure probability of new disks.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q10',
      type: 'mcq',
      question: 'Taking arm start and stop time into account, the average seek time is about what fraction of the maximum seek time?',
      options: ['One-third', 'One-half', 'One-quarter', 'Equal to it'],
      answer: 1,
      explanation: 'Ignoring start/stop time it would be one-third of worst case; with those factors it is around one-half of the maximum.',
      difficulty: 'hard'
    },
    {
      id: 't05-storage-q11',
      type: 'mcq',
      question: 'Which technique reads consecutive blocks from the same track into memory even though no request for them is pending?',
      options: ['Buffering', 'Scheduling', 'Wear leveling', 'Read-ahead'],
      answer: 3,
      explanation: 'Read-ahead anticipates sequential access; it is not very useful for random block accesses.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-q12',
      type: 'mcq',
      question: 'In the elevator algorithm, when does the disk arm change direction?',
      options: [
        'After every request',
        'When there are no waiting requests for tracks farther in the current direction',
        'When it reaches the innermost or outermost track, whether or not requests are pending',
        'When the buffer is full'
      ],
      answer: 1,
      explanation: 'The arm keeps moving in one direction servicing requests until none remain farther ahead, then reverses, like an elevator.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q13',
      type: 'mcq',
      question: 'Which approach makes the controller report a block write as complete immediately and write it to disk later, surviving power failures?',
      options: ['Read-ahead', 'Nonvolatile write buffer (NVRAM)', 'Mirroring', 'Defragmentation'],
      answer: 1,
      explanation: 'The controller writes the block to NVRAM (battery-backed RAM or flash), notifies success at once, and flushes to disk when idle or when NVRAM is full.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q14',
      type: 'mcq',
      question: 'Why are writes to a log disk several times faster than random writes?',
      options: [
        'The log disk spins faster',
        'The log disk uses flash memory',
        'All access to the log disk is sequential, essentially eliminating seek time',
        'Log records are never written to their real location'
      ],
      answer: 2,
      explanation: 'Sequential writes avoid seeks and allow several consecutive blocks to be written at once. Data are still written to their actual location later.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q15',
      type: 'mcq',
      question: 'What must happen before a written NAND flash page can be rewritten?',
      options: [
        'It must be remapped to a new logical page number',
        'Nothing; it can be overwritten in place',
        'Its whole erase block must be erased',
        'The translation table must be written to disk'
      ],
      answer: 2,
      explanation: 'A flash page cannot be directly overwritten; it must be erased (an erase block at a time, about 1-2 ms). Remapping is used to hide this cost.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q16',
      type: 'mcq',
      question: 'In wear leveling, physical flash pages that have already been erased many times are assigned:',
      options: ['Hot data', 'Cold data', 'Log data', 'No data; they are removed immediately'],
      answer: 1,
      explanation: 'Heavily erased pages get cold (rarely updated) data; lightly erased pages get hot (frequently updated) data, evening out wear.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q17',
      type: 'mcq',
      question: 'The instructor record has ID varchar(5), name varchar(20), dept_name varchar(20) and salary numeric(8,2) (8 bytes). If the maximum size is allocated to each field, how long is a record?',
      options: ['45 bytes', '48 bytes', '53 bytes', '61 bytes'],
      answer: 2,
      explanation: '5 + 20 + 20 + 8 = 53 bytes, assuming 1 byte per character.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-q18',
      type: 'mcq',
      question: 'With 4096-byte blocks and 53-byte fixed-length records that may not cross block boundaries, how many records fit in a block?',
      options: ['77', '78', '76', '80'],
      answer: 0,
      explanation: 'floor(4096 / 53) = 77 (77 x 53 = 4081); the remaining 15 bytes are left unused.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q19',
      type: 'mcq',
      question: 'Which of the following is NOT stored in the header of a slotted page?',
      options: [
        'The number of record entries',
        'The end of free space in the block',
        'The search key of every record',
        'An array with the location and size of each record'
      ],
      answer: 2,
      explanation: 'The header holds the number of entries, the end of free space, and the (location, size) array. Search keys are not part of it.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q20',
      type: 'mcq',
      question: 'In a slotted page, why must pointers to a record point to its header entry rather than directly to the record?',
      options: [
        'To save space in the pointer',
        'So records can be moved within the block to avoid fragmentation without breaking pointers',
        'Because records are stored in a separate file',
        'To support hashing'
      ],
      answer: 1,
      explanation: 'This level of indirection lets the DBMS compact records inside the block while external pointers stay valid.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q21',
      type: 'mcq',
      question: 'In which file organization can any record be placed anywhere in the file where there is space, with no ordering?',
      options: ['Sequential', 'Hashing', 'Multitable clustering', 'Heap'],
      answer: 3,
      explanation: 'That is the heap file organization; typically one file per relation.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-q22',
      type: 'mcq',
      question: 'In a sequential file, a new record cannot fit in the block of the record that precedes it in search-key order. Where does it go?',
      options: [
        'At the start of the file',
        'In an overflow block, with pointers adjusted to keep search-key order',
        'Nowhere; the file is reorganized immediately',
        'In the free list of the file header'
      ],
      answer: 1,
      explanation: 'Rule 2 of sequential insertion: use free space in the same block if any, otherwise an overflow block; in either case fix the pointer chain.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-q23',
      type: 'mcq',
      question: 'A multitable clustering file stores department records together with their instructor records. Which query becomes SLOWER than with separate files?',
      options: [
        'select ∗ from department',
        'department natural join instructor',
        'Finding the instructors of the Comp. Sci. department',
        'Finding the building of Katz\'s department'
      ],
      answer: 0,
      explanation: 'Each block now holds fewer department records, so scanning department needs more block accesses; chaining department records with pointers helps.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-t1',
      type: 'tf',
      question: 'Flash memory is volatile: it loses its contents when power is switched off.',
      answer: false,
      explanation: 'Flash is nonvolatile. Only main memory and the levels above it (cache) are volatile.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-t2',
      type: 'tf',
      question: 'Tape storage is called sequential-access storage, while disk storage is called direct-access storage.',
      answer: true,
      explanation: 'Tape must be read from the beginning; disk can read any location.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-t3',
      type: 'tf',
      question: 'Usually the entire database is stored in main memory, and disks are used only for backups.',
      answer: false,
      explanation: 'Usually the entire database is stored on magnetic disk; data are moved to main memory to be accessed and written back when modified.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-t4',
      type: 'tf',
      question: 'In current disks, the outer tracks contain more sectors than the inner tracks.',
      answer: true,
      explanation: 'Outer tracks are longer: around 1000-2000 sectors versus 500-1000 for inner tracks.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-t5',
      type: 'tf',
      question: 'Average rotational latency equals the time for one full rotation of the disk.',
      answer: false,
      explanation: 'On average only half a rotation is needed, so average latency is one-half of the full rotation time.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-t6',
      type: 'tf',
      question: 'A vendor MTTF of 1,200,000 hours means a disk can be expected to work for about 136 years.',
      answer: false,
      explanation: 'MTTF is computed for new disks; most disks have an expected life span of about 5 years and fail more often as they age.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-t7',
      type: 'tf',
      question: 'Disk controllers attach a checksum to each sector written and recompute it on reads to detect corrupted data.',
      answer: true,
      explanation: 'On a mismatch the controller retries the read several times and signals a read failure if the error persists.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-t8',
      type: 'tf',
      question: 'Read-ahead greatly improves performance for random block accesses.',
      answer: false,
      explanation: 'Read-ahead helps sequential access; it is not very useful for random block accesses.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-t9',
      type: 'tf',
      question: 'Journaling file systems allow quick restart after a crash without needing a full file-system consistency check.',
      answer: true,
      explanation: 'The log lets the system finish incomplete writes on restart instead of checking all data structures.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-t10',
      type: 'tf',
      question: 'NOR flash is cheaper, has higher capacity and is more widely used than NAND flash.',
      answer: false,
      explanation: 'It is the reverse: NAND flash is significantly cheaper, has much higher capacity and is by far the more widely used.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-t11',
      type: 'tf',
      question: 'Compared to magnetic disks, flash memory provides much faster random access: about 1-2 microseconds per page versus 5-10 ms.',
      answer: true,
      explanation: 'Random disk access needs a seek and rotation; flash has no moving parts.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-t12',
      type: 'tf',
      question: 'The "I" in RAID originally stood for "inexpensive" and now stands for "independent".',
      answer: true,
      explanation: 'RAID is now used for reliability, performance and easier management rather than for cost savings.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-t13',
      type: 'tf',
      question: 'Mirroring is the simplest but most expensive way to introduce redundancy.',
      answer: true,
      explanation: 'Every disk is duplicated, so storage cost doubles; every write is carried out on both disks.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-t14',
      type: 'tf',
      question: 'Most relational databases allow a single record to span multiple blocks to store images and videos inline.',
      answer: false,
      explanation: 'Most restrict a record to one block; large objects (blob/clob) are stored in a separate file and the record holds a logical pointer.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-t15',
      type: 'tf',
      question: 'Simply marking a deleted fixed-length record is enough, because free space is then easy to find during insertion.',
      answer: false,
      explanation: 'A marker alone makes free space hard to find; the file header keeps a free list (linked list of deleted records).',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-t16',
      type: 'tf',
      question: 'The search key of a sequential file must be the primary key of the relation.',
      answer: false,
      explanation: 'A search key is any attribute or set of attributes; it need not be the primary key or even a superkey.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-t17',
      type: 'tf',
      question: 'In the slotted-page structure, records are allocated contiguously starting from the end of the block, and free space lies between the header array and the first record.',
      answer: true,
      explanation: 'Inserting allocates space at the end of free space and adds a (size, location) entry to the header.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-t18',
      type: 'tf',
      question: 'In a variable-length record, each varchar attribute is represented in the fixed-length part by an (offset, length) pair.',
      answer: true,
      explanation: 'The offset tells where the data begin within the record; the length gives its size in bytes. The values follow the fixed part.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-t19',
      type: 'tf',
      question: 'The data dictionary stores integrity constraints and the definitions of views.',
      answer: true,
      explanation: 'It also stores relation and attribute names, domains and lengths, and user authorization and accounting data.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-f1',
      type: 'fill',
      question: 'Storage that loses its contents when the power to the device is removed is called ____ storage.',
      answer: ['volatile'],
      explanation: 'Main memory and cache are volatile; flash, disk, optical and tape are nonvolatile.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-f2',
      type: 'fill',
      question: 'The time spent waiting for the desired sector to rotate under the read-write head is called ____.',
      answer: ['rotational latency', 'rotational latency time', 'latency', 'rotational delay'],
      explanation: 'On average it is half the time of one full rotation.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-f3',
      type: 'fill',
      question: 'The time to reposition the disk arm over the correct track is called the ____.',
      answer: ['seek time', 'seek'],
      explanation: 'It increases with the distance the arm moves; typical 2 to 30 ms.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-f4',
      type: 'fill',
      question: 'The measure of disk reliability giving the average time a disk runs continuously without failure is the ____.',
      answer: ['mean time to failure', 'MTTF', 'mean time to failure (MTTF)'],
      explanation: 'Vendors claim 500,000 to 1,200,000 hours for new disks.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-f5',
      type: 'fill',
      question: 'A disk-arm scheduling algorithm that sweeps in one direction servicing requests and then reverses is the ____ algorithm.',
      answer: ['elevator'],
      explanation: 'It works the way many elevators do; disk controllers usually perform this reordering.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-f6',
      type: 'fill',
      question: 'Evenly distributing erase operations across physical flash blocks is called ____.',
      answer: ['wear leveling', 'wear levelling'],
      explanation: 'Cold data go to heavily erased pages and hot data to lightly erased ones.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-f7',
      type: 'fill',
      question: 'The software layer that remaps pages and hides erasing so flash looks like a magnetic disk is the flash ____ layer.',
      answer: ['translation'],
      explanation: 'The flash translation layer gives file systems and DBMSs the same page/sector interface as a disk.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-f8',
      type: 'fill',
      question: 'Duplicating every disk so that each write is carried out on two physical disks is called ____.',
      answer: ['mirroring', 'shadowing'],
      explanation: 'Mirroring (shadowing) is the simplest but most expensive form of redundancy.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-f9',
      type: 'fill',
      question: 'In a file of fixed-length records, the linked list of deleted records starting at the file header is called the ____.',
      answer: ['free list'],
      explanation: 'Insertion reuses the record the header points to; if the list is empty the record goes at the end of the file.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-f10',
      type: 'fill',
      question: 'The bits in a variable-length record that indicate which attributes have a null value form the null ____.',
      answer: ['bitmap', 'bit map'],
      explanation: 'In Figure 10.8 the null bitmap is stored in 1 byte at byte 20.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-f11',
      type: 'fill',
      question: 'Organizing variable-length records in a block using a header array of record locations and sizes is the ____ structure.',
      answer: ['slotted-page', 'slotted page', 'slotted'],
      explanation: 'The header holds the number of entries, the end of free space and the (location, size) array.',
      difficulty: 'easy'
    },
    {
      id: 't05-storage-f12',
      type: 'fill',
      question: 'A file organization that stores related records of two or more relations in each block is called a multitable ____ file organization.',
      answer: ['clustering', 'cluster', 'clustered'],
      explanation: 'It lets records satisfying a join condition be read with one block read.',
      difficulty: 'medium'
    },
    {
      id: 't05-storage-f13',
      type: 'fill',
      question: 'Relational schemas and other metadata are stored in the data dictionary, also called the system ____.',
      answer: ['catalog', 'catalogue'],
      explanation: 'Metadata are "data about data".',
      difficulty: 'easy'
    }
  ]
} satisfies Topic
