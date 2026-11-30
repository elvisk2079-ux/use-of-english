// TITLE: Sharks or Dolphins?
// EYEBROW: Use of English B2 · Unit 10 · Review · Section 1 · Word formation
// SUB: Eleven word families from the word formation text about swimmers: go to great lengths, possibility, in training, familiarise, strengthen, efficiency, unpleasant, majority, distance, likelihood, faster. Five drills, ending with a new exam-style text.
// BOARD: Your word families
const META = { ls: "uoe-b2-u10-swimwf" };
const P = [
  { id: "long", phrase: "LONG → length, go to great lengths", ru: "длина; пойти на всё" },
  { id: "possible", phrase: "POSSIBLE → possibility, impossible", ru: "возможность" },
  { id: "train", phrase: "TRAIN → training, trainer, trainee", ru: "тренировка; в подготовке к" },
  { id: "familiar", phrase: "FAMILIAR → familiarise (oneself with)", ru: "ознакомиться с" },
  { id: "strong", phrase: "STRONG → strengthen, strength", ru: "укрепить; сила" },
  { id: "efficient", phrase: "EFFICIENT → efficiency", ru: "эффективность" },
  { id: "pleasant", phrase: "PLEASANT → unpleasant", ru: "неприятный" },
  { id: "major", phrase: "MAJOR → majority", ru: "большинство" },
  { id: "distant", phrase: "DISTANT → distance", ru: "расстояние" },
  { id: "likely", phrase: "LIKELY → likelihood, unlikely", ru: "вероятность" },
  { id: "fast", phrase: "FAST → faster, the fastest", ru: "быстрее, быстрее всех" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Right form", instr: "Tap the correct form of the word.",
    items: [
      { id: "long", t: "Fans went to great {{*lengths|longs|longness}} to get tickets." },
      { id: "possible", t: "Is there any {{*possibility|possible|possibly}} of a refund?" },
      { id: "train", t: "The team is in {{*training|train|trainer}} for the World Cup." },
      { id: "familiar", t: "Take some time to {{*familiarise|familiar|familiarity}} yourself with the rules." },
      { id: "strong", t: "These exercises will {{*strengthen|strong|strength}} your back." },
      { id: "efficient", t: "The new engine improves fuel {{*efficiency|efficient|efficiently}}." },
      { id: "pleasant", t: "Cold showers can be an {{*unpleasant|unpleasantly|pleasant}} experience." },
      { id: "major", t: "The {{*majority|major|majorly}} of students voted yes." },
      { id: "distant", t: "What's the {{*distance|distant|distantly}} from here to the beach?" },
      { id: "likely", t: "There's little {{*likelihood|likely|likeliness}} of snow this week." },
      { id: "fast", t: "Who can run {{*faster|more fast|fastly}}, you or your brother?" }
    ] },
  { type: "mcq", title: "Which form?", short: "Which form", instr: "Tap the word that matches the description.",
    items: [
      { id: "long", q: "Which word is a NOUN from LONG?", o: ["length", "longness", "lengthy", "longly"] },
      { id: "possible", q: "Which word is a NOUN?", o: ["possibility", "possible", "possibly", "impossible"] },
      { id: "train", q: "“The team is in ___ for the Olympics.”", o: ["training", "trainer", "train", "trained"] },
      { id: "familiar", q: "Which word is a VERB?", o: ["familiarise", "familiar", "familiarity", "familiarly"] },
      { id: "strong", q: "Which word is a VERB?", o: ["strengthen", "strength", "strong", "strongly"] },
      { id: "efficient", q: "Which word is a NOUN?", o: ["efficiency", "efficient", "efficiently", "inefficient"] },
      { id: "pleasant", q: "Which word is the OPPOSITE of “pleasant”?", o: ["unpleasant", "displeasant", "inpleasant", "nonpleasant"] },
      { id: "major", q: "Which word means “most people”?", o: ["majority", "major", "majorly", "minority"] },
      { id: "distant", q: "Which word is a NOUN?", o: ["distance", "distant", "distantly", "distancing"] },
      { id: "likely", q: "Which word is a NOUN?", o: ["likelihood", "likely", "unlikely", "likeness"] },
      { id: "fast", q: "Which is the COMPARATIVE of “fast”?", o: ["faster", "more fast", "fastly", "fastest"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals.",
    items: [
      { id: "long", t: "The [[length]] ^LONG^ of the pool is 50 metres." },
      { id: "possible", t: "There's a [[possibility]] ^POSSIBLE^ that we'll move." },
      { id: "train", t: "She's in [[training]] ^TRAIN^ for a marathon." },
      { id: "familiar", t: "I need to [[familiarise/familiarize]] ^FAMILIAR^ myself with the new software." },
      { id: "strong", t: "Swimming helps to [[strengthen]] ^STRONG^ your muscles." },
      { id: "efficient", t: "The [[efficiency]] ^EFFICIENT^ of the team has improved." },
      { id: "pleasant", t: "It was an [[unpleasant]] ^PLEASANT^ surprise." },
      { id: "major", t: "The [[majority]] ^MAJOR^ of people prefer summer." },
      { id: "distant", t: "We walked a long [[distance]] ^DISTANT^." },
      { id: "likely", t: "The [[likelihood]] ^LIKELY^ of winning is small." },
      { id: "fast", t: "This is the [[fastest]] ^FAST^ car in the world." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      { id: "long", t: "He went to great longs to help us.", ok: false, fix: "He went to great lengths to help us." },
      { id: "possible", t: "There's a possibility of rain.", ok: true },
      { id: "train", t: "The boxer is in train for the fight.", ok: false, fix: "The boxer is in training for the fight." },
      { id: "familiar", t: "Familiarise yourself with the map.", ok: true },
      { id: "strong", t: "Yoga strongs your body.", ok: false, fix: "Yoga strengthens your body." },
      { id: "efficient", t: "We need more efficiency.", ok: true },
      { id: "pleasant", t: "The smell was really displeasant.", ok: false, fix: "The smell was really unpleasant." },
      { id: "major", t: "The majority of fans were happy.", ok: true },
      { id: "distant", t: "The distant between the towns is 20 km.", ok: false, fix: "The distance between the towns is 20 km." },
      { id: "likely", t: "The likelihood of success is high.", ok: true },
      { id: "fast", t: "She swims more fast than me.", ok: false, fix: "She swims faster than me." }
    ] },
  { type: "gaps", title: "Exam text: Learning from birds", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the text and write the correct form of the word in capitals.",
    items: [
      { t: "Professional cyclists will go to great [[lengths#long]] ^LONG^ to win races. If there is any [[possibility#possible]] ^POSSIBLE^ of a better result, they will try it. One team, now in [[training#train]] ^TRAIN^ for the Tour de France, has studied how birds fly. Their coach has [[familiarised/familiarized#familiar]] ^FAMILIAR^ himself with the shape of falcons in order to [[strengthen#strong]] ^STRONG^ the riders' position on the bike and improve their [[efficiency#efficient]] ^EFFICIENT^. Riding in this new low position can be [[unpleasant#pleasant]] ^PLEASANT^ at first. However, the [[majority#major]] ^MAJOR^ of riders get used to it quickly. They can cover a greater [[distance#distant]] ^DISTANT^ with less effort, which increases the [[likelihood#likely]] ^LIKELY^ of winning. Only time will tell if the “falcons” really ride [[faster#fast]] ^FAST^." }
    ] }
];
