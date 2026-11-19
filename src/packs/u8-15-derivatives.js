// TITLE: Generalise, Visibility, Curiosity
// EYEBROW: Use of English B2 · Unit 8 · Derivatives: -ise, -ability, -ibility, -ity
// SUB: Verbs in -ise and nouns in -ability, -ibility and -ity: modernise, stabilise, possibility, responsibility, generosity, security, majority, humanity, simplicity, safety, variety… Nine patterns, five drills, ending with an exam-style text.
// BOARD: Your word patterns
const META = { ls: "uoe-b2-u8-deriv" };
const P = [
  { id: "ise", phrase: "adj → -ise: generalise, modernise, legalise, sterilise", ru: "familiar, fertile, mobile, neutral, special" },
  { id: "stabilise", phrase: "stable → stabilise (not stablise)", ru: "исключение в написании" },
  { id: "ability", phrase: "-able → -ability: capability, availability, suitability", ru: "способность, наличие, пригодность" },
  { id: "ibility", phrase: "-ible → -ibility: possibility, responsibility, visibility, flexibility", ru: "возможность, ответственность, видимость" },
  { id: "inability", phrase: "unable → inability, unstable → instability", ru: "in-, а не un-" },
  { id: "ity", phrase: "-ous / -e / -al / -ive → -ity: generosity, security, originality, creativity", ru: "щедрость, безопасность, оригинальность" },
  { id: "ity2", phrase: "-or / -ar / -an / -ic / -d → -ity: majority, similarity, humanity, humidity", ru: "большинство, сходство, человечество" },
  { id: "irregular", phrase: "ambiguity, anonymity, ferocity, simplicity", ru: "двусмысленность, анонимность, простота" },
  { id: "safety", phrase: "safe → safety, various → variety", ru: "безопасность, разнообразие" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Right form", instr: "Tap the correct form of the word.",
    items: [
      { id: "ise", t: "Doctors must {{*sterilise|sterile|sterility}} surgical equipment before using it." },
      { id: "ise", t: "You shouldn't {{*generalise|general|generality}} about people from other countries." },
      { id: "ise", t: "You have to {{*fertilise|fertile|fertility}} plants if you want them to grow well." },
      { id: "stabilise", t: "The government is trying to {{*stabilise|stablise|stable}} prices." },
      { id: "ability", t: "Check the {{*availability|available|availableness}} of tickets online." },
      { id: "ability", t: "Nobody doubts her {{*capability|capable|capableness}} as a leader." },
      { id: "ibility", t: "It's your {{*responsibility|responsible|responsibleness}} to switch off the lights." },
      { id: "ibility", t: "{{*Visibility|Visible|Visibleness}} was down to a metre because of the fog." },
      { id: "ibility", t: "Is there any {{*possibility|possible|possibleness}} of rain?" },
      { id: "inability", t: "His {{*inability|unability|disability}} to concentrate is a problem." },
      { id: "inability", t: "The country is going through a period of political {{*instability|unstability|unstable}}." },
      { id: "ity", t: "Thank you for your {{*generosity|generousness|generous}}." },
      { id: "ity", t: "Airport {{*security|secureness|secure}} is very strict." },
      { id: "ity", t: "The teacher praised the {{*originality|originalness|original}} of my essay." },
      { id: "ity", t: "Art helps develop children's {{*creativity|creativeness|creative}}." },
      { id: "ity2", t: "Violent hooligans are a {{*minority|minorness|minor}} among football fans." },
      { id: "ity2", t: "There's a strong {{*similarity|similarness|similar}} between the two sisters." },
      { id: "ity2", t: "The {{*humidity|humidness|humid}} in the jungle is very high." },
      { id: "irregular", t: "I love the {{*simplicity|simpleness|simplity}} of this design." },
      { id: "irregular", t: "The writer wanted to keep his {{*anonymity|anonymousness|anonymity of}}." },
      { id: "safety", t: "For your own {{*safety|safeness|safity}}, please remain seated." },
      { id: "safety", t: "Supermarkets offer a {{*variety|variousness|variety of}} of products." }
    ],
    note: "stable → stabilise; unable → INability; unstable → INstability; safe → safety; various → variety; simple → simplicity." },
  { type: "mcq", title: "Odd one out", short: "Odd one out", instr: "One word in each group does not exist. Tap it.",
    items: [
      { id: "ise", q: "modernise · legalise · ?", o: ["happise", "neutralise", "mobilise"] },
      { id: "ability", q: "availability · suitability · ?", o: ["comfortability", "capability", "stability"] },
      { id: "ibility", q: "possibility · visibility · ?", o: ["respectibility", "flexibility", "responsibility"] },
      { id: "inability", q: "inability · instability · ?", o: ["unability", "disability", "inaccuracy"] },
      { id: "ity", q: "generosity · security · ?", o: ["kindity", "creativity", "originality"] },
      { id: "ity2", q: "majority · humanity · ?", o: ["bigity", "similarity", "authenticity"] },
      { id: "irregular", q: "simplicity · ferocity · ?", o: ["simpleness", "ambiguity", "anonymity"] },
      { id: "safety", q: "safety · variety · ?", o: ["safity", "anxiety", "society"] },
      { id: "stabilise", q: "stabilise · fertilise · ?", o: ["stablise", "sterilise", "specialise"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals.",
    items: [
      { id: "ise", t: "Doctors must [[sterilise/sterilize]] ^STERILE^ surgical equipment." },
      { id: "ibility", t: "It is your [[responsibility]] ^RESPONSIBLE^ to switch off the lights." },
      { id: "ibility", t: "[[Visibility]] ^VISIBLE^ was down to a metre due to the fog." },
      { id: "safety", t: "Supermarkets offer a [[variety]] ^VARIOUS^ of products." },
      { id: "safety", t: "For their own [[safety]] ^SAFE^, passengers should remain seated." },
      { id: "ity", t: "He has a lively [[personality]] ^PERSONAL^." },
      { id: "ity", t: "The manager is worried about the decrease in [[productivity]] ^PRODUCTIVE^." },
      { id: "ity", t: "“[[Curiosity]] ^CURIOUS^ killed the cat.”" },
      { id: "ity", t: "Don't worry, it's just a [[formality]] ^FORMAL^." },
      { id: "ity2", t: "Hooligans are a [[minority]] ^MINOR^ among football fans." },
      { id: "ity2", t: "There is a big [[dissimilarity]] ^SIMILAR^ between the two engines." },
      { id: "ise", t: "You have to [[fertilise/fertilize]] ^FERTILE^ plants if you want them to grow." },
      { id: "stabilise", t: "The medicine helped to [[stabilise/stabilize]] ^STABLE^ his condition." },
      { id: "inability", t: "Her [[inability]] ^ABLE^ to say no causes her problems." },
      { id: "ability", t: "We'll check the [[availability]] ^AVAILABLE^ of rooms." },
      { id: "ity2", t: "The [[majority]] ^MAJOR^ of students passed." },
      { id: "irregular", t: "The beauty of the plan is its [[simplicity]] ^SIMPLE^." },
      { id: "ity", t: "Thank you for your [[generosity]] ^GENEROUS^." },
      { id: "ise", t: "The old factory was [[modernised/modernized]] ^MODERN^ last year." },
      { id: "ity2", t: "The [[humidity]] ^HUMID^ makes the heat hard to bear." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      { id: "stabilise", t: "They tried to stablise the economy.", ok: false, fix: "They tried to stabilise the economy." },
      { id: "inability", t: "His unability to swim surprised me.", ok: false, fix: "His inability to swim surprised me." },
      { id: "safety", t: "Safety comes first.", ok: true },
      { id: "safety", t: "There's a big variousness of shops.", ok: false, fix: "There's a big variety of shops." },
      { id: "ity", t: "Security at the airport is strict.", ok: true },
      { id: "ibility", t: "It's my responsability.", ok: false, fix: "It's my responsibility." },
      { id: "irregular", t: "I love the simplicity of her style.", ok: true },
      { id: "ity2", t: "The majority of people agree.", ok: true },
      { id: "ise", t: "We need to modernise the school.", ok: true },
      { id: "ability", t: "The capability of the machine is amazing.", ok: true }
    ] },
  { type: "gaps", title: "Exam text: Online shopping", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the text and write the correct form of the word in capitals.",
    items: [
      { t: "The [[popularity#ity]] ^POPULAR^ of online shopping has grown fast. The [[majority#ity2]] ^MAJOR^ of people now buy at least something online. The main reason is the [[simplicity#irregular]] ^SIMPLE^ of the process and the huge [[variety#safety]] ^VARIOUS^ of products. You can check the [[availability#ability]] ^AVAILABLE^ of an item in seconds. However, there are risks to your [[safety#safety]] ^SAFE^ and [[security#ity]] ^SECURE^ online, so it is your [[responsibility#ibility]] ^RESPONSIBLE^ to protect your passwords. Shops are trying to [[modernise/modernize#ise]] ^MODERN^ their websites, and there is every [[possibility#ibility]] ^POSSIBLE^ that one day we will do all our shopping online." }
    ] }
];
