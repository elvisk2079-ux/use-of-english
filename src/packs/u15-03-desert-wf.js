// TITLE: Desert Animals
// EYEBROW: Use of English B2 · Unit 15 · Review · Section 1 · Word formation
// SUB: Ten word families from the word formation text “Desert Animals”: unbearable, survival, dependent, observation, researchers, requirement, solution, creatures, considerable, somehow. Five drills, ending with a new exam-style text.
// BOARD: Your word families
const META = { ls: "uoe-b2-u15-desertwf" };
const P = [
  {"id": "bear", "phrase": "BEAR → unbearable, bearable", "ru": "невыносимый"},
  {"id": "survive", "phrase": "SURVIVE → survival, survivor", "ru": "выживание; выживший"},
  {"id": "depend", "phrase": "DEPEND → dependent, independent, dependence", "ru": "зависимый"},
  {"id": "observe", "phrase": "OBSERVE → observation, observer", "ru": "наблюдение"},
  {"id": "research", "phrase": "RESEARCH → researcher", "ru": "исследователь"},
  {"id": "require", "phrase": "REQUIRE → requirement", "ru": "потребность, требование"},
  {"id": "solve", "phrase": "SOLVE → solution", "ru": "решение"},
  {"id": "create", "phrase": "CREATE → creature, creation, creative", "ru": "существо"},
  {"id": "consider", "phrase": "CONSIDER → considerable", "ru": "значительный"},
  {"id": "some", "phrase": "SOME → somehow, somewhere, someone", "ru": "как-то, каким-то образом"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct form of the word.",
    items: [
      { id: "bear", t: "The heat in August is {{*unbearable|unbearing|unborne}}. ^BEAR^" },
      { id: "survive", t: "Their {{*survival|survive|surviving}} depends on finding water. ^SURVIVE^" },
      { id: "depend", t: "Plants are {{*dependent|dependant|depending}} on sunlight. ^DEPEND^" },
      { id: "observe", t: "{{*Observation|Observance|Observing}} of the birds took months. ^OBSERVE^" },
      { id: "research", t: "{{*Researchers|Researches|Researchings}} have found new species. ^RESEARCH^" },
      { id: "require", t: "Beetles get their daily {{*requirement|require|requiring}} of water from fog. ^REQUIRE^" },
      { id: "solve", t: "They found a clever {{*solution|solving|solvement}}. ^SOLVE^" },
      { id: "create", t: "Desert {{*creatures|creations|creators}} survive without much water. ^CREATE^" },
      { id: "consider", t: "They eat {{*considerable|considerate|considering}} amounts of plants. ^CONSIDER^" },
      { id: "some", t: "Desert animals {{*somehow|somewhere|someone}} manage to find water. ^SOME^" }
    ] },
  { type: "mcq", title: "Which form?", short: "Which one", instr: "Tap the word that matches the description.",
    items: [
      { id: "bear", q: "Which word means “too bad to accept”?", o: ["unbearable", "bearable", "unbearing", "unborn"] },
      { id: "survive", q: "Which word is a PERSON?", o: ["survivor", "survival", "surviving", "survived"] },
      { id: "depend", q: "Which word means “not needing help”?", o: ["independent", "undependent", "dependent", "nondependent"] },
      { id: "observe", q: "Which word is a PERSON?", o: ["observer", "observation", "observant", "observatory"] },
      { id: "research", q: "Which word is a PERSON?", o: ["researcher", "research", "researching", "researched"] },
      { id: "require", q: "Which is the NOUN?", o: ["requirement", "requirance", "requiration", "requiry"] },
      { id: "solve", q: "Which is the NOUN?", o: ["solution", "solvation", "solvance", "solvement"] },
      { id: "create", q: "Which word means “a living animal”?", o: ["creature", "creation", "creator", "creativity"] },
      { id: "consider", q: "Which word means “large in amount”?", o: ["considerable", "considerate", "consideration", "considered"] },
      { id: "some", q: "Which word means “in some way”?", o: ["somehow", "somewhere", "sometime", "something"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals. Each family appears twice.",
    items: [
      { id: "bear", t: "The noise was [[unbearable]] ^BEAR^." },
      { id: "bear", t: "The pain is now [[bearable]] ^BEAR^." },
      { id: "survive", t: "Water is essential for [[survival]] ^SURVIVE^." },
      { id: "survive", t: "There was only one [[survivor]] ^SURVIVE^." },
      { id: "depend", t: "Children are [[dependent]] ^DEPEND^ on their parents." },
      { id: "depend", t: "She's very [[independent]] ^DEPEND^." },
      { id: "observe", t: "The patient is under [[observation]] ^OBSERVE^." },
      { id: "observe", t: "An [[observer]] ^OBSERVE^ watched the election." },
      { id: "research", t: "The [[researchers]] ^RESEARCH^ published their results." },
      { id: "research", t: "She's a medical [[researcher]] ^RESEARCH^." },
      { id: "require", t: "What are the entry [[requirements]] ^REQUIRE^?" },
      { id: "require", t: "Our daily [[requirement]] ^REQUIRE^ of water is two litres." },
      { id: "solve", t: "There's a [[solution]] ^SOLVE^ to every problem." },
      { id: "solve", t: "We need practical [[solutions]] ^SOLVE^." },
      { id: "create", t: "The panda is a rare [[creature]] ^CREATE^." },
      { id: "create", t: "Children are very [[creative]] ^CREATE^." },
      { id: "consider", t: "It costs a [[considerable]] ^CONSIDER^ amount." },
      { id: "consider", t: "He spent [[considerable]] ^CONSIDER^ time on it." },
      { id: "some", t: "He [[somehow]] ^SOME^ managed to escape." },
      { id: "some", t: "I've seen her [[somewhere]] ^SOME^ before." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      {"id": "bear", "t": "This heat is unbearable.", "ok": true},
      {"id": "survive", "t": "The survive of the animals is in danger.", "ok": false, "fix": "The survival of the animals is in danger."},
      {"id": "depend", "t": "He's dependent of his parents.", "ok": false, "fix": "He's dependent on his parents."},
      {"id": "observe", "t": "Careful observation is important.", "ok": true},
      {"id": "research", "t": "The researchs found nothing.", "ok": false, "fix": "The researchers found nothing."},
      {"id": "require", "t": "Meet the requirements first.", "ok": true},
      {"id": "solve", "t": "What's the solve?", "ok": false, "fix": "What's the solution?"},
      {"id": "create", "t": "Strange creatures live in the sea.", "ok": true},
      {"id": "consider", "t": "A considerate amount of money was lost.", "ok": false, "fix": "A considerable amount of money was lost."},
      {"id": "some", "t": "We'll find a way somehow.", "ok": true}
    ] },
  { type: "gaps", title: "Exam text: Arctic animals", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the correct form of the word in capitals.",
    items: [ { t: "For humans, the Arctic cold is [[unbearable#bear]] ^BEAR^, but many animals live there. Their [[survival#survive]] ^SURVIVE^ is [[dependent#depend]] ^DEPEND^ on keeping warm. Careful [[observation#observe]] ^OBSERVE^ of polar bears has taught us a lot. [[Researchers#research]] ^RESEARCH^ have found that a bear's daily [[requirement#require]] ^REQUIRE^ of energy is huge, so it eats fat seals. Arctic foxes have another [[solution#solve]] ^SOLVE^: thick fur. Small [[creatures#create]] ^CREATE^ like lemmings live under the snow, where it is [[considerable/considerably#consider]] ^CONSIDER^ warmer. However hard the winter is, these animals [[somehow#some]] ^SOME^ survive." } ] }
];
