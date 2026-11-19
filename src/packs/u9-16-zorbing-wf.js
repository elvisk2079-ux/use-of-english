// TITLE: Zorbing
// EYEBROW: Use of English B2 · Unit 9 · Examination Practice B (Section 2) · Word formation
// SUB: Ten word families from the word formation text about zorbing: latest, standing, consists, participants, guaranteed, risky, impossible, popularity, inventors, partnership. Five drills, ending with a new exam-style text.
// BOARD: Your word families
const META = { ls: "uoe-b2-u9-zorbwf" };
const P = [
  { id: "late", phrase: "LATE → latest, lately", ru: "последний, новейший; в последнее время" },
  { id: "stand", phrase: "STAND → standing", ru: "стояние; стоя" },
  { id: "consist", phrase: "CONSIST → consists of", ru: "состоит из" },
  { id: "participate", phrase: "PARTICIPATE → participant, participation", ru: "участник, участие" },
  { id: "guarantee", phrase: "GUARANTEE → guaranteed", ru: "гарантированный" },
  { id: "risk", phrase: "RISK → risky", ru: "рискованный" },
  { id: "possible", phrase: "POSSIBLE → impossible, possibility", ru: "невозможный, возможность" },
  { id: "popular", phrase: "POPULAR → popularity", ru: "популярность" },
  { id: "invent", phrase: "INVENT → inventor, invention", ru: "изобретатель, изобретение" },
  { id: "partner", phrase: "PARTNER → partnership", ru: "партнёрство" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Right form", instr: "Tap the correct form of the word.",
    items: [
      { id: "late", t: "Have you seen their {{*latest|lately|lateness}} video?" },
      { id: "stand", t: "The concert was so good that people were {{*standing|stand|stood}} on their chairs." },
      { id: "consist", t: "The team {{*consists|consist|consisting}} of five players." },
      { id: "participate", t: "All {{*participants|participations|participates}} get a T-shirt." },
      { id: "guarantee", t: "Success is not {{*guaranteed|guarantee|guaranteeing}}." },
      { id: "risk", t: "Climbing without a rope is very {{*risky|risk|riskful}}." },
      { id: "possible", t: "It's {{*impossible|unpossible|inpossible}} to finish this today." },
      { id: "popular", t: "The {{*popularity|popular|popularly}} of e-scooters is growing." },
      { id: "invent", t: "The {{*inventors|inventions|inventives}} of the game were two students." },
      { id: "partner", t: "The two companies have formed a {{*partnership|partner|partnering}}." }
    ] },
  { type: "mcq", title: "Which form?", short: "Which form", instr: "Tap the word that matches the description.",
    items: [
      { id: "late", q: "Which word means “the newest”?", o: ["latest", "lately", "later", "lateness"] },
      { id: "stand", q: "Which word is the -ing form?", o: ["standing", "stand", "stood", "standard"] },
      { id: "consist", q: "Which form goes with “The book ___ of ten chapters”?", o: ["consists", "consist", "consisting", "consistent"] },
      { id: "participate", q: "Which word is a PERSON?", o: ["participant", "participation", "participate", "participating"] },
      { id: "guarantee", q: "Which word fits “You are ___ a good time”?", o: ["guaranteed", "guarantee", "guaranteeing", "guarantor"] },
      { id: "risk", q: "Which word is an ADJECTIVE?", o: ["risky", "risk", "riskily", "riskiness"] },
      { id: "possible", q: "Which word is the OPPOSITE of “possible”?", o: ["impossible", "unpossible", "dispossible", "inpossible"] },
      { id: "popular", q: "Which word is a NOUN?", o: ["popularity", "popular", "popularly", "unpopular"] },
      { id: "invent", q: "Which word is a PERSON?", o: ["inventor", "invention", "inventive", "invent"] },
      { id: "partner", q: "Which word means “working together as partners”?", o: ["partnership", "partnering", "partnerly", "partnerhood"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals. Each family appears twice.",
    items: [
      { id: "late", t: "This is the singer's [[latest]] ^LATE^ album." },
      { id: "late", t: "Have you seen Tom [[lately]] ^LATE^?" },
      { id: "stand", t: "I hate [[standing]] ^STAND^ in long queues." },
      { id: "stand", t: "The audience gave her a [[standing]] ^STAND^ ovation." },
      { id: "consist", t: "The course [[consists]] ^CONSIST^ of ten lessons." },
      { id: "consist", t: "The dish [[consists]] ^CONSIST^ of rice and fish." },
      { id: "participate", t: "There were 50 [[participants]] ^PARTICIPATE^ in the race." },
      { id: "participate", t: "Your [[participation]] ^PARTICIPATE^ is important." },
      { id: "guarantee", t: "You are [[guaranteed]] ^GUARANTEE^ a great view." },
      { id: "guarantee", t: "The TV has a two-year [[guarantee]] ^GUARANTEE^." },
      { id: "risk", t: "It's a [[risky]] ^RISK^ plan." },
      { id: "risk", t: "Don't take any [[risks]] ^RISK^." },
      { id: "possible", t: "It's [[impossible]] ^POSSIBLE^ to get hurt." },
      { id: "possible", t: "There's a [[possibility]] ^POSSIBLE^ of rain." },
      { id: "popular", t: "The game quickly gained in [[popularity]] ^POPULAR^." },
      { id: "popular", t: "The new teacher is [[unpopular]] ^POPULAR^ with the class." },
      { id: "invent", t: "The [[inventors]] ^INVENT^ became millionaires." },
      { id: "invent", t: "The phone is a great [[invention]] ^INVENT^." },
      { id: "partner", t: "They ended their business [[partnership]] ^PARTNER^." },
      { id: "partner", t: "Find a [[partner]] ^PARTNER^ and work together." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      { id: "late", t: "Here's the lately news.", ok: false, fix: "Here's the latest news." },
      { id: "stand", t: "We were standing in the rain.", ok: true },
      { id: "consist", t: "The group consist of four people.", ok: false, fix: "The group consists of four people." },
      { id: "participate", t: "Each participant gets a medal.", ok: true },
      { id: "guarantee", t: "Fun is guaranteed!", ok: true },
      { id: "risk", t: "It's a very riskful sport.", ok: false, fix: "It's a very risky sport." },
      { id: "possible", t: "It's unpossible!", ok: false, fix: "It's impossible!" },
      { id: "popular", t: "Its popularity is growing.", ok: true },
      { id: "invent", t: "The inventions of the toy were brothers.", ok: false, fix: "The inventors of the toy were brothers." },
      { id: "partner", t: "Their partnership lasted ten years.", ok: true }
    ] },
  { type: "gaps", title: "Exam text: Bubble football", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the text and write the correct form of the word in capitals.",
    items: [
      { t: "Bubble football is one of the [[latest#late]] ^LATE^ crazes in sport. It involves [[standing#stand]] ^STAND^ inside a huge plastic bubble that [[consists#consist]] ^CONSIST^ of a thick, soft layer of air. Two teams then play football. [[Participants#participate]] ^PARTICIPATE^ are [[guaranteed#guarantee]] ^GUARANTEE^ lots of laughs as they bounce into each other. It may look like a [[risky#risk]] ^RISK^ game, but the air around your body makes it almost [[impossible#possible]] ^POSSIBLE^ to get hurt. That is why it quickly gained in [[popularity#popular]] ^POPULAR^. The [[inventors#invent]] ^INVENT^, two friends from Norway, later ended their [[partnership#partner]] ^PARTNER^, but the game is still played all over the world." }
    ] }
];
