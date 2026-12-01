// TITLE: From Office to Farm
// EYEBROW: Use of English B2 · Unit 14 · Examination Practice A (Section 1) · Open cloze
// SUB: The twelve answers from the open cloze “A Career at Home”: women who, explained that, in court, in the first place, count on, behind schedule, admit getting, out of hand, sure about, suggested that they should, insist on, combine with. Five drills, ending with a new open cloze.
// BOARD: Your words
const META = { ls: "uoe-b2-u14-examA" };
const P = [
  {"id": "who", "phrase": "people who …", "ru": "люди, которые"},
  {"id": "that", "phrase": "explain that", "ru": "объяснить, что"},
  {"id": "in", "phrase": "cases in court", "ru": "дела в суде"},
  {"id": "first", "phrase": "in the first place", "ru": "во-первых; с самого начала"},
  {"id": "on", "phrase": "count on sb", "ru": "рассчитывать на"},
  {"id": "behind", "phrase": "behind schedule", "ru": "с отставанием от графика"},
  {"id": "getting", "phrase": "admit getting (frustrated)", "ru": "признать, что …"},
  {"id": "out", "phrase": "get out of hand", "ru": "выйти из-под контроля"},
  {"id": "about", "phrase": "sure about / of", "ru": "уверен в"},
  {"id": "should", "phrase": "suggest that sb should", "ru": "предложить, чтобы"},
  {"id": "insist", "phrase": "insist on -ing", "ru": "настаивать на"},
  {"id": "with", "phrase": "combine A with B", "ru": "сочетать с"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "who", t: "She's one of many women {{*who|which|whose}} have left their jobs." },
      { id: "that", t: "She explained {{*that|what|which}} her job was very busy." },
      { id: "in", t: "She worked on interesting cases {{*in|at|on}} court." },
      { id: "first", t: "In the {{*first|start|begin}} place, I couldn't work late any more." },
      { id: "on", t: "My colleagues couldn't count {{*on|in|for}} me any more." },
      { id: "behind", t: "We were always {{*behind|after|under}} schedule!" },
      { id: "getting", t: "She admits {{*getting|to get|get}} angry sometimes." },
      { id: "out", t: "Things got {{*out|off|over}} of hand." },
      { id: "about", t: "That's when she was sure {{*about|for|on}} her decision." },
      { id: "should", t: "Her husband suggested that they {{*should|would|must to}} get a nanny." },
      { id: "insist", t: "Jodie insisted {{*on|to|for}} giving up her career." },
      { id: "with", t: "It's hard to combine work {{*with|to|for}} family life." }
    ] },
  { type: "gaps", title: "Write one word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "who", t: "I know a man [[who/that]] speaks six languages." },
      { id: "that", t: "He explained [[that]] he was tired." },
      { id: "in", t: "The case will be heard [[in]] court." },
      { id: "first", t: "Why did you buy it in the [[first]] place?" },
      { id: "on", t: "You can always count [[on]] me." },
      { id: "behind", t: "The project is two weeks [[behind]] schedule." },
      { id: "getting", t: "He admitted [[getting/feeling]] nervous." },
      { id: "out", t: "The party got [[out]] of hand." },
      { id: "about", t: "Are you sure [[about/of]] that?" },
      { id: "should", t: "She suggested that we [[should]] leave early." },
      { id: "insist", t: "He insisted [[on]] paying." },
      { id: "with", t: "He combines study [[with]] a part-time job." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "who", "t": "The girl which won is my cousin.", "ok": false, "fix": "The girl who won is my cousin."},
      {"id": "that", "t": "She explained that she was ill.", "ok": true},
      {"id": "in", "t": "He was at court yesterday.", "ok": false, "fix": "He was in court yesterday."},
      {"id": "first", "t": "In the first place, it's too expensive.", "ok": true},
      {"id": "on", "t": "Can I count in you?", "ok": false, "fix": "Can I count on you?"},
      {"id": "behind", "t": "The train is behind schedule.", "ok": true},
      {"id": "getting", "t": "I admit to be tired.", "ok": false, "fix": "I admit being tired."},
      {"id": "out", "t": "The situation got out of hand.", "ok": true},
      {"id": "about", "t": "I'm not sure for the answer.", "ok": false, "fix": "I'm not sure about / of the answer."},
      {"id": "should", "t": "He suggested that I should rest.", "ok": true},
      {"id": "insist", "t": "She insisted to go.", "ok": false, "fix": "She insisted on going."},
      {"id": "with", "t": "She combines sport with music.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "who", "ru": "Это человек, который мне помог.", "en": "This is the man who helped me.", "key": "who"},
      {"id": "that", "ru": "Он объяснил, что опоздал.", "en": "He explained that he was late.", "key": "explained that"},
      {"id": "in", "ru": "Дело в суде.", "en": "The case is in court.", "key": "in court"},
      {"id": "first", "ru": "Во-первых, это дорого.", "en": "In the first place, it's expensive.", "key": "in the first place"},
      {"id": "on", "ru": "Я рассчитываю на тебя.", "en": "I'm counting on you.", "key": "counting on"},
      {"id": "behind", "ru": "Мы отстаём от графика.", "en": "We're behind schedule.", "key": "behind schedule"},
      {"id": "getting", "ru": "Я признаю, что устал.", "en": "I admit getting tired.", "key": "admit"},
      {"id": "out", "ru": "Всё вышло из-под контроля.", "en": "Everything got out of hand.", "key": "out of hand"},
      {"id": "about", "ru": "Я уверен в этом.", "en": "I'm sure about it.", "key": "sure (about|of)"},
      {"id": "should", "ru": "Он предложил, чтобы мы ушли.", "en": "He suggested that we should leave.", "key": "should"},
      {"id": "insist", "ru": "Она настояла на том, чтобы остаться.", "en": "She insisted on staying.", "key": "insisted on"},
      {"id": "with", "ru": "Трудно сочетать работу с учёбой.", "en": "It's hard to combine work with study.", "key": "combine .*with"}
    ] },
  { type: "gaps", title: "Exam text: From office to farm", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write ONE word in each gap.",
    items: [ { t: "Mark Hill is one of a growing number of city workers [[who/that#who]] are leaving offices for a life in the country. He explained [[that#that]] for years he had been a lawyer and spent most of his days [[in#in]] court. “In the [[first#first]] place, my boss could always count [[on#on]] me to work late,” he said. “We were always [[behind#behind]] schedule.” Mark admits [[getting/feeling/becoming#getting]] stressed when things got [[out#out]] of hand. That's when he was sure [[about/of#about]] his decision. His wife suggested that they [[should#should]] buy a small farm, and he insisted [[on#insist]] doing it immediately. “It's not easy to combine farming [[with#with]] family life,” he says, “but I'm happier than ever.”" } ] }
];
