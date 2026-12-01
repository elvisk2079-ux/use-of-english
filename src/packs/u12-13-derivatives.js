// TITLE: Impression, Informative, Arrival
// EYEBROW: Use of English B2 · Unit 12 · Derivatives: nouns and adjectives from verbs
// SUB: Nouns and adjectives from verbs: -ion / -ive (impression, impressive), nouns only in -ion (pollution), -mit → -ssion, -d / -de → -sion / -sive, -ation / -ative (information, informative), -ate → -ation / -ative (appreciation), irregular forms (competition, destructive, explanation), and nouns in -al (arrival, approval). Five drills, ending with an exam-style text.
// BOARD: Your word patterns
const META = { ls: "uoe-b2-u12-deriv" };
const P = [
  {"id": "ion", "phrase": "-ion / -ive: impress → impression, impressive; collect → collection", "ru": "сущ. -ion, прил. -ive"},
  {"id": "iononly", "phrase": "nouns only: completion, contribution, discussion, pollution, prediction, suggestion", "ru": "только существительное на -ion"},
  {"id": "mit", "phrase": "-mit → -mission / -missive: permission, permissive, omission", "ru": "t → ss"},
  {"id": "de", "phrase": "-d / -de → -sion / -sive: extension, extensive, explosion, explosive", "ru": "d → s"},
  {"id": "irr1", "phrase": "attend → attention, attentive; defend → defence, defensive; offend → offence, offensive", "ru": "особые формы"},
  {"id": "ation", "phrase": "-ation / -ative: inform → information, informative; imagine → imagination, imaginative", "ru": "сущ. -ation, прил. -ative"},
  {"id": "irr2", "phrase": "prepare → preparation, preparatory; compare → comparison, comparative", "ru": "особые формы"},
  {"id": "ate", "phrase": "-ate → -ation / -ative: appreciate → appreciation, appreciative; communicate → communication, communicative", "ru": "-ate → -ation"},
  {"id": "hesitate", "phrase": "educate → education, educational; hesitate → hesitation, hesitant", "ru": "особые прилагательные"},
  {"id": "irr3", "phrase": "compete → competition, competitive; describe → description, descriptive; destroy → destruction, destructive; explain → explanation", "ru": "неправильные формы"},
  {"id": "receive", "phrase": "receive → reception, receptive; produce → production, productive; repeat → repetition, repetitive", "ru": "особые формы"},
  {"id": "al", "phrase": "verb + -al: arrival, approval, denial, dismissal, rental, betrayal", "ru": "сущ. на -al"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct form of the word.",
    items: [
      { id: "ion", t: "He has an {{*impressive|impressing|impressful}} collection of stamps. ^IMPRESS^" },
      { id: "ion", t: "Our school has a huge {{*collection|collecting|collective}} of books. ^COLLECT^" },
      { id: "iononly", t: "Thank you for your {{*contribution|contributive|contributing}} to the project. ^CONTRIBUTE^" },
      { id: "mit", t: "The student asked for {{*permission|permition|permitting}} to leave. ^PERMIT^" },
      { id: "de", t: "The storm caused {{*extensive|extending|extendive}} damage. ^EXTEND^" },
      { id: "irr1", t: "Please pay {{*attention|attendance|attentive}} in class. ^ATTEND^" },
      { id: "ation", t: "The museum guide was very {{*informative|informational|informing}}. ^INFORM^" },
      { id: "irr2", t: "No time had been spent on its {{*preparation|preparing|prepareness}}. ^PREPARE^" },
      { id: "ate", t: "There had been little {{*communication|communicative|communicating}} between them. ^COMMUNICATE^" },
      { id: "hesitate", t: "Sally was {{*hesitant|hesitative|hesitating}} to tell the long story. ^HESITATE^" },
      { id: "irr3", t: "She doesn't like {{*competitive|competing|competent}} sports. ^COMPETE^" },
      { id: "receive", t: "The tired students weren't very {{*receptive|receiving|receptional}}. ^RECEIVE^" },
      { id: "al", t: "His idea received everyone's {{*approval|approvement|approving}}. ^APPROVE^" }
    ] },
  { type: "mcq", title: "Which word exists?", short: "Real word", instr: "Tap the word that is correct.",
    items: [
      { id: "ion", q: "Which is the ADJECTIVE from ATTRACT?", o: ["attractive", "attractful", "attractable", "attraction"] },
      { id: "iononly", q: "Which word exists?", o: ["pollution", "pollutive", "pollutation", "pollutement"] },
      { id: "mit", q: "Which is the NOUN from OMIT?", o: ["omission", "omition", "omitment", "omittance"] },
      { id: "de", q: "Which is the NOUN from EXPLODE?", o: ["explosion", "explodation", "explotion", "explodion"] },
      { id: "irr1", q: "Which is the ADJECTIVE from OFFEND?", o: ["offensive", "offendive", "offencive", "offending"] },
      { id: "ation", q: "Which is the ADJECTIVE from IMAGINE?", o: ["imaginative", "imaginatable", "imaginatory", "imagitive"] },
      { id: "irr2", q: "Which is the NOUN from COMPARE?", o: ["comparison", "comparation", "comparement", "comparance"] },
      { id: "ate", q: "Which is the NOUN from RELATE?", o: ["relation", "relatation", "relativeness", "relatance"] },
      { id: "hesitate", q: "Which is the ADJECTIVE from EDUCATE?", o: ["educational", "educative", "educatable", "educatory"] },
      { id: "irr3", q: "Which is the NOUN from EXPLAIN?", o: ["explanation", "explaination", "explainment", "explanance"] },
      { id: "receive", q: "Which is the ADJECTIVE from REPEAT?", o: ["repetitive", "repeatitive", "repeative", "repetant"] },
      { id: "al", q: "Which is the NOUN from RENT?", o: ["rental", "rentation", "rentment", "rentance"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals.",
    items: [
      { id: "ion", t: "She wore [[protective]] ^PROTECT^ glasses." },
      { id: "ion", t: "Many animals are [[inactive]] ^ACT^ during the day." },
      { id: "iononly", t: "We had a long [[discussion]] ^DISCUSS^ about the trip." },
      { id: "mit", t: "You need [[permission]] ^PERMIT^ to film here." },
      { id: "de", t: "We heard a loud [[explosion]] ^EXPLODE^." },
      { id: "irr1", t: "She's a very [[attentive]] ^ATTEND^ student." },
      { id: "ation", t: "Thanks for the [[invitation]] ^INVITE^!" },
      { id: "irr2", t: "There's no [[comparison]] ^COMPARE^ between the two." },
      { id: "ate", t: "The essay bore no [[relation]] ^RELATE^ to the topic." },
      { id: "hesitate", t: "She answered without [[hesitation]] ^HESITATE^." },
      { id: "irr3", t: "Storms can be very [[destructive]] ^DESTROY^." },
      { id: "irr3", t: "He gave a [[descriptive]] ^DESCRIBE^ account of the trip." },
      { id: "receive", t: "We had a very [[productive]] ^PRODUCE^ meeting." },
      { id: "al", t: "We're waiting for the [[arrival]] ^ARRIVE^ of the guests." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      {"id": "ion", "t": "It was a very impressing speech.", "ok": false, "fix": "It was a very impressive speech."},
      {"id": "iononly", "t": "Air pollution is a big problem.", "ok": true},
      {"id": "mit", "t": "Can I have your permition?", "ok": false, "fix": "Can I have your permission?"},
      {"id": "de", "t": "The fire caused extensive damage.", "ok": true},
      {"id": "irr1", "t": "His joke was very offencive.", "ok": false, "fix": "His joke was very offensive."},
      {"id": "ation", "t": "It was an informative talk.", "ok": true},
      {"id": "irr2", "t": "We made a comparation of prices.", "ok": false, "fix": "We made a comparison of prices."},
      {"id": "ate", "t": "She's very creative.", "ok": true},
      {"id": "hesitate", "t": "It's an educational game.", "ok": true},
      {"id": "irr3", "t": "The teacher's explaination was clear.", "ok": false, "fix": "The teacher's explanation was clear."},
      {"id": "receive", "t": "The work is boring and repetitive.", "ok": true},
      {"id": "al", "t": "Car rentation is expensive here.", "ok": false, "fix": "Car rental is expensive here."}
    ] },
  { type: "gaps", title: "Exam text: The school play", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the correct form of the word in capitals.",
    items: [ { t: "This year our school play was a great success. The [[preparation#irr2]] ^PREPARE^ took months, and we needed [[permission#mit]] ^PERMIT^ to use the theatre. Our drama teacher, who is very [[imaginative#ation]] ^IMAGINE^, wrote the play herself. It was an [[impressive#ion]] ^IMPRESS^ show with [[extensive#de]] ^EXTEND^ scenery. Everyone made a [[contribution#iononly]] ^CONTRIBUTE^. The audience paid close [[attention#irr1]] ^ATTEND^ and gave us their full [[approval#al]] ^APPROVE^. There was a lot of [[communication#ate]] ^COMMUNICATE^ between the actors, and nobody was [[hesitant#hesitate]] ^HESITATE^ on stage. The local newspaper called it the most [[productive#receive]] ^PRODUCE^ school year ever, and next year we'll enter a national [[competition#irr3]] ^COMPETE^." } ] }
];
