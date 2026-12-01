// TITLE: It's Time You Washed Up
// EYEBROW: Use of English B2 · Unit 13 · Key Transformations
// SUB: Six transformation patterns: I wish you didn't → I'd rather you didn't, I wish we had → I'd rather we had / we regret not, you ought to → it's time you, she pretended → she acted as if, prefer A to B → would rather … than, It's a pity → If only. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u13-kwt" };
const P = [
  {"id": "ratheryou", "phrase": "I wish you didn't speak so loudly. → I'd rather you didn't / I'd prefer it if you didn't…", "ru": "я бы предпочёл, чтобы ты не…"},
  {"id": "regret", "phrase": "I wish we had hired a car. → I'd rather we had / We regret not hiring / It's a pity we didn't…", "ru": "жаль, что мы не…"},
  {"id": "timeyou", "phrase": "You ought to wash the dishes. → It's (about / high) time you washed the dishes.", "ru": "пора бы тебе"},
  {"id": "asif", "phrase": "She pretended to be working. → She acted as if / as though she were working.", "ru": "делала вид, что"},
  {"id": "rather", "phrase": "He prefers going out to watching TV. → He'd rather go out than watch TV.", "ru": "лучше … чем"},
  {"id": "ifonly", "phrase": "It's a pity we can't visit… → If only we could visit…", "ru": "если бы только"}
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "ratheryou", q: "I wish you didn't play music so late.", o: ["I'd rather you didn't play music so late.", "I'd rather you don't play music so late.", "I'd rather not you played music so late.", "I'd rather you hadn't play music so late."] },
      { id: "regret", q: "It's a pity we didn't book a hotel.", o: ["I wish we had booked a hotel.", "I wish we booked a hotel.", "I wish we would book a hotel.", "I wish we have booked a hotel."] },
      { id: "timeyou", q: "You should start your homework now.", o: ["It's time you started your homework.", "It's time you start your homework.", "It's time for you started your homework.", "It's time you have started your homework."] },
      { id: "asif", q: "He pretended to be asleep.", o: ["He acted as if he were asleep.", "He acted as if he is asleep.", "He acted like if he were asleep.", "He acted as he were asleep."] },
      { id: "rather", q: "She prefers reading to watching films.", o: ["She'd rather read than watch films.", "She'd rather to read than watch films.", "She'd rather read than watching films.", "She'd rather reading than watch films."] },
      { id: "ifonly", q: "It's a pity I can't come.", o: ["If only I could come.", "If only I can come.", "If only I would come.", "If only could I come."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "ratheryou", t: "I wish you wouldn't shout. → I'd prefer it {{*if|that|when}} you didn't shout." },
      { id: "regret", t: "We didn't take the train and now we're sorry. → We regret not {{*taking|to take|take}} the train." },
      { id: "timeyou", t: "You ought to tidy your room. → It's high time you {{*tidied|tidy|will tidy}} your room." },
      { id: "asif", t: "She pretended to understand. → She behaved as {{*though|well|so}} she understood." },
      { id: "rather", t: "I prefer walking to driving. → I'd rather walk {{*than|to|from}} drive." },
      { id: "ifonly", t: "It's a shame we don't live near the sea. → If only we {{*lived|live|would live}} near the sea." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.", note: "In the exam, contractions count as two words.",
    items: [
      { id: "ratheryou", t: "I wish you didn't use my phone. ^RATHER^ → [[I'd rather you didn't/I would rather you didn't]] use my phone." },
      { id: "regret", t: "We regret not buying tickets earlier. ^WISH^ → We [[wish we had bought]] tickets earlier." },
      { id: "timeyou", t: "You ought to return the books. ^TIME^ → It's about [[time you returned]] the books." },
      { id: "asif", t: "If you heard him, you'd think he was an expert. ^IF^ → He speaks [[as if he were/as if he was]] an expert." },
      { id: "rather", t: "Julie likes singing more than playing the guitar. ^RATHER^ → Julie prefers [[to sing rather than]] play the guitar." },
      { id: "ifonly", t: "It's a pity we can't visit the museum. ^ONLY^ → [[If only we could]] visit the museum." }
    ] },
  { type: "tf", title: "Same meaning?", short: "Right or wrong", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      {"id": "ratheryou", "t": "I wish you came earlier. → I'd rather you came earlier.", "ok": true},
      {"id": "regret", "t": "It's a pity I didn't go. → I wish I had gone.", "ok": true},
      {"id": "timeyou", "t": "You should go to bed. → It's time for you to go to bed.", "ok": true},
      {"id": "asif", "t": "He pretended to be rich. → He acted as if he were rich.", "ok": true},
      {"id": "rather", "t": "He prefers tea to coffee. → He'd rather drink tea than coffee.", "ok": true},
      {"id": "ifonly", "t": "It's a pity I didn't see it. → If only I had seen it.", "ok": true}
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      {"id": "ratheryou", "q": "(I wish you didn't speak so loudly.)", "s": "I would rather you didn't speak so loudly."},
      {"id": "regret", "q": "(We regret not having installed an alarm.)", "s": "We wish we had installed an alarm."},
      {"id": "timeyou", "q": "(You ought to pay back the money.)", "s": "It's about time you paid back the money."},
      {"id": "asif", "q": "(She pretended to be working.)", "s": "She acted as if she were working."},
      {"id": "rather", "q": "(He prefers going out to watching TV.)", "s": "He would rather go out than watch TV."},
      {"id": "ifonly", "q": "(It's a pity we can't visit the gallery.)", "s": "If only we could visit the gallery."}
    ] }
];
