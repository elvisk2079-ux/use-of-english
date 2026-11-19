// TITLE: Set Off, Settle Down
// EYEBROW: Use of English B2 · Unit 8 · Phrasal Verbs B (lay, set, settle)
// SUB: Nine phrasal verbs: lay down (rules), lay out (a garden), set up (a stall), set up (a home), set off / out (on a journey), set out (to do), set back, settle into, settle down. Five drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u8-laysettle" };
const P = [
  { id: "laydown", phrase: "lay down (rules)", ru: "устанавливать (правила)", en: "state or establish rules" },
  { id: "layout", phrase: "lay out", ru: "планировать, разбивать (сад)", en: "plan and arrange how something should look" },
  { id: "setupready", phrase: "set up (a stall, equipment)", ru: "установить, подготовить", en: "make preparations for something to start", opt: "set up" },
  { id: "setuphome", phrase: "set up (a home, a business)", ru: "основать, создать", en: "establish, create", opt: "set up" },
  { id: "setoff", phrase: "set off / set out (on a journey)", ru: "отправиться в путь", en: "begin a journey" },
  { id: "setoutdo", phrase: "set out (to do sth)", ru: "взяться, начать (делать)", en: "start doing something with a plan" },
  { id: "setback", phrase: "set back", ru: "задержать, отбросить назад", en: "delay" },
  { id: "settleinto", phrase: "settle into", ru: "освоиться, привыкнуть", en: "become used to a new place" },
  { id: "settledown", phrase: "settle down", ru: "остепениться", en: "start living a quiet life in one place" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right phrasal verb", short: "Choose", instr: "Tap the phrasal verb that fits.",
    items: [
      { id: "laydown", t: "As soon as the new teacher introduced herself, she {{*laid down|set off|settled into}} her rules." },
      { id: "laydown", t: "The club has {{*laid down|set back|settled down}} strict rules for new members." },
      { id: "layout", t: "We have {{*laid out|set off|settled down}} the garden – it will look beautiful in spring." },
      { id: "layout", t: "The town was {{*laid out|set back|settled into}} in a square pattern." },
      { id: "setupready", t: "The stall was {{*set up|set back|laid down}} and ready for business." },
      { id: "setupready", t: "They {{*set up|set off|settled into}} the stage for the concert." },
      { id: "setuphome", t: "Geoffrey decided it was time to {{*set up|set back|lay down}} a home of his own." },
      { id: "setuphome", t: "She {{*set up|set off|laid out}} her own company at 25." },
      { id: "setoff", t: "The group {{*set off|set up|settled down}} early in the morning to climb the peak." },
      { id: "setoff", t: "What time do we {{*set off|set back|lay out}} for the airport?" },
      { id: "setoutdo", t: "I {{*set out|set back|settled into}} to clean the garden but was interrupted by rain." },
      { id: "setback", t: "Technical problems {{*set us back|set us up|laid us down}} two weeks." },
      { id: "setback", t: "The illness {{*set her back|set her off|settled her}} in her studies." },
      { id: "settleinto", t: "It took Jill months to {{*settle into|set up|lay out}} her new home." },
      { id: "settleinto", t: "The new students soon {{*settled into|set off|laid down}} school life." },
      { id: "settledown", t: "Carl wasn't the type to {{*settle down|set off|lay out}}, so his engagement surprised everyone." },
      { id: "settledown", t: "After years of travelling, she wants to {{*settle down|set back|lay down}} and have a family." }
    ] },
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the definition and tap the phrasal verb." },
  { type: "gaps", title: "Write the particle", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "laydown", t: "The government has laid [[down]] new rules for drivers." },
      { id: "layout", t: "The park is laid [[out]] like a maze." },
      { id: "setupready", t: "Help me set [[up]] the tent." },
      { id: "setuphome", t: "They set [[up]] a small café in the village." },
      { id: "setoff", t: "We set [[off/out]] at dawn." },
      { id: "setoutdo", t: "He set [[out]] to write a novel in a month." },
      { id: "setback", t: "The bad weather set the project [[back]] by a month." },
      { id: "settleinto", t: "Has your son settled [[into]] his new school?" },
      { id: "settledown", t: "My brother finally settled [[down]] at 35." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the phrasal verb correct?",
    items: [
      { id: "setoff", t: "We set off on our trip at 6 am.", ok: true },
      { id: "setback", t: "The delay set us off by a week.", ok: false, fix: "The delay set us back by a week." },
      { id: "settledown", t: "He's not ready to settle down yet.", ok: true },
      { id: "settleinto", t: "She soon settled into her new job.", ok: true },
      { id: "laydown", t: "The boss set down strict rules.", ok: false, fix: "The boss laid down strict rules." },
      { id: "setuphome", t: "He set up his own business.", ok: true },
      { id: "layout", t: "The garden was laid out by a famous designer.", ok: true },
      { id: "setupready", t: "They settled up the stall at 7 am.", ok: false, fix: "They set up the stall at 7 am." },
      { id: "setoutdo", t: "She set out to prove them wrong.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the phrasal verb.",
    items: [
      { id: "setoff", ru: "Мы отправились в путь рано утром.", en: "We set off early in the morning.", key: "set (off|out)" },
      { id: "setuphome", ru: "Она открыла свой бизнес.", en: "She set up her own business.", key: "set up" },
      { id: "settledown", ru: "Он остепенился.", en: "He settled down.", key: "settled down" },
      { id: "settleinto", ru: "Я быстро освоилась в новой школе.", en: "I quickly settled into my new school.", key: "settled into|settled in" },
      { id: "setback", ru: "Болезнь задержала меня на месяц.", en: "The illness set me back a month.", key: "set me back" },
      { id: "laydown", ru: "Учитель установил правила.", en: "The teacher laid down the rules.", key: "laid down" },
      { id: "setupready", ru: "Помоги поставить палатку.", en: "Help me set up the tent.", key: "set up" },
      { id: "layout", ru: "Сад был спланирован красиво.", en: "The garden was laid out beautifully.", key: "laid out" }
    ] }
];
