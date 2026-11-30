// TITLE: Why We Need Sleep
// EYEBROW: Use of English B2 · Unit 10 · Review · Section 1 · Open cloze
// SUB: Twelve answers from the open cloze about sleep: without, an ideal one, result in, according to, used to, seven or even less, way of life, watching, has been carried out, be carried out, themselves, need. Five drills, ending with a new open cloze.
// BOARD: Your words
const META = { ls: "uoe-b2-u10-sleep" };
const P = [
  { id: "without", phrase: "operate without sleep", ru: "работать без сна" },
  { id: "one", phrase: "an ideal one", ru: "идеальный (one вместо повтора)" },
  { id: "in", phrase: "result in", ru: "приводить к" },
  { id: "to", phrase: "according to", ru: "согласно, по словам" },
  { id: "used", phrase: "used to (sleep)", ru: "раньше (спали)" },
  { id: "or", phrase: "seven or even less", ru: "семь или даже меньше" },
  { id: "way", phrase: "our way of life", ru: "наш образ жизни" },
  { id: "watching", phrase: "activities like watching TV", ru: "занятия вроде просмотра ТВ (-ing)" },
  { id: "been", phrase: "has been carried out", ru: "было проведено" },
  { id: "be", phrase: "unlikely to be carried out", ru: "вряд ли будет проведено" },
  { id: "themselves", phrase: "humans themselves", ru: "сами люди" },
  { id: "need", phrase: "need an adequate amount of", ru: "нуждаться в достаточном количестве" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "without", t: "Can you live {{*without|with no|out}} your phone for a day?" },
      { id: "one", t: "Her flat isn't big, but it's a cosy {{*one|it|that}}." },
      { id: "in", t: "Too much screen time can result {{*in|from|to}} poor sleep." },
      { id: "to", t: "According {{*to|for|by}} the weather forecast, it will rain." },
      { id: "used", t: "We {{*used|use|were used}} to walk to school every day." },
      { id: "or", t: "The trip takes five {{*or|and|nor}} even six hours." },
      { id: "way", t: "The internet has changed our {{*way|road|method}} of life." },
      { id: "watching", t: "He spends hours on activities like {{*watching|watch|to watch}} films." },
      { id: "been", t: "A lot of research has {{*been|be|being}} done on dreams." },
      { id: "be", t: "The new bridge is likely to {{*be|been|being}} finished next year." },
      { id: "themselves", t: "The students organised the concert {{*themselves|theirselves|them}}." },
      { id: "need", t: "Teenagers {{*need|needs|needing}} at least eight hours of sleep." }
    ] },
  { type: "gaps", title: "Write one word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "without", t: "I can't start the day [[without]] coffee." },
      { id: "one", t: "My old bike broke, so I bought a new [[one]]." },
      { id: "in", t: "The storm resulted [[in]] power cuts." },
      { id: "to", t: "According [[to]] my mum, I was a quiet baby." },
      { id: "used", t: "People [[used]] to write letters by hand." },
      { id: "or", t: "We'll be there at six [[or]] seven." },
      { id: "way", t: "Life in the village is a different [[way]] of life." },
      { id: "watching", t: "I relax by [[watching/reading/playing]] something light before bed." },
      { id: "been", t: "Tests have [[been]] carried out on the new medicine." },
      { id: "be", t: "The results are unlikely to [[be]] published soon." },
      { id: "themselves", t: "The children were proud of [[themselves]]." },
      { id: "need", t: "Plants [[need]] water and light." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      { id: "without", t: "He left without saying goodbye.", ok: true },
      { id: "one", t: "This dress is nicer than the blue it.", ok: false, fix: "This dress is nicer than the blue one." },
      { id: "in", t: "Lack of sleep results to accidents.", ok: false, fix: "Lack of sleep results in accidents." },
      { id: "to", t: "According to the police, nobody was hurt.", ok: true },
      { id: "used", t: "I use to play tennis when I was a child.", ok: false, fix: "I used to play tennis when I was a child." },
      { id: "or", t: "It costs ten or twelve euros.", ok: true },
      { id: "way", t: "Our way of life is very busy.", ok: true },
      { id: "watching", t: "I love activities like swim and dance.", ok: false, fix: "I love activities like swimming and dancing." },
      { id: "been", t: "A study has be carried out.", ok: false, fix: "A study has been carried out." },
      { id: "be", t: "The match is likely to be cancelled.", ok: true },
      { id: "themselves", t: "The doctors themselves were surprised.", ok: true },
      { id: "need", t: "Everyone need some rest.", ok: false, fix: "Everyone needs some rest." }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      { id: "without", ru: "Я не могу жить без музыки.", en: "I can't live without music.", key: "without" },
      { id: "one", ru: "Мне нужен новый телефон.", en: "I need a new one.", key: "one|phone" },
      { id: "in", ru: "Это привело к проблемам.", en: "It resulted in problems.", key: "resulted in" },
      { id: "to", ru: "По словам учителя, тест лёгкий.", en: "According to the teacher, the test is easy.", key: "according to" },
      { id: "used", ru: "Раньше я жил в Москве.", en: "I used to live in Moscow.", key: "used to" },
      { id: "or", ru: "Шесть или даже семь часов.", en: "Six or even seven hours.", key: "or" },
      { id: "way", ru: "Мне нравится этот образ жизни.", en: "I like this way of life.", key: "way of life" },
      { id: "watching", ru: "Я люблю смотреть кино.", en: "I love watching films.", key: "watching" },
      { id: "been", ru: "Исследование было проведено.", en: "The research has been carried out.", key: "been carried out" },
      { id: "be", ru: "Это вряд ли будет сделано.", en: "It's unlikely to be done.", key: "to be" },
      { id: "themselves", ru: "Дети сделали это сами.", en: "The children did it themselves.", key: "themselves" },
      { id: "need", ru: "Нам нужно больше времени.", en: "We need more time.", key: "need" }
    ] },
  { type: "gaps", title: "Exam text: Screens at night", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the text and write ONE word in each gap.",
    items: [
      { t: "Can teenagers really go to bed [[without#without]] their phones? Many parents dream of a phone-free bedroom, but few teenagers think it is a good [[one/idea#one]]. Scientists say that using screens late at night can result [[in#in]] poor sleep. According [[to#to]] a recent study, light from screens stops the brain from relaxing. Teenagers [[used#used]] to sleep nine hours a night; today many sleep six [[or#or]] even less. Our [[way#way]] of life has changed: we try to fit in activities like [[watching/chatting/gaming#watching]] videos and chatting with friends late into the night. A lot of research has [[been#been]] carried out on this problem, and more studies are likely to [[be#be]] done in schools. Interestingly, many teenagers [[themselves#themselves]] say they feel tired at school. The message is simple: young people [[need#need]] proper sleep to learn well." }
    ] }
];
