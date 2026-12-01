// TITLE: Vocabulary Check III
// EYEBROW: Use of English B2 · Unit 15 · Review · Section 2 · Vocabulary
// SUB: Ten words from Units 11–14: envious, effect, suit, prevent, remain, on account of, give out, increase, convince, recover. Five drills.
// BOARD: Your words
const META = { ls: "uoe-b2-u15-vocab" };
const P = [
  {"id": "envious", "phrase": "envious of", "ru": "завидующий", "en": "wanting what someone else has"},
  {"id": "effect", "phrase": "an effect (noun)", "ru": "эффект, влияние", "en": "a change that something causes"},
  {"id": "suit", "phrase": "suit sb", "ru": "идти, подходить", "en": "look good on somebody"},
  {"id": "prevent", "phrase": "prevent sb from -ing", "ru": "помешать", "en": "stop something from happening"},
  {"id": "remain", "phrase": "remain (quiet / calm)", "ru": "оставаться", "en": "stay in the same state"},
  {"id": "account", "phrase": "on account of", "ru": "из-за", "en": "because of"},
  {"id": "giveout", "phrase": "give out (papers)", "ru": "раздать", "en": "hand something to each person"},
  {"id": "increase", "phrase": "increase", "ru": "увеличиваться", "en": "become bigger in number or amount"},
  {"id": "convince", "phrase": "convince sb of sth", "ru": "убедить", "en": "make someone believe something"},
  {"id": "recover", "phrase": "recover from", "ru": "выздороветь", "en": "become healthy again after illness"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "envious", t: "Alex is {{*envious|suspicious|annoyed|disgusted}} of his brother's success." },
      { id: "effect", t: "The {{*effect|affect|result|consequence}} of this new drug is not known yet." },
      { id: "suit", t: "I think the blue dress {{*suits|matches|compares|combines}} you better." },
      { id: "prevent", t: "We installed locks to {{*prevent|forbid|prohibit|avoid}} burglars from getting in." },
      { id: "remain", t: "Please {{*remain|maintain|tolerate|notice}} quiet while I'm reading." },
      { id: "account", t: "We delayed our trip on {{*account|relation|order|condition}} of the snow." },
      { id: "giveout", t: "The moment the teacher {{*gave out|gave away|handed over|handed down}} the papers, I felt nervous." },
      { id: "increase", t: "According to the police, crime has {{*increased|advanced|developed|progressed}} in our city." },
      { id: "convince", t: "The man tried to {{*convince|urge|appeal|oblige}} the jury of his innocence." },
      { id: "recover", t: "It took Steve three weeks to {{*recover|heal|cure|overcome}} from his illness." }
    ] },
  { type: "meaning", title: "Which word fits the definition?", short: "Definition", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Write the correct form of a word from the cards.",
    items: [
      { id: "envious", t: "She's [[envious]] of her friend's new phone." },
      { id: "effect", t: "The medicine had no [[effect]]." },
      { id: "suit", t: "Short hair really [[suits]] you." },
      { id: "prevent", t: "Nothing could [[prevent]] him from going." },
      { id: "remain", t: "Please [[remain]] in your seats." },
      { id: "account", t: "The match was cancelled on [[account]] of the storm." },
      { id: "giveout", t: "She gave [[out]] the tests." },
      { id: "increase", t: "Prices have [[increased]] again." },
      { id: "convince", t: "She [[convinced]] me that she was right." },
      { id: "recover", t: "She's [[recovering]] from the flu." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the word used correctly?",
    items: [
      {"id": "envious", "t": "I'm envious of your holiday!", "ok": true},
      {"id": "effect", "t": "Music has a good affect on me.", "ok": false, "fix": "Music has a good effect on me."},
      {"id": "suit", "t": "This colour fits you very well – it looks great.", "ok": false, "fix": "This colour suits you very well."},
      {"id": "prevent", "t": "The rain prevented us to play.", "ok": false, "fix": "The rain prevented us from playing."},
      {"id": "remain", "t": "Please remain calm.", "ok": true},
      {"id": "account", "t": "On account of the rain, we stayed in.", "ok": true},
      {"id": "giveout", "t": "The teacher gave away the exam papers to the class.", "ok": false, "fix": "The teacher gave out the exam papers."},
      {"id": "increase", "t": "The number of tourists increased.", "ok": true},
      {"id": "convince", "t": "He convinced me to his innocence.", "ok": false, "fix": "He convinced me of his innocence."},
      {"id": "recover", "t": "I cured from my cold quickly.", "ok": false, "fix": "I recovered from my cold quickly."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "envious", "ru": "Он завидует брату.", "en": "He's envious of his brother.", "key": "envious"},
      {"id": "effect", "ru": "Это не дало эффекта.", "en": "It had no effect.", "key": "effect"},
      {"id": "suit", "ru": "Тебе идёт этот цвет.", "en": "This colour suits you.", "key": "suits"},
      {"id": "prevent", "ru": "Это помешало нам приехать.", "en": "It prevented us from coming.", "key": "prevented"},
      {"id": "remain", "ru": "Оставайтесь на месте.", "en": "Remain where you are.", "key": "remain"},
      {"id": "account", "ru": "Из-за погоды мы остались.", "en": "On account of the weather, we stayed.", "key": "on account of"},
      {"id": "giveout", "ru": "Раздай тетради.", "en": "Give out the notebooks.", "key": "give out"},
      {"id": "increase", "ru": "Цены выросли.", "en": "Prices have increased.", "key": "increased"},
      {"id": "convince", "ru": "Он убедил меня в своей правоте.", "en": "He convinced me that he was right.", "key": "convinced"},
      {"id": "recover", "ru": "Он быстро выздоровел.", "en": "He recovered quickly.", "key": "recovered"}
    ] }
];
