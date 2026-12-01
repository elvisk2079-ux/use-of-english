// TITLE: Knock Out, Drop In
// EYEBROW: Use of English B2 · Unit 11 · Phrasal Verbs B (close, knock, clear, clean, drop)
// SUB: Eleven phrasal verbs: close off, close down, knock out, knock down (a building), knock down / over (a person), clear up, clean out, clean up, drop off, drop out (of), drop in. Flashcards and six drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u11-pvclose" };
const P = [
  {"id": "closeoff", "phrase": "close off", "ru": "перекрыть (доступ)", "en": "isolate, prevent from being used"},
  {"id": "closedown", "phrase": "close down", "ru": "закрыться (навсегда)", "en": "cease, stop operating"},
  {"id": "knockout", "phrase": "knock out", "ru": "вырубить, лишить сознания", "en": "make unconscious"},
  {"id": "demolish", "phrase": "knock down (a building)", "ru": "снести", "en": "demolish"},
  {"id": "knockover", "phrase": "knock down / over (a person)", "ru": "сбить с ног", "en": "hit and cause to fall down"},
  {"id": "clearup", "phrase": "clear up", "ru": "прояснить, разрешить", "en": "resolve, explain"},
  {"id": "cleanout", "phrase": "clean out", "ru": "опустошить и вычистить", "en": "empty and clean"},
  {"id": "cleanup", "phrase": "clean up", "ru": "убрать, навести порядок", "en": "clean thoroughly"},
  {"id": "dropoff", "phrase": "drop off", "ru": "подбросить, высадить", "en": "leave somewhere"},
  {"id": "dropout", "phrase": "drop out (of)", "ru": "бросить (учёбу)", "en": "leave without finishing a course"},
  {"id": "dropin", "phrase": "drop in (on sb)", "ru": "заглянуть, зайти без предупреждения", "en": "visit without warning"}
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "closeoff", t: "Police closed {{*off|down|out}} the street after the accident." },
      { id: "closedown", t: "Our local cinema closed {{*down|off|out}} last year." },
      { id: "knockout", t: "The boxer knocked his opponent {{*out|down|over}} in round two." },
      { id: "demolish", t: "They're going to knock {{*down|out|off}} the old school." },
      { id: "knockover", t: "A cyclist knocked {{*over|out|off}} an old lady." },
      { id: "clearup", t: "I hope we can clear {{*up|out|off}} this misunderstanding." },
      { id: "cleanout", t: "I need to clean {{*out|up|off}} my wardrobe." },
      { id: "cleanup", t: "Who's going to clean {{*up|out|in}} this mess?" },
      { id: "dropoff", t: "Can you drop me {{*off|out|in}} at the station?" },
      { id: "dropout", t: "He dropped {{*out|off|in}} of university after a year." },
      { id: "dropin", t: "Feel free to drop {{*in|off|out}} any time." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "closeoff", t: "The area was closed [[off]] for two hours." },
      { id: "closedown", t: "Many small shops have closed [[down]]." },
      { id: "knockout", t: "The ball hit him and knocked him [[out]]." },
      { id: "demolish", t: "The old factory was knocked [[down]] last month." },
      { id: "knockover", t: "He was knocked [[down/over]] by a car." },
      { id: "clearup", t: "The mystery was finally cleared [[up]]." },
      { id: "cleanout", t: "We cleaned [[out]] the garage and threw away old boxes." },
      { id: "cleanup", t: "Volunteers cleaned [[up]] the beach." },
      { id: "dropoff", t: "Mum drops us [[off]] at school every morning." },
      { id: "dropout", t: "Don't drop [[out]] of school!" },
      { id: "dropin", t: "My aunt dropped [[in]] for a cup of tea." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "closeoff", "t": "They closed off the bridge for repairs.", "ok": true},
      {"id": "closedown", "t": "The factory closed off and 200 people lost their jobs.", "ok": false, "fix": "The factory closed down…"},
      {"id": "knockout", "t": "The punch knocked him out.", "ok": true},
      {"id": "demolish", "t": "They knocked out the old house and built flats.", "ok": false, "fix": "They knocked down the old house…"},
      {"id": "knockover", "t": "Be careful not to knock over the children.", "ok": true},
      {"id": "clearup", "t": "Let's clear up the problem.", "ok": true},
      {"id": "cleanout", "t": "Clean out your locker before the holidays.", "ok": true},
      {"id": "cleanup", "t": "After the party we cleaned out the kitchen floor.", "ok": false, "fix": "After the party we cleaned up the kitchen."},
      {"id": "dropoff", "t": "I'll drop you off at home.", "ok": true},
      {"id": "dropout", "t": "She dropped off college to start a business.", "ok": false, "fix": "She dropped out of college…"},
      {"id": "dropin", "t": "Drop in if you're passing!", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "closeoff", "ru": "Полиция перекрыла дорогу.", "en": "The police closed off the road.", "key": "closed off"},
      {"id": "closedown", "ru": "Магазин закрылся.", "en": "The shop closed down.", "key": "closed down"},
      {"id": "knockout", "ru": "Удар его вырубил.", "en": "The blow knocked him out.", "key": "knocked .*out"},
      {"id": "demolish", "ru": "Старый дом снесли.", "en": "The old house was knocked down.", "key": "knocked down"},
      {"id": "knockover", "ru": "Его сбила машина.", "en": "He was knocked down by a car.", "key": "knocked (down|over)"},
      {"id": "clearup", "ru": "Давай проясним это.", "en": "Let's clear it up.", "key": "clear (it )?up"},
      {"id": "cleanout", "ru": "Вычисти шкафчик.", "en": "Clean out your locker.", "key": "clean out"},
      {"id": "cleanup", "ru": "Убери за собой.", "en": "Clean up after yourself.", "key": "clean up"},
      {"id": "dropoff", "ru": "Высади меня у кино.", "en": "Drop me off at the cinema.", "key": "drop .*off"},
      {"id": "dropout", "ru": "Он бросил колледж.", "en": "He dropped out of college.", "key": "dropped out"},
      {"id": "dropin", "ru": "Заходи в любое время.", "en": "Drop in any time.", "key": "drop in"}
    ] },
  { type: "gaps", title: "Text: The old cinema", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the missing particle.",
    items: [ { t: "Our town's old cinema closed [[down#closedown]] last year. The owners wanted to knock it [[down#demolish]] and build flats, but people protested. One morning the police closed [[off#closeoff]] the street because a crowd had gathered. A man fell and was almost knocked [[over/down#knockover]] by a lorry; another protester fainted – the heat had knocked him [[out#knockout]]. Finally the mayor dropped [[in#dropin]] to talk to people, and the problem was cleared [[up#clearup]]: the building will become a youth centre. Volunteers have cleaned [[out#cleanout]] the old storerooms and cleaned [[up#cleanup]] the hall. My brother, who dropped [[out#dropout]] of college, now works there. I drop him [[off#dropoff]] every morning on my way to school." } ] }
];
