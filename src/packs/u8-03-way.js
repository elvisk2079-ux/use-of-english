// TITLE: By the Way
// EYEBROW: Use of English B2 · Unit 8 · Expressions with way
// SUB: Twelve expressions with way: by the way, on the way, out of the way, one way or another, there's no way, have it your way, come a long way, way ahead, way of life… Flashcards and six drills.
// BOARD: Your expressions
const META = { ls: "uoe-b2-u8-way" };
const P = [
  { id: "outof", phrase: "out of the way", ru: "с дороги, не мешать", en: "not blocking someone" },
  { id: "underway", phrase: "underway", ru: "в процессе, идёт", en: "already started and happening" },
  { id: "bytheway", phrase: "by the way", ru: "кстати", en: "used to start a new topic" },
  { id: "ontheway", phrase: "on the way (to)", ru: "по пути, в дороге", en: "travelling to a place" },
  { id: "ahead", phrase: "way ahead (of)", ru: "далеко впереди", en: "much further forward than others" },
  { id: "oneway", phrase: "one way or another", ru: "так или иначе", en: "somehow, by any method" },
  { id: "noway", phrase: "there's no way", ru: "ни за что, никак", en: "it's impossible that…" },
  { id: "makeway", phrase: "make your way to", ru: "направиться к", en: "go towards a place" },
  { id: "yourway", phrase: "have it your way", ru: "будь по-твоему", en: "do what you want (often annoyed)" },
  { id: "longway", phrase: "come a long way", ru: "пройти долгий путь, добиться прогресса", en: "make a lot of progress" },
  { id: "thinking", phrase: "way of thinking", ru: "образ мыслей", en: "how someone thinks" },
  { id: "life", phrase: "way of life", ru: "образ жизни", en: "how someone lives" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the expression", short: "Choose", instr: "Tap the expression that fits.",
    items: [
      { id: "outof", t: "Can you move {{*out of the way|on the way|by the way}}? We want to carry this box." },
      { id: "outof", t: "Get {{*out of the way|underway|way ahead}} – the ambulance is coming!" },
      { id: "underway", t: "Negotiations are {{*underway|on the way|out of the way}} to buy a new striker." },
      { id: "underway", t: "The building work is already {{*underway|by the way|one way or another}}." },
      { id: "bytheway", t: "{{*By the way|On the way|One way or another}}, whose turn is it to wash the dishes?" },
      { id: "bytheway", t: "Oh, {{*by the way|way ahead|out of the way}}, Kate called you." },
      { id: "ontheway", t: "I'm {{*on the way|by the way|out of the way}} to Julie's house. Will I see you there?" },
      { id: "ontheway", t: "Let's buy some bread {{*on the way|by the way|underway}} home." },
      { id: "ahead", t: "The rest of the class is {{*way ahead|out of the way|underway}} of you in maths." },
      { id: "ahead", t: "Her ideas were {{*way ahead|by the way|on the way}} of her time." },
      { id: "oneway", t: "“This job will be done {{*one way or another|by the way|on the way}},” said the manager." },
      { id: "oneway", t: "{{*One way or another|By the way|Out of the way}}, we'll find the money." },
      { id: "noway", t: "{{*There's no way|By the way|On the way}} our parents will let us go to the festival." },
      { id: "noway", t: "{{*There's no way|Way ahead|Underway}} I'm eating that!" },
      { id: "makeway", t: "We were asked to {{*make our way|have our way|come our way}} to the dining hall." },
      { id: "makeway", t: "Passengers should {{*make their way|have their way|lose their way}} to gate 12." },
      { id: "yourway", t: "Why must you always {{*have it your way|make your way|come a long way}}? It's not fair!" },
      { id: "yourway", t: "OK, {{*have it your way|by the way|on the way}} – we'll go to the cinema." },
      { id: "longway", t: "This school has {{*come a long way|made its way|had its way}} since it opened." },
      { id: "longway", t: "Medicine has {{*come a long way|been on the way|been out of the way}} in the last 100 years." },
      { id: "thinking", t: "Once you understand his {{*way of thinking|way of life|way ahead}}, his theory is easy." },
      { id: "life", t: "Teenagers often copy film stars' {{*way of life|way of thinking|way ahead}}." }
    ] },
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the expression." },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "outof", t: "Please get out of the [[way]]!" },
      { id: "underway", t: "Preparations for the festival are [[underway]]." },
      { id: "bytheway", t: "[[By]] the way, have you seen my keys?" },
      { id: "ontheway", t: "I'll call you on the [[way]] home." },
      { id: "ahead", t: "She's way [[ahead]] of the other runners." },
      { id: "oneway", t: "One way or [[another]], I'll get there." },
      { id: "noway", t: "There's no [[way]] I'll do that." },
      { id: "makeway", t: "We [[made]] our way to the exit." },
      { id: "yourway", t: "Fine, have it [[your]] way!" },
      { id: "longway", t: "You've come a long [[way]] since your first lesson." },
      { id: "thinking", t: "I don't understand his way of [[thinking]]." },
      { id: "life", t: "Village life is a different way of [[life]]." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the expression correct?",
    items: [
      { id: "bytheway", t: "By the way, did you call Mum?", ok: true },
      { id: "ontheway", t: "I'm by the way to school.", ok: false, fix: "I'm on the way to school." },
      { id: "noway", t: "There's no way I'm going out in this rain.", ok: true },
      { id: "outof", t: "Get out of my way!", ok: true },
      { id: "longway", t: "You've gone a long way – your English is great now.", ok: false, fix: "You've come a long way." },
      { id: "oneway", t: "One way or other, we'll win.", ok: false, fix: "One way or another, we'll win." },
      { id: "life", t: "I love the Italian way of life.", ok: true },
      { id: "underway", t: "The project is already underway.", ok: true },
      { id: "makeway", t: "Please make your way to the hall.", ok: true },
      { id: "yourway", t: "Have it my way, then!", ok: false, fix: "Have it your way, then!" }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the expression.",
    items: [
      { id: "bytheway", ru: "Кстати, ты видел Анну?", en: "By the way, have you seen Anna?", key: "by the way" },
      { id: "ontheway", ru: "Я уже в пути.", en: "I'm on the way.", key: "on (the|my) way" },
      { id: "noway", ru: "Ни за что!", en: "No way!", key: "no way" },
      { id: "outof", ru: "Уйди с дороги!", en: "Get out of the way!", key: "out of (the|my) way" },
      { id: "oneway", ru: "Так или иначе, мы это сделаем.", en: "One way or another, we'll do it.", key: "one way or another" },
      { id: "longway", ru: "Ты сильно продвинулся!", en: "You've come a long way!", key: "come a long way" },
      { id: "yourway", ru: "Будь по-твоему.", en: "Have it your way.", key: "have it your way" },
      { id: "life", ru: "Мне нравится их образ жизни.", en: "I like their way of life.", key: "way of life|lifestyle" },
      { id: "underway", ru: "Работа уже идёт.", en: "The work is already underway.", key: "underway|under way|in progress" },
      { id: "makeway", ru: "Пройдите, пожалуйста, к выходу.", en: "Please make your way to the exit.", key: "make your way to" }
    ] }
  ,{ type: "gaps", title: "One more round", short: "One more", instr: "Tap or write the right word.",
    items: [
      { id: "thinking", t: "I don't understand his way of {{*thinking|think|thought}}." }
    ] }
];
