// TITLE: Proof, Pride, Laughter
// EYEBROW: Use of English B2 · Unit 14 · Derivatives: irregular forms
// SUB: Less predictable word formations: birth, behaviour, choice, complaint, death / dead, hatred, heat / hot, laughter, loss / lost, marriage, pride / proud, proof, pursuit, relief, sight, song, solution, speech, success, thought, youth; nationalities (British, European); and words with some- / any- / every- / -ever / -self. Five drills, ending with an exam-style text.
// BOARD: Your word families
const META = { ls: "uoe-b2-u14-deriv" };
const P = [
  {"id": "behave", "phrase": "behave → behaviour; choose → choice, choosy; complain → complaint", "ru": "поведение; выбор; жалоба"},
  {"id": "die", "phrase": "die → death, dead; bear → birth", "ru": "смерть, мёртвый; рождение"},
  {"id": "hate", "phrase": "hate → hatred, hateful; heat → hot", "ru": "ненависть; жара"},
  {"id": "laugh", "phrase": "laugh → laughter; sing → song; speak → speech, speechless", "ru": "смех; песня; речь"},
  {"id": "lose", "phrase": "lose → loss, lost", "ru": "потеря; потерянный"},
  {"id": "marry", "phrase": "marry → marriage, married", "ru": "брак; женатый"},
  {"id": "pride", "phrase": "pride → proud; prove → proof", "ru": "гордость, гордый; доказательство"},
  {"id": "relieve", "phrase": "relieve → relief, relieved; pursue → pursuit; solve → solution", "ru": "облегчение; стремление; решение"},
  {"id": "see", "phrase": "see → sight; think → thought, thoughtful; succeed → success, successful", "ru": "вид, зрение; мысль; успех"},
  {"id": "nation", "phrase": "country → nationality: Britain → British, Italy → Italian, Mexico → Mexican, Europe → European", "ru": "страна → национальность / прилагательное"},
  {"id": "some", "phrase": "some / any / every / -ever / -self: somebody, anyone, everywhere, whenever, somehow, themselves", "ru": "местоимения и наречия"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct form of the word.",
    items: [
      { id: "behave", t: "His {{*behaviour|behaving|behave}} was unacceptable. ^BEHAVE^" },
      { id: "die", t: "I can't stand the sight of {{*dead|death|died}} animals. ^DIE^" },
      { id: "hate", t: "He committed the crime out of racial {{*hatred|hate|hating}}. ^HATE^" },
      { id: "laugh", t: "{{*Laughter|Laughing|Laugh}} is the best medicine. ^LAUGH^" },
      { id: "lose", t: "Janet was at a {{*loss|lost|losing}} for words. ^LOSE^" },
      { id: "marry", t: "My parents have had a long and happy {{*marriage|married|marry}}. ^MARRY^" },
      { id: "pride", t: "The father was {{*proud|pride|prideful}} of his son. ^PRIDE^" },
      { id: "relieve", t: "It was such a {{*relief|relieve|relieved}} when she found her dog. ^RELIEVE^" },
      { id: "see", t: "The {{*thought|thinking|think}} of leaving home filled me with fear. ^THINK^" },
      { id: "nation", t: "The {{*Italian|Italy|Italish}} ambassador gave a speech. ^ITALY^" },
      { id: "some", t: "I need {{*somebody|some|somewhere}} to help me. ^SOME^" }
    ] },
  { type: "mcq", title: "Which form?", short: "Which one", instr: "Tap the word that matches the description.",
    items: [
      { id: "behave", q: "Which is the NOUN from CHOOSE?", o: ["choice", "choise", "choosing", "chosen"] },
      { id: "die", q: "Which is the NOUN from DIE?", o: ["death", "dead", "dying", "deadness"] },
      { id: "hate", q: "Which is the ADJECTIVE from HEAT?", o: ["hot", "heaten", "heaty", "heatful"] },
      { id: "laugh", q: "Which is the NOUN from SPEAK?", o: ["speech", "speak", "speaking", "spoke"] },
      { id: "lose", q: "Which is the NOUN?", o: ["loss", "lost", "losing", "losed"] },
      { id: "marry", q: "Which is the ADJECTIVE?", o: ["married", "marriage", "marrying", "marriable"] },
      { id: "pride", q: "Which is the NOUN from PROVE?", o: ["proof", "prove", "proven", "provement"] },
      { id: "relieve", q: "Which is the NOUN from SOLVE?", o: ["solution", "solvement", "solving", "solvation"] },
      { id: "see", q: "Which is the NOUN from SUCCEED?", o: ["success", "succeed", "successful", "succession"] },
      { id: "nation", q: "Which is the ADJECTIVE from EUROPE?", o: ["European", "Europian", "Europish", "Europen"] },
      { id: "some", q: "Which word means “at any time when”?", o: ["whenever", "whatever", "wherever", "whoever"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals.",
    items: [
      { id: "behave", t: "I made my [[choice]] ^CHOOSE^." },
      { id: "behave", t: "She made a [[complaint]] ^COMPLAIN^ about the noise." },
      { id: "die", t: "Her grandfather's [[death]] ^DIE^ was a shock." },
      { id: "die", t: "What's your date of [[birth]] ^BEAR^?" },
      { id: "hate", t: "Many people can't stand extreme [[heat]] ^HOT^." },
      { id: "hate", t: "It was a [[hateful]] ^HATE^ thing to say." },
      { id: "laugh", t: "The ambassador is giving a [[speech]] ^SPEAK^ tonight." },
      { id: "laugh", t: "I was [[speechless]] ^SPEAK^ with surprise." },
      { id: "lose", t: "The team suffered a heavy [[loss]] ^LOSE^." },
      { id: "lose", t: "We found a [[lost]] ^LOSE^ dog." },
      { id: "marry", t: "Are you [[married]] ^MARRY^?" },
      { id: "marry", t: "Their [[marriage]] ^MARRY^ lasted fifty years." },
      { id: "pride", t: "His [[pride]] ^PROUD^ won't let him say sorry." },
      { id: "pride", t: "Do you have any [[proof]] ^PROVE^?" },
      { id: "relieve", t: "There's a [[solution]] ^SOLVE^ to every problem." },
      { id: "relieve", t: "He moved to London in [[pursuit]] ^PURSUE^ of fame." },
      { id: "see", t: "The [[success]] ^SUCCEED^ of your book depends on you." },
      { id: "see", t: "It was very [[thoughtful]] ^THINK^ of you to call." },
      { id: "nation", t: "[[British]] ^BRITAIN^ people love to talk about the weather." },
      { id: "nation", t: "They crossed the [[Mexican]] ^MEXICO^ border." },
      { id: "some", t: "[[Wherever]] ^WHERE^ we go, we enjoy ourselves." },
      { id: "some", t: "He [[somehow]] ^SOME^ managed to escape." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      {"id": "behave", "t": "Good behavior gets rewards.", "ok": false, "fix": "Good behaviour gets rewards. (British spelling)"},
      {"id": "die", "t": "The plant is death.", "ok": false, "fix": "The plant is dead."},
      {"id": "hate", "t": "There's too much hatred in the world.", "ok": true},
      {"id": "laugh", "t": "We heard laughter from the next room.", "ok": true},
      {"id": "lose", "t": "I was at a lost for words.", "ok": false, "fix": "I was at a loss for words."},
      {"id": "marry", "t": "They have a happy marriage.", "ok": true},
      {"id": "pride", "t": "She's very pride of her work.", "ok": false, "fix": "She's very proud of her work."},
      {"id": "relieve", "t": "What a relieve!", "ok": false, "fix": "What a relief!"},
      {"id": "see", "t": "I can't stand the sight of blood.", "ok": true},
      {"id": "nation", "t": "He's a famous Europian singer.", "ok": false, "fix": "He's a famous European singer."},
      {"id": "some", "t": "They think very highly of themself.", "ok": false, "fix": "They think very highly of themselves."}
    ] },
  { type: "gaps", title: "Exam text: A young singer", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the correct form of the word in capitals.",
    items: [ { t: "From the day of her [[birth#die]] ^BEAR^, Lily loved music. [[Whenever#some]] ^WHEN^ she heard a [[song#laugh]] ^SING^, she started dancing. Her parents were very [[proud#pride]] ^PRIDE^ of her. At sixteen, she moved to London in [[pursuit#relieve]] ^PURSUE^ of a music career. It was a hard [[choice#behave]] ^CHOOSE^, but she never looked back. Her first concert was a huge [[success#see]] ^SUCCEED^, and the audience was [[speechless#laugh]] ^SPEAK^. Today she is one of the best-known [[European#nation]] ^EUROPE^ singers. Losing her grandmother was a terrible [[loss#lose]] ^LOSE^, and she wrote a beautiful song about her [[death#die]] ^DIE^." } ] }
];
