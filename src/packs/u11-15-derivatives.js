// TITLE: Noticeable, Accessible, Tolerant
// EYEBROW: Use of English B2 · Unit 11 · Derivatives: from verbs to adjectives and nouns
// SUB: Adjectives and nouns from verbs: -able (believable, agreeable, considerable), -ate → -able (tolerable), -able adverbs (preferably), -ible (accessible, comprehensible, permissible), -ery (cookery, discovery), -ent / -ence (confident, confidence), -ant / -ance (ignorant, tolerance), irregular forms (apparent, pleasant, obedient), people in -ant (assistant, applicant). Five drills, ending with an exam-style text.
// BOARD: Your word patterns
const META = { ls: "uoe-b2-u11-deriv" };
const P = [
  {"id": "able", "phrase": "verb + -able: believable, enjoyable, curable, noticeable", "ru": "можно сделать (-able); e отпадает, кроме -ce / -ge"},
  {"id": "ablemean", "phrase": "agreeable (= pleasant), considerable (= large)", "ru": "особые значения"},
  {"id": "ate", "phrase": "-ate → -able: tolerable, irritable", "ru": "-ate заменяется на -able"},
  {"id": "ably", "phrase": "-able → -ably: preferably, remarkably", "ru": "наречие на -ably"},
  {"id": "ible", "phrase": "verb + -ible: accessible, convertible, digestible", "ru": "-ible: можно сделать"},
  {"id": "dsible", "phrase": "-d / -de → -sible; -mit → -missible: comprehensible, divisible, permissible", "ru": "d → s, t → ss"},
  {"id": "sibly", "phrase": "-ible → -ibly: sensibly, visibly", "ru": "наречие на -ibly"},
  {"id": "ery", "phrase": "verb + -ery: cookery, robbery, discovery, forgery", "ru": "-ery: занятие, результат"},
  {"id": "ent", "phrase": "-ent / -ence: confident – confidence, different – difference", "ru": "прилагательное -ent, сущ. -ence"},
  {"id": "ant", "phrase": "-ant / -ance: ignorant – ignorance, tolerant – tolerance", "ru": "прилагательное -ant, сущ. -ance"},
  {"id": "irregular", "phrase": "appear → apparent / appearance; please → pleasant / pleasure; obey → obedient / obedience", "ru": "неправильные формы"},
  {"id": "person", "phrase": "people in -ant: assistant, attendant, inhabitant, immigrant, applicant", "ru": "люди на -ant (apply → applicant)"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct form of the word.",
    items: [
      { id: "able", t: "The story was hardly {{*believable|believeable|belivable}}. ^BELIEVE^" },
      { id: "able", t: "There's been a {{*noticeable|noticable|notable}} change in his attitude. ^NOTICE^" },
      { id: "ablemean", t: "He spent a {{*considerable|considerate|considering}} amount of money on the car. ^CONSIDER^" },
      { id: "ate", t: "The food was {{*tolerable|toleratable|tolerible}}, but the service was awful. ^TOLERATE^" },
      { id: "ably", t: "He is {{*remarkably|remarkable|remarkly}} clever for his age. ^REMARK^" },
      { id: "ible", t: "The museum is {{*accessible|accessable|accessful}} by wheelchair. ^ACCESS^" },
      { id: "dsible", t: "His handwriting is barely {{*comprehensible|comprehendible|comprehensable}}. ^COMPREHEND^" },
      { id: "sibly", t: "Despite his age, he behaved very {{*sensibly|sensible|sensitively}}. ^SENSE^" },
      { id: "ery", t: "I bought a {{*cookery|cooking|cooker}} book. ^COOK^" },
      { id: "ent", t: "Many students lack {{*confidence|confident|confidance}} when speaking. ^CONFIDE^" },
      { id: "ant", t: "Their {{*ignorance|ignorant|ignorence}} of the rules caused problems. ^IGNORE^" },
      { id: "irregular", t: "My friend was in for an {{*unpleasant|unpleasing|unpleased}} surprise. ^PLEASE^" },
      { id: "person", t: "All visa {{*applicants|appliers|applicators}} must bring passports. ^APPLY^" }
    ] },
  { type: "mcq", title: "Which word exists?", short: "Real word", instr: "Tap the word that is spelt correctly.",
    items: [
      { id: "able", q: "Which word is spelt correctly?", o: ["changeable", "changable", "changible", "changeible"] },
      { id: "ablemean", q: "“agreeable” means…", o: ["pleasant", "in agreement", "agreed by law", "angry"] },
      { id: "ate", q: "Which word is spelt correctly?", o: ["irritable", "irritatable", "irritible", "irritateable"] },
      { id: "ably", q: "Which is an ADVERB?", o: ["preferably", "preferable", "preference", "preferring"] },
      { id: "ible", q: "Which word is spelt correctly?", o: ["irresistible", "irresistable", "unresistible", "irresistive"] },
      { id: "dsible", q: "Which word is spelt correctly?", o: ["permissible", "permitable", "permittible", "permissable"] },
      { id: "sibly", q: "Which is an ADVERB?", o: ["sensibly", "sensible", "sensibility", "sensing"] },
      { id: "ery", q: "Which word is spelt correctly?", o: ["forgery", "forgerry", "forgary", "forgedery"] },
      { id: "ent", q: "Which is the NOUN?", o: ["dependence", "dependent", "depending", "dependance"] },
      { id: "ant", q: "Which is the NOUN?", o: ["resistance", "resistant", "resistence", "resisting"] },
      { id: "irregular", q: "Which word is the ADJECTIVE from OBEY?", o: ["obedient", "obeyant", "obeyable", "obedience"] },
      { id: "person", q: "Which word means a person who lives in a place?", o: ["inhabitant", "inhabiter", "inhabitor", "habitant"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals.",
    items: [
      { id: "able", t: "The illness is [[incurable]] ^CURE^ at the moment." },
      { id: "able", t: "We had a really [[enjoyable]] ^ENJOY^ evening." },
      { id: "ablemean", t: "It was an [[agreeable]] ^AGREE^ afternoon in the garden." },
      { id: "ate", t: "This heat is [[unbearable]] ^BEAR^." },
      { id: "ably", t: "Call me tomorrow, [[preferably]] ^PREFER^ in the morning." },
      { id: "ible", t: "The cake was [[irresistible]] ^RESIST^." },
      { id: "dsible", t: "Ten is [[divisible]] ^DIVIDE^ by two." },
      { id: "sibly", t: "She was [[visibly]] ^VISIBLE^ upset." },
      { id: "ery", t: "He was charged with [[forgery]] ^FORGE^." },
      { id: "ery", t: "The [[discovery]] ^DISCOVER^ of penicillin saved millions." },
      { id: "ent", t: "There's no real [[difference]] ^DIFFER^ between them." },
      { id: "ant", t: "We need more [[tolerance]] ^TOLERATE^ in society." },
      { id: "irregular", t: "Some pupils are totally [[disobedient]] ^OBEY^." },
      { id: "irregular", t: "Your house is not [[insured]] ^INSURE^ against fire." },
      { id: "person", t: "She works as a shop [[assistant]] ^ASSIST^." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      {"id": "able", "t": "The weather here is very changable.", "ok": false, "fix": "The weather here is very changeable. (keep the e after g)"},
      {"id": "ablemean", "t": "They earned a considerable sum.", "ok": true},
      {"id": "ate", "t": "The pain was tolerable.", "ok": true},
      {"id": "ably", "t": "She sings remarkable well.", "ok": false, "fix": "She sings remarkably well."},
      {"id": "ible", "t": "The building isn't accessable.", "ok": false, "fix": "The building isn't accessible."},
      {"id": "dsible", "t": "It's not permissable to smoke here.", "ok": false, "fix": "It's not permissible to smoke here."},
      {"id": "sibly", "t": "He acted sensibly.", "ok": true},
      {"id": "ery", "t": "There was a robbery at the bank.", "ok": true},
      {"id": "ent", "t": "She is very independant.", "ok": false, "fix": "She is very independent."},
      {"id": "ant", "t": "His attendence was poor.", "ok": false, "fix": "His attendance was poor."},
      {"id": "irregular", "t": "It was a great pleasure to meet you.", "ok": true},
      {"id": "person", "t": "The flight attendant brought water.", "ok": true}
    ] },
  { type: "gaps", title: "Exam text: The chef's secret", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the correct form of the word in capitals.",
    items: [ { t: "Carlo was always [[hopeless#able]] ^HOPE^ at cooking until he bought a [[cookery#ery]] ^COOK^ book. The [[difference#ent]] ^DIFFER^ was amazing. He spent a [[considerable#ablemean]] ^CONSIDER^ amount of time practising, and the results were [[remarkable#able]] ^REMARK^. His first dishes were only [[tolerable#ate]] ^TOLERATE^, but soon they were [[irresistible#ible]] ^RESIST^. He worked [[sensibly#sibly]] ^SENSE^ and grew in [[confidence#ent]] ^CONFIDE^. He hired an [[assistant#person]] ^ASSIST^ and opened a small café. Customers say the food is [[pleasant#irregular]] ^PLEASE^ and the prices [[reasonable#able]] ^REASON^. His [[ignorance#ant]] ^IGNORE^ of cooking is now a funny memory. The café is easily [[accessible#ible]] ^ACCESS^ by bus, and booking is [[preferably#ably]] ^PREFER^ done online. Carlo's success has made him the best-known [[inhabitant#person]] ^INHABIT^ of the village." } ] }
];
