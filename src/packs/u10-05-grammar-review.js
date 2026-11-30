// TITLE: Grammar Check II
// EYEBROW: Use of English B2 · Unit 10 · Review · Section 2 · Grammar
// SUB: Ten grammar points from Units 6–9: got sb to do, don't need to, were made to do, a cousin of ours, run out of, have sth done, is expected to, don't forget to, must have had, will have finished. Five drills.
// BOARD: Your grammar points
const META = { ls: "uoe-b2-u10-gram" };
const P = [
  { id: "gotto", phrase: "get sb to do sth", ru: "уговорить / заставить кого-то сделать" },
  { id: "dontneed", phrase: "don't need to do", ru: "не нужно делать" },
  { id: "madeto", phrase: "be made to do", ru: "быть вынужденным (пассив: made TO)" },
  { id: "ofours", phrase: "a cousin of ours", ru: "одна из наших двоюродных сестёр" },
  { id: "runout", phrase: "run out of", ru: "закончиться (о запасах)" },
  { id: "havedone", phrase: "have sth done", ru: "сделать что-то (руками другого)" },
  { id: "expected", phrase: "is expected to do", ru: "ожидается, что…" },
  { id: "forget", phrase: "don't forget to do", ru: "не забудь сделать" },
  { id: "musthave", phrase: "must have done", ru: "должно быть, сделал (вывод о прошлом)" },
  { id: "futperf", phrase: "will have finished by", ru: "Future Perfect: закончит к…" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Right form", instr: "Tap the correct option.",
    items: [
      { id: "gotto", t: "Mum got us {{*to tidy|tidy|tidied|tidying}} the garage." },
      { id: "dontneed", t: "You {{*don't need|needn't to|haven't|had better not}} to bring anything. We have plenty." },
      { id: "madeto", t: "The boys were made {{*to apologise|apologise|apologising|be apologised}} to the teacher." },
      { id: "ofours", t: "A friend of {{*ours|our|us|ourselves}} is getting married." },
      { id: "runout", t: "Can you buy some bread? We've {{*run out|made out|turned out|put out}} of it." },
      { id: "havedone", t: "You should have your car {{*serviced|service|servicing|services}} before the trip." },
      { id: "expected", t: "The new museum {{*is expected|is expect|is being expected|is been expected}} to open in May." },
      { id: "forget", t: "Don't forget {{*to buy|buying|buy|to buying}} milk!" },
      { id: "musthave", t: "You look so relaxed. You must {{*have had|had|have|be had}} a great weekend." },
      { id: "futperf", t: "By next June, I {{*will have finished|will finished|will be finishing|will have be finished}} school." }
    ] },
  { type: "mcq", title: "Which sentence is correct?", short: "Correct one", instr: "Tap the correct sentence.",
    items: [
      { id: "gotto", q: "Which is correct?", o: ["I got my sister to help me.", "I got my sister help me.", "I got my sister helped me.", "I got my sister helping to me."] },
      { id: "dontneed", q: "Which is correct?", o: ["You don't need to hurry.", "You don't need hurry to.", "You needn't to hurry.", "You don't needs to hurry."] },
      { id: "madeto", q: "Which is correct?", o: ["We were made to wait outside.", "We were made wait outside.", "We were made waiting outside.", "We made to wait outside."] },
      { id: "ofours", q: "Which is correct?", o: ["A neighbour of ours is a doctor.", "A neighbour of our is a doctor.", "A neighbour of us is a doctor.", "Our a neighbour is a doctor."] },
      { id: "runout", q: "Which is correct?", o: ["We've run out of sugar.", "We've run out sugar.", "We've run off of sugar.", "We've ran out of sugar."] },
      { id: "havedone", q: "Which is correct?", o: ["I had my phone repaired.", "I had repaired my phone by someone.", "I had my phone repair.", "I repaired my phone by a shop."] },
      { id: "expected", q: "Which is correct?", o: ["Prices are expected to rise.", "Prices are expected rising.", "Prices expect to rise.", "It is expected prices to rise."] },
      { id: "forget", q: "Which is correct?", o: ["Don't forget to call Grandma.", "Don't forget calling Grandma tonight – you promised.", "Don't forget call Grandma.", "Don't forget to calling Grandma."] },
      { id: "musthave", q: "Which is correct?", o: ["She must have left early.", "She must left early.", "She must has left early.", "She must have leave early."] },
      { id: "futperf", q: "Which is correct?", o: ["They will have built the bridge by 2030.", "They will built the bridge by 2030.", "They will have build the bridge by 2030.", "They will have been build the bridge by 2030."] }
    ] },
  { type: "gaps", title: "Write it", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "gotto", t: "I finally got Dad [[to]] buy me a new bike." },
      { id: "dontneed", t: "We don't [[need]] to leave yet." },
      { id: "madeto", t: "The players were made [[to]] run extra laps." },
      { id: "ofours", t: "Is she a friend of [[yours]]? (you)" },
      { id: "runout", t: "The car has run out [[of]] petrol." },
      { id: "havedone", t: "I'm going to have my eyes [[tested/checked]]." },
      { id: "expected", t: "The plane is [[expected]] to land at six." },
      { id: "forget", t: "Don't [[forget]] to lock the door." },
      { id: "musthave", t: "He must [[have]] been very tired." },
      { id: "futperf", t: "By Friday, I will [[have]] read the whole book." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      { id: "gotto", t: "She got him wash the dishes.", ok: false, fix: "She got him to wash the dishes." },
      { id: "dontneed", t: "You don't need to come.", ok: true },
      { id: "madeto", t: "I was made stay late.", ok: false, fix: "I was made to stay late." },
      { id: "ofours", t: "A cousin of ours lives in Canada.", ok: true },
      { id: "runout", t: "We've run out of time.", ok: true },
      { id: "havedone", t: "I had cut my hair at the hairdresser's.", ok: false, fix: "I had my hair cut at the hairdresser's." },
      { id: "expected", t: "The weather is expected to improve.", ok: true },
      { id: "forget", t: "Don't forget taking your keys.", ok: false, fix: "Don't forget to take your keys." },
      { id: "musthave", t: "They must had a great time.", ok: false, fix: "They must have had a great time." },
      { id: "futperf", t: "By 8 pm, I will have finished my homework.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the grammar.",
    items: [
      { id: "gotto", ru: "Я уговорил брата помочь мне.", en: "I got my brother to help me.", key: "got .* to" },
      { id: "dontneed", ru: "Тебе не нужно ждать.", en: "You don't need to wait.", key: "don'?t need to|do not need to|needn'?t" },
      { id: "madeto", ru: "Нас заставили переписать тест.", en: "We were made to rewrite the test.", key: "made to" },
      { id: "ofours", ru: "Один наш друг — пилот.", en: "A friend of ours is a pilot.", key: "of ours" },
      { id: "runout", ru: "У нас закончилось молоко.", en: "We've run out of milk.", key: "run out of|ran out of" },
      { id: "havedone", ru: "Я покрашу волосы (в салоне).", en: "I'll have my hair dyed.", key: "(have|get) my hair" },
      { id: "expected", ru: "Ожидается, что он победит.", en: "He is expected to win.", key: "expected to" },
      { id: "forget", ru: "Не забудь позвонить мне.", en: "Don't forget to call me.", key: "forget to" },
      { id: "musthave", ru: "Должно быть, она забыла.", en: "She must have forgotten.", key: "must have" },
      { id: "futperf", ru: "К пятнице я закончу проект.", en: "I will have finished the project by Friday.", key: "will have" }
    ] }
];
