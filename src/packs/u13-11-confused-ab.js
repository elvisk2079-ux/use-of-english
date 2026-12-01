// TITLE: Caution, Notice or Warning?
// EYEBROW: Use of English B2 · Unit 13 · Words Easily Confused A–B
// SUB: Fourteen words: attention, care, notice, warning, signal, caution; insist, persist, continue, last, remain, maintain, protect, keep. Five drills.
// BOARD: Your words
const META = { ls: "uoe-b2-u13-confab" };
const P = [
  {"id": "attention", "phrase": "pay attention (to)", "ru": "внимание", "en": "the act of listening or watching carefully"},
  {"id": "care", "phrase": "care / handle with care", "ru": "забота; осторожно", "en": "looking after; being careful"},
  {"id": "notice", "phrase": "notice (… days' notice)", "ru": "предупреждение заранее", "en": "information given in advance"},
  {"id": "warning", "phrase": "a warning", "ru": "предупреждение (об опасности / наказании)", "en": "a statement about danger or punishment"},
  {"id": "signal", "phrase": "a signal", "ru": "сигнал", "en": "a sound or movement that tells people to do sth"},
  {"id": "caution", "phrase": "caution", "ru": "осторожность", "en": "great care to avoid danger"},
  {"id": "insist", "phrase": "insist on", "ru": "настаивать", "en": "say firmly that sth must happen"},
  {"id": "persist", "phrase": "persist in", "ru": "упорствовать", "en": "continue doing sth even though it's wrong"},
  {"id": "continue", "phrase": "continue", "ru": "продолжать(ся)", "en": "keep happening or doing"},
  {"id": "last", "phrase": "last", "ru": "длиться, служить", "en": "continue for a period of time"},
  {"id": "remain", "phrase": "remain", "ru": "оставаться", "en": "stay in the same state"},
  {"id": "maintain", "phrase": "maintain", "ru": "обслуживать, поддерживать", "en": "keep in good condition"},
  {"id": "protect", "phrase": "protect", "ru": "защищать", "en": "keep safe"},
  {"id": "keep", "phrase": "keep (animals / sth)", "ru": "держать, хранить", "en": "have and look after"}
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "attention", t: "Some owners don't pay {{*attention|care|notice}} to their pets' needs." },
      { id: "care", t: "Pets need a lot of {{*care|caution|notice}} and love." },
      { id: "notice", t: "We needed a few days' {{*notice|warning sign|signal}} about the meeting." },
      { id: "warning", t: "The boys got a {{*warning|notice|caution sign}} not to fight again." },
      { id: "signal", t: "When I give the {{*signal|notice|warning}}, shout “Surprise!”" },
      { id: "caution", t: "Please move the equipment with extreme {{*caution|attention|notice}}." },
      { id: "insist", t: "The customer {{*insisted|persisted|remained}} on seeing the manager." },
      { id: "persist", t: "If Sandra {{*persists|insists|lasts}} in making trouble, we'll call her parents." },
      { id: "continue", t: "Despite the price, these cars {{*continue|maintain|keep on to}} to be popular." },
      { id: "last", t: "Our new TV only {{*lasted|remained|kept}} two months." },
      { id: "remain", t: "In an emergency, people should {{*remain|last|maintain}} calm." },
      { id: "maintain", t: "Old cars are expensive to {{*maintain|remain|persist}}." },
      { id: "protect", t: "We bought a dog to {{*protect|maintain|remain}} our house." },
      { id: "keep", t: "I think it's cruel to {{*keep|remain|last}} big dogs in flats." }
    ] },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Write the correct form of a word from the cards.",
    items: [
      { id: "attention", t: "Please pay [[attention]] to the instructions." },
      { id: "care", t: "Handle this vase with [[care]]." },
      { id: "notice", t: "They closed the shop without [[notice]]." },
      { id: "warning", t: "There was no [[warning]] before the storm." },
      { id: "signal", t: "Wait for my [[signal]]." },
      { id: "caution", t: "Drive with [[caution]] in the snow." },
      { id: "insist", t: "She [[insisted]] on paying." },
      { id: "persist", t: "If the pain [[persists]], see a doctor." },
      { id: "continue", t: "Please [[continue]] reading." },
      { id: "last", t: "The film [[lasts]] two hours." },
      { id: "remain", t: "Please [[remain]] seated." },
      { id: "maintain", t: "It's important to [[maintain]] a healthy weight." },
      { id: "protect", t: "This cream will [[protect]] your skin." },
      { id: "keep", t: "Can you [[keep]] a secret?" }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the word used correctly?",
    items: [
      {"id": "attention", "t": "Give attention to the teacher.", "ok": false, "fix": "Pay attention to the teacher."},
      {"id": "care", "t": "Fragile – handle with care.", "ok": true},
      {"id": "notice", "t": "Give us a week's notice.", "ok": true},
      {"id": "warning", "t": "The police gave him a warning.", "ok": true},
      {"id": "signal", "t": "The referee gave the signal to start.", "ok": true},
      {"id": "caution", "t": "Treat the news with caution.", "ok": true},
      {"id": "insist", "t": "He insisted to pay.", "ok": false, "fix": "He insisted on paying."},
      {"id": "persist", "t": "If you persist in lying, you'll be punished.", "ok": true},
      {"id": "continue", "t": "The rain continued all day.", "ok": true},
      {"id": "last", "t": "The meeting lasted an hour.", "ok": true},
      {"id": "remain", "t": "Remain in your seats.", "ok": true},
      {"id": "maintain", "t": "They maintain the park well.", "ok": true},
      {"id": "protect", "t": "Helmets protect your head.", "ok": true},
      {"id": "keep", "t": "We keep chickens in the garden.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "attention", "ru": "Будь внимателен.", "en": "Pay attention.", "key": "attention"},
      {"id": "care", "ru": "Обращайся с этим осторожно.", "en": "Handle it with care.", "key": "with care"},
      {"id": "notice", "ru": "Предупредите за неделю.", "en": "Give a week's notice.", "key": "notice"},
      {"id": "warning", "ru": "Это последнее предупреждение.", "en": "It's the last warning.", "key": "warning"},
      {"id": "signal", "ru": "Жди сигнала.", "en": "Wait for the signal.", "key": "signal"},
      {"id": "caution", "ru": "Будь осторожен.", "en": "Act with caution.", "key": "caution"},
      {"id": "insist", "ru": "Он настоял на своём.", "en": "He insisted on it.", "key": "insisted"},
      {"id": "persist", "ru": "Если боль не пройдёт, иди к врачу.", "en": "If the pain persists, see a doctor.", "key": "persists"},
      {"id": "continue", "ru": "Продолжай работать.", "en": "Continue working.", "key": "continue"},
      {"id": "last", "ru": "Фильм длится два часа.", "en": "The film lasts two hours.", "key": "lasts"},
      {"id": "remain", "ru": "Сохраняйте спокойствие.", "en": "Remain calm.", "key": "remain"},
      {"id": "maintain", "ru": "Машину дорого обслуживать.", "en": "The car is expensive to maintain.", "key": "maintain"},
      {"id": "protect", "ru": "Это защищает глаза.", "en": "It protects your eyes.", "key": "protects"},
      {"id": "keep", "ru": "Мы держим кроликов.", "en": "We keep rabbits.", "key": "keep"}
    ] }
];
