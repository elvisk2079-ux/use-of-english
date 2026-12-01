// TITLE: Hand In, Burst Out
// EYEBROW: Use of English B2 · Unit 12 · Phrasal Verbs B (hand, burst, blow)
// SUB: Eight phrasal verbs: hand in, hand out, hand over, hand down, burst into (tears), burst out (laughing), blow up, blow out. Flashcards and six drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u12-pvhand" };
const P = [
  {"id": "handin", "phrase": "hand in", "ru": "сдать (работу)", "en": "give to sb in charge"},
  {"id": "handout", "phrase": "hand out", "ru": "раздать", "en": "distribute"},
  {"id": "handover", "phrase": "hand over (to)", "ru": "передать (властям)", "en": "deliver to sb in authority"},
  {"id": "handdown", "phrase": "hand down", "ru": "передавать (по наследству)", "en": "pass on (to younger people)"},
  {"id": "burstinto", "phrase": "burst into (tears / laughter)", "ru": "разразиться (слезами, смехом)", "en": "suddenly begin to cry or laugh"},
  {"id": "burstout", "phrase": "burst out (laughing / crying)", "ru": "расхохотаться, расплакаться", "en": "suddenly start laughing or crying"},
  {"id": "blowup", "phrase": "blow up", "ru": "взорвать", "en": "destroy by explosion"},
  {"id": "blowout", "phrase": "blow out", "ru": "задуть", "en": "extinguish (a flame)"}
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "handin", t: "Please hand {{*in|out|over}} your essays on Friday." },
      { id: "handout", t: "The teacher handed {{*out|in|down}} the worksheets." },
      { id: "handover", t: "He handed the wallet {{*over|out|down}} to the police." },
      { id: "handdown", t: "The recipe was handed {{*down|in|out}} from mother to daughter." },
      { id: "burstinto", t: "When she heard the news, she burst {{*into|out|in}} tears." },
      { id: "burstout", t: "We all burst {{*out|into|up}} laughing." },
      { id: "blowup", t: "The old bridge was blown {{*up|out|down}} in the war." },
      { id: "blowout", t: "Make a wish and blow {{*out|up|off}} the candles!" }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "handin", t: "Have you handed [[in]] your homework?" },
      { id: "handout", t: "Volunteers handed [[out]] water to the runners." },
      { id: "handover", t: "The thief was made to hand [[over]] the money." },
      { id: "handdown", t: "These stories were handed [[down]] for generations." },
      { id: "burstinto", t: "The baby burst [[into]] tears." },
      { id: "burstout", t: "The class burst [[out]] laughing at his joke." },
      { id: "blowup", t: "They planned to blow [[up]] the building." },
      { id: "blowout", t: "She blew [[out]] all eighteen candles." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "handin", "t": "Hand out your tests to me when you finish.", "ok": false, "fix": "Hand in your tests to me when you finish."},
      {"id": "handout", "t": "She handed out the leaflets.", "ok": true},
      {"id": "handover", "t": "They handed over the keys to the new owner.", "ok": true},
      {"id": "handdown", "t": "The ring was handed down to me.", "ok": true},
      {"id": "burstinto", "t": "He burst out tears.", "ok": false, "fix": "He burst into tears. / He burst out crying."},
      {"id": "burstout", "t": "They burst out laughing.", "ok": true},
      {"id": "blowup", "t": "The soldiers blew up the bridge.", "ok": true},
      {"id": "blowout", "t": "Blow up the candles!", "ok": false, "fix": "Blow out the candles!"}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "handin", "ru": "Сдайте работы.", "en": "Hand in your work.", "key": "hand in"},
      {"id": "handout", "ru": "Раздай карточки.", "en": "Hand out the cards.", "key": "hand out"},
      {"id": "handover", "ru": "Он передал деньги полиции.", "en": "He handed the money over to the police.", "key": "hand.*over"},
      {"id": "handdown", "ru": "Эта традиция передаётся из поколения в поколение.", "en": "This tradition is handed down from generation to generation.", "key": "handed down"},
      {"id": "burstinto", "ru": "Она расплакалась.", "en": "She burst into tears.", "key": "burst into"},
      {"id": "burstout", "ru": "Мы расхохотались.", "en": "We burst out laughing.", "key": "burst out"},
      {"id": "blowup", "ru": "Мост взорвали.", "en": "The bridge was blown up.", "key": "blown up"},
      {"id": "blowout", "ru": "Задуй свечи.", "en": "Blow out the candles.", "key": "blow out"}
    ] },
  { type: "gaps", title: "Text: The last day of school", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the missing particle.",
    items: [ { t: "On the last day of school, our teacher asked us to hand [[in#handin]] our books. Then she handed [[out#handout]] our reports. Tom found a phone in the corridor and handed it [[over#handover]] to the head teacher. Our class had baked a cake, and Mrs Hill blew [[out#blowout]] the candles. When we gave her a card, she burst [[into#burstinto]] tears. Then someone popped a balloon so loudly that it sounded like a bomb had blown [[up#blowup]], and everyone burst [[out#burstout]] laughing. Mrs Hill told us that her desk had been handed [[down#handdown]] from teacher to teacher for fifty years." } ] }
];
