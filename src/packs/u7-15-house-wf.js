// TITLE: My Own House
// EYEBROW: Use of English B2 · Unit 7 · Examination Practice B (Section 2) · Word formation
// SUB: Ten word families from the word formation text about buying a house: financial, delightful, frighten, patience, lengths, importance, freshen, quietness, unusual, distance. Five drills, ending with a new exam-style text.
// BOARD: Your word families
const META = { ls: "uoe-b2-u7-housewf" };
const P = [
  { id: "finance", phrase: "FINANCE → financial", ru: "финансовый (financially)" },
  { id: "delight", phrase: "DELIGHT → delightful", ru: "восхитительный (delighted – в восторге)" },
  { id: "fright", phrase: "FRIGHT → frighten", ru: "пугать (frightened, frightening)" },
  { id: "patient", phrase: "PATIENT → patience", ru: "терпение (impatience)" },
  { id: "long", phrase: "LONG → length(s); go to any lengths", ru: "длина; пойти на всё" },
  { id: "important", phrase: "IMPORTANT → importance", ru: "важность" },
  { id: "fresh", phrase: "FRESH → freshen (up)", ru: "освежить (freshness)" },
  { id: "quiet", phrase: "QUIET → quietness", ru: "тишина (quietly)" },
  { id: "usual", phrase: "USUAL → unusual", ru: "необычный (unusually)" },
  { id: "distant", phrase: "DISTANT → distance", ru: "расстояние" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Right form", instr: "Tap the correct form of the word.",
    items: [
      { id: "finance", t: "We received some {{*financial|finance|financially}} help from the bank." },
      { id: "delight", t: "It was a {{*delightful|delighted|delight}} evening." },
      { id: "fright", t: "Don't {{*frighten|fright|frightful}} me like that!" },
      { id: "patient", t: "This job will test your {{*patience|patient|patiently}}." },
      { id: "long", t: "She was ready to go to any {{*lengths|longs|lengthen}} to win." },
      { id: "important", t: "We placed great {{*importance|important|importantly}} on the location." },
      { id: "fresh", t: "We need to {{*freshen|fresh|freshness}} up the walls." },
      { id: "quiet", t: "I love the {{*quietness|quiet|quietly}} of the countryside." },
      { id: "usual", t: "It's {{*unusual|usual|usually}} to see snow in May." },
      { id: "distant", t: "What's the {{*distance|distant|distantly}} from here to the station?" },
      { id: "finance", t: "The company is in {{*financial|finance|financed}} trouble." },
      { id: "fright", t: "The film was really {{*frightening|frighten|fright}}." }
    ] },
  { type: "mcq", title: "Which form?", short: "Which form", instr: "Tap the word that matches the description.",
    items: [
      { id: "finance", q: "Which word is an ADJECTIVE?", o: ["financial", "finance", "financially", "financier"] },
      { id: "delight", q: "Which word means “very pleasant”?", o: ["delightful", "delighted", "delight", "delightfully"] },
      { id: "fright", q: "Which word is a VERB?", o: ["frighten", "fright", "frightened", "frightening"] },
      { id: "patient", q: "Which word is a NOUN?", o: ["patience", "patient", "patiently", "impatient"] },
      { id: "long", q: "Which word is a NOUN?", o: ["length", "long", "lengthen", "longly"] },
      { id: "important", q: "Which word is a NOUN?", o: ["importance", "important", "importantly", "importancy"] },
      { id: "fresh", q: "Which word is a VERB?", o: ["freshen", "fresh", "freshness", "freshly"] },
      { id: "quiet", q: "Which word is a NOUN?", o: ["quietness", "quietly", "quieten", "quietful"] },
      { id: "usual", q: "Which word means “not common”?", o: ["unusual", "usually", "usual", "misusual"] },
      { id: "distant", q: "Which word is a NOUN?", o: ["distance", "distant", "distantly", "distancy"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals. Each family appears twice.",
    items: [
      { id: "finance", t: "Last year I received some [[financial]] ^FINANCE^ help." },
      { id: "finance", t: "He is [[financially]] ^FINANCE^ independent." },
      { id: "delight", t: "I found myself in the [[delightful]] ^DELIGHT^ position of buying my own house." },
      { id: "delight", t: "We were [[delighted]] ^DELIGHT^ with the result." },
      { id: "fright", t: "My friends tried to [[frighten]] ^FRIGHT^ me with terrible stories." },
      { id: "fright", t: "The children were [[frightened]] ^FRIGHT^ of the dark." },
      { id: "patient", t: "The search tested my [[patience]] ^PATIENT^." },
      { id: "patient", t: "Don't be so [[impatient]] ^PATIENT^!" },
      { id: "long", t: "I was determined to go to any [[lengths]] ^LONG^." },
      { id: "long", t: "We had to [[lengthen]] ^LONG^ the curtains." },
      { id: "important", t: "I placed great [[importance]] ^IMPORTANT^ on the location." },
      { id: "important", t: "More [[importantly]] ^IMPORTANT^, it was cheap." },
      { id: "fresh", t: "I needed to [[freshen]] ^FRESH^ the walls up a bit." },
      { id: "fresh", t: "I love the [[freshness]] ^FRESH^ of the morning air." },
      { id: "quiet", t: "I loved the [[quietness]] ^QUIET^ of the area." },
      { id: "quiet", t: "She closed the door [[quietly]] ^QUIET^." },
      { id: "usual", t: "That was [[unusual]] ^USUAL^ so close to the city." },
      { id: "usual", t: "It was [[unusually]] ^USUAL^ warm for March." },
      { id: "distant", t: "It's only a short [[distance]] ^DISTANT^ from the centre." },
      { id: "distant", t: "We heard a [[distant]] ^DISTANCE^ bell." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form of the word correct?",
    items: [
      { id: "finance", t: "We had finance problems.", ok: false, fix: "We had financial problems." },
      { id: "delight", t: "What a delightful garden!", ok: true },
      { id: "fright", t: "The dog frightened the children.", ok: true },
      { id: "patient", t: "You need a lot of patient for this job.", ok: false, fix: "You need a lot of patience for this job." },
      { id: "long", t: "He went to great lengths to help us.", ok: true },
      { id: "important", t: "I understand the important of this.", ok: false, fix: "I understand the importance of this." },
      { id: "fresh", t: "Let me fresh up before dinner.", ok: false, fix: "Let me freshen up before dinner." },
      { id: "quiet", t: "I love the quietness here.", ok: true },
      { id: "usual", t: "It's unusual for him to be late.", ok: true },
      { id: "distant", t: "The distant to the shop is 2 km.", ok: false, fix: "The distance to the shop is 2 km." }
    ] },
  { type: "gaps", title: "Exam text: My first flat", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the text and write the correct form of the word in capitals.",
    items: [
      { t: "When I got my first job, I was finally [[financially#finance]] ^FINANCE^ independent and could rent a flat. My parents tried to [[frighten#fright]] ^FRIGHT^ me with stories about noisy neighbours, but I didn't listen. It took a lot of [[patience#patient]] ^PATIENT^ to find the right place. I was ready to go to great [[lengths#long]] ^LONG^ – I saw twenty flats in one week! I placed great [[importance#important]] ^IMPORTANT^ on light and space. At last I found a [[delightful#delight]] ^DELIGHT^ little flat. I only had to [[freshen#fresh]] ^FRESH^ it up with some paint. The [[quietness#quiet]] ^QUIET^ of the street was [[unusual#usual]] ^USUAL^ for the city, and the [[distance#distant]] ^DISTANT^ to my office was only ten minutes on foot." }
    ] }
];
