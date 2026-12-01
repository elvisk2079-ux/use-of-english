// TITLE: By Hand, On Impulse
// EYEBROW: Use of English B2 · Unit 12 · Prepositional Phrases A (on, at, by, to)
// SUB: Eight phrases: by profession, on impulse, to this day, at short notice, on display, by hand, at the top of, on good terms with. Five drills, ending with a new text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u12-prepa" };
const P = [
  {"id": "profession", "phrase": "by profession", "ru": "по профессии"},
  {"id": "impulse", "phrase": "on impulse", "ru": "импульсивно, под влиянием момента"},
  {"id": "thisday", "phrase": "to this day", "ru": "по сей день"},
  {"id": "notice", "phrase": "at short notice", "ru": "в последний момент, без предупреждения"},
  {"id": "display", "phrase": "on display", "ru": "выставлен (на показ)"},
  {"id": "hand", "phrase": "by hand", "ru": "вручную"},
  {"id": "top", "phrase": "at the top of (the league)", "ru": "на вершине, во главе"},
  {"id": "terms", "phrase": "on good terms with", "ru": "в хороших отношениях с"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the preposition", short: "Choose", instr: "Tap the right preposition.",
    items: [
      { id: "profession", t: "My aunt is a lawyer {{*by|on|at}} profession." },
      { id: "impulse", t: "I bought these shoes {{*on|by|at}} impulse." },
      { id: "thisday", t: "{{*To|At|On}} this day, nobody knows who wrote the letter." },
      { id: "notice", t: "The meeting was cancelled {{*at|on|by}} short notice." },
      { id: "display", t: "Her paintings are {{*on|at|in}} display at the gallery." },
      { id: "hand", t: "These rugs were all made {{*by|with|on}} hand." },
      { id: "top", t: "Our team is {{*at|on|in}} the top of the league." },
      { id: "terms", t: "I'm {{*on|at|in}} good terms with my neighbours." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "profession", t: "He's an engineer [[by]] profession." },
      { id: "impulse", t: "Don't buy things [[on]] impulse." },
      { id: "thisday", t: "[[To]] this day, I remember her smile." },
      { id: "notice", t: "Thanks for coming [[at]] such short notice." },
      { id: "display", t: "The old car is [[on]] display in the museum." },
      { id: "hand", t: "The letter was written [[by]] hand." },
      { id: "top", t: "His name is [[at]] the top of the list." },
      { id: "terms", t: "Are you still [[on]] good terms with your ex?" }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "profession", "t": "She's a nurse on profession.", "ok": false, "fix": "She's a nurse by profession."},
      {"id": "impulse", "t": "She booked the trip on impulse.", "ok": true},
      {"id": "thisday", "t": "At this day, the mystery is unsolved.", "ok": false, "fix": "To this day, the mystery is unsolved."},
      {"id": "notice", "t": "They told us on short notice.", "ok": false, "fix": "They told us at short notice."},
      {"id": "display", "t": "The jewels are on display.", "ok": true},
      {"id": "hand", "t": "The cake was decorated with hand.", "ok": false, "fix": "The cake was decorated by hand."},
      {"id": "top", "t": "She's at the top of her class.", "ok": true},
      {"id": "terms", "t": "He's in good terms with his boss.", "ok": false, "fix": "He's on good terms with his boss."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "profession", "ru": "Он учитель по профессии.", "en": "He's a teacher by profession.", "key": "by profession"},
      {"id": "impulse", "ru": "Я купил это импульсивно.", "en": "I bought it on impulse.", "key": "on impulse"},
      {"id": "thisday", "ru": "До сих пор никто не знает.", "en": "To this day, nobody knows.", "key": "to this day"},
      {"id": "notice", "ru": "Матч отменили в последний момент.", "en": "The match was cancelled at short notice.", "key": "at short notice"},
      {"id": "display", "ru": "Картины выставлены в музее.", "en": "The paintings are on display in the museum.", "key": "on display"},
      {"id": "hand", "ru": "Это сделано вручную.", "en": "It was made by hand.", "key": "by hand"},
      {"id": "top", "ru": "Наша команда на первом месте в лиге.", "en": "Our team is at the top of the league.", "key": "at the top"},
      {"id": "terms", "ru": "Я в хороших отношениях с соседями.", "en": "I'm on good terms with my neighbours.", "key": "on good terms"}
    ] },
  { type: "gaps", title: "Text: The potter", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the missing preposition in each gap.",
    items: [ { t: "Maria is a teacher [[by#profession]] profession, but her real passion is pottery. She makes every bowl [[by#hand]] hand. She started [[on#impulse]] impulse after a holiday in Greece, and [[to#thisday]] this day she has never taken a lesson. Last month a gallery asked her, [[at#notice]] short notice, to show her work. Now twenty of her pots are [[on#display]] display there. She's [[on#terms]] good terms with the gallery owner, and her bowls are [[at#top]] the top of their bestseller list." } ] }
];
