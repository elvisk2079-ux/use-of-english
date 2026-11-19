// TITLE: What Is More, Nevertheless
// EYEBROW: Use of English B2 · Unit 8 · Sentence Linkers
// SUB: Eleven sentence linkers: furthermore, what is more, besides, nevertheless, yet, not only … but also, likewise, similarly, otherwise, to be more specific, to tell you the truth. Five drills.
// BOARD: Your linkers
const META = { ls: "uoe-b2-u8-linkers" };
const P = [
  { id: "furthermore", phrase: "furthermore", ru: "более того, кроме того", en: "in addition (formal)" },
  { id: "whatismore", phrase: "what is more", ru: "более того", en: "and also, which is even more important" },
  { id: "besides", phrase: "besides", ru: "кроме того, к тому же", en: "also; another reason is" },
  { id: "nevertheless", phrase: "nevertheless", ru: "тем не менее", en: "in spite of this" },
  { id: "yet", phrase: "yet", ru: "однако, но", en: "but, even so" },
  { id: "notonly", phrase: "not only … (but also)", ru: "не только … но и", en: "used to add a second, stronger point" },
  { id: "likewise", phrase: "likewise", ru: "точно так же", en: "in the same way" },
  { id: "similarly", phrase: "similarly", ru: "аналогично", en: "in a similar way" },
  { id: "otherwise", phrase: "otherwise", ru: "иначе, в противном случае", en: "if not" },
  { id: "specific", phrase: "to be more specific", ru: "точнее говоря", en: "to give more exact details" },
  { id: "truth", phrase: "to tell you the truth", ru: "честно говоря", en: "honestly" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the linker", short: "Choose", instr: "Tap the linker that fits.",
    items: [
      { id: "furthermore", t: "The hotel was dirty. {{*Furthermore|Nevertheless|Otherwise}}, the staff were rude." },
      { id: "furthermore", t: "The plan is cheap. {{*Furthermore|Yet|Otherwise}}, it's easy to carry out." },
      { id: "whatismore", t: "Our flight was delayed. {{*What is more|Nevertheless|Otherwise}}, the airline didn't apologise." },
      { id: "whatismore", t: "The flat is big. {{*What's more|Yet|Likewise}}, it's very close to the metro." },
      { id: "besides", t: "I don't want to go out – it's raining. {{*Besides|Nevertheless|Similarly}}, I'm tired." },
      { id: "besides", t: "We can't afford a car. {{*Besides|Otherwise|Yet}}, we don't really need one." },
      { id: "nevertheless", t: "The representative was rude. {{*Nevertheless|Furthermore|Likewise}}, I stayed calm." },
      { id: "nevertheless", t: "It was cold. {{*Nevertheless|Besides|Similarly}}, we went swimming." },
      { id: "yet", t: "He's very rich, {{*yet|besides|likewise}} he's not happy." },
      { id: "yet", t: "I don't dare to argue with him, {{*yet|otherwise|similarly}} I know he's wrong." },
      { id: "notonly", t: "{{*Not only|Besides|Furthermore}} does he give us a lot of homework, but he is also very critical." },
      { id: "notonly", t: "{{*Not only|Yet|Likewise}} is she clever, but she's also very kind." },
      { id: "likewise", t: "Tell me if you change address. {{*Likewise|Otherwise|Yet}}, tell me if your phone number changes." },
      { id: "likewise", t: "Reading helps you learn words. {{*Likewise|Nevertheless|Otherwise}}, films help with pronunciation." },
      { id: "similarly", t: "Cats need care. {{*Similarly|Otherwise|Yet}}, dogs need a lot of attention." },
      { id: "similarly", t: "Boys love sport. {{*Similarly|Nevertheless|Otherwise}}, many girls play football now." },
      { id: "otherwise", t: "Hurry up, {{*otherwise|likewise|besides}} we'll miss the bus." },
      { id: "otherwise", t: "He's friends with the manager. {{*Otherwise|Furthermore|Likewise}}, I'd tell him what I think." },
      { id: "specific", t: "He's not good at his job. {{*To be more specific|Otherwise|Likewise}}, he's slow and not creative." },
      { id: "specific", t: "I need some things. {{*To be more specific|Nevertheless|Yet}}, I need milk and bread." },
      { id: "truth", t: "{{*To tell you the truth|Likewise|Otherwise}}, I don't think Adam is good at his job." },
      { id: "truth", t: "{{*To tell you the truth|Furthermore|Similarly}}, I didn't like the film." }
    ],
    note: "Adding: furthermore, what is more, besides. Contrast: nevertheless, yet. Same way: likewise, similarly. If not: otherwise. Not only + inversion: Not only DOES he…" },
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the linker." },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "furthermore", t: "The car is fast. [[Furthermore/Moreover/Besides]], it uses little petrol." },
      { id: "whatismore", t: "It's cheap. What is [[more]], it's beautiful." },
      { id: "besides", t: "I don't like it. [[Besides]], it's too expensive." },
      { id: "nevertheless", t: "She was tired. [[Nevertheless]], she finished the race." },
      { id: "yet", t: "It's a small flat, [[yet]] it's very comfortable." },
      { id: "notonly", t: "Not [[only]] did we win, but we also scored five goals." },
      { id: "likewise", t: "Be polite to your teachers. [[Likewise/Similarly]], be polite to your classmates." },
      { id: "otherwise", t: "Take an umbrella, [[otherwise]] you'll get wet." },
      { id: "specific", t: "To be more [[specific]], the problem is the price." },
      { id: "truth", t: "To tell you the [[truth]], I forgot." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the linker correct?",
    items: [
      { id: "otherwise", t: "Study hard, otherwise you'll fail.", ok: true },
      { id: "nevertheless", t: "It was raining. Furthermore, we went out.", ok: false, fix: "It was raining. Nevertheless, we went out." },
      { id: "notonly", t: "Not only he is late, but he is also rude.", ok: false, fix: "Not only is he late, but he is also rude." },
      { id: "besides", t: "I can't come – I'm busy. Besides, I don't feel well.", ok: true },
      { id: "likewise", t: "He likes jazz. Otherwise, his wife loves it too.", ok: false, fix: "He likes jazz. Likewise, his wife loves it." },
      { id: "truth", t: "To tell you the truth, I'm scared.", ok: true },
      { id: "yet", t: "He's young, yet very wise.", ok: true },
      { id: "whatismore", t: "The food was bad. What is more, it was cold.", ok: true },
      { id: "specific", t: "To be more specifically, it's too big.", ok: false, fix: "To be more specific, it's too big." },
      { id: "similarly", t: "Similarly, adults need sleep too.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the linker.",
    items: [
      { id: "truth", ru: "Честно говоря, мне всё равно.", en: "To tell you the truth, I don't care.", key: "to tell (you )?the truth|honestly" },
      { id: "otherwise", ru: "Поторопись, иначе опоздаем.", en: "Hurry up, otherwise we'll be late.", key: "otherwise|or" },
      { id: "nevertheless", ru: "Было холодно. Тем не менее мы пошли.", en: "It was cold. Nevertheless, we went.", key: "nevertheless|however|still" },
      { id: "notonly", ru: "Он не только умный, но и добрый.", en: "Not only is he clever, but he's also kind.", key: "not only" },
      { id: "whatismore", ru: "Более того, это бесплатно.", en: "What's more, it's free.", key: "what'?s more|what is more|moreover|furthermore" },
      { id: "besides", ru: "К тому же, я устала.", en: "Besides, I'm tired.", key: "besides" },
      { id: "specific", ru: "Точнее говоря, мне нужны две книги.", en: "To be more specific, I need two books.", key: "to be more specific|more precisely" },
      { id: "likewise", ru: "Точно так же и с детьми.", en: "Likewise with children.", key: "likewise|similarly|the same" },
      { id: "yet", ru: "Он богат, но несчастлив.", en: "He's rich, yet he's unhappy.", key: "yet|but" }
    ] }
];
