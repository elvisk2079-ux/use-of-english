// TITLE: Pay Back, Let Down
// EYEBROW: Use of English B2 · Unit 13 · Phrasal Verbs B (dress, pay, end, point, lock, let)
// SUB: Eight phrasal verbs: dress up (formally), dress up as, pay back, pay off, end up, point out, lock up, let down. Flashcards and six drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u13-pvpay" };
const P = [
  {"id": "dressup", "phrase": "dress up", "ru": "наряжаться", "en": "dress formally"},
  {"id": "dressas", "phrase": "dress up as", "ru": "переодеться в (костюм)", "en": "disguise for fun"},
  {"id": "payback", "phrase": "pay back", "ru": "вернуть (долг)", "en": "give back money one owes"},
  {"id": "payoff", "phrase": "pay off (a loan)", "ru": "выплатить полностью", "en": "give back all the money one owes"},
  {"id": "endup", "phrase": "end up", "ru": "в итоге оказаться", "en": "find oneself in a situation without planning to"},
  {"id": "pointout", "phrase": "point out", "ru": "указать, обратить внимание", "en": "draw sb's attention to"},
  {"id": "lockup", "phrase": "lock up", "ru": "запереть (всё)", "en": "make a building safe by locking doors and windows"},
  {"id": "letdown", "phrase": "let down", "ru": "подвести, разочаровать", "en": "disappoint"}
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "dressup", t: "Everyone dressed {{*up|out|down}} for the school dance." },
      { id: "dressas", t: "He went to the party dressed up {{*as|like|for}} a pirate." },
      { id: "payback", t: "I'll pay you {{*back|off|up}} on Monday." },
      { id: "payoff", t: "They finally paid {{*off|back|out}} their mortgage." },
      { id: "endup", t: "We got lost and ended {{*up|out|off}} in a different town." },
      { id: "pointout", t: "The doctor pointed {{*out|up|off}} the risks." },
      { id: "lockup", t: "Don't forget to lock {{*up|out|down}} before you leave." },
      { id: "letdown", t: "Please don't let me {{*down|out|off}} this time." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "dressup", t: "You don't need to dress [[up]] – it's casual." },
      { id: "dressas", t: "She dressed up [[as]] a witch for Halloween." },
      { id: "payback", t: "Have you paid [[back]] the money?" },
      { id: "payoff", t: "It took ten years to pay [[off]] the loan." },
      { id: "endup", t: "I never thought I'd end [[up]] as a teacher." },
      { id: "pointout", t: "She pointed [[out]] my mistakes." },
      { id: "lockup", t: "The last person must lock [[up]]." },
      { id: "letdown", t: "I felt [[let]] down by my best friend." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "dressup", "t": "We dressed up for the wedding.", "ok": true},
      {"id": "dressas", "t": "He dressed up like Superman.", "ok": false, "fix": "He dressed up as Superman."},
      {"id": "payback", "t": "I'll pay back you tomorrow.", "ok": false, "fix": "I'll pay you back tomorrow."},
      {"id": "payoff", "t": "He paid off his debts.", "ok": true},
      {"id": "endup", "t": "He ended up working in a bank.", "ok": true},
      {"id": "pointout", "t": "He pointed out the problem.", "ok": true},
      {"id": "lockup", "t": "Lock up the house when you go.", "ok": true},
      {"id": "letdown", "t": "The team let their fans down.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "dressup", "ru": "Нарядись на вечеринку.", "en": "Dress up for the party.", "key": "dress up"},
      {"id": "dressas", "ru": "Он нарядился ковбоем.", "en": "He dressed up as a cowboy.", "key": "dressed up as"},
      {"id": "payback", "ru": "Я верну тебе деньги.", "en": "I'll pay you back.", "key": "pay .*back"},
      {"id": "payoff", "ru": "Мы выплатили кредит.", "en": "We've paid off the loan.", "key": "paid off"},
      {"id": "endup", "ru": "В итоге мы остались дома.", "en": "We ended up staying at home.", "key": "ended up"},
      {"id": "pointout", "ru": "Он указал на ошибку.", "en": "He pointed out the mistake.", "key": "pointed out"},
      {"id": "lockup", "ru": "Запри всё перед уходом.", "en": "Lock up before you leave.", "key": "lock up"},
      {"id": "letdown", "ru": "Не подведи меня.", "en": "Don't let me down.", "key": "let me down"}
    ] },
  { type: "gaps", title: "Text: The costume party", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the missing particle.",
    items: [ { t: "Last year Max borrowed money from me for a costume party. Everyone had to dress [[up#dressup]], and he dressed up [[as#dressas]] a vampire. He promised to pay me [[back#payback]] the next week, but he let me [[down#letdown]]. He said he had to pay [[off#payoff]] his phone bill first. At the party, I pointed [[out#pointout]] that his fangs were upside down! In the end, we stayed so late that we ended [[up#endup]] helping the host lock [[up#lockup]] the hall." } ] }
];
