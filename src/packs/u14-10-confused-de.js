// TITLE: Reveal, Relieve or Release?
// EYEBROW: Use of English B2 · Unit 14 · Words Easily Confused D–E
// SUB: Eleven words: remain, reveal, review, revise, relieve, release; outcome, outdoor, outfit, outlet, outsider. Five drills.
// BOARD: Your words
const META = { ls: "uoe-b2-u14-confde" };
const P = [
  {"id": "remain", "phrase": "remain", "ru": "оставаться", "en": "stay"},
  {"id": "reveal", "phrase": "reveal", "ru": "раскрыть", "en": "make a secret known"},
  {"id": "review", "phrase": "review (a book / play)", "ru": "написать рецензию", "en": "write an opinion about a film, book etc."},
  {"id": "revise", "phrase": "revise (for a test)", "ru": "повторять (материал)", "en": "study again before an exam"},
  {"id": "relieve", "phrase": "be relieved", "ru": "почувствовать облегчение", "en": "stop feeling worried"},
  {"id": "release", "phrase": "release (from / an album)", "ru": "выпустить, освободить", "en": "let out; make available"},
  {"id": "outcome", "phrase": "outcome", "ru": "исход, результат", "en": "the final result"},
  {"id": "outdoor", "phrase": "outdoor", "ru": "на открытом воздухе", "en": "happening outside"},
  {"id": "outfit", "phrase": "outfit", "ru": "наряд", "en": "a set of clothes for an occasion"},
  {"id": "outlet", "phrase": "outlet (factory outlet)", "ru": "магазин-аутлет", "en": "a shop selling goods cheaply"},
  {"id": "outsider", "phrase": "outsider", "ru": "чужак, посторонний", "en": "a person who doesn't belong to a group"}
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "remain", t: "He had to {{*remain|release|relieve}} in hospital for four weeks." },
      { id: "reveal", t: "The journalist wouldn't {{*reveal|review|release}} her source." },
      { id: "review", t: "My editor asked me to {{*review|revise|reveal}} a new play." },
      { id: "revise", t: "We had to {{*revise|review|relieve}} all ten units for the test." },
      { id: "relieve", t: "We were {{*relieved|released|revealed}} to hear the operation went well." },
      { id: "release", t: "The band have {{*released|relieved|revised}} their new album." },
      { id: "outcome", t: "The {{*outcome|outfit|outlet}} of the match was a draw." },
      { id: "outdoor", t: "Bullfighting takes place in an {{*outdoor|outsider|outlet}} arena." },
      { id: "outfit", t: "I bought an expensive {{*outfit|outcome|outlet}} for the ceremony." },
      { id: "outlet", t: "The factory {{*outlet|outfit|outsider}} sells shoes at cost price." },
      { id: "outsider", t: "At her new school, Beth felt like an {{*outsider|outdoor|outcome}}." }
    ] },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Write the correct form of a word from the cards.",
    items: [
      { id: "remain", t: "Please [[remain]] seated." },
      { id: "reveal", t: "He finally [[revealed]] the truth." },
      { id: "review", t: "The critics [[reviewed]] the film badly." },
      { id: "revise", t: "I need to [[revise]] for my exam." },
      { id: "relieve", t: "The tablets [[relieved]] the pain." },
      { id: "release", t: "He was [[released]] from hospital on Monday." },
      { id: "outcome", t: "We're waiting for the [[outcome]] of the vote." },
      { id: "outdoor", t: "I love [[outdoor]] activities." },
      { id: "outfit", t: "What a lovely [[outfit]]!" },
      { id: "outlet", t: "We bought jeans at an [[outlet]]." },
      { id: "outsider", t: "He's always been an [[outsider]]." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the word used correctly?",
    items: [
      {"id": "remain", "t": "Only two biscuits remain.", "ok": true},
      {"id": "reveal", "t": "Don't reveal the ending!", "ok": true},
      {"id": "review", "t": "She reviews books for a magazine.", "ok": true},
      {"id": "revise", "t": "I'm reviewing for my maths exam.", "ok": false, "fix": "I'm revising for my maths exam."},
      {"id": "relieve", "t": "I was relieved when I found my keys.", "ok": true},
      {"id": "release", "t": "The prisoner was relieved yesterday.", "ok": false, "fix": "The prisoner was released yesterday."},
      {"id": "outcome", "t": "Nobody knows the outcome yet.", "ok": true},
      {"id": "outdoor", "t": "There's an outdoor pool.", "ok": true},
      {"id": "outfit", "t": "She wore a new outfit.", "ok": true},
      {"id": "outlet", "t": "The outlet store is cheaper.", "ok": true},
      {"id": "outsider", "t": "I felt like an outsider at the party.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "remain", "ru": "Он остался дома.", "en": "He remained at home.", "key": "remained"},
      {"id": "reveal", "ru": "Не раскрывай секрет.", "en": "Don't reveal the secret.", "key": "reveal"},
      {"id": "review", "ru": "Он пишет рецензии на фильмы.", "en": "He reviews films.", "key": "reviews"},
      {"id": "revise", "ru": "Мне нужно повторить слова.", "en": "I need to revise the words.", "key": "revise"},
      {"id": "relieve", "ru": "Я почувствовал облегчение.", "en": "I felt relieved.", "key": "relieved"},
      {"id": "release", "ru": "Песню выпустили вчера.", "en": "The song was released yesterday.", "key": "released"},
      {"id": "outcome", "ru": "Каков исход?", "en": "What's the outcome?", "key": "outcome"},
      {"id": "outdoor", "ru": "Я люблю спорт на свежем воздухе.", "en": "I love outdoor sports.", "key": "outdoor"},
      {"id": "outfit", "ru": "Мне нужен наряд на свадьбу.", "en": "I need an outfit for the wedding.", "key": "outfit"},
      {"id": "outlet", "ru": "В аутлете дешевле.", "en": "It's cheaper at the outlet.", "key": "outlet"},
      {"id": "outsider", "ru": "Я чувствовал себя чужим.", "en": "I felt like an outsider.", "key": "outsider"}
    ] }
];
