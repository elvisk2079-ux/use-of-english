// TITLE: Pythagoras
// EYEBROW: Use of English B2 · Practice Tests · FCE Test · Part 3 · Word formation
// SUB: Ten word families from the FCE word formation text “Pythagoras”: mathematician, respected, greatly, remarkable, extensive, discovery, addition, scientists, central, contribution. Five drills, ending with a new exam-style text.
// BOARD: Your word families
const META = { ls: "uoe-b2-t-pythwf" };
const P = [
  {"id": "maths", "phrase": "MATHEMATICS → mathematician, mathematical", "ru": "математик; математический"},
  {"id": "respect", "phrase": "RESPECT → respected, respectful, respectable", "ru": "уважаемый; уважительный"},
  {"id": "great", "phrase": "GREAT → greatly, greatness", "ru": "очень, сильно; величие"},
  {"id": "remark", "phrase": "REMARK → remarkable, remarkably", "ru": "замечательный"},
  {"id": "extend", "phrase": "EXTEND → extensive, extension", "ru": "обширный"},
  {"id": "discover", "phrase": "DISCOVER → discovery, discoverer", "ru": "открытие"},
  {"id": "add", "phrase": "ADD → addition, additional", "ru": "дополнение; дополнительный"},
  {"id": "science", "phrase": "SCIENCE → scientist, scientific", "ru": "учёный; научный"},
  {"id": "centre", "phrase": "CENTRE → central", "ru": "центральный"},
  {"id": "contribute", "phrase": "CONTRIBUTE → contribution, contributor", "ru": "вклад"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct form of the word.",
    items: [
      { id: "maths", t: "He was a brilliant {{*mathematician|mathematic|mathematical}}. ^MATHEMATICS^" },
      { id: "respect", t: "She is a highly {{*respected|respectful|respecting}} scientist. ^RESPECT^" },
      { id: "great", t: "He was {{*greatly|great|greatness}} influenced by his teacher. ^GREAT^" },
      { id: "remark", t: "She came up with some {{*remarkable|remarking|remarked}} ideas. ^REMARK^" },
      { id: "extend", t: "He made {{*extensive|extending|extended}} investigations into numbers. ^EXTEND^" },
      { id: "discover", t: "It was a great {{*discovery|discovering|discoverer}}. ^DISCOVER^" },
      { id: "add", t: "In {{*addition|adding|additional}}, he studied music. ^ADD^" },
      { id: "science", t: "He was one of the earliest {{*scientists|sciences|scientifics}} to say the Earth was round. ^SCIENCE^" },
      { id: "centre", t: "He believed the Earth moved around a {{*central|centre|centred}} fire. ^CENTRE^" },
      { id: "contribute", t: "His {{*contribution|contributor|contributing}} to science is huge. ^CONTRIBUTE^" }
    ] },
  { type: "mcq", title: "Which form?", short: "Which one", instr: "Tap the word that matches the description.",
    items: [
      { id: "maths", q: "Which word is a PERSON?", o: ["mathematician", "mathematical", "mathematics", "mathematically"] },
      { id: "respect", q: "Which word means “polite and showing respect”?", o: ["respectful", "respected", "respectable", "respective"] },
      { id: "great", q: "Which is the ADVERB?", o: ["greatly", "great", "greatness", "greater"] },
      { id: "remark", q: "Which is the ADVERB?", o: ["remarkably", "remarkable", "remarking", "remarked"] },
      { id: "extend", q: "Which is the ADJECTIVE?", o: ["extensive", "extension", "extent", "extendive"] },
      { id: "discover", q: "Which is the NOUN (thing)?", o: ["discovery", "discoverer", "discovering", "discovered"] },
      { id: "add", q: "Which is the ADJECTIVE?", o: ["additional", "addition", "adding", "addable"] },
      { id: "science", q: "Which is the ADJECTIVE?", o: ["scientific", "scientist", "science", "scientifical"] },
      { id: "centre", q: "Which is the ADJECTIVE?", o: ["central", "centre", "centred", "centric"] },
      { id: "contribute", q: "Which word is a PERSON?", o: ["contributor", "contribution", "contributing", "contributory"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals. Each family appears twice.",
    items: [
      { id: "maths", t: "Einstein was not only a physicist but also a [[mathematician]] ^MATHEMATICS^." },
      { id: "maths", t: "She has a [[mathematical]] ^MATHEMATICS^ mind." },
      { id: "respect", t: "He's [[respected]] ^RESPECT^ by all his colleagues." },
      { id: "respect", t: "Be [[respectful]] ^RESPECT^ to older people." },
      { id: "great", t: "Your help is [[greatly]] ^GREAT^ appreciated." },
      { id: "great", t: "Nobody doubted his [[greatness]] ^GREAT^." },
      { id: "remark", t: "It was a [[remarkable]] ^REMARK^ achievement." },
      { id: "remark", t: "He's [[remarkably]] ^REMARK^ calm." },
      { id: "extend", t: "The library has an [[extensive]] ^EXTEND^ collection." },
      { id: "extend", t: "We built an [[extension]] ^EXTEND^ to the house." },
      { id: "discover", t: "The [[discovery]] ^DISCOVER^ of fire changed everything." },
      { id: "discover", t: "Scientists made two new [[discoveries]] ^DISCOVER^." },
      { id: "add", t: "In [[addition]] ^ADD^, there's a free gift." },
      { id: "add", t: "There's an [[additional]] ^ADD^ charge for parking." },
      { id: "science", t: "Many [[scientists]] ^SCIENCE^ agree on this." },
      { id: "science", t: "There's no [[scientific]] ^SCIENCE^ proof." },
      { id: "centre", t: "Our flat is very [[central]] ^CENTRE^." },
      { id: "centre", t: "[[Central]] ^CENTRE^ heating keeps the house warm." },
      { id: "contribute", t: "Thank you for your [[contribution]] ^CONTRIBUTE^." },
      { id: "contribute", t: "She's a regular [[contributor]] ^CONTRIBUTE^ to the magazine." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      {"id": "maths", "t": "He's a famous mathematic.", "ok": false, "fix": "He's a famous mathematician."},
      {"id": "respect", "t": "She's a very respected doctor.", "ok": true},
      {"id": "great", "t": "I was great surprised.", "ok": false, "fix": "I was greatly surprised."},
      {"id": "remark", "t": "What a remarkable story!", "ok": true},
      {"id": "extend", "t": "The storm caused extensive damage.", "ok": true},
      {"id": "discover", "t": "It was an important discover.", "ok": false, "fix": "It was an important discovery."},
      {"id": "add", "t": "In additional, the hotel has a pool.", "ok": false, "fix": "In addition, the hotel has a pool."},
      {"id": "science", "t": "She's a famous scientific.", "ok": false, "fix": "She's a famous scientist."},
      {"id": "centre", "t": "We live in central London.", "ok": true},
      {"id": "contribute", "t": "He made a big contribute to the team.", "ok": false, "fix": "He made a big contribution to the team."}
    ] },
  { type: "gaps", title: "Exam text: Marie Curie", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the correct form of the word in capitals.",
    items: [ { t: "Marie Curie was a brilliant [[scientist#science]] ^SCIENCE^ born in Warsaw in 1867. She was also a gifted [[mathematician#maths]] ^MATHEMATICS^, and her work has been [[respected#respect]] ^RESPECT^ for over a century. As a young woman, she was [[greatly#great]] ^GREAT^ influenced by her father, a teacher. She did [[extensive#extend]] ^EXTEND^ research on radioactivity, which led to the [[discovery#discover]] ^DISCOVER^ of two new elements. In [[addition#add]] ^ADD^, she was the first woman to win a Nobel Prize. It was a [[remarkable#remark]] ^REMARK^ achievement. Today, there is a museum in [[central#centre]] ^CENTRE^ Warsaw that celebrates her [[contribution#contribute]] ^CONTRIBUTE^ to science." } ] }
];
