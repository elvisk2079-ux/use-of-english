// TITLE: TV Ratings
// EYEBROW: Use of English B2 · Practice Tests · FCE Test · Part 2 · Open cloze
// SUB: Twelve answers from the FCE open cloze “TV Ratings”: have you ever wondered, we're not being watched, work out, to do this, their cooperation, a difference between, however, separate from, another problem, more than one, when, in the end. Five drills, ending with a new open cloze.
// BOARD: Your words
const META = { ls: "uoe-b2-t-tv" };
const P = [
  {"id": "ever", "phrase": "Have you ever wondered…?", "ru": "Вы когда-нибудь задумывались…?"},
  {"id": "being", "phrase": "we're not being watched (passive continuous)", "ru": "за нами не следят"},
  {"id": "out", "phrase": "work out", "ru": "вычислять, разбираться"},
  {"id": "do", "phrase": "To do this, …", "ru": "Чтобы сделать это…"},
  {"id": "their", "phrase": "their cooperation", "ru": "их сотрудничество"},
  {"id": "between", "phrase": "a difference between", "ru": "разница между"},
  {"id": "however", "phrase": "However, …", "ru": "Однако…"},
  {"id": "from", "phrase": "separate A from B", "ru": "отделять от"},
  {"id": "another", "phrase": "Another problem is …", "ru": "Ещё одна проблема…"},
  {"id": "more", "phrase": "more than one", "ru": "больше одного"},
  {"id": "when", "phrase": "when all the figures are collected", "ru": "когда все данные собраны"},
  {"id": "in", "phrase": "in the end", "ru": "в конце концов"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "ever", t: "Have you {{*ever|never|yet}} wondered how phones work?" },
      { id: "being", t: "Don't worry – you're not {{*being|been|be}} filmed." },
      { id: "out", t: "A special board works {{*out|up|off}} the results." },
      { id: "do", t: "To {{*do|make|get}} this, you need a special app." },
      { id: "their", t: "Viewers get a small payment for {{*their|there|they're}} cooperation." },
      { id: "between", t: "There's a difference {{*between|among|from}} live and recorded shows." },
      { id: "however", t: "{{*However|Although|Despite}}, the meter only starts when you press play." },
      { id: "from", t: "You need to separate the white clothes {{*from|of|with}} the dark ones." },
      { id: "another", t: "{{*Another|Other|Others}} problem is the price." },
      { id: "more", t: "If there is {{*more|most|much}} than one viewer, they get a special remote." },
      { id: "when", t: "{{*When|Unless|Whereas}} all the results are in, we'll announce the winner." },
      { id: "in", t: "{{*In|At|On}} the end, we decided to stay at home." }
    ] },
  { type: "gaps", title: "Write one word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "ever", t: "Have you [[ever]] been to Rome?" },
      { id: "being", t: "The house is [[being]] painted at the moment." },
      { id: "out", t: "Can you work [[out]] the answer?" },
      { id: "do", t: "I don't know how to [[do]] it." },
      { id: "their", t: "The children did [[their]] best." },
      { id: "between", t: "What's the difference [[between]] them?" },
      { id: "however", t: "It's cheap. [[However]], it's not very good." },
      { id: "from", t: "Separate the eggs [[from]] the flour." },
      { id: "another", t: "[[Another]] reason is the cost." },
      { id: "more", t: "I've seen it [[more]] than once." },
      { id: "when", t: "Call me [[when]] you arrive." },
      { id: "in", t: "[[In]] the end, everything was fine." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "ever", "t": "Have you ever seen a ghost?", "ok": true},
      {"id": "being", "t": "The road is been repaired.", "ok": false, "fix": "The road is being repaired."},
      {"id": "out", "t": "I can't work out this puzzle.", "ok": true},
      {"id": "do", "t": "To make this, they use meters.", "ok": false, "fix": "To do this, they use meters."},
      {"id": "their", "t": "The students did there best.", "ok": false, "fix": "The students did their best."},
      {"id": "between", "t": "There's no difference among the two.", "ok": false, "fix": "There's no difference between the two."},
      {"id": "however", "t": "However, nobody came.", "ok": true},
      {"id": "from", "t": "Separate the paper of the plastic.", "ok": false, "fix": "Separate the paper from the plastic."},
      {"id": "another", "t": "Other problem is the noise.", "ok": false, "fix": "Another problem is the noise."},
      {"id": "more", "t": "More than one person was there.", "ok": true},
      {"id": "when", "t": "When I will finish, I'll call you.", "ok": false, "fix": "When I finish, I'll call you."},
      {"id": "in", "t": "At the end, we went home.", "ok": false, "fix": "In the end, we went home."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "ever", "ru": "Ты когда-нибудь думал об этом?", "en": "Have you ever thought about it?", "key": "ever"},
      {"id": "being", "ru": "Мост сейчас ремонтируют.", "en": "The bridge is being repaired.", "key": "being"},
      {"id": "out", "ru": "Я не могу понять, как это работает.", "en": "I can't work out how it works.", "key": "work out"},
      {"id": "do", "ru": "Чтобы сделать это, нужен ключ.", "en": "To do this, you need a key.", "key": "to do this"},
      {"id": "their", "ru": "Спасибо за ваше сотрудничество.", "en": "Thank you for your cooperation.", "key": "cooperation"},
      {"id": "between", "ru": "Какая разница между ними?", "en": "What's the difference between them?", "key": "between"},
      {"id": "however", "ru": "Однако никто не пришёл.", "en": "However, nobody came.", "key": "however"},
      {"id": "from", "ru": "Отдели белые вещи от цветных.", "en": "Separate the white clothes from the coloured ones.", "key": "separate .*from"},
      {"id": "another", "ru": "Ещё одна проблема — время.", "en": "Another problem is time.", "key": "another"},
      {"id": "more", "ru": "Больше одного раза.", "en": "More than once.", "key": "more than"},
      {"id": "when", "ru": "Когда закончишь, позвони.", "en": "When you finish, call me.", "key": "when"},
      {"id": "in", "ru": "В конце концов мы победили.", "en": "In the end, we won.", "key": "in the end"}
    ] },
  { type: "gaps", title: "Exam text: Music charts", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write ONE word in each gap.",
    items: [ { t: "Have you [[ever#ever]] wondered how music charts are made? Don't worry, you're not [[being#being]] spied on when you listen to songs. Special companies work [[out#out]] the charts every week. To [[do#do]] this, they collect data from streaming apps and shops, and fans don't even get paid for [[their#their]] help. There is a difference [[between#between]] a song that is streamed and one that is bought. [[However#however]], both count in the end result. The companies also need to separate real listeners [[from#from]] computer programs. [[Another#another]] problem is fans who play the same song [[more#more]] than a thousand times. Finally, [[when#when]] all the numbers are collected, they are checked, and [[in#in]] the end the new chart is published." } ] }
];
