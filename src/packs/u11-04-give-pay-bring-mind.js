// TITLE: Pay a Visit, Give a Lift
// EYEBROW: Use of English B2 · Unit 11 · Collocations C (give, pay, bring, mind)
// SUB: Eight collocations: pay sb a visit, give sb a ring, give sb a shock, bring sth to an end, give sb a lift, mind the step, give an explanation, pay attention to. Five drills.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u11-give" };
const P = [
  {"id": "visit", "phrase": "pay sb a visit", "ru": "навестить"},
  {"id": "ring", "phrase": "give sb a ring / call", "ru": "позвонить"},
  {"id": "shock", "phrase": "give sb a shock / fright", "ru": "напугать, потрясти"},
  {"id": "end", "phrase": "bring sth to an end", "ru": "положить конец, завершить"},
  {"id": "lift", "phrase": "give sb a lift", "ru": "подвезти"},
  {"id": "step", "phrase": "mind the step / gap / your head", "ru": "осторожно, ступенька / не ударьтесь"},
  {"id": "explanation", "phrase": "give an explanation (for)", "ru": "дать объяснение"},
  {"id": "attention", "phrase": "pay attention (to)", "ru": "обращать внимание на"}
];
const DRILLS = [
  { type: "gaps", title: "Which verb?", short: "Choose", instr: "Tap the verb that fits.",
    items: [
      { id: "visit", t: "Let's {{*pay|give|bring}} Grandma a visit on Sunday." },
      { id: "ring", t: "{{*Give|Pay|Bring}} me a ring when you arrive." },
      { id: "shock", t: "You {{*gave|paid|brought}} me a real shock!" },
      { id: "end", t: "The rain {{*brought|gave|paid}} the match to an end." },
      { id: "lift", t: "Can you {{*give|bring|pay}} me a lift to school?" },
      { id: "step", t: "Please {{*mind|pay|give}} the step when you get off." },
      { id: "explanation", t: "Can you {{*give|pay|mind}} me an explanation for this mess?" },
      { id: "attention", t: "Nobody was {{*paying|giving|minding}} attention to the speaker." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "visit", t: "We [[paid]] our old teacher a visit." },
      { id: "ring", t: "I'll [[give]] you a ring tonight." },
      { id: "shock", t: "The loud bang [[gave]] us a fright." },
      { id: "end", t: "The teacher [[brought]] the lesson to an end." },
      { id: "lift", t: "Dad [[gave]] us a lift to the station." },
      { id: "step", t: "[[Mind]] your head – the ceiling is low." },
      { id: "explanation", t: "He [[gave]] no explanation for his absence." },
      { id: "attention", t: "[[Pay]] attention to the road!" }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "visit", "t": "I gave my aunt a visit yesterday.", "ok": false, "fix": "I paid my aunt a visit yesterday."},
      {"id": "ring", "t": "Give me a call later.", "ok": true},
      {"id": "shock", "t": "The news brought me a shock.", "ok": false, "fix": "The news gave me a shock."},
      {"id": "end", "t": "They gave the meeting to an end.", "ok": false, "fix": "They brought the meeting to an end."},
      {"id": "lift", "t": "Can you give me a lift?", "ok": true},
      {"id": "step", "t": "Pay the gap between the train and the platform.", "ok": false, "fix": "Mind the gap between the train and the platform."},
      {"id": "explanation", "t": "She gave a clear explanation.", "ok": true},
      {"id": "attention", "t": "Give attention to what I say.", "ok": false, "fix": "Pay attention to what I say."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "visit", "ru": "Давай навестим бабушку.", "en": "Let's pay Grandma a visit.", "key": "pay .* a visit"},
      {"id": "ring", "ru": "Позвони мне завтра.", "en": "Give me a ring tomorrow.", "key": "give me a (ring|call)"},
      {"id": "shock", "ru": "Ты меня напугал!", "en": "You gave me a shock!", "key": "gave me a (shock|fright)"},
      {"id": "end", "ru": "Пора это закончить.", "en": "It's time to bring it to an end.", "key": "bring .* to an end"},
      {"id": "lift", "ru": "Подвезёшь меня?", "en": "Can you give me a lift?", "key": "give me a lift"},
      {"id": "step", "ru": "Осторожно, ступенька!", "en": "Mind the step!", "key": "mind"},
      {"id": "explanation", "ru": "Объясни мне это.", "en": "Give me an explanation.", "key": "explanation"},
      {"id": "attention", "ru": "Будь внимателен!", "en": "Pay attention!", "key": "pay attention"}
    ] },
  { type: "gaps", title: "Text: A visit to Grandpa", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write pay, give, bring or mind in the correct form.",
    items: [ { t: "On Saturday I decided to [[pay#visit]] my grandfather a visit. First I [[gave#ring]] him a ring to say I was coming. My neighbour kindly [[gave#lift]] me a lift to his village. When I knocked, Grandpa jumped and said, “You [[gave#shock]] me a shock!” His house is old, so he always says “[[Mind#step]] the step!” He told me stories, and I [[paid#attention]] attention to every word. I asked him to [[give#explanation]] me an explanation of an old photo. At six, his favourite TV show [[brought#end]] our chat to an end." } ] }
];
