// TITLE: Grammar Check III
// EYEBROW: Use of English B2 · Unit 15 · Review · Section 2 · Grammar
// SUB: Ten grammar points from Units 11–14: suppose + past, it's time for sb to, arrested for, would rather + past perfect, had I known, despite -ing, had better + bare infinitive, told sb not to, complain about sth being, forbid sb to do. Five drills.
// BOARD: Your grammar points
const META = { ls: "uoe-b2-u15-gram" };
const P = [
  {"id": "suppose", "phrase": "Suppose sb asked …, what would you do?", "ru": "предположим, что"},
  {"id": "timefor", "phrase": "It's time for sb to do / It's time sb did", "ru": "пора кому-то"},
  {"id": "arrested", "phrase": "be arrested for", "ru": "арестован за"},
  {"id": "ratherhad", "phrase": "I'd rather sb hadn't done (past)", "ru": "лучше бы он не (в прошлом)"},
  {"id": "hadknown", "phrase": "Had I known… (= If I had known)", "ru": "если бы я знал"},
  {"id": "despite", "phrase": "Despite -ing", "ru": "несмотря на"},
  {"id": "better", "phrase": "had better + bare infinitive", "ru": "лучше бы (совет)"},
  {"id": "toldnot", "phrase": "tell sb not to do", "ru": "сказать не делать"},
  {"id": "complainbeing", "phrase": "complain about sth being", "ru": "жаловаться на то, что…"},
  {"id": "forbade", "phrase": "forbid sb to do", "ru": "запретить кому-то"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "suppose", t: "Suppose your boss {{*offered|offers|will offer|would offer}} you a promotion, what would you say?" },
      { id: "timefor", t: "It's time for the kids {{*to go|went|going|go}} to bed." },
      { id: "arrested", t: "Our neighbour has been arrested {{*for|of|on|from}} forgery." },
      { id: "ratherhad", t: "I'd rather he {{*hadn't lied|didn't lie|hasn't lied|couldn't lie}} to me yesterday." },
      { id: "hadknown", t: "{{*Had I known|If had I known|If I knew|Did I know}} it was so boring, I wouldn't have come." },
      { id: "despite", t: "{{*Despite|Although|Though|In spite}} being injured, he finished the race." },
      { id: "better", t: "We'd better {{*repair|to repair|have repaired|repairing}} the car before Dad gets home." },
      { id: "toldnot", t: "Jonathan {{*told me not to|told me to not|told to me not|told me to don't}} reveal his secret." },
      { id: "complainbeing", t: "Wayne complained about the room {{*being|was|be|had been}} too dark." },
      { id: "forbade", t: "The manager forbade the staff {{*to smoke|of smoking|smoking|of smoke}} in the building." }
    ] },
  { type: "mcq", title: "Which sentence is correct?", short: "Correct one", instr: "Tap the correct sentence.",
    items: [
      { id: "suppose", q: "Which is correct?", o: ["Suppose you lost your phone, what would you do?", "Suppose you will lose your phone, what would you do?", "Suppose you would lose your phone, what would you do?", "Suppose you lost your phone, what will you did?"] },
      { id: "timefor", q: "Which is correct?", o: ["It's time for us to leave.", "It's time for us left.", "It's time us to leave.", "It's time for us leaving."] },
      { id: "arrested", q: "Which is correct?", o: ["He was arrested for robbery.", "He was arrested of robbery.", "He was arrested on robbery.", "He was arrested from robbery."] },
      { id: "ratherhad", q: "Which is correct?", o: ["I'd rather you hadn't told her.", "I'd rather you haven't told her.", "I'd rather you didn't told her yesterday.", "I'd rather you wouldn't have told her."] },
      { id: "hadknown", q: "Which is correct?", o: ["Had she studied, she would have passed.", "If had she studied, she would have passed.", "Had she study, she would have passed.", "Had she studied, she will pass."] },
      { id: "despite", q: "Which is correct?", o: ["Despite feeling ill, she went to work.", "Despite she felt ill, she went to work.", "Despite of feeling ill, she went to work.", "Despite feel ill, she went to work."] },
      { id: "better", q: "Which is correct?", o: ["You'd better take an umbrella.", "You'd better to take an umbrella.", "You'd better taking an umbrella.", "You'd better took an umbrella."] },
      { id: "toldnot", q: "Which is correct?", o: ["She told us not to be late.", "She told us to not be late.", "She told us don't be late.", "She said us not to be late."] },
      { id: "complainbeing", q: "Which is correct?", o: ["She complained about the soup being cold.", "She complained about the soup was cold.", "She complained for the soup being cold.", "She complained the soup being cold."] },
      { id: "forbade", q: "Which is correct?", o: ["My parents forbade me to go out.", "My parents forbade me going out.", "My parents forbade me of going out.", "My parents forbade to me go out."] }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "suppose", t: "Suppose he [[asked]] you to dance, would you say yes? (ask)" },
      { id: "timefor", t: "It's time [[for]] you to get up." },
      { id: "arrested", t: "She was arrested [[for]] shoplifting." },
      { id: "ratherhad", t: "I'd rather you [[hadn't]] said that last night." },
      { id: "hadknown", t: "[[Had]] we left earlier, we wouldn't have missed it." },
      { id: "despite", t: "[[Despite]] being tired, he kept running." },
      { id: "better", t: "You'd better [[not]] tell anyone." },
      { id: "toldnot", t: "Mum told me [[not]] to touch the cake." },
      { id: "complainbeing", t: "He complained about the music [[being]] too loud." },
      { id: "forbade", t: "The teacher forbade us [[to]] use phones." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "suppose", "t": "Suppose you won a million, what would you buy?", "ok": true},
      {"id": "timefor", "t": "It's time for you to tidy your room.", "ok": true},
      {"id": "arrested", "t": "He was arrested of stealing.", "ok": false, "fix": "He was arrested for stealing."},
      {"id": "ratherhad", "t": "I'd rather you didn't come yesterday.", "ok": false, "fix": "I'd rather you hadn't come yesterday."},
      {"id": "hadknown", "t": "Had I known, I would have helped.", "ok": true},
      {"id": "despite", "t": "In spite being tired, he won.", "ok": false, "fix": "In spite of being tired, he won."},
      {"id": "better", "t": "We'd better leave now.", "ok": true},
      {"id": "toldnot", "t": "He told me to not worry.", "ok": false, "fix": "He told me not to worry."},
      {"id": "complainbeing", "t": "They complained about the bus being late.", "ok": true},
      {"id": "forbade", "t": "Dad forbade us to swim there.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "suppose", "ru": "Предположим, ты выиграл. Что бы ты сделал?", "en": "Suppose you won, what would you do?", "key": "suppose you won"},
      {"id": "timefor", "ru": "Пора нам идти.", "en": "It's time for us to go.", "key": "time for us to"},
      {"id": "arrested", "ru": "Его арестовали за кражу.", "en": "He was arrested for theft.", "key": "arrested for"},
      {"id": "ratherhad", "ru": "Лучше бы ты мне не говорил.", "en": "I'd rather you hadn't told me.", "key": "rather you hadn'?t"},
      {"id": "hadknown", "ru": "Если бы я знал, я бы позвонил.", "en": "Had I known, I would have called.", "key": "had i known"},
      {"id": "despite", "ru": "Несмотря на усталость, я закончил.", "en": "Despite being tired, I finished.", "key": "despite"},
      {"id": "better", "ru": "Тебе лучше отдохнуть.", "en": "You'd better rest.", "key": "better rest"},
      {"id": "toldnot", "ru": "Он сказал мне не волноваться.", "en": "He told me not to worry.", "key": "told me not to"},
      {"id": "complainbeing", "ru": "Он пожаловался, что в комнате холодно.", "en": "He complained about the room being cold.", "key": "complained about"},
      {"id": "forbade", "ru": "Мама запретила мне выходить.", "en": "Mum forbade me to go out.", "key": "forbade me to"}
    ] }
];
