// TITLE: Air-Conditioners
// EYEBROW: Use of English B2 · Unit 8 · Examination Practice B (Section 2) · Word formation
// SUB: Ten word families from the word formation text “Air-Conditioners”: popularity, rapidly, inability, likelihood, personal, privacy, stabilise, presence, efficiency, variety. Five drills, ending with a new exam-style text.
// BOARD: Your word families
const META = { ls: "uoe-b2-u8-airconwf" };
const P = [
  { id: "popular", phrase: "POPULAR → popularity", ru: "популярность (unpopular)" },
  { id: "rapid", phrase: "RAPID → rapidly", ru: "быстро" },
  { id: "able", phrase: "ABLE → inability", ru: "неспособность (ability, unable)" },
  { id: "likely", phrase: "LIKELY → likelihood", ru: "вероятность (unlikely)" },
  { id: "person", phrase: "PERSON → personal", ru: "личный (personality, personally)" },
  { id: "private", phrase: "PRIVATE → privacy", ru: "уединение, частная жизнь" },
  { id: "stable", phrase: "STABLE → stabilise", ru: "стабилизировать (stability)" },
  { id: "present", phrase: "PRESENT → presence", ru: "присутствие (absence)" },
  { id: "efficient", phrase: "EFFICIENT → efficiency", ru: "эффективность (inefficient)" },
  { id: "various", phrase: "VARIOUS → variety", ru: "разнообразие (vary)" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Right form", instr: "Tap the correct form of the word.",
    items: [
      { id: "popular", t: "The {{*popularity|popular|popularly}} of smartphones has grown enormously." },
      { id: "rapid", t: "Prices have increased {{*rapidly|rapid|rapidity}}." },
      { id: "able", t: "His {{*inability|unability|disable}} to swim worried us." },
      { id: "likely", t: "There's a strong {{*likelihood|likely|likeness}} of rain later." },
      { id: "person", t: "This is my {{*personal|person|personality}} opinion." },
      { id: "private", t: "Celebrities complain about the lack of {{*privacy|private|privately}}." },
      { id: "stable", t: "The medicine will {{*stabilise|stable|stability}} her temperature." },
      { id: "present", t: "Your {{*presence|present|presently}} at the meeting is required." },
      { id: "efficient", t: "We need to improve the {{*efficiency|efficient|efficiently}} of our machines." },
      { id: "various", t: "The shop sells a great {{*variety|various|vary}} of shoes." },
      { id: "person", t: "Don't take it {{*personally|personal|personality}}." },
      { id: "likely", t: "It's {{*unlikely|unlikelihood|dislikely}} that he'll come." }
    ] },
  { type: "mcq", title: "Which form?", short: "Which form", instr: "Tap the word that matches the description.",
    items: [
      { id: "popular", q: "Which word is a NOUN?", o: ["popularity", "popular", "popularly", "popularise"] },
      { id: "rapid", q: "Which word is an ADVERB?", o: ["rapidly", "rapid", "rapidity", "rapids"] },
      { id: "able", q: "Which word means “not being able to do sth”?", o: ["inability", "unability", "disability", "ableness"] },
      { id: "likely", q: "Which word is a NOUN?", o: ["likelihood", "likely", "likeness", "liking"] },
      { id: "person", q: "Which word is an ADJECTIVE?", o: ["personal", "person", "personality", "personally"] },
      { id: "private", q: "Which word is a NOUN?", o: ["privacy", "private", "privately", "privateness"] },
      { id: "stable", q: "Which word is a VERB?", o: ["stabilise", "stable", "stability", "stablise"] },
      { id: "present", q: "Which word is a NOUN meaning “being there”?", o: ["presence", "present", "presently", "presentation"] },
      { id: "efficient", q: "Which word is a NOUN?", o: ["efficiency", "efficient", "efficiently", "efficience"] },
      { id: "various", q: "Which word is a NOUN?", o: ["variety", "various", "variously", "variousness"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals. Each family appears twice.",
    items: [
      { id: "popular", t: "The [[popularity]] ^POPULAR^ of air-conditioners has increased." },
      { id: "popular", t: "The new rules are very [[unpopular]] ^POPULAR^ with students." },
      { id: "rapid", t: "The number has grown [[rapidly]] ^RAPID^." },
      { id: "rapid", t: "We were surprised by the [[rapidity]] ^RAPID^ of the change." },
      { id: "able", t: "Given people's [[inability]] ^ABLE^ to function in the heat, they buy air-conditioners." },
      { id: "able", t: "She has an amazing [[ability]] ^ABLE^ to learn languages." },
      { id: "likely", t: "The [[likelihood]] ^LIKELY^ of more people buying them will increase." },
      { id: "likely", t: "It's [[unlikely]] ^LIKELY^ to snow tomorrow." },
      { id: "person", t: "They are for [[personal]] ^PERSON^ use." },
      { id: "person", t: "She has a very strong [[personality]] ^PERSON^." },
      { id: "private", t: "People enjoy them in the [[privacy]] ^PRIVATE^ of their own home." },
      { id: "private", t: "Can we talk [[privately]] ^PRIVATE^?" },
      { id: "stable", t: "Their aim is to [[stabilise/stabilize]] ^STABLE^ the temperature." },
      { id: "stable", t: "The country needs political [[stability]] ^STABLE^." },
      { id: "present", t: "This is done by the [[presence]] ^PRESENT^ of a fan." },
      { id: "present", t: "Her [[absence]] ^ABSENT^ from school was noticed." },
      { id: "efficient", t: "The [[efficiency]] ^EFFICIENT^ of an air-conditioner depends on its fan." },
      { id: "efficient", t: "The old system was slow and [[inefficient]] ^EFFICIENT^." },
      { id: "various", t: "There is a great [[variety]] ^VARIOUS^ of air-conditioners on the market." },
      { id: "various", t: "Prices [[vary]] ^VARIOUS^ from shop to shop." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      { id: "popular", t: "The popularity of the band is huge.", ok: true },
      { id: "able", t: "His unability to listen annoys me.", ok: false, fix: "His inability to listen annoys me." },
      { id: "likely", t: "There's a high likeliness of rain.", ok: false, fix: "There's a high likelihood of rain." },
      { id: "private", t: "I need some privacy.", ok: true },
      { id: "stable", t: "The doctors stabilised his condition.", ok: true },
      { id: "present", t: "Your present is required at the meeting.", ok: false, fix: "Your presence is required at the meeting." },
      { id: "efficient", t: "The efficiency of the engine is good.", ok: true },
      { id: "various", t: "There's a big various of fruit.", ok: false, fix: "There's a big variety of fruit." },
      { id: "rapid", t: "The town grew rapid.", ok: false, fix: "The town grew rapidly." },
      { id: "person", t: "This is a personal matter.", ok: true }
    ] },
  { type: "gaps", title: "Exam text: Smartphones", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the text and write the correct form of the word in capitals.",
    items: [
      { t: "The first smartphone appeared in the 1990s. Since then, the [[popularity#popular]] ^POPULAR^ of smartphones has grown [[rapidly#rapid]] ^RAPID^. Many people now feel a real [[inability#able]] ^ABLE^ to live without one. There is a strong [[likelihood#likely]] ^LIKELY^ that this will only get worse. We use phones for both work and [[personal#person]] ^PERSON^ things, and we even take them into the [[privacy#private]] ^PRIVATE^ of our bedrooms. Some apps are designed to [[stabilise/stabilize#stable]] ^STABLE^ our mood with music or meditation. Teachers say the constant [[presence#present]] ^PRESENT^ of phones in class lowers the [[efficiency#efficient]] ^EFFICIENT^ of learning. Still, with such a huge [[variety#various]] ^VARIOUS^ of useful apps, phones are here to stay." }
    ] }
];
