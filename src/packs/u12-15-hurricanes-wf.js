// TITLE: Hurricanes
// EYEBROW: Use of English B2 · Unit 12 · Examination Practice B (Section 2) · Word formation
// SUB: Ten word families from the word formation text “Hurricanes”: destructive, strength, coastal, intensity, extensive, construction, observation, warnings, instructions, arrival. Five drills, ending with a new exam-style text.
// BOARD: Your word families
const META = { ls: "uoe-b2-u12-hurrwf" };
const P = [
  {"id": "destroy", "phrase": "DESTROY → destructive, destruction", "ru": "разрушительный; разрушение"},
  {"id": "strong", "phrase": "STRONG → strength, strengthen", "ru": "сила; укреплять"},
  {"id": "coast", "phrase": "COAST → coastal", "ru": "прибрежный"},
  {"id": "intense", "phrase": "INTENSE → intensity, intensive", "ru": "интенсивность"},
  {"id": "extend", "phrase": "EXTEND → extensive, extension", "ru": "обширный; продление"},
  {"id": "construct", "phrase": "CONSTRUCT → construction, constructive", "ru": "строительство; конструктивный"},
  {"id": "observe", "phrase": "OBSERVE → observation, observant", "ru": "наблюдение; наблюдательный"},
  {"id": "warn", "phrase": "WARN → warning", "ru": "предупреждение"},
  {"id": "instruct", "phrase": "INSTRUCT → instructions, instructor", "ru": "инструкции; инструктор"},
  {"id": "arrive", "phrase": "ARRIVE → arrival", "ru": "прибытие"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct form of the word.",
    items: [
      { id: "destroy", t: "A hurricane is a very {{*destructive|destroying|destruction}} storm. ^DESTROY^" },
      { id: "strong", t: "The storm grew in {{*strength|strong|strongness}}. ^STRONG^" },
      { id: "coast", t: "{{*Coastal|Coasty|Coasting}} areas are hit the hardest. ^COAST^" },
      { id: "intense", t: "The {{*intensity|intense|intensely}} of the storm decreased inland. ^INTENSE^" },
      { id: "extend", t: "The flood caused {{*extensive|extending|extended}} damage. ^EXTEND^" },
      { id: "construct", t: "The wind destroyed several {{*construction|constructive|constructing}} sites. ^CONSTRUCT^" },
      { id: "observe", t: "Scientists keep constant {{*observation|observance|observing}} of the sky. ^OBSERVE^" },
      { id: "warn", t: "The government issued storm {{*warnings|warns|warnation}}. ^WARN^" },
      { id: "instruct", t: "People were given {{*instructions|instructors|instructive}} on how to leave. ^INSTRUCT^" },
      { id: "arrive", t: "Prepare for the storm's {{*arrival|arriving|arrivance}}. ^ARRIVE^" }
    ] },
  { type: "mcq", title: "Which form?", short: "Which one", instr: "Tap the word that matches the description.",
    items: [
      { id: "destroy", q: "Which is the ADJECTIVE?", o: ["destructive", "destruction", "destroyful", "destroyable"] },
      { id: "strong", q: "Which is the NOUN?", o: ["strength", "strongness", "strongth", "strengthen"] },
      { id: "coast", q: "Which is the ADJECTIVE?", o: ["coastal", "coasty", "coastful", "coastly"] },
      { id: "intense", q: "Which is the NOUN?", o: ["intensity", "intensely", "intensive", "intensify"] },
      { id: "extend", q: "Which is the NOUN?", o: ["extension", "extention", "extendment", "extensive"] },
      { id: "construct", q: "Which word means “helpful (criticism)”?", o: ["constructive", "construction", "constructed", "constructing"] },
      { id: "observe", q: "Which word means “good at noticing things”?", o: ["observant", "observation", "observatory", "observable"] },
      { id: "warn", q: "Which is the NOUN?", o: ["warning", "warnment", "warnation", "warnance"] },
      { id: "instruct", q: "Which word is a PERSON?", o: ["instructor", "instruction", "instructive", "instructing"] },
      { id: "arrive", q: "Which is the NOUN?", o: ["arrival", "arrivement", "arrivance", "arrivation"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals. Each family appears twice.",
    items: [
      { id: "destroy", t: "The war caused terrible [[destruction]] ^DESTROY^." },
      { id: "destroy", t: "Fire can be very [[destructive]] ^DESTROY^." },
      { id: "strong", t: "He doesn't have the [[strength]] ^STRONG^ to lift it." },
      { id: "strong", t: "Exercise will [[strengthen]] ^STRONG^ your legs." },
      { id: "coast", t: "We stayed in a small [[coastal]] ^COAST^ town." },
      { id: "coast", t: "The [[coastline]] ^COAST^ here is beautiful." },
      { id: "intense", t: "The [[intensity]] ^INTENSE^ of the heat was shocking." },
      { id: "intense", t: "She took an [[intensive]] ^INTENSE^ English course." },
      { id: "extend", t: "The fire caused [[extensive]] ^EXTEND^ damage." },
      { id: "extend", t: "I asked for an [[extension]] ^EXTEND^ to finish my essay." },
      { id: "construct", t: "The road is under [[construction]] ^CONSTRUCT^." },
      { id: "construct", t: "Thank you for your [[constructive]] ^CONSTRUCT^ comments." },
      { id: "observe", t: "The patient is under [[observation]] ^OBSERVE^." },
      { id: "observe", t: "He's very [[observant]] ^OBSERVE^ – he notices everything." },
      { id: "warn", t: "There was no [[warning]] ^WARN^ before the flood." },
      { id: "warn", t: "Ignore the [[warnings]] ^WARN^ at your own risk." },
      { id: "instruct", t: "Read the [[instructions]] ^INSTRUCT^ carefully." },
      { id: "instruct", t: "My driving [[instructor]] ^INSTRUCT^ is very patient." },
      { id: "arrive", t: "The [[arrival]] ^ARRIVE^ of spring is lovely." },
      { id: "arrive", t: "New [[arrivals]] ^ARRIVE^ must show passports." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      {"id": "destroy", "t": "It was a destroying earthquake.", "ok": false, "fix": "It was a destructive earthquake."},
      {"id": "strong", "t": "The wind increased in strong.", "ok": false, "fix": "The wind increased in strength."},
      {"id": "coast", "t": "We live in a coastal village.", "ok": true},
      {"id": "intense", "t": "The intensity of the rain grew.", "ok": true},
      {"id": "extend", "t": "I need an extention of my visa.", "ok": false, "fix": "I need an extension of my visa."},
      {"id": "construct", "t": "The bridge is still under construction.", "ok": true},
      {"id": "observe", "t": "She's an observation child who notices everything.", "ok": false, "fix": "She's an observant child…"},
      {"id": "warn", "t": "They gave us a warning.", "ok": true},
      {"id": "instruct", "t": "Follow the instructors on the box.", "ok": false, "fix": "Follow the instructions on the box."},
      {"id": "arrive", "t": "We waited for the arrive of the train.", "ok": false, "fix": "We waited for the arrival of the train."}
    ] },
  { type: "gaps", title: "Exam text: Tornadoes", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the correct form of the word in capitals.",
    items: [ { t: "A tornado is a [[destructive#destroy]] ^DESTROY^ column of spinning air. Tornadoes can grow in [[strength#strong]] ^STRONG^ very quickly. Unlike hurricanes, they don't only hit [[coastal#coast]] ^COAST^ areas – they often form over flat land. The [[intensity#intense]] ^INTENSE^ of a tornado is measured on a special scale. They can cause [[extensive#extend]] ^EXTEND^ damage, destroying homes and even [[construction#construct]] ^CONSTRUCT^ machines. That is why weather centres keep careful [[observation#observe]] ^OBSERVE^ of storm clouds. When danger is near, they send out [[warnings#warn]] ^WARN^ and give clear [[instructions#instruct]] ^INSTRUCT^ to families. Most people have only minutes to hide before the tornado's [[arrival#arrive]] ^ARRIVE^." } ] }
];
