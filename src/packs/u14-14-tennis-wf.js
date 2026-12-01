// TITLE: A Tennis Star Is Born
// EYEBROW: Use of English B2 · Unit 14 · Examination Practice B (Section 2) · Word formation
// SUB: Ten word families from the word formation text “A Tennis Star Is Born”: whenever, fastest, proud, success, somebody, excellence, thought, determination, American, European. Five drills, ending with a new exam-style text.
// BOARD: Your word families
const META = { ls: "uoe-b2-u14-tenniswf" };
const P = [
  {"id": "when", "phrase": "WHEN → whenever", "ru": "всякий раз, когда"},
  {"id": "fast", "phrase": "FAST → faster, fastest", "ru": "быстрее, самый быстрый"},
  {"id": "pride", "phrase": "PRIDE → proud, proudly", "ru": "гордый"},
  {"id": "succeed", "phrase": "SUCCEED → success, successful, successfully", "ru": "успех"},
  {"id": "some", "phrase": "SOME → somebody, someone, something, somewhere", "ru": "кто-то, что-то"},
  {"id": "excel", "phrase": "EXCEL → excellence, excellent", "ru": "совершенство, превосходство"},
  {"id": "think", "phrase": "THINK → thought, thoughtful", "ru": "мысль; заботливый"},
  {"id": "determine", "phrase": "DETERMINE → determination, determined", "ru": "решимость"},
  {"id": "america", "phrase": "AMERICA → American", "ru": "американский"},
  {"id": "europe", "phrase": "EUROPE → European", "ru": "европейский"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct form of the word.",
    items: [
      { id: "when", t: "{{*Whenever|Whatever|However}} she plays, the crowd cheers. ^WHEN^" },
      { id: "fast", t: "He had one of the {{*fastest|faster|most fast}} serves in the game. ^FAST^" },
      { id: "pride", t: "He was very {{*proud|pride|prideful}} of his serve. ^PRIDE^" },
      { id: "succeed", t: "His {{*success|succeed|successful}} was partly due to hard work. ^SUCCEED^" },
      { id: "some", t: "He can be described as {{*somebody|something|somewhere}} who never gives up. ^SOME^" },
      { id: "excel", t: "He was always in pursuit of {{*excellence|excellent|excelling}}. ^EXCEL^" },
      { id: "think", t: "The only {{*thought|think|thinking}} in his mind was the trophy. ^THINK^" },
      { id: "determine", t: "He had a lot of {{*determination|determined|determine}} and won. ^DETERMINE^" },
      { id: "america", t: "He beat his {{*American|Americian|Americish}} opponent. ^AMERICA^" },
      { id: "europe", t: "He was the next great {{*European|Europian|Europish}} champion. ^EUROPE^" }
    ] },
  { type: "mcq", title: "Which form?", short: "Which one", instr: "Tap the word that matches the description.",
    items: [
      { id: "when", q: "Which word means “every time that”?", o: ["whenever", "whatever", "wherever", "however"] },
      { id: "fast", q: "Which is the SUPERLATIVE?", o: ["fastest", "faster", "most fast", "fastly"] },
      { id: "pride", q: "Which is the ADVERB?", o: ["proudly", "proud", "pride", "prouder"] },
      { id: "succeed", q: "Which is the ADJECTIVE?", o: ["successful", "success", "successfully", "succeeded"] },
      { id: "some", q: "Which word means “a person”?", o: ["somebody", "something", "somewhere", "somehow"] },
      { id: "excel", q: "Which is the NOUN?", o: ["excellence", "excellent", "excellently", "excellenty"] },
      { id: "think", q: "Which word means “kind and caring”?", o: ["thoughtful", "thoughtless", "thinking", "thought"] },
      { id: "determine", q: "Which is the ADJECTIVE?", o: ["determined", "determination", "determining", "determinate"] },
      { id: "america", q: "Which is spelt correctly?", o: ["American", "Americian", "Amerikan", "Americain"] },
      { id: "europe", q: "Which is spelt correctly?", o: ["European", "Europian", "Europan", "Europeen"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals. Each family appears twice.",
    items: [
      { id: "when", t: "Call me [[whenever]] ^WHEN^ you need help." },
      { id: "when", t: "[[Whenever]] ^WHEN^ I hear this song, I smile." },
      { id: "fast", t: "She's the [[fastest]] ^FAST^ runner in the school." },
      { id: "fast", t: "Can you walk a bit [[faster]] ^FAST^?" },
      { id: "pride", t: "I'm [[proud]] ^PRIDE^ of you!" },
      { id: "pride", t: "She [[proudly]] ^PRIDE^ showed us her medal." },
      { id: "succeed", t: "The concert was a big [[success]] ^SUCCEED^." },
      { id: "succeed", t: "She's a [[successful]] ^SUCCEED^ businesswoman." },
      { id: "some", t: "There's [[somebody/someone]] ^SOME^ at the door." },
      { id: "some", t: "I left my keys [[somewhere]] ^SOME^." },
      { id: "excel", t: "The school is famous for its [[excellence]] ^EXCEL^." },
      { id: "excel", t: "What an [[excellent]] ^EXCEL^ idea!" },
      { id: "think", t: "That's a nice [[thought]] ^THINK^." },
      { id: "think", t: "It was very [[thoughtful]] ^THINK^ of you." },
      { id: "determine", t: "Hard work and [[determination]] ^DETERMINE^ are the keys." },
      { id: "determine", t: "She's [[determined]] ^DETERMINE^ to win." },
      { id: "america", t: "My pen friend is [[American]] ^AMERICA^." },
      { id: "america", t: "She loves [[American]] ^AMERICA^ films." },
      { id: "europe", t: "France is a [[European]] ^EUROPE^ country." },
      { id: "europe", t: "The [[European]] ^EUROPE^ Cup starts in June." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      {"id": "when", "t": "Come whenever you like.", "ok": true},
      {"id": "fast", "t": "He's the most fast player.", "ok": false, "fix": "He's the fastest player."},
      {"id": "pride", "t": "I'm so pride of my team.", "ok": false, "fix": "I'm so proud of my team."},
      {"id": "succeed", "t": "The plan was very success.", "ok": false, "fix": "The plan was very successful."},
      {"id": "some", "t": "Someone called you.", "ok": true},
      {"id": "excel", "t": "The food was excellence.", "ok": false, "fix": "The food was excellent."},
      {"id": "think", "t": "I had a sudden think.", "ok": false, "fix": "I had a sudden thought."},
      {"id": "determine", "t": "He showed great determination.", "ok": true},
      {"id": "america", "t": "He's an Americian actor.", "ok": false, "fix": "He's an American actor."},
      {"id": "europe", "t": "She's a Europian student.", "ok": false, "fix": "She's a European student."}
    ] },
  { type: "gaps", title: "Exam text: A chess champion", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the correct form of the word in capitals.",
    items: [ { t: "[[Whenever#when]] ^WHEN^ young Anna sat down at a chessboard, her opponents knew they were in trouble. She was one of the [[fastest#fast]] ^FAST^ players in the club, and her parents were very [[proud#pride]] ^PRIDE^ of her. Her [[success#succeed]] ^SUCCEED^ came from years of practice. She can be described as [[somebody/someone#some]] ^SOME^ who is always in pursuit of [[excellence#excel]] ^EXCEL^. Before a game, her only [[thought#think]] ^THINK^ is the next move. With great [[determination#determine]] ^DETERMINE^, she beat her [[American#america]] ^AMERICA^ rival last year, and many now call her the next great [[European#europe]] ^EUROPE^ champion." } ] }
];
