import type { Topic } from '@/types/content'

export default {
  id: 'ch06-topic',
  order: 6,
  title: 'Finding Your Topic',
  slideFile: '6.0 Finding Topic.pdf',
  summary:
    'A good topic involves you, involves your listeners and is manageable in the time available. Finding it is a three-phase process: discovery (brainstorming, interest charts, media prompts), exploration (mind mapping, topic analysis) and refinement (general purpose, specific purpose, thesis statement). The chapter ends with the topic briefing, a way to test your topic choice with an audience.',
  minutes: 50,
  objectives: [
    'Apply the three criteria of a good topic and the five "right topic" questions.',
    'Describe the three phases of finding a topic: discovery, exploration and refinement.',
    'Use brainstorming, interest charts (topoi) and media prompts to discover topic areas.',
    'Explore a topic area with mind mapping (nondirective) and topic analysis (directive).',
    'Write and test a general purpose, specific purpose and thesis statement, avoiding the double-focus, triviality and technicality traps.',
    'Develop and listen constructively to a topic briefing.',
  ],
  sections: [
    {
      heading: 'Getting started: "the first turn"',
      body:
        'Preparing a speech can look like climbing a mountain. Performance psychologist **Robert J. Kriegel**, as a ski instructor, saw beginners stare at the bottom of a steep slope and back away - but when told to think only of **making the first turn**, they focused on something they could do.\n\nIn speech preparation, the **first turn** is deciding on a topic that is right for you, your listeners, the assignment and the time limit. The **second turn** is focusing the topic and developing a clear sense of purpose. The **third turn** is expanding your knowledge through research so you can speak responsibly (covered in Chapter 7). This chapter covers the first two turns.',
      callouts: [
        {
          tone: 'quote',
          text: '"The life of our city is rich in poetic and marvelous subjects ... but we do not notice them." - Baudelaire',
        },
      ],
      uz: "Nutq tayyorlashni kichik qadamlarga bo'ling. Birinchi qadam - mavzu tanlash, ikkinchisi - mavzuni toraytirib maqsadni aniqlash, uchinchisi - tadqiqot.",
    },
    {
      heading: 'What is a good topic?',
      body:
        'A good topic passes three tests.\n\n**1. It involves you.** It expresses convictions important to you or explores something you find fascinating - so much that you may forget to be frightened. Your enthusiasm will be **infectious**. It need not be earth-shaking, but it should be something listeners ought to know more about. **Trivial topics** ("how to twirl a baton", "how to kick a football") and **overworked topics** ("don\'t drink and drive", unless given a new slant) waste everyone\'s time. If the topic isn\'t important to you, you won\'t invest the time to speak responsibly.\n\n**2. It involves your listeners.** Picture ideal listeners - leaning forward, nodding, wanting to ask questions. Ask: *What are my audience\'s interests? What do they care about? What do they need to know more about?*\n\n**3. You can manage it.** The final test is whether you can acquire the knowledge needed to speak responsibly in the limited time. Choose an area you already know something about and develop a **manageable part** of it - not "preventing terrorism" but "your community\'s antiterrorism plan."',
      callouts: [
        {
          tone: 'tip',
          title: 'Deciding when you have found the right topic',
          text: 'Answer yes to all five: 1) Do I care about this subject? 2) Does the topic satisfy the assignment? 3) Can I help my listeners see its importance? 4) Do I know enough, or can I learn enough, to speak responsibly? 5) Can I do this topic justice in the time available?',
        },
      ],
      uz: "Yaxshi mavzu sizni qiziqtiradi, tinglovchilarni qiziqtiradi va vaqt ichida mas'uliyat bilan gapira oladigan darajada tor bo'ladi. Arzimas yoki juda eskirgan mavzulardan saqlaning.",
    },
    {
      heading: 'The process of finding a good topic',
      body:
        'Think of the search for a topic as a **process with three phases**: **discovery, exploration and refinement**. Give yourself **at least a week** to select your topic, research, outline and practice - nothing comforts you more on the eve of a speech than knowing you are well prepared.',
      points: [
        'Discovery phase - you uncover promising (large) topic areas.',
        'Exploration phase - you examine those areas closely to focus on specific speech topics.',
        'Refinement phase - you identify the general and specific purposes of speeches on these topics and write out thesis statements.',
      ],
      uz: "Mavzu topish uch bosqichli jarayon: kashf qilish (discovery), o'rganish (exploration) va aniqlashtirish (refinement). Bunga kamida bir hafta vaqt ajrating.",
    },
    {
      heading: 'Discovering your topic: brainstorming, interest charts, media prompts',
      body:
        '**Brainstorming** encourages the free play of the mind (free association). Write the first topic idea at the top of a legal pad, then at least **six more ideas** that spontaneously occur to you in association with it. **Don\'t judge** ideas until you have a sizeable list. Zachary wrote "Wyoming" -> trout, Yellowstone, fire, drought, George Anderson, catch and release, wolves -> "Fire and Water in Yellowstone: Too Much of One, Too Little of the Other."\n\n**Interest charts** use the **topoi** - habitual, productive paths of the mind discovered by classical rhetoricians. The **topoi of topic discovery** are probe questions about places, people, activities, things, events, ideas, values, problems and campus concerns; give at least **five responses** to each. Then make a similar chart of **audience interests** and combine them in a **three-column topic area inventory chart**: (1) your interests, (2) audience interests, (3) promising topics where they match (travel/hiking + unusual places -> "Weekend Adventures Close to Campus"; physical fitness + deceptive advertising -> "Exercise Spa Rip-offs").\n\n**Media prompts** jump-start creativity by scanning newspapers, magazines and electronic media (headlines, ads, pictures). Their great advantage: the topics are **timely**. But don\'t just summarize an article - it is only a starting point; bring a fresh insight or special application for your listeners.',
      points: [
        'What places do you find interesting?',
        'What people do you find fascinating?',
        'What activities do you enjoy?',
        'What things do you find interesting?',
        'What events stand out in your mind?',
        'Which ideas do you find intriguing?',
        'What values are important to you?',
        'What problems concern you most?',
        'What campus concerns do you have?',
      ],
      callouts: [
        {
          tone: 'example',
          title: 'Media prompt',
          text: 'The headline "Travel Money Tips Offered" could inspire "Champagne Travel on a Beer Budget"; the personals section could prompt "The Dangers of Computer Dating Services."',
        },
      ],
      uz: "Mavzu sohasini topish uchun uch usul bor: brainstorming (erkin assotsiatsiya), qiziqishlar jadvali (topoi savollari asosida o'zingiz va auditoriya qiziqishlarini solishtirish) va media (gazeta, jurnal, internetdan g'oya olish).",
    },
    {
      heading: 'Exploring your topic area: mind mapping and topic analysis',
      body:
        'Discovery gives you **topic areas** - promising but broad subjects that cover too much ground. You must narrow them. Winston Churchill: **"A speech is like a spotlight; the more focused it is, the more intense the light."** The two exploration techniques are the **nondirective** technique of **mind mapping** and the **directive** technique of **topic analysis**.\n\n**Mind mapping** changes customary patterns of thinking to free the mind for creative exploration (escaping what Kenneth Burke called **"trained incapacity"**). Turn a sheet of paper on its side, write the topic area in the **center**, and let ideas radiate outward like satellites around a star ("intellectual spacescape"). Example: Sun Studio in Memphis -> satellites "Early Artists", "Later Artists", "Business Practices", "Musical Significance: Birth of Rock-and-Roll", "Cultural Significance" -> topic "Sun Studio: Birthplace of an American Musical Form." Because it is nondirective, mind mapping gives **no guarantee** of useful results.\n\n**Topic analysis** uses the journalist\'s questions - **what, why, when, how, where and who** - Rudyard Kipling\'s "six honest serving-men" (also recommended by scholar Wayne Booth). Apply them to a topic area (e.g. global warming) and look for clusters of ideas. For **persuasive** topics, refocus the questions on the problem: who is affected, what are the issues, why did it arise, where and when, how is it like previous problems, how extensive is it, what options exist?',
      callouts: [
        {
          tone: 'quote',
          text: '"I keep six honest serving-men / (They taught me all I knew): / Their names are What and Why and When / And How and Where and Who." - Rudyard Kipling',
        },
        {
          tone: 'tip',
          title: 'Selecting your topic - final questions',
          text: 'Does it fit the assignment? Could I give the speech in the time available? Why would I want to speak on it? Could I interest my listeners? Would it be good or useful for listeners to hear? Can I learn enough to give a responsible speech?',
        },
      ],
      uz: "Keng mavzu sohasini toraytirish uchun ikki usul: aql xaritasi (mind mapping, erkin, yo'naltirilmagan) va mavzu tahlili (topic analysis, jurnalist savollari: nima, nega, qachon, qanday, qayerda, kim).",
    },
    {
      heading: 'Refining your topic: general purpose and specific purpose',
      body:
        'Refinement has three steps: consider the **general purpose**, determine the **specific purpose**, and prepare a clearly worded **thesis statement**.\n\nThe **general purpose** is the speaker\'s overall intention: to **inform** (share knowledge), to **persuade** (advise listeners how to believe or act and give sound reasons), or to **celebrate** (emphasize the importance of an occasion, event or person, often to amuse or inspire - eulogies, toasts, after-dinner speeches, tributes). In class it is usually assigned. In practice the purposes often **overlap**: Marge Anderson of the Mille Lacs Band of Ojibwe informed, celebrated and persuaded in one speech.\n\nThe **specific purpose** states precisely what you want listeners to **understand, believe, feel or do**, in a single phrase. It narrows the topic and directs research. "Exploring Shenandoah National Park" is too broad for a 5-6 minute speech; better: "To inform my audience about exciting hiking trails in Shenandoah National Park."',
      points: [
        'Test 1 - Does it promise new information or fresh advice? ("drunk driving is dangerous" = tired topic)',
        'Test 2 - Can you satisfy it in the allotted time? (a five-minute speech is only about 700 words; narrow "US clean air standards" to air quality in your community)',
        'Test 3 - Have you avoided the double-focus trap? ("hiking opportunities AND environmental problems" - the word "and" is a red flag)',
        'Test 4 - Have you avoided the triviality trap? (24 listeners x 5 minutes = two hours of collective time; "how to mix a martini" invites "So what?")',
        'Test 5 - Have you avoided the technicality trap? ("principles of thermonuclear energy", "Kant\'s meta-ethics" invite "Huh?")',
      ],
      callouts: [
        {
          tone: 'example',
          title: 'Improving a specific purpose',
          text: 'Flawed: "To persuade my audience that driving while distracted is dangerous" (vague, nothing new). Improved: "To persuade my audience not to talk on a cell phone while driving."',
        },
      ],
      uz: "Umumiy maqsad - xabar berish, ishontirish yoki tantana qilish. Aniq maqsad tinglovchi nimani tushunishi, ishonishi, his qilishi yoki qilishini bir iborada aytadi va ikki fokus, arzimaslik hamda haddan tashqari texniklik tuzoqlaridan qochishi kerak.",
    },
    {
      heading: 'Thesis statement and the whole selection process',
      body:
        'The **thesis statement**, sometimes called the **central idea**, summarizes in a **single sentence** the message of your speech; it "states a potential claim" the speech must demonstrate (Wayne Booth). It is usually worked into the **introduction**. The specific purpose and thesis are related but **not identical**: the **specific purpose expresses what you want to accomplish**; the **thesis statement summarizes what you intend to say**.\n\n**Ethics:** in ethical speaking, the thesis reveals (or at least does not disguise) the specific purpose. A telemarketer\'s "free vacation" thesis hides the real purpose of selling trips (prepay the taxes...). **The greater the distance between the hidden specific purpose and the thesis statement, the larger the ethical problem.** Some speakers leave the thesis **implicit** for dramatic effect (Cecile Larson, "The \'Monument\' at Wounded Knee"), but listeners may miss the point - usually integrate it into the introduction.\n\nA good thesis has two qualities: **(1) a sharp, clear focus** (otherwise the speech rambles - "What exactly are you trying to say?") and **(2) colorful, engaging language** that is concrete and memorable (FDR: "We have nothing to fear but fear itself"), not vacuous ("camping in the Rockies is really awesome"). Refinement is like looking through a **microscope** with finer and finer lenses: topic area -> topic -> general purpose -> specific purpose -> thesis statement.',
      callouts: [
        {
          tone: 'example',
          title: 'Specific purpose vs. thesis statement',
          text: 'Specific purpose: "To persuade listeners that date rape is a serious problem on our campus." Thesis: "Today I want to discuss a major problem on campus - date rape - and what we can do about it."',
        },
        {
          tone: 'example',
          title: 'Overview of the selection process',
          text: 'Topic area: Vacations in the United States -> Topic: Camping in the Rockies -> General purpose: To inform -> Specific purpose: To inform my audience that there are beautiful, uncrowded places to camp in the Rockies -> Thesis: Three beautiful and uncrowded camping areas in the Rockies are Bridger-Teton National Forest in Wyoming, St. Charles Canyon in Idaho, and Dinosaur National Monument in Utah.',
        },
        {
          tone: 'warning',
          title: 'Ethics Alert 6.1 - the ethics of topic selection',
          text: '1) Do not select a topic that could be hurtful ("How to Make a Pipe Bomb"). 2) Do not select a topic that invites illegal activity. 3) Do not select a topic on which you cannot obtain responsible knowledge. 4) Do not purposely obscure your thesis statement to hide your specific purpose.',
        },
      ],
      uz: "Tezis - nutqning asosiy g'oyasini bitta gapda ifodalaydi; aniq maqsad esa nimaga erishmoqchi ekaningizni bildiradi. Tezis maqsadni yashirmasligi kerak - ular orasidagi masofa qancha katta bo'lsa, axloqiy muammo shuncha katta.",
    },
    {
      heading: 'Testing your topic: the topic briefing',
      body:
        'In business, managers give short **briefings**; a persuasive briefing that proposes a plan is a **prospectus**. In class, a **topic briefing** is a prospectus for a speech or series of speeches you propose to give: you explain why you want to speak on the topic and why others should listen, report the results of discovery and exploration, anticipate refinement, and get **audience feedback** that encourages or discourages you. Feedback also reveals the traps: contempt (trivial), confusion (overly technical), "How will you do all that in six minutes?" (double focus), boredom (stale).\n\nWhen **listening** to topic briefings, you carry real responsibility: tactfully report honest reactions so the speaker can change direction before it is too late. Ask: Would you like to hear more? Why or why not? What suggestions do you have? Are you convinced this could generate successful speeches? Do you have reservations, and how could the speaker avoid them?',
      points: [
        '1. Arouse audience interest in the subject ("Children are not hamburgers").',
        '2. Explain your attraction to the topic area (personal connection = authentic voice).',
        '3. Convince listeners they need to learn more about the subject (what they have to gain).',
        '4. Show how specific topics can be drawn out of the topic area (e.g. informative, persuasive, ceremonial speeches).',
        '5. Assure listeners that you can build responsible knowledge (sufficient resources exist).',
        '6. Anticipate problems and show how you will handle them.',
        '7. Conclude by reinforcing the importance of the subject to you and to them.',
      ],
      callouts: [
        {
          tone: 'example',
          title: 'Sample: "Fast Food Nation" (Hannah Johnston)',
          text: 'Hannah links to the previous briefing, gains attention with a startling question ("have you ever eaten spinal cord?"), defines the problem (meat recovery and mad cow disease), reassures listeners that good sources exist, and names her research problem (anti-meat websites). Weakness: she ends abruptly.',
        },
      ],
      uz: "Topic briefing - mavzuingizni auditoriyaga \"sotish\" va fikr-mulohaza olish uchun qisqa taqdimot. U yetti qadamdan iborat: qiziqish uyg'otish, shaxsiy bog'liqlik, tinglovchi foydasi, aniq mavzular, manbalar, muammolar va xulosa.",
    },
  ],
  keyTerms: [
    {
      term: 'Discovery phase',
      definition: 'Phase of the process of finding speech topics that identifies large topic areas.',
    },
    {
      term: 'Exploration phase',
      definition: 'Phase of the process that involves close examination of large topic areas to identify more precise topics that might be developed into speeches.',
    },
    {
      term: 'Refinement phase',
      definition: 'Phase that identifies the general and specific purposes of a speech topic and frames its thesis statement.',
    },
    {
      term: 'Brainstorming',
      definition: 'A topic-discovery technique that encourages the free play of the mind (free association) without critical judgment until a sizeable list exists.',
    },
    {
      term: 'Topoi of topic discovery',
      definition: 'Probe questions used to stimulate the mind during topic exploration, centering on places, people, activities, things, events, ideas, values, problems and campus concerns.',
    },
    {
      term: 'Interest chart',
      definition: "Visual display of a speaker's (or audience's) interests, as prompted by the probe questions of the topoi.",
    },
    {
      term: 'Topic area inventory chart',
      definition: 'Three-column chart matching your interests (column 1) with audience interests (column 2) to find promising topic areas (column 3).',
    },
    {
      term: 'Media prompts',
      definition: 'Sources such as newspapers, magazines and electronic media that can suggest timely ideas for speech topics.',
    },
    {
      term: 'Topic area',
      definition: 'A promising but broad subject that usually covers too much ground for a classroom speech and must be narrowed.',
    },
    {
      term: 'Mind mapping',
      definition: 'A nondirective exploration technique that changes customary patterns of thinking to free the mind for creative exploration; ideas radiate from a central concept like satellites.',
    },
    {
      term: 'Trained incapacity',
      definition: "Kenneth Burke's term for habitual thinking patterns that prevent us from thinking fully and freely about subjects; mind mapping helps overcome it.",
    },
    {
      term: 'Topic analysis',
      definition: 'A directive exploration technique using the journalist\'s questions (who, what, why, when, where, how) to explore topic possibilities.',
    },
    {
      term: 'General purpose',
      definition: "The speaker's overall intention to inform or persuade listeners, or to celebrate some person or occasion.",
    },
    {
      term: 'Specific purpose',
      definition: "The speaker's particular goal or the response the speaker wishes to evoke: what listeners should understand, believe, feel or do.",
      example: 'To inform my audience about exciting hiking trails in Shenandoah National Park.',
    },
    {
      term: 'Thesis statement',
      definition: 'Sometimes called the "central idea"; it summarizes in a single sentence the message of the speech.',
    },
    {
      term: 'Double-focus trap',
      definition: 'Trying to cover two subjects in one specific purpose; an "and" in the statement is a red flag.',
      example: '"To inform my listeners of hiking opportunities and environmental problems in Shenandoah National Park."',
    },
    {
      term: 'Triviality trap',
      definition: 'Choosing a specific purpose too unimportant to justify the audience\'s collective time.',
      example: '"How to mix a martini"; "how to punt a football".',
    },
    {
      term: 'Technicality trap',
      definition: 'Choosing a specific purpose that requires technical vocabulary listeners do not share.',
      example: '"The principles of thermonuclear energy".',
    },
    {
      term: 'Briefing / prospectus',
      definition: 'A short business presentation reporting on projects or proposals; a persuasive briefing presenting a plan for approval is a prospectus.',
    },
    {
      term: 'Topic briefing',
      definition: 'A prospectus for a speech or series of speeches you propose to give, used to test your topic choice and get audience feedback.',
    },
  ],
  frameworks: [
    {
      title: 'Three tests of a good topic',
      items: [
        { label: 'It involves you', detail: 'You care about it; your enthusiasm is infectious.' },
        { label: 'It involves your listeners', detail: 'Matches their interests and what they need to know.' },
        { label: 'You can manage it', detail: 'You can gain responsible knowledge within the time limits.' },
      ],
    },
    {
      title: 'Five questions: have I found the right topic?',
      items: [
        { label: 'Do I care about this subject?' },
        { label: 'Does the topic satisfy the assignment?' },
        { label: "Can I help my listeners see my topic's importance?" },
        { label: 'Do I know enough, or can I learn enough, to speak responsibly?' },
        { label: 'Can I do this topic justice in the time available?' },
      ],
    },
    {
      title: 'Three phases of finding a topic',
      items: [
        { label: 'Discovery', detail: 'Uncover topic areas - brainstorming, interest charts, media prompts.' },
        { label: 'Exploration', detail: 'Narrow to specific topics - mind mapping, topic analysis.' },
        { label: 'Refinement', detail: 'General purpose, specific purpose, thesis statement.' },
      ],
      mnemonic: 'D-E-R: "Discover, Explore, Refine"',
    },
    {
      title: 'Discovery techniques',
      items: [
        { label: 'Brainstorming', detail: 'Free association; nondirective; write at least six related ideas without judging.' },
        { label: 'Interest charts', detail: 'Directive; topoi probe questions; at least five responses each; topic area inventory chart.' },
        { label: 'Media prompts', detail: 'Scan newspapers, magazines, electronic media; timely topics; don\'t just summarize.' },
      ],
      mnemonic: 'BIM - Brainstorm, Interest chart, Media',
    },
    {
      title: 'Topoi of topic discovery (probe questions)',
      items: [
        { label: 'Places' },
        { label: 'People' },
        { label: 'Activities' },
        { label: 'Things' },
        { label: 'Events' },
        { label: 'Ideas' },
        { label: 'Values' },
        { label: 'Problems' },
        { label: 'Campus concerns' },
      ],
    },
    {
      title: 'Exploration techniques',
      items: [
        { label: 'Mind mapping (nondirective)', detail: 'Topic in center of a sideways page; satellite ideas radiate outward; no guarantee of results.' },
        { label: 'Topic analysis (directive)', detail: "Journalist's questions: what, why, when, how, where, who (Kipling's six honest serving-men)." },
      ],
    },
    {
      title: 'Topic analysis questions for persuasive topics',
      items: [
        { label: 'Who is affected by this problem?' },
        { label: 'What are the most important issues?' },
        { label: 'Why did the problem arise?' },
        { label: 'Where is this problem happening?' },
        { label: 'When did the problem begin?' },
        { label: 'How is this problem like or unlike previous problems?' },
        { label: 'How extensive is the problem?' },
        { label: 'What options are available for dealing with the problem?' },
      ],
    },
    {
      title: 'Three general purposes',
      items: [
        { label: 'To inform', detail: 'Share knowledge with listeners.' },
        { label: 'To persuade', detail: 'Advise listeners how to believe or act, with sound reasons.' },
        { label: 'To celebrate', detail: 'Emphasize importance of an occasion, event or person; eulogies, toasts, after-dinner speeches, tributes.' },
      ],
    },
    {
      title: 'Five tests of a specific purpose statement',
      items: [
        { label: 'New information or fresh advice?', detail: 'Avoid tired topics.' },
        { label: 'Achievable in the allotted time?', detail: 'Five minutes is about 700 words.' },
        { label: 'Avoids the double-focus trap?', detail: '"And" is a red flag.' },
        { label: 'Avoids the triviality trap?', detail: 'Worth the audience\'s collective time.' },
        { label: 'Avoids the technicality trap?', detail: 'Fits the audience\'s vocabulary.' },
      ],
      mnemonic: 'Traps: Double, Trivial, Technical (plus Tired) - "DTT"',
    },
    {
      title: 'Qualities of a thesis statement',
      items: [
        { label: 'A sharp, clear focus', detail: 'Holds the structure of the speech together.' },
        { label: 'Colorful, engaging language', detail: 'Concrete, memorable wording that encourages constructive listening.' },
      ],
    },
    {
      title: 'Overview of the topic selection process (microscope)',
      items: [
        { label: 'Topic area', detail: 'Vacations in the United States' },
        { label: 'Topic', detail: 'Camping in the Rockies' },
        { label: 'General purpose', detail: 'To inform' },
        { label: 'Specific purpose', detail: 'To inform my audience that there are beautiful, uncrowded places to camp in the Rockies' },
        { label: 'Thesis statement', detail: 'Names three beautiful, uncrowded camping areas in the Rockies.' },
      ],
    },
    {
      title: 'Ethics of topic selection (Ethics Alert 6.1)',
      items: [
        { label: 'No hurtful topics', detail: 'e.g. "How to Make a Pipe Bomb".' },
        { label: 'No topics that invite illegal activity', detail: 'e.g. smuggling forbidden objects past airline security.' },
        { label: 'No topics on which you cannot obtain responsible knowledge' },
        { label: 'Do not obscure your thesis to hide your specific purpose' },
      ],
    },
    {
      title: 'How to develop a topic briefing (seven steps)',
      items: [
        { label: 'Arouse audience interest in the subject' },
        { label: 'Explain your attraction to the topic area' },
        { label: 'Convince listeners they need to learn more about the subject' },
        { label: 'Show how specific topics can be drawn out of the topic area' },
        { label: 'Assure listeners you can build responsible knowledge' },
        { label: 'Anticipate problems and show how you will handle them' },
        { label: 'Conclude by reinforcing the importance of the subject' },
      ],
    },
  ],
  examTips: [
    'Memorize the three phases (discovery, exploration, refinement) and which techniques belong to each: brainstorming/interest charts/media prompts = discovery; mind mapping/topic analysis = exploration.',
    'Mind mapping is NONdirective (no guarantee of results); topic analysis and interest charts are directive. This is a common trick question.',
    'Specific purpose = what you want to ACCOMPLISH (listener response); thesis statement = what you intend to SAY (single-sentence central idea). Be able to tell them apart in examples.',
    'Know the specific purpose traps by example: "and" = double focus; martini/football = triviality; thermonuclear energy/Kant = technicality; drunk driving = tired topic.',
    'The ethical measure: the greater the distance between the hidden specific purpose and the stated thesis, the larger the ethical problem.',
    'Remember the numbers: brainstorm at least six associations; at least five responses per topoi question; a five-minute speech is about 700 words; allow at least a week.',
    'Know the three general purposes (inform, persuade, celebrate) and that they often overlap in practice.',
  ],
  quiz: [
    {
      id: 'ch06-topic-q1',
      type: 'mcq',
      question: 'What is the correct order of the phases in finding a speech topic?',
      options: [
        'Exploration, discovery, refinement',
        'Discovery, exploration, refinement',
        'Discovery, refinement, exploration',
        'Refinement, discovery, exploration',
      ],
      answer: 1,
      explanation: 'You first discover topic areas, then explore them to find specific topics, then refine with general purpose, specific purpose and thesis statement.',
      difficulty: 'easy',
    },
    {
      id: 'ch06-topic-q2',
      type: 'mcq',
      question: 'Which technique belongs to the EXPLORATION phase?',
      options: ['Brainstorming', 'Media prompts', 'Mind mapping', 'Interest charts'],
      answer: 2,
      explanation: 'Mind mapping and topic analysis explore topic areas. Brainstorming, interest charts and media prompts are discovery techniques.',
      difficulty: 'easy',
    },
    {
      id: 'ch06-topic-q3',
      type: 'tf',
      question: 'Mind mapping is a directive technique that guarantees useful results.',
      answer: false,
      explanation: 'Mind mapping is nondirective, so there is no assurance it will produce useful results; if it fails, try the more disciplined (directive) topic analysis.',
      difficulty: 'medium',
    },
    {
      id: 'ch06-topic-q4',
      type: 'mcq',
      question: 'Topic analysis is based on which set of questions?',
      options: [
        'Who, what, why, when, where and how',
        'Places, people, activities and things',
        'Inform, persuade and celebrate',
        'Relevant, recent, reliable and representative',
      ],
      answer: 0,
      explanation: 'Topic analysis uses the journalist\'s questions - Kipling\'s "six honest serving-men". Places, people, activities... are the topoi used in interest charts.',
      difficulty: 'easy',
    },
    {
      id: 'ch06-topic-q5',
      type: 'mcq',
      question: 'What is the great advantage of the media-prompts technique?',
      options: [
        'It provides ready-made speeches to summarize',
        'It guarantees credible sources',
        'It frees the mind from habitual thinking',
        'The topics it generates are timely',
      ],
      answer: 3,
      explanation: 'Media prompts generate timely topics. But you must not simply summarize an article - it is only a starting point for your own message.',
      difficulty: 'easy',
    },
    {
      id: 'ch06-topic-q6',
      type: 'mcq',
      question: 'A topic area inventory chart has three columns. What goes in the third column?',
      options: [
        'Sources for research',
        'Promising topics where your interests and audience interests match',
        'Possible general purposes',
        "The audience's demographic data",
      ],
      answer: 1,
      explanation: 'Column 1 = your interests, column 2 = audience interests, column 3 = matches that suggest promising topic areas (e.g. "Exercise Spa Rip-offs").',
      difficulty: 'medium',
    },
    {
      id: 'ch06-topic-q7',
      type: 'mcq',
      question: '"To inform my listeners of hiking opportunities and environmental problems in Shenandoah National Park" falls into which trap?',
      options: ['Triviality trap', 'Technicality trap', 'Double-focus trap', 'Tired-topic trap'],
      answer: 2,
      explanation: 'It tries to cover two subjects. The word "and" in a specific purpose is a red flag for double focus.',
      difficulty: 'easy',
    },
    {
      id: 'ch06-topic-q8',
      type: 'mcq',
      question: '"To inform my audience concerning the intellectual evolution of Kant\'s meta-ethics" most clearly falls into the:',
      options: ['Technicality trap', 'Double-focus trap', 'Triviality trap', 'Time trap'],
      answer: 0,
      explanation: 'The technicality trap ignores that listeners may not share the subject\'s technical vocabulary, producing bewildered "Huh?" reactions.',
      difficulty: 'medium',
    },
    {
      id: 'ch06-topic-q9',
      type: 'tf',
      question: 'The specific purpose and the thesis statement are identical.',
      answer: false,
      explanation: 'They are related but not identical: the specific purpose expresses what you want to accomplish; the thesis statement summarizes in one sentence what you intend to say.',
      difficulty: 'medium',
    },
    {
      id: 'ch06-topic-q10',
      type: 'mcq',
      question: 'Which statement is a THESIS statement rather than a specific purpose?',
      options: [
        'To persuade listeners that date rape is a serious problem on our campus',
        'To inform my audience about hiking trails in Shenandoah',
        'To persuade my audience not to talk on a cell phone while driving',
        'Three beautiful and uncrowded camping areas in the Rockies are Bridger-Teton, St. Charles Canyon and Dinosaur National Monument.',
      ],
      answer: 3,
      explanation: 'A thesis statement is a single sentence summarizing the message. The "To inform/To persuade..." phrases state specific purposes (desired audience response).',
      difficulty: 'medium',
    },
    {
      id: 'ch06-topic-q11',
      type: 'mcq',
      question: 'According to the textbook, how is the ethics of a thesis statement measured?',
      options: [
        'By how colorful its language is',
        'By the distance between the hidden specific purpose and the stated thesis',
        'By whether it uses statistics',
        'By how short it is',
      ],
      answer: 1,
      explanation: 'The greater the distance between the hidden specific purpose and the thesis statement (e.g. the "free vacation" telemarketer), the larger the ethical problem.',
      difficulty: 'hard',
    },
    {
      id: 'ch06-topic-q12',
      type: 'tf',
      question: 'Eulogies, toasts, after-dinner speeches and tributes are examples of speeches whose general purpose is to celebrate.',
      answer: true,
      explanation: 'Speeches of celebration emphasize the importance of an occasion, event or person, often to amuse or inspire listeners.',
      difficulty: 'easy',
    },
    {
      id: 'ch06-topic-q13',
      type: 'mcq',
      question: 'Which two qualities should a good thesis statement have?',
      options: [
        'Length and technical precision',
        'Humor and a personal story',
        'A sharp, clear focus and colorful, engaging language',
        'Statistics and expert testimony',
      ],
      answer: 2,
      explanation: 'A sharp, clear focus holds the speech together; colorful, concrete language makes it memorable (e.g. FDR\'s "nothing to fear but fear itself").',
      difficulty: 'easy',
    },
    {
      id: 'ch06-topic-q14',
      type: 'mcq',
      question: 'In brainstorming, what should you do after writing the first idea at the top of the page?',
      options: [
        'Write at least six associated ideas without judging them',
        'Immediately evaluate whether it fits the assignment',
        'Look it up in a newspaper',
        'Write a thesis statement for it',
      ],
      answer: 0,
      explanation: 'Brainstorming encourages free association: list at least six spontaneous ideas and do not think critically until you have a sizeable list (Zachary\'s "Wyoming").',
      difficulty: 'medium',
    },
    {
      id: 'ch06-topic-q15',
      type: 'tf',
      question: 'A five-minute speech gives you only about seven hundred words to get your message across.',
      answer: true,
      explanation: 'This is why the specific purpose must be achievable in the allotted time - e.g. narrowing "US clean air standards" to air quality in your community.',
      difficulty: 'medium',
    },
    {
      id: 'ch06-topic-q16',
      type: 'mcq',
      question: 'Which is NOT one of the steps for developing a topic briefing?',
      options: [
        'Explain your attraction to the topic area',
        'Assure listeners you can build responsible knowledge',
        'Present your full outline with all citations',
        'Anticipate problems and show how you will handle them',
      ],
      answer: 2,
      explanation: 'The seven steps are: arouse interest, explain your attraction, convince listeners they need to learn more, show specific topics, assure responsible knowledge, anticipate problems, conclude by reinforcing importance.',
      difficulty: 'medium',
    },
    {
      id: 'ch06-topic-q17',
      type: 'mcq',
      question: 'During a topic briefing, a listener asks "How are you going to do all that in six minutes?" This feedback signals which problem?',
      options: ['Triviality', 'Overly technical topic', 'A stale topic', 'Double focus'],
      answer: 3,
      explanation: 'The textbook links this question to drifting into double focus. Contempt signals triviality, confusion signals technicality, boredom signals a stale topic.',
      difficulty: 'hard',
    },
    {
      id: 'ch06-topic-q18',
      type: 'tf',
      question: 'Choosing a topic on which you cannot obtain responsible knowledge is an ethical problem in topic selection.',
      answer: true,
      explanation: 'Ethics Alert 6.1: avoid hurtful topics, topics inviting illegal activity, topics without responsible knowledge, and obscuring your thesis to hide your purpose.',
      difficulty: 'easy',
    },
  ],
} satisfies Topic
