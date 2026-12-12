import type { Topic } from '@/types/content'

export default {
  id: 'th12-culture',
  order: 12,
  title: 'Culture and Civilization',
  slideFile: 'Theme 12.docx',
  summary:
    "**Philosophy of culture** studies the essence, nature and meaning of culture; the term was introduced by Adam Müller in the early 19th century. Culture consists of **life values, norms of behavior and artifacts** and is learned, not inherited. **Civilization** is a long-existing, self-sufficient community of countries and peoples; the theme covers Ferguson's savagery-barbarity-civilization scheme, the three definitions of civilization, Toynbee's stages of a civilization's life and how civilizations collapse.",
  minutes: 35,
  objectives: [
    'Define philosophy of culture, name who introduced the term (Adam Müller) and distinguish it from the philosophy of history and the sociology of culture.',
    'Explain the origin of the word "culture" (Latin *cultura*) and how its meaning changed in the 16th century, early 19th century and from 1867.',
    'Recall the Kroeber and Kluckhohn counts of definitions of culture (7, 157, more than 400) and the three components of culture.',
    'Define civilization (Latin *civilis*) and give the three main definitions of the term.',
    "Describe Adam Ferguson's savagery-barbarity-civilization periodization and Toynbee's five stages of a civilization.",
    'Explain social collapse, the two ways civilizations end, and Ibn Khaldun\'s view of the decline of the Arabic caliphate.'
  ],
  sections: [
    {
      heading: 'Philosophy of culture',
      body:
        '**Philosophy of culture** is one of the branches of philosophy. Its aim is to study the **essence, nature and meaning of culture**.\n\nThe term **cultural philosophy** (German *Kulturphilosophie*) was introduced in the **early 19th century** by the German romanticist **Adam Müller (1779-1829)**.\n\nPhilosophy of culture must be distinguished from two neighbouring fields: the **philosophy of history**, and the **sociology of culture**, which views culture from the point of view of its *functioning* within the system of social relations.',
      callouts: [
        {
          tone: 'tip',
          title: 'Two Adams - do not mix them up',
          text: '**Adam Müller** (1779-1829, German romanticist) - introduced *Kulturphilosophie* (philosophy of culture). **Adam Ferguson** (1723-1816, Scottish philosopher) - one of the first to introduce the term *civilization*.'
        }
      ],
      uz: "Madaniyat falsafasi - falsafaning bir tarmog'i bo'lib, madaniyatning mohiyati, tabiati va ma'nosini o'rganadi. Bu atamani (Kulturphilosophie) XIX asr boshida nemis romantigi Adam Myuller (1779-1829) kiritgan. U tarix falsafasi va madaniyat sotsiologiyasidan farq qiladi."
    },
    {
      heading: 'What is culture? Origin and evolution of the term',
      body:
        '**Culture** is the social behavior and norms that originate and develop in human societies. There are several **forms of culture**, such as art, language, dance, music, religion and so on.\n\nThe concept of culture is one of the fundamentals of modern social science; it is hard to name another word with such a multitude of meanings. The term comes from the Latin **cultura** - "the tilling of land, cultivating, and agriculture". Its meaning then changed over time:',
      points: [
        '**Latin *cultura*** - tilling of land, cultivating, agriculture',
        '**16th century** - first used as "**cultivation through education**"',
        '**Early 19th century** - "**the intellectual side of civilization**"',
        '**From 1867** - "**collective customs and achievements of a people**"'
      ],
      callouts: [
        {
          tone: 'info',
          title: 'Kroeber and Kluckhohn: how many definitions of culture?',
          text: 'American cultural anthropologists **Alfred Kroeber (1876-1960)** and **Clyde Kluckhohn** made a critical review of concepts and definitions of culture. They counted: **1871-1919 - only 7 definitions** (the first one, they believe, belongs to the English ethnographer **Edward Taylor**); **1920-1950 - 157 definitions**; in the contemporary period scholars have given **more than 400** definitions.'
        },
        {
          tone: 'warning',
          text: 'The source spells the ethnographer\'s name "Edward Taylor"; in most books he is written **Edward Tylor** (E. B. Tylor). For the exam either spelling should refer to the same person.'
        }
      ],
      uz: "Madaniyat - insoniyat jamiyatlarida paydo bo'lib rivojlanadigan ijtimoiy xulq va me'yorlar. Shakllari: san'at, til, raqs, musiqa, din va h.k. So'z lotincha 'cultura' (yerni ishlash, dehqonchilik) dan kelib chiqqan. XVI asrda 'ta'lim orqali tarbiyalash', XIX asr boshida 'sivilizatsiyaning intellektual tomoni', 1867 yildan esa 'xalqning umumiy urf-odatlari va yutuqlari' ma'nosini olgan. Kroeber va Klakxon hisobiga ko'ra: 1871-1919 yillarda 7 ta, 1920-1950 yillarda 157 ta, hozirda 400 dan ortiq ta'rif bor."
    },
    {
      heading: 'Three components of culture and its learned nature',
      body:
        'The common understanding of culture mainly consists of **three components**:\n\n**1. Life values** - the most important concepts in life; they are **the basis of culture**.\n\n**2. Norms of behavior** - reflected in the concept of **morality**; they show how people should behave in different situations. Rules formally fixed by the state are called **laws**.\n\n**3. Artifacts (material production)** - products of material culture, usually **derived from the first two components**.\n\nCulture is **not a mechanical sum** of all acts of people\'s life. It is primarily a set of **"rules of the game" of collective existence**, a system of **normative technologies** developed by people. Unlike biological properties, cultures are **not inherited genetically**; they are assimilated **only by learning**.\n\nAlthough humanity is a **single biological species**, it has **never been a single social group**: different populations live on Earth as **autonomous communities** in widely differing natural and historical conditions.',
      callouts: [
        {
          tone: 'example',
          text: 'Values (what matters, e.g. family, honesty) -> norms (how to behave; morality, and laws when fixed by the state) -> artifacts (the material things a society produces, which grow out of its values and norms).'
        }
      ],
      uz: "Madaniyat uch qismdan iborat: hayotiy qadriyatlar (madaniyat asosi), xulq-atvor me'yorlari (axloq; davlat tomonidan rasman belgilangan qoidalar - qonunlar) va artefaktlar (moddiy ishlab chiqarish mahsulotlari). Madaniyat genetik meros bo'lib o'tmaydi, faqat o'rganish orqali o'zlashtiriladi. Insoniyat bitta biologik tur, lekin hech qachon yagona ijtimoiy guruh bo'lmagan."
    },
    {
      heading: 'Civilization: the term and Adam Ferguson',
      body:
        '**Civilization** (from the Latin **civilis** - civil, citizen, city, state) is one of the main **units of historical time**, denoting a **long-existing, self-sufficient community of countries and peoples** whose originality is due to **socio-cultural reasons**.\n\nOne of the first to introduce the term "civilization" into science was the philosopher **Adam Ferguson (1723-1816)**. By the term he meant a **stage in the development of human society** characterized by the existence of **social strata**, as well as **cities, writing** and similar phenomena. His best-known work is **"Essay on the History of the Civil Society"**.\n\nThe Scottish scholar\'s staged periodization of world history - **savagery - barbarity - civilization** - was widely supported at the **end of the 18th and beginning of the 19th centuries**. But when the **plural-cyclical approach** to history became popular in the **late 19th and early 20th centuries**, "civilization" increasingly came to mean **"local civilizations"**.',
      callouts: [
        {
          tone: 'tip',
          title: 'Memory hook',
          text: '**Ferguson = S-B-C**: Savagery -> Barbarity -> Civilization. Civilization = cities, writing, social strata.'
        }
      ],
      uz: "Sivilizatsiya (lotincha 'civilis' - fuqarolik, fuqaro, shahar, davlat) - tarixiy vaqtning asosiy birliklaridan biri; uzoq yashaydigan, o'zini o'zi ta'minlaydigan mamlakatlar va xalqlar hamjamiyati. Atamani fanga birinchilardan bo'lib shotland faylasufi Adam Ferguson (1723-1816) kiritgan. U tarixni yovvoyilik - varvarlik - sivilizatsiya bosqichlariga bo'lgan. Asosiy asari: 'Fuqarolik jamiyati tarixi haqida ocherk'."
    },
    {
      heading: 'Three definitions of civilization; Toynbee and Spengler',
      body:
        'There are **three main definitions** of civilization:\n\n**1)** A **synonym for culture**. In **Marxist** literature it is also used to refer to **material culture**.\n\n**2)** The **level, stage of social development**, of material and spiritual culture (e.g. **Ancient Civilization**).\n\n**3)** The **stage of social development following barbarism** (**L. Morgan, F. Engels**).\n\nCivilization is like a **living organism**: it passes the path from **birth to death**, constantly reproduces itself and gives a unique identity to all processes within it. Following **Arnold Toynbee**, each civilization goes through the stages of **emergence, formation, flowering, breaking and decomposition (collapse)**.\n\nThe word civilization is sometimes a synonym for "culture", and sometimes means the **final stage of development of any culture** (**O. Spengler**).',
      callouts: [
        {
          tone: 'tip',
          title: 'Who said what',
          text: '**Toynbee** - five life stages of a civilization. **Spengler** - civilization = the final stage of a culture. **Morgan and Engels** - civilization = the stage after barbarism. **Marxist literature** - civilization = material culture.'
        }
      ],
      uz: "Sivilizatsiyaning uch ta'rifi: 1) madaniyatning sinonimi (marksistik adabiyotda - moddiy madaniyat); 2) ijtimoiy taraqqiyot darajasi/bosqichi (masalan, Qadimgi sivilizatsiya); 3) varvarlikdan keyingi bosqich (L. Morgan, F. Engels). Arnold Toynbi bo'yicha har bir sivilizatsiya paydo bo'lish, shakllanish, gullab-yashnash, sinish va parchalanish bosqichlarini o'tadi. O. Shpengler uchun sivilizatsiya - har qanday madaniyatning oxirgi bosqichi."
    },
    {
      heading: 'Social collapse and the end of civilizations',
      body:
        '**Social collapse** is the process of **destruction of complex human societies**. It includes **sharp social failures** and a longer, **gradual decline** in the level of cultures and social institutions. It is studied in anthropology, history, sociology, politics and other social fields.\n\nCivilizations generally ended in **one of two ways**:\n\n**1) Incorporation** into another expanding civilization - e.g. **Ancient Egypt** was included in **Hellenistic Greek**, and then into **Roman** civilization.\n\n**2) Crashing and returning to a simpler form** - as in the so-called **Dark Ages**.\n\nThe medieval Muslim philosopher **Ibn Khaldun**, in his work **"Muqaddima"**, analyzed the growth and the causes of decline of **Islamic civilization**. In his view, **invasions by nomadic peoples** limited development and led to the **social collapse of the Arabic caliphate**.',
      callouts: [
        {
          tone: 'example',
          title: 'Two endings',
          text: 'Absorbed: Ancient Egypt -> Hellenistic Greek -> Roman. Crashed: the Dark Ages.'
        }
      ],
      uz: "Ijtimoiy halokat (social collapse) - murakkab jamiyatlarning yemirilishi: keskin inqirozlar yoki madaniyat va institutlarning sekin pasayishi. Sivilizatsiyalar ikki yo'l bilan tugagan: boshqa kengayayotgan sivilizatsiyaga qo'shilish (Qadimgi Misr - ellinistik Yunon, keyin Rim) yoki qulab, soddaroq shaklga qaytish ('Qorong'u asrlar'). Ibn Xaldun 'Muqaddima' asarida arab xalifaligi inqirozini ko'chmanchilar bosqinlari bilan izohlagan."
    }
  ],
  keyTerms: [
    {
      term: 'Philosophy of culture',
      definition: 'A branch of philosophy that aims to study the essence, nature and meaning of culture.'
    },
    {
      term: 'Kulturphilosophie (cultural philosophy)',
      definition: 'German term for philosophy of culture, introduced in the early 19th century by the German romanticist Adam Müller (1779-1829).'
    },
    {
      term: 'Sociology of culture',
      definition: 'A field that views culture from the point of view of its functioning in the system of social relations; distinct from philosophy of culture.'
    },
    {
      term: 'Culture',
      definition: 'The social behavior and norms that originate and develop in human societies; primarily a set of "rules of the game" of collective existence, learned rather than inherited.',
      example: 'Forms: art, language, dance, music, religion'
    },
    {
      term: 'Cultura',
      definition: 'Latin source of the word "culture", meaning "the tilling of land, cultivating, and agriculture".'
    },
    {
      term: 'Life values',
      definition: 'The most important concepts in life; the basis of culture (first component of culture).'
    },
    {
      term: 'Norms of behavior',
      definition: 'Rules, reflected in the concept of morality, showing how people should behave in different situations (second component of culture).'
    },
    {
      term: 'Laws',
      definition: 'Rules of behavior formally fixed by the state.'
    },
    {
      term: 'Artifacts',
      definition: 'Products of material culture (material production), usually derived from life values and norms of behavior (third component of culture).'
    },
    {
      term: 'Civilization',
      definition:
        'From Latin civilis (civil, citizen, city, state): one of the main units of historical time, a long-existing, self-sufficient community of countries and peoples whose originality is due to socio-cultural reasons.'
    },
    {
      term: 'Civilization (Ferguson)',
      definition: 'A stage in the development of human society characterized by social strata, cities, writing and similar phenomena.'
    },
    {
      term: 'Savagery - barbarity - civilization',
      definition: "Adam Ferguson's staged periodization of world history, supported at the end of the 18th and beginning of the 19th centuries."
    },
    {
      term: 'Local civilizations',
      definition: 'What "civilization" increasingly came to mean with the popularity of the plural-cyclical approach to history in the late 19th and early 20th centuries.'
    },
    {
      term: 'Plural-cyclical approach',
      definition: 'An approach to history, popular in the late 19th and early 20th centuries, that treats history as many civilizations each with its own cycle, rather than a single staged line.'
    },
    {
      term: 'Social collapse',
      definition:
        'The process of destruction of complex human societies, including sharp social failures and a longer gradual decline in the level of cultures and social institutions.'
    },
    {
      term: 'Muqaddima',
      definition: "Ibn Khaldun's work analyzing the growth and the causes of decline of Islamic civilization."
    },
    {
      term: 'Dark Ages',
      definition: 'Example of a civilization crashing and returning to a simpler form.'
    }
  ],
  frameworks: [
    {
      title: 'Three components of culture',
      description: 'The common understanding of the concept of culture.',
      items: [
        { label: 'Life values', detail: 'The most important concepts in life; the basis of culture.' },
        { label: 'Norms of behavior', detail: 'Reflected in morality; rules formally fixed by the state are laws.' },
        { label: 'Artifacts (material production)', detail: 'Products of material culture, derived from the first two components.' }
      ],
      mnemonic: 'V-N-A: Values -> Norms -> Artifacts (from ideas to things).'
    },
    {
      title: 'Evolution of the meaning of "culture"',
      description: 'How the word changed from its Latin root to its modern meaning.',
      items: [
        { label: 'Latin cultura', detail: 'The tilling of land, cultivating, agriculture.' },
        { label: '16th century', detail: 'First used as "cultivation through education".' },
        { label: 'Early 19th century', detail: '"The intellectual side of civilization".' },
        { label: 'From 1867', detail: '"Collective customs and achievements of a people".' }
      ],
      mnemonic: 'Land -> Learning -> Intellect -> Customs (16th c., early 19th c., 1867).'
    },
    {
      title: 'Kroeber and Kluckhohn: number of definitions of culture',
      description: 'Growth of interest in the concept of culture.',
      items: [
        { label: '1871-1919', detail: 'Only 7 definitions (the first attributed to Edward Taylor).' },
        { label: '1920-1950', detail: '157 definitions by various authors.' },
        { label: 'Contemporary period', detail: 'More than 400 definitions.' }
      ],
      mnemonic: '7 -> 157 -> 400+.'
    },
    {
      title: 'Three main definitions of civilization',
      items: [
        { label: 'Synonym for culture', detail: 'In Marxist literature also used for material culture.' },
        { label: 'Level/stage of social development', detail: 'Of material and spiritual culture (e.g. Ancient Civilization).' },
        { label: 'Stage following barbarism', detail: 'L. Morgan, F. Engels.' }
      ]
    },
    {
      title: "Toynbee's stages of a civilization",
      description: 'Civilization as a living organism passing from birth to death (Arnold Toynbee).',
      items: [
        { label: 'Emergence' },
        { label: 'Formation' },
        { label: 'Flowering' },
        { label: 'Breaking' },
        { label: 'Decomposition (collapse)' }
      ],
      mnemonic: 'E-F-F-B-D: "Every Flower Fades, Breaks, Dies".'
    },
    {
      title: 'Two ways civilizations end',
      items: [
        { label: 'Incorporation into another expanding civilization', detail: 'Ancient Egypt -> Hellenistic Greek -> Roman civilization.' },
        { label: 'Crashing and returning to a simpler form', detail: 'The so-called Dark Ages.' }
      ]
    },
    {
      title: "Ferguson's periodization of world history",
      description: 'Adam Ferguson (1723-1816), Scottish scholar, "Essay on the History of the Civil Society".',
      items: [
        { label: 'Savagery' },
        { label: 'Barbarity' },
        { label: 'Civilization', detail: 'Social strata, cities, writing and similar phenomena.' }
      ],
      mnemonic: 'S-B-C.'
    }
  ],
  examTips: [
    'Do not confuse the two Adams: **Adam Müller** (1779-1829, German romanticist) introduced *Kulturphilosophie*; **Adam Ferguson** (1723-1816, Scottish) introduced "civilization" and the savagery-barbarity-civilization scheme.',
    'Memorize the Kroeber and Kluckhohn numbers: **7** definitions (1871-1919), **157** (1920-1950), **more than 400** today; first definition attributed to **Edward Taylor**.',
    'Know the meaning timeline of "culture": Latin *cultura* (tilling land) -> 16th c. "cultivation through education" -> early 19th c. "intellectual side of civilization" -> from **1867** "collective customs and achievements of a people".',
    "List the three components of culture (life values, norms of behavior, artifacts) and remember that culture is learned, not inherited genetically.",
    "Match names to ideas: **Toynbee** (5 stages), **Spengler** (civilization = final stage of culture), **Morgan and Engels** (stage after barbarism), **Ibn Khaldun** (Muqaddima, nomadic invasions and the caliphate's collapse).",
    'Remember the two ways civilizations end, with their examples (Ancient Egypt absorbed; Dark Ages).'
  ],
  quiz: [
    // ---------- MCQ ----------
    {
      id: 'th12-culture-q1',
      type: 'mcq',
      question: 'Who introduced the term "cultural philosophy" (Kulturphilosophie)?',
      options: ['Adam Ferguson', 'Adam Müller', 'Arnold Toynbee', 'Alfred Kroeber'],
      answer: 1,
      explanation: 'The German romanticist Adam Müller (1779-1829) introduced the term in the early 19th century.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-q2',
      type: 'mcq',
      question: 'The Latin word "cultura" originally meant:',
      options: ['Civil, citizen, city, state', 'Cultivation through education', 'The tilling of land, cultivating, and agriculture', 'Collective customs of a people'],
      answer: 2,
      explanation: 'Culture comes from Latin cultura - the tilling of land, cultivating and agriculture. "Civil, citizen, city, state" is the meaning of civilis (civilization).',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-q3',
      type: 'mcq',
      question: 'According to Kroeber and Kluckhohn, how many definitions of culture were given between 1920 and 1950?',
      options: ['7', '57', '157', 'More than 400'],
      answer: 2,
      explanation: '7 definitions in 1871-1919, 157 in 1920-1950, and more than 400 in the contemporary period.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-q4',
      type: 'mcq',
      question: 'Which of the following is NOT one of the three components of culture?',
      options: ['Life values', 'Norms of behavior', 'Artifacts', 'Genetic inheritance'],
      answer: 3,
      explanation: 'The three components are life values, norms of behavior and artifacts. Culture is explicitly not inherited genetically.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-q5',
      type: 'mcq',
      question: 'Which component of culture is described as "the basis of culture"?',
      options: ['Artifacts', 'Life values', 'Laws', 'Norms of behavior'],
      answer: 1,
      explanation: 'Life values denote the most important concepts in life and are the basis of culture.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-q6',
      type: 'mcq',
      question: 'From 1867, the term "culture" came to mean:',
      options: [
        'The intellectual side of civilization',
        'Cultivation through education',
        'Collective customs and achievements of a people',
        'The tilling of land'
      ],
      answer: 2,
      explanation: 'From 1867 culture became "collective customs and achievements of a people". The early 19th century meaning was "the intellectual side of civilization".',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-q7',
      type: 'mcq',
      question: 'What is the most well-known work of Adam Ferguson?',
      options: ['Muqaddima', 'Essay on the History of the Civil Society', 'The Decline of the West', 'A Study of History'],
      answer: 1,
      explanation: 'Ferguson\'s best-known work is "Essay on the History of the Civil Society". Muqaddima belongs to Ibn Khaldun.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-q8',
      type: 'mcq',
      question: "Adam Ferguson's staged periodization of world history is:",
      options: [
        'Emergence - formation - flowering',
        'Savagery - barbarity - civilization',
        'Barbarity - savagery - civilization',
        'Ancient - medieval - modern'
      ],
      answer: 1,
      explanation: 'Ferguson proposed savagery - barbarity - civilization.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-q9',
      type: 'mcq',
      question: 'Which scholars are associated with defining civilization as "the stage of social development following barbarism"?',
      options: ['O. Spengler and A. Toynbee', 'L. Morgan and F. Engels', 'A. Kroeber and C. Kluckhohn', 'Adam Müller and Edward Taylor'],
      answer: 1,
      explanation: 'The third definition of civilization - the stage following barbarism - is attributed to L. Morgan and F. Engels.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-q10',
      type: 'mcq',
      question: 'Who described civilization as the final stage of development of any culture?',
      options: ['Arnold Toynbee', 'Ibn Khaldun', 'O. Spengler', 'Adam Ferguson'],
      answer: 2,
      explanation: 'The text says civilization is sometimes used for the final stage of development of any culture (O. Spengler).',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-q11',
      type: 'mcq',
      question: "Which is the correct order of Toynbee's stages of a civilization?",
      options: [
        'Emergence, formation, flowering, breaking, decomposition',
        'Formation, emergence, breaking, flowering, decomposition',
        'Savagery, barbarity, civilization, collapse, rebirth',
        'Emergence, flowering, formation, decomposition, breaking'
      ],
      answer: 0,
      explanation: 'Following Arnold Toynbee: emergence, formation, flowering, breaking and decomposition (collapse).',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-q12',
      type: 'mcq',
      question: 'Which example illustrates a civilization ending by incorporation into another expanding civilization?',
      options: ['The Dark Ages', 'Ancient Egypt being included in Hellenistic Greek and then Roman civilization', 'The Arabic caliphate', 'The plural-cyclical approach'],
      answer: 1,
      explanation: 'Ancient Egypt was included into Hellenistic Greek and then Roman civilization. The Dark Ages illustrate crashing to a simpler form.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-q13',
      type: 'mcq',
      question: 'According to Ibn Khaldun, what led to the social collapse of the Arabic caliphate?',
      options: ['Religious reforms', 'Invasions by nomadic people', 'Industrialization', 'Plague and famine'],
      answer: 1,
      explanation: 'In "Muqaddima" Ibn Khaldun argued that invasions by nomadic people limited development and led to the collapse of the Arabic caliphate.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-q14',
      type: 'mcq',
      question: 'Philosophy of culture should be distinguished from which field that views culture in terms of its functioning in the system of social relations?',
      options: ['Cultural anthropology', 'Sociology of culture', 'Philosophy of religion', 'Ethnography'],
      answer: 1,
      explanation: 'The sociology of culture views culture from the point of view of its functioning in the system of social relations.',
      difficulty: 'hard'
    },
    {
      id: 'th12-culture-q15',
      type: 'mcq',
      question: 'With the popularity of the plural-cyclical approach in the late 19th and early 20th centuries, "civilization" increasingly meant:',
      options: ['A single world civilization', 'Material culture', 'Local civilizations', 'The stage after savagery'],
      answer: 2,
      explanation: 'The notion of civilization increasingly meant "local civilizations".',
      difficulty: 'hard'
    },
    // ---------- TRUE / FALSE ----------
    {
      id: 'th12-culture-t1',
      type: 'tf',
      question: 'Cultures are inherited genetically, like biological properties.',
      answer: false,
      explanation: 'Unlike biological properties, cultures are not inherited genetically; they are assimilated only by learning.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-t2',
      type: 'tf',
      question: 'The term "culture" was first used as "cultivation through education" in the 16th century.',
      answer: true,
      explanation: 'The source states it was first used in this sense in the 16th century.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-t3',
      type: 'tf',
      question: 'Adam Müller was a Scottish philosopher who introduced the term "civilization".',
      answer: false,
      explanation: 'Adam Müller was a German romanticist who introduced Kulturphilosophie. The Scottish scholar who introduced "civilization" was Adam Ferguson.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-t4',
      type: 'tf',
      question: 'According to Kroeber and Kluckhohn, only 7 definitions of culture were given from 1871 to 1919.',
      answer: true,
      explanation: 'They counted only 7 definitions in 1871-1919 and 157 in 1920-1950.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-t5',
      type: 'tf',
      question: 'Rules of behavior that are formally fixed by the state are called "laws".',
      answer: true,
      explanation: 'The text: rules formally fixed in the state are called laws.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-t6',
      type: 'tf',
      question: 'Life values are usually derived from artifacts.',
      answer: false,
      explanation: 'It is the reverse: artifacts are usually derived from the first two components (life values and norms of behavior).',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-t7',
      type: 'tf',
      question: 'Culture is a mechanical sum of all acts of people\'s life.',
      answer: false,
      explanation: 'Culture is not a mechanical sum of all acts of life; it is primarily a set of "rules of the game" of collective existence.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-t8',
      type: 'tf',
      question: 'Humanity, being a single biological species, has never been a single social group.',
      answer: true,
      explanation: 'Different populations live as autonomous communities in widely differing natural and historical conditions.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-t9',
      type: 'tf',
      question: 'The word "civilization" comes from the Latin "civilis", meaning civil, citizen, city, state.',
      answer: true,
      explanation: 'Civilization comes from Latin civilis - civil, citizen, city, state.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-t10',
      type: 'tf',
      question: "Ferguson's periodization was savagery - civilization - barbarity.",
      answer: false,
      explanation: 'The correct order is savagery - barbarity - civilization.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-t11',
      type: 'tf',
      question: 'In Marxist literature the word "civilization" is also used to refer to material culture.',
      answer: true,
      explanation: 'The first definition: civilization as a synonym for culture; in Marxist literature also material culture.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-t12',
      type: 'tf',
      question: "Ferguson's savagery-barbarity-civilization scheme enjoyed support in the late 19th and early 20th centuries, when it replaced the plural-cyclical approach.",
      answer: false,
      explanation: 'It enjoyed support at the end of the 18th and beginning of the 19th centuries; in the late 19th and early 20th centuries the plural-cyclical approach became popular.',
      difficulty: 'hard'
    },
    {
      id: 'th12-culture-t13',
      type: 'tf',
      question: 'Arnold Toynbee described civilizations as going through five stages ending with decomposition (collapse).',
      answer: true,
      explanation: 'Emergence, formation, flowering, breaking and decomposition (collapse).',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-t14',
      type: 'tf',
      question: 'The Dark Ages are given as an example of a civilization being incorporated into another expanding civilization.',
      answer: false,
      explanation: 'The Dark Ages illustrate crashing and returning to a simpler form; Ancient Egypt is the example of incorporation.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-t15',
      type: 'tf',
      question: 'Ibn Khaldun analyzed the growth and decline of Islamic civilization in his work "Muqaddima".',
      answer: true,
      explanation: 'Ibn Khaldun, a medieval Muslim philosopher, wrote "Muqaddima".',
      difficulty: 'easy'
    },
    // ---------- FILL ----------
    {
      id: 'th12-culture-f1',
      type: 'fill',
      question: 'The term Kulturphilosophie was introduced in the early 19th century by the German romanticist ____.',
      answer: ['Adam Müller', 'Adam Muller', 'Adam Mueller', 'Müller', 'Muller', 'Mueller'],
      explanation: 'Adam Müller (1779-1829).',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-f2',
      type: 'fill',
      question: 'The word culture derives from the Latin word ____, meaning the tilling of land.',
      answer: ['cultura'],
      explanation: 'Latin cultura = tilling of land, cultivating, agriculture.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-f3',
      type: 'fill',
      question: 'From the year ____, culture became "collective customs and achievements of a people".',
      answer: ['1867'],
      explanation: 'Since 1867 the term has meant collective customs and achievements of a people.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-f4',
      type: 'fill',
      question: 'From 1920 to 1950, Kroeber and Kluckhohn counted ____ definitions of culture.',
      answer: ['157'],
      explanation: '7 (1871-1919), 157 (1920-1950), more than 400 today.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-f5',
      type: 'fill',
      question: 'In the contemporary period, scholars in social sciences have given more than ____ definitions of culture.',
      answer: ['400'],
      explanation: 'More than 400 definitions in the contemporary period.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-f6',
      type: 'fill',
      question: 'Kroeber and Kluckhohn believed the first definition of culture belonged to the English ethnographer Edward ____.',
      answer: ['Taylor', 'Tylor'],
      explanation: 'The source names Edward Taylor (commonly spelled Tylor).',
      difficulty: 'hard'
    },
    {
      id: 'th12-culture-f7',
      type: 'fill',
      question: 'Norms of behavior are reflected in the concept of ____.',
      answer: ['morality', 'morals'],
      explanation: 'Norms of behavior are reflected in morality and show how people should behave.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-f8',
      type: 'fill',
      question: 'Products of material culture, the third component of culture, are called ____.',
      answer: ['artifacts', 'artefacts', 'artifact'],
      explanation: 'Artifacts (material production) are usually derived from life values and norms.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-f9',
      type: 'fill',
      question: 'Culture is primarily a set of "rules of the ____" of collective existence.',
      answer: ['game'],
      explanation: 'Culture is primarily a set of "rules of the game" of collective existence, a system of normative technologies.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-f10',
      type: 'fill',
      question: 'One of the first to introduce the term "civilization" into science was the Scottish philosopher ____.',
      answer: ['Adam Ferguson', 'Ferguson'],
      explanation: 'Adam Ferguson (1723-1816).',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-f11',
      type: 'fill',
      question: "In Ferguson's periodization, the stage between savagery and civilization is ____.",
      answer: ['barbarity', 'barbarism'],
      explanation: 'Savagery - barbarity - civilization.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-f12',
      type: 'fill',
      question: 'According to Arnold ____, each civilization goes through emergence, formation, flowering, breaking and decomposition.',
      answer: ['Toynbee'],
      explanation: 'These are the stages following Arnold Toynbee.',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-f13',
      type: 'fill',
      question: '____ is the process of destruction of complex human societies.',
      answer: ['Social collapse', 'collapse'],
      explanation: 'Social collapse includes sharp failures and gradual decline of cultures and social institutions.',
      difficulty: 'medium'
    },
    {
      id: 'th12-culture-f14',
      type: 'fill',
      question: 'Ibn Khaldun analyzed the growth and decline of Islamic civilization in his work "____".',
      answer: ['Muqaddima', 'Muqaddimah', 'Mukaddimah'],
      explanation: 'The work is the "Muqaddima".',
      difficulty: 'easy'
    },
    {
      id: 'th12-culture-f15',
      type: 'fill',
      question: 'Alfred Kroeber, who studied definitions of culture with Clyde Kluckhohn, lived from 1876 to ____.',
      answer: ['1960'],
      explanation: 'Alfred Kroeber (1876-1960), American cultural anthropologist.',
      difficulty: 'hard'
    }
  ]
} satisfies Topic
