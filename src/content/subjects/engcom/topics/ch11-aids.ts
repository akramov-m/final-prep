import type { Topic } from '@/types/content'

export default {
  id: 'ch11-aids',
  order: 11,
  title: 'Presentation Aids',
  slideFile: '11.0 Presentation Aids.pdf',
  summary:
    'Presentation aids are visual and auditory illustrations that enhance the clarity and effectiveness of a speech, but used badly they become a liability. The chapter covers their advantages and disadvantages, the types of aids (people, objects and models, graphics, pictures), presentation media from flip charts to PowerPoint, principles of design and color, guidelines for using aids, and ethical concerns.',
  minutes: 45,
  objectives: [
    'List the advantages and disadvantages of presentation aids.',
    'Distinguish the types of aids (people, objects, models, graphics, pictures) and choose the right graph or chart for a purpose.',
    'Select appropriate presentation media and avoid common PowerPoint mistakes.',
    'Apply the principles of design (simplicity, visibility, emphasis, balance) and color (analogous, complementary, monochromatic schemes).',
    'Follow the dos and don\'ts of using aids and the ethical guidelines for presenting visual information.',
  ],
  sections: [
    {
      heading: 'Why presentation aids? Advantages',
      body:
        "**Presentation aids** are visual and auditory illustrations intended to enhance the clarity and effectiveness of a presentation. They give the audience **direct sensory contact** with your message and complement the weakness of words: words are **abstract** and can create a **barrier of abstraction** between listeners and reality (imagine explaining a car's carburetor with words alone).\n\nThe chapter's repeated advice: use aids **only when they increase clarity and effectiveness**, and **keep things simple and be consistent**.",
      points: [
        '**Increase understanding** — listeners turn words into different mental images; visuals give the speaker more control over those images.',
        '**Make the speech more memorable** — we remember about **20%** of what we hear but **more than 50%** of what we both hear and see; high-quality color helps recall even more.',
        '**Establish authenticity** — showing something proves it exists (important in informative and persuasive speeches).',
        '**Enhance credibility** — speakers with neat aids are judged more professional, prepared, credible, interesting and persuasive.',
        '**Improve delivery** — encourages purposeful movement and gives an outlet for nervous energy.',
        '**Add variety and interest** — break up long stretches of words and recapture attention.',
      ],
      callouts: [
        {
          tone: 'quote',
          text: '“Seeing… most of all the senses, makes us know and brings to light many differences between things.” — Aristotle',
        },
        {
          tone: 'example',
          text: 'Al Gore\'s slide show became the Oscar-winning documentary “An Inconvenient Truth” (2007) — proof that well-used aids can make a huge difference.',
        },
      ],
      uz: "Ko'rgazmali vositalar so'zlarning mavhumligini to'ldiradi: tushunishni oshiradi, eslab qolishni yengillashtiradi (faqat eshitganda ~20%, ko'rib-eshitganda 50%+), ishonchlilik va obro'ni oshiradi, nutqqa xilma-xillik qo'shadi.",
    },
    {
      heading: 'Disadvantages of presentation aids',
      body:
        "Used improperly, presentation aids can do **more harm than good**. Knowing the risks lets you plan to reduce them.",
      points: [
        '**Distract listeners** — hard-to-read aids, objects passed around, handouts given before speaking, or unusual aids can upstage the speaker.',
        '**Distract the speaker** — without practice you worry about the aid and lose track of what you are saying; equipment failure can throw you off course.',
        '**Reduce eye contact** — talking to your charts instead of the audience.',
        '**Damage credibility if sloppy** — a careless or inaccurate aid suggests you did not care or are incapable.',
        '**Take time to prepare** — allow enough time to do a good job and to practice.',
        '**Depend on equipment** — know in advance what is available, how to operate it, and have a backup plan.',
      ],
      callouts: [
        {
          tone: 'warning',
          title: 'Upstaged by the aid',
          text: 'A rescue-squad volunteer took the class outside to an emergency vehicle; listeners climbed in and out of it and he never finished his speech. Keep the focus on your words, not your aid.',
        },
      ],
      uz: "Noto'g'ri ishlatilgan vosita zarar keltiradi: tinglovchini ham, notiqni ham chalg'itadi, ko'z aloqasini kamaytiradi, sifatsiz bo'lsa obro'ga putur yetkazadi, tayyorlash vaqt talab qiladi va texnikaga bog'liq qiladi.",
    },
    {
      heading: 'Types of aids: people, objects and models',
      body:
        "**People.** You are **always a presentation aid** (for good or bad): body, grooming, gestures, voice, facial expression, demeanor and clothing should fit the message (e.g., a nurse in uniform for a medical topic). Other people can also serve as aids — they must be **willing**, understand that their role is to **illustrate, not distract**, **rehearse** with you, and sit in the **front row** until needed.\n\n**Objects** gain attention, increase understanding and add authenticity. They should be **portable**, easy to see, and **kept out of sight** until used; show several objects **one at a time**. **Inanimate objects work better than living things** (the puppy story). **Dangerous, illegal or offensive objects** (guns, drugs, pornography — even realistic replicas) must not be used.\n\n**Models** are replicas used when the real object is **too large, too small, rare, expensive, fragile or unavailable**. They should be **built to scale** and large enough for everyone to see.",
      callouts: [
        {
          tone: 'example',
          title: 'Effective uses',
          text: 'John Kache wrapped a volunteer\'s hand in a bandage to show life without fingers after meningitis; Neomal used two classmates to show rugger line-up positions; a speaker produced five pounds of fat to show what “losing five pounds” means; George Stacey used a folding CPR mannequin.',
        },
        {
          tone: 'warning',
          title: 'Ineffective uses',
          text: 'Six objects lined up on the desk before speaking (a listener picked them up); a puppy that wet the notes and upstaged the speaker; a realistic toy gun that upset listeners in a gun-control speech.',
        },
      ],
      uz: "Notiqning o'zi doim ko'rgazmali vosita. Boshqa odamlar, buyumlar (ko'chma, kerak bo'lmaganda yashirin) va maketlar (juda katta/kichik/qimmat narsa o'rniga, masshtabda) ishlatilishi mumkin. Xavfli yoki haqoratli buyumlar taqiqlanadi.",
    },
    {
      heading: 'Graphics: sketches, maps, graphs, charts, textual graphics',
      body:
        "**Graphics** are visual representations of information. Because they are shown only briefly, they must be **instantly clear**, focus on **one idea**, and use **intense colors that contrast sharply** with the background.\n\n**Sketches** are simplified drawings (trace from coloring books or use clip art). **Maps** should be made specifically for the speech — commercial maps carry too much detail; good maps are simple, relevant and uncluttered and are useful for **spatial** speeches (e.g., an overlay of a Minnesota wilderness area on a map of western Tennessee to show its size).\n\n**Graphs** make statistics digestible. **Charts** give visual summaries of relationships not visible in themselves; the most common is the **flow chart**. Avoid overloaded charts — use **a series of simple charts** instead. **Textual graphics** contain words, phrases or numbers: bulleted lists (begin with a title; **no more than six lines and six words per line**) and **acronyms** (e.g., EMILY = “Early Money Is Like Yeast — it makes dough grow!”).",
      points: [
        '**Pie graph** — shows the size of a subject\'s parts in relation to each other and the whole; slices must add up to 100%; best with **six or fewer** segments.',
        '**Bar graph** — shows comparisons and contrasts between two or more items or groups; may use pictographs, but they must not distract.',
        '**Line graph** — shows changes across time (trends of growth or decline); use different colors and **never more than three lines**.',
        '**Flow chart** — shows steps in a process, hierarchy/power and responsibility relationships in an organization, or a family tree.',
      ],
      uz: "Grafikalar — eskiz, xarita, grafik, jadval va matnli grafikalar. Pie graph qismlarning butunga nisbatini (6 tadan ko'p bo'lmagan bo'lak), bar graph taqqoslashni, line graph vaqt bo'yicha o'zgarishni (3 tadan ko'p chiziq emas), flow chart jarayon yoki ierarxiyani ko'rsatadi.",
    },
    {
      heading: 'Pictures',
      body:
        "Although a picture may be “worth a thousand words,” **pictures are difficult to use**: small photos cannot be seen beyond the first row, **passing them around is distracting**, speakers may rely too heavily on them, and **disturbing content** (e.g., photos of child-abuse victims) can keep listeners from concentrating.\n\nProjected or enlarged photos can be striking and can **authenticate** a point (the shrinking snows of Kilimanjaro). Show pictures **only while you discuss the point**, then put them out of sight. The minimum acceptable enlargement for a classroom is about **11 × 17 inches**, mounted on poster board; digital photos can be projected in PowerPoint.",
      callouts: [
        {
          tone: 'example',
          text: 'A student speaking on capital punishment ran a series of photos captioned “Murder Victim” as a backdrop without referring to them directly; they created an aura of pathos and showed the problem\'s authenticity.',
        },
      ],
      uz: "Rasmlar kuchli, lekin kichik bo'lsa ko'rinmaydi, qo'lma-qo'l uzatish chalg'itadi. Ularni kattalashtirish (kamida 11×17 dyuym) yoki ekranga chiqarish va faqat kerakli payt ko'rsatish kerak.",
    },
    {
      heading: 'Presentation media',
      body:
        "**Traditional media**: flip charts, posters, handouts, chalk/marker boards, transparencies, videotapes and audiotapes. **Newer media**: computer programs such as PowerPoint that combine slides, video, DVDs and sound — now the standard in organizations and education.",
      points: [
        '**Flip chart** — large, unlined tablet (about 2 × 3 feet) on an easel; convenient, inexpensive, meant for **spontaneous** use in meetings; poor for classroom speeches (looks unprepared, you write with your back to the audience).',
        '**Chalk/marker board** — best used spontaneously to respond to audience confusion; large legible letters, clean before and erase after; never for anything taking more than a few seconds; never as a substitute for a prepared aid.',
        '**Posters** — display pictures, maps, charts, graphs, text; about 14 × 17 inches for small rooms; number them on the back; back can serve as a “cheat sheet”.',
        '**Handouts** — for complex or statistical information; distribute **after** the speech (before only if listeners must refer to them); **never during** the speech.',
        '**Transparencies and slides** — good for large audiences; transparencies need no darkened room and can be written on; slides usually need a dark room and the screen becomes the focus; frame transparencies to avoid glare.',
        '**Video, DVD, audio, MP3** — transport the audience to distant or dangerous places or let them hear sounds (animal cries, bird songs); moving images can upstage you; in a short speech keep clips to **no more than 30 seconds**.',
        '**Computer-assisted presentations** — use presentation software to combine audio, visual, textual, graphic and animated components; neat and easy to change, but don\'t get caught up in “glitz and glitter”.',
      ],
      uz: "Flip chart va doska — spontan foydalanish uchun; plakatlar — grafik va xaritalar uchun; tarqatma materiallar — murakkab ma'lumot uchun, nutqdan keyin beriladi; video qisqa (30 soniyagacha); kompyuter taqdimotlari professional ko'rinadi, lekin ortiqcha effektlardan saqlaning.",
    },
    {
      heading: 'PowerPoint: most used, most misused',
      body:
        "More than **90%** of computerized presentations in the U.S. are made in **PowerPoint**, because it is widely available, easy, has templates and can be changed even during a speech. Its ease is a **double-edged sword** — it is easy to make a bad presentation. It is better to be **subtle than sensational**.",
      points: [
        'Most annoying elements (Dave Paradi survey): reading slides to the audience; text too small; full sentences instead of bullet points; poor color choices; moving/flying text or graphics; annoying sounds; complex diagrams or charts.',
        'Never substitute a slide show for a speech.',
        'Do not put your outline on slides and read it.',
        'Use a large, plain font and good contrast (light on dark or dark on light); avoid shaded/patterned backgrounds.',
        'Keep slides simple; use bullets, not full sentences.',
        'Simplify complex charts or give them as handouts.',
        'Avoid flying text and startling sound effects; run the spellchecker.',
      ],
      callouts: [
        {
          tone: 'quote',
          title: '“The Electronic Presentation from Hell” (Rebecca Ganzel)',
          text: 'Bullet points, about 18 to a slide, careen in all directions… slides keep coming, too fast to read… and you look down at your hand — and you\'re holding the remote.',
        },
      ],
      uz: "PowerPoint eng ko'p ishlatiladi va eng ko'p noto'g'ri ishlatiladi. Slaydni o'qib bermang, katta oddiy shrift va kontrast ishlating, to'liq gap emas, punktlar yozing, uchuvchi matn va ovoz effektlaridan qoching.",
    },
    {
      heading: 'Preparing aids: principles of design and color',
      body:
        "**Design.** A good aid is **simple, easy to see, focused on what is important, and well balanced**.\n\n**Simplicity** — one idea per aid; apply the **KISS principle** (Keep It Simple, Stupid!); a poster with twelve herb samples was unreadable. **Visibility** — size must fit the room; posters work for up to about 40 students, larger rooms need projection; poster titles about **3 inches** high, other text at least **1½ inches**; use plain fonts (Arial Rounded Bold, Franklin Gothic, Times New Roman, Impact…) and avoid script/decorative fonts. **Emphasis** — the aid should emphasize what the speech emphasizes; avoid cuteness; “when in doubt, leave the details out”. **Balance** — consistent pattern and **white space**; poster margins at least **2 inches** top and bottom, about **1½ inches** at the sides.\n\n**Color** attracts attention, conveys meaning (drought map: green, orange, brown) and creates moods. For most Americans **blue** = power, authority, stability; **red** = excitement or crisis (avoid red for financial data unless showing losses); **green** = money and the environment. Be aware of **cultural differences**: white means weddings and joy in the U.S. but is a **funeral color in Japan**.",
      points: [
        '**Analogous** color scheme — colors adjacent on the color wheel (green, blue-green, blue); suggests differences but close connection (e.g., students, faculty, administration of one university).',
        '**Complementary** color scheme — colors opposite on the wheel (red and green); suggests tension and opposition, heightens drama.',
        '**Monochromatic** color scheme — variations of a single color; suggests variety within unity; inappropriate for bar or line graphs, which need contrast.',
        'Text must contrast with the background; avoid red letters on light backgrounds for slides (red bleeds); pastels and grayish colors are too weak; colors look different when projected — test first.',
        'Making aids: rough draft first (same size, light pencil margins, divide into four sections), check from the back-row distance; computer slides max **six lines × six words**; limit the number of aids (no more than six for a ten-minute speech) or the speech becomes a voice-over for a slide show.',
      ],
      callouts: [
        {
          tone: 'info',
          title: 'Minimum font sizes',
          text: 'Transparencies: title 36 pt, subtitles 24 pt, text 18 pt. Slides: 24 / 18 / 14 pt. Handouts: 18 / 14 / 12 pt.',
        },
      ],
      uz: "Dizayn tamoyillari: soddalik (KISS), ko'rinuvchanlik, urg'u va muvozanat (bo'sh joy). Ranglar: qo'shni ranglar (analogous) — yaqinlik, qarama-qarshi ranglar (complementary) — ziddiyat, bir rang tuslari (monochromatic) — birlik ichidagi xilma-xillik. Ranglar madaniyatga qarab turlicha ma'no beradi.",
    },
    {
      heading: 'Using aids and ethical considerations',
      body:
        "**Practice** with your aids and plan transitions (“As you can see on this chart…”). Check the site and all equipment in advance; decide how you will display and conceal the aid. Display the aid **only when you use it**, stand **to the side**, **point** to what matters, keep **eye contact** with listeners, never pass objects around, give handouts **after** speaking, and **limit the number** of aids — they should strengthen the speech, not replace it.\n\n**Ethics.** Graphs and charts can be **rigged** to misrepresent reality (a bar graph with a truncated scale makes a small gain in women partners at accounting firms look large). Credit sources in small but visible letters at the bottom of each aid. Famous images have been manipulated — Mathew Brady rearranged Civil War bodies, the Iwo Jima flag-raising photo was staged, Time darkened O. J. Simpson\'s cover photo. Because “seeing is believing,” manipulated images can deceive; if you alter an image to reveal a deeper truth, **tell the audience**. As a listener, be skeptical of images.",
      uz: "Vositani faqat kerak paytda ko'rsating, yonida turing, tinglovchilarga qarang, tarqatmalarni nutqdan keyin bering. Axloqan: grafiklarni buzib ko'rsatmang, manbani yozing, rasmni o'zgartirsangiz auditoriyaga ayting.",
    },
  ],
  keyTerms: [
    {
      term: 'Presentation aids',
      definition: 'Visual and auditory illustrations intended to enhance the clarity and effectiveness of a presentation.',
    },
    {
      term: 'Graphics',
      definition: 'Visual representations of information, such as sketches, maps, graphs, charts and textual materials.',
    },
    {
      term: 'Model',
      definition: 'A scale replica of an object used when the real object is too large, too small, rare, expensive, fragile or unavailable.',
      example: 'A folding CPR mannequin.',
    },
    {
      term: 'Sketch',
      definition: 'A simplified drawing representing what the speaker is talking about.',
    },
    {
      term: 'Pie graph',
      definition: "A circle graph that shows the size of a subject's parts in relation to each other and to the whole; segments must total 100%.",
    },
    {
      term: 'Bar graph',
      definition: 'A graph that shows comparisons and contrasts between two or more items or groups.',
      example: 'Major wildfires per decade, 1950–2000.',
    },
    {
      term: 'Line graph',
      definition: 'A visual representation of changes across time; especially useful for indicating trends of growth or decline.',
      example: 'College degrees by gender, 1950–2000.',
    },
    {
      term: 'Pictograph',
      definition: 'Stylized drawings used in place of lines or bars in a bar graph.',
    },
    {
      term: 'Flow chart',
      definition: 'A visual method of representing power and responsibility relationships or describing the steps in a process.',
    },
    {
      term: 'Textual graphics',
      definition: 'Visuals that contain words, phrases or numbers, such as bulleted lists or acronyms.',
      example: 'EMILY: Early Money Is Like Yeast.',
    },
    {
      term: 'Flip chart',
      definition: 'A large, unlined tablet, usually a newsprint pad, placed on an easel so each page can be flipped over the top when full.',
    },
    {
      term: 'Computer-assisted presentation',
      definition: 'The use of commercial presentation software to combine audio, visual, textual, graphic and animated components.',
    },
    {
      term: 'KISS principle',
      definition: '“Keep It Simple, Stupid!” — each aid should focus on a single idea.',
    },
    {
      term: 'Analogous color scheme',
      definition: 'Colors adjacent on the color wheel; used to suggest both differences and close relationships among components.',
    },
    {
      term: 'Complementary color scheme',
      definition: 'Colors opposite one another on the color wheel; used to suggest tension and opposition.',
    },
    {
      term: 'Monochromatic color scheme',
      definition: 'Variations of a single color; used to convey variety within unity.',
    },
  ],
  frameworks: [
    {
      title: 'Advantages vs. disadvantages of presentation aids (Figure 11.1)',
      description: 'Six benefits balanced against six risks.',
      items: [
        { label: 'Advantages', detail: '1) Increased understanding 2) Makes message memorable 3) Adds authenticity 4) Improves speaker credibility 5) Improves delivery 6) Adds variety and interest' },
        { label: 'Disadvantages', detail: '1) Can distract listeners 2) Can distract speaker 3) Reduces eye contact 4) Damages credibility if sloppy 5) Takes time to prepare 6) Depends on equipment availability' },
      ],
    },
    {
      title: 'Types of presentation aids',
      items: [
        { label: 'People', detail: 'The speaker (always) and volunteers/classmates.' },
        { label: 'Objects', detail: 'The real thing — portable, visible, concealed until used.' },
        { label: 'Models', detail: 'Scale replicas when the object is impractical.' },
        { label: 'Graphics', detail: 'Sketches, maps, graphs, charts, textual graphics.' },
        { label: 'Pictures', detail: 'Photos — must be enlarged or projected.' },
      ],
      mnemonic: 'P-O-M-G-P: People, Objects, Models, Graphics, Pictures',
    },
    {
      title: 'Which graph for which job?',
      items: [
        { label: 'Pie graph', detail: 'Parts of a whole (≤ 6 slices, totals 100%).' },
        { label: 'Bar graph', detail: 'Comparison/contrast between items or groups.' },
        { label: 'Line graph', detail: 'Change over time / trends (≤ 3 lines).' },
        { label: 'Flow chart', detail: 'Steps of a process, organizational hierarchy, family tree.' },
      ],
      mnemonic: 'Pie = Part, Bar = Battle (compare), Line = Lifetime (time)',
    },
    {
      title: 'Deciding what presentation media to use (Speaker\'s Notes 11.1)',
      items: [
        { label: 'Flip charts and chalk/marker boards', detail: 'To adapt to audience feedback.' },
        { label: 'Posters', detail: 'To display maps, charts, graphs or textual graphics.' },
        { label: 'Handouts', detail: 'To present complex information or statistical data.' },
        { label: 'Transparencies or slides', detail: 'To display graphics or photos to a large audience.' },
        { label: 'Audio and video', detail: 'To authenticate a point.' },
        { label: 'Computerized materials', detail: 'To make the presentation appear more professional.' },
      ],
    },
    {
      title: 'Principles of design',
      items: [
        { label: 'Simplicity', detail: 'One idea per aid; KISS.' },
        { label: 'Visibility', detail: 'Size fits the room; large plain fonts; titles ~3 in., text ≥ 1½ in. on posters.' },
        { label: 'Emphasis', detail: 'Highlight what the speech highlights; no cuteness or extraneous detail.' },
        { label: 'Balance', detail: 'Consistent pattern, white space, margins (2 in. top/bottom, 1½ in. sides).' },
      ],
      mnemonic: 'SVEB — “Simple Visuals Emphasize Balance”',
    },
    {
      title: 'Three color schemes',
      items: [
        { label: 'Analogous', detail: 'Adjacent colors → difference with close connection.' },
        { label: 'Complementary', detail: 'Opposite colors → tension, opposition, drama.' },
        { label: 'Monochromatic', detail: 'One color\'s shades → variety within unity (not for bar/line graphs).' },
      ],
    },
    {
      title: 'Checklist for preparing presentation aids',
      items: [
        { label: 'As simple as possible' },
        { label: 'One major idea per aid' },
        { label: 'Ample margins at top, bottom and sides' },
        { label: 'Print large enough to read from the back of the room' },
        { label: 'Emphasizes what I want to emphasize' },
        { label: 'Good color contrast' },
        { label: 'Colors and lettering used consistently' },
        { label: 'Checked for spelling errors' },
      ],
    },
    {
      title: 'Dos and don\'ts of using presentation aids',
      items: [
        { label: 'Practice using your aids', detail: 'Don\'t try to “wing it”.' },
        { label: 'Display aids only when referring to them', detail: 'Don\'t leave them in view throughout.' },
        { label: 'Stand to the side of the aid', detail: 'Don\'t stand in front of it.' },
        { label: 'Point to what is important', detail: 'Don\'t make listeners search.' },
        { label: 'Maintain eye contact with listeners', detail: 'Don\'t deliver your speech to the aid.' },
        { label: 'Distribute handouts after the speech', detail: 'Don\'t distribute them during it.' },
        { label: 'Limit the number of aids', detail: 'Don\'t become a voice-over for a slide show.' },
      ],
    },
    {
      title: 'Ethical use of presentation aids',
      items: [
        { label: 'Charts and graphs must not distort information' },
        { label: 'Never manipulate images to deceive the audience' },
        { label: 'If you alter an image to reveal a deeper truth, tell the audience' },
        { label: 'Cite the source of information on the aid' },
        { label: 'As a listener, be on guard against the power of aids to trick you' },
      ],
    },
  ],
  examTips: [
    'Be able to match a graph to its purpose: pie = parts of a whole, bar = comparison, line = change over time/trends, flow chart = process steps or hierarchy. This is the most likely “scenario” question.',
    'Memorize the numbers: ≤ 6 pie segments, ≤ 3 lines on a line graph, 6 lines × 6 words on a bulleted slide, video clips ≤ 30 seconds in a short speech, remember 20% of what we hear vs. 50%+ of what we hear and see.',
    'Handouts: after the speech (before only if needed during it), never during. A common distractor says “during the speech”.',
    'Know the three color schemes and what each suggests: analogous = connection, complementary = tension/opposition, monochromatic = variety within unity (bad for bar/line graphs).',
    'The four principles of design are simplicity, visibility, emphasis and balance — do not mix them up with the six advantages.',
    'Flip charts and chalkboards are for spontaneous use (responding to feedback), not substitutes for prepared aids, and work poorly in classroom speeches.',
    'Remember the PowerPoint “annoyances” list — reading slides aloud is number one.',
    'Ethics: misleading graph scales, manipulated photos (Brady, Iwo Jima, Time/O. J. Simpson) and the rule to tell the audience if you alter an image.',
  ],
  quiz: [
    {
      id: 'ch11-aids-q1',
      type: 'mcq',
      question: 'A speaker wants to show how the university budget is divided among its major categories. Which graph is best?',
      options: ['Pie graph', 'Line graph', 'Flow chart', 'Pictograph map'],
      answer: 0,
      explanation: 'A pie graph shows the size of parts in relation to each other and to the whole (slices add up to 100%).',
      difficulty: 'easy',
    },
    {
      id: 'ch11-aids-q2',
      type: 'mcq',
      question: 'To show the trend in the number of college graduates from 1950 to 2000, you should use a:',
      options: ['Bar graph', 'Pie graph', 'Line graph', 'Textual graphic'],
      answer: 2,
      explanation: 'Line graphs show changes across time and are especially useful for trends of growth or decline.',
      difficulty: 'easy',
    },
    {
      id: 'ch11-aids-q3',
      type: 'mcq',
      question: 'Which visual would best show who has authority over whom in a college administration?',
      options: ['Monochromatic bar graph', 'Pie graph', 'Line graph', 'Flow chart'],
      answer: 3,
      explanation: 'Flow charts show steps in a process or power and responsibility relationships in an organization.',
      difficulty: 'medium',
    },
    {
      id: 'ch11-aids-q4',
      type: 'tf',
      question: 'Research cited in the chapter suggests we remember about 20 percent of what we hear but more than 50 percent of what we both hear and see.',
      answer: true,
      explanation: 'This is the basis for the claim that presentation aids make speeches more memorable.',
      difficulty: 'easy',
    },
    {
      id: 'ch11-aids-q5',
      type: 'mcq',
      question: 'When is usually the best time to distribute handouts?',
      options: [
        'Before the speech, always',
        'During the speech, when the point comes up',
        'After the speech (before only if listeners must refer to them during it)',
        'Handouts should never be used',
      ],
      answer: 2,
      explanation: 'Handouts given before the speech compete for attention; given during it, they disrupt. Distribute after, unless needed during the presentation.',
      difficulty: 'easy',
    },
    {
      id: 'ch11-aids-q6',
      type: 'mcq',
      question: 'A pie graph representing a university\'s students, faculty and administration uses green, blue-green and blue to suggest the parts are separate but belong together. This is a(n):',
      options: ['Complementary color scheme', 'Contrasting color scheme', 'Monochromatic color scheme', 'Analogous color scheme'],
      answer: 3,
      explanation: 'Analogous colors are adjacent on the color wheel and suggest both differences and close connection.',
      difficulty: 'medium',
    },
    {
      id: 'ch11-aids-q7',
      type: 'tf',
      question: 'A monochromatic color scheme is an excellent choice for bar graphs and line graphs.',
      answer: false,
      explanation: 'Monochromatic schemes suggest variety within unity but lack the contrast that bar and line graphs require.',
      difficulty: 'medium',
    },
    {
      id: 'ch11-aids-q8',
      type: 'mcq',
      question: 'Which of the following is NOT one of the four principles of design for presentation aids?',
      options: ['Simplicity', 'Visibility', 'Animation', 'Balance'],
      answer: 2,
      explanation: 'The principles are simplicity, visibility, emphasis and balance. Animation (flying text) is actually discouraged.',
      difficulty: 'easy',
    },
    {
      id: 'ch11-aids-q9',
      type: 'mcq',
      question: 'According to the chapter, a bulleted-list slide should contain no more than:',
      options: ['Six lines with six words per line', 'Three lines of three words', 'Ten lines with ten words per line', 'One sentence'],
      answer: 0,
      explanation: 'The “six by six” rule: no more than six lines and six words per line.',
      difficulty: 'easy',
    },
    {
      id: 'ch11-aids-q10',
      type: 'tf',
      question: 'Living animals usually work better as presentation aids than inanimate objects because they capture attention.',
      answer: false,
      explanation: 'Inanimate objects work better; living things cannot be controlled (the puppy upstaged its speaker).',
      difficulty: 'easy',
    },
    {
      id: 'ch11-aids-q11',
      type: 'mcq',
      question: 'Which item is listed among the DISADVANTAGES of presentation aids?',
      options: ['They establish authenticity', 'They improve delivery skills', 'They add variety', 'They can reduce eye contact with the audience'],
      answer: 3,
      explanation: 'Reduced eye contact (talking to the chart) is a disadvantage; the others are advantages.',
      difficulty: 'easy',
    },
    {
      id: 'ch11-aids-q12',
      type: 'mcq',
      question: 'Flip charts and chalk/marker boards are best used:',
      options: [
        'As the main polished aid in a classroom speech',
        'Spontaneously, to respond to audience feedback or confusion',
        'For displaying detailed photographs',
        'For long tables of statistics',
      ],
      answer: 1,
      explanation: 'They are meant for spontaneous use; in classroom speeches they can suggest a lack of preparation and force you to turn your back.',
      difficulty: 'medium',
    },
    {
      id: 'ch11-aids-q13',
      type: 'mcq',
      question: 'Red and green used together on an aid to heighten a sense of conflict is an example of a(n):',
      options: ['Analogous scheme', 'Monochromatic scheme', 'Complementary scheme', 'Neutral scheme'],
      answer: 2,
      explanation: 'Complementary colors are opposite on the color wheel and suggest tension and opposition.',
      difficulty: 'medium',
    },
    {
      id: 'ch11-aids-q14',
      type: 'tf',
      question: 'In a short speech, a video clip should be no more than about thirty seconds long.',
      answer: true,
      explanation: 'Moving images easily upstage the speaker and eat up time, so clips in short speeches should be ≤ 30 seconds.',
      difficulty: 'medium',
    },
    {
      id: 'ch11-aids-q15',
      type: 'mcq',
      question: 'According to Dave Paradi\'s survey, which was the most annoying element of PowerPoint presentations?',
      options: ['The speaker reading the slides to the audience', 'Using a plain font', 'Light text on a dark background', 'Too few slides'],
      answer: 0,
      explanation: 'Reading slides to the audience topped the list, followed by text too small, full sentences, poor colors, flying text, sounds and complex charts.',
      difficulty: 'medium',
    },
    {
      id: 'ch11-aids-q16',
      type: 'mcq',
      question: 'A bar graph that starts its vertical axis just below the data so that a 2% increase looks enormous raises which issue?',
      options: ['Lack of balance', 'An ethical problem of distorting information', 'A violation of the KISS principle only', 'Poor color contrast'],
      answer: 1,
      explanation: 'Graphs can be rigged to misrepresent reality (Figure 11.14). Ethical speakers make sure charts do not distort information.',
      difficulty: 'hard',
    },
    {
      id: 'ch11-aids-q17',
      type: 'tf',
      question: 'If you alter an image to reveal a deeper truth, the ethical guideline is to let the audience know.',
      answer: true,
      explanation: 'The ethics box: never manipulate images to deceive; if you alter one for a deeper truth, tell your audience.',
      difficulty: 'medium',
    },
    {
      id: 'ch11-aids-q18',
      type: 'mcq',
      question: 'Why does the chapter say the speaker is ALWAYS a presentation aid?',
      options: [
        'Because every speech must include a demonstration',
        'Because the speaker\'s body, grooming, dress, voice and demeanor affect how the speech is received',
        'Because the speaker must stand next to a poster',
        'Because the audience cannot see visual aids',
      ],
      answer: 1,
      explanation: 'Your appearance and body language are always part of the message and should be in concert with it.',
      difficulty: 'hard',
    },
    {
      id: 'ch11-aids-q19',
      type: 'mcq',
      question: 'For most Americans, which color suggests power, authority and stability?',
      options: ['Red', 'Green', 'Blue', 'White'],
      answer: 2,
      explanation: 'Blue = power and stability (blue chip, blue ribbon); red = excitement/crisis; green = money/environment; white = joy in the U.S. but mourning in Japan.',
      difficulty: 'medium',
    },
  ],
} satisfies Topic
