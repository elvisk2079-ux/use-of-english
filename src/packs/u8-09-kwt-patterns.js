// TITLE: Not Allowed, Forbidden
// EYEBROW: Use of English B2 · Unit 8 · Key Transformations
// SUB: The key transformation patterns from Unit 8: No one has been told, To my amazement, It is expected that / is expected to, let / be allowed to / give permission, forbidden / against the law / illegal. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u8-kwtpat" };
const P = [
  { id: "noone", phrase: "I haven't told anyone → No one has been told", ru: "никому не сказали (пассив)" },
  { id: "amazement", phrase: "was amazed to find → To her amazement, …", ru: "к её изумлению" },
  { id: "expected", phrase: "We expect that he will → It is expected that he will / He is expected to", ru: "ожидается, что…" },
  { id: "let", phrase: "allow sb to → let sb do / sb is allowed to", ru: "разрешать" },
  { id: "permission", phrase: "give sb permission to / have sb's permission to", ru: "дать / иметь разрешение" },
  { id: "notallowed", phrase: "don't allow → is not allowed to / is forbidden to", ru: "не разрешено, запрещено" },
  { id: "illegal", phrase: "One must not… → It is illegal / against the law / forbidden to", ru: "незаконно, запрещено законом" }
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Read the first sentence. Tap the sentence with the same meaning.",
    items: [
      { id: "noone", q: "I haven't told anyone the news yet.", o: ["No one has been told the news yet.", "No one hasn't been told the news yet.", "Anyone has been told the news yet.", "No one has told the news yet."] },
      { id: "amazement", q: "Susan was amazed to find out that her book was missing.", o: ["To Susan's amazement, her book was missing.", "For Susan's amazement, her book was missing.", "To Susan's amazed, her book was missing.", "In Susan's amazement, her book was missing."] },
      { id: "expected", q: "We expect that the Australian athlete will win.", o: ["The Australian athlete is expected to win.", "The Australian athlete is expected winning.", "The Australian athlete expects to win.", "It is expected the Australian athlete to win."] },
      { id: "expected", q: "People expect prices to rise.", o: ["It is expected that prices will rise.", "It is expected prices to rise.", "It expects that prices will rise.", "Prices are expected rising."] },
      { id: "let", q: "Julie's parents allow her to go to parties.", o: ["Julie's parents let her go to parties.", "Julie's parents let her to go to parties.", "Julie's parents let her going to parties.", "Julie is let go to parties."] },
      { id: "permission", q: "Julie is allowed to go to parties.", o: ["Julie has her parents' permission to go to parties.", "Julie has her parents' permission for go to parties.", "Julie has permission of going to parties.", "Julie permits to go to parties."] },
      { id: "notallowed", q: "Julie's parents don't let her go to parties.", o: ["Julie is forbidden to go to parties.", "Julie is forbidden going to parties.", "Julie forbids to go to parties.", "Julie isn't let to go to parties."] },
      { id: "illegal", q: "One must not smuggle goods into the country.", o: ["It is against the law to smuggle goods into the country.", "It is against law to smuggle goods into the country.", "It is illegally to smuggle goods into the country.", "It is not allowed smuggling goods into the country."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "noone", t: "Nobody has cleaned the room. → The room hasn't {{*been|be|being}} cleaned." },
      { id: "noone", t: "They haven't told anyone. → {{*No one|Anyone|Someone}} has been told." },
      { id: "amazement", t: "I was surprised that he came. → To my {{*surprise|surprised|surprising}}, he came." },
      { id: "amazement", t: "She was amazed to see him. → {{*To|For|In}} her amazement, she saw him." },
      { id: "expected", t: "We expect the train to be late. → The train is {{*expected|expecting|expect}} to be late." },
      { id: "expected", t: "We expect he will win. → It {{*is|has|does}} expected that he will win." },
      { id: "let", t: "Mum allows me to stay up late. → Mum {{*lets|allows|permits}} me stay up late." },
      { id: "let", t: "Mum lets me stay up late. → I'm {{*allowed|let|permitted of}} to stay up late." },
      { id: "permission", t: "The coach let us leave. → We got the coach's {{*permission|allowance|permit}} to leave." },
      { id: "notallowed", t: "You can't park here. → Parking is not {{*allowed|let|permission}} here." },
      { id: "illegal", t: "You mustn't drive without a licence. → It's {{*illegal|unlegal|inlegal}} to drive without a licence." },
      { id: "illegal", t: "You mustn't smoke here. → It is {{*forbidden|forbid|forbade}} to smoke here." }
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      { id: "noone", q: "(We haven't told anyone.)", s: "No one has been told." },
      { id: "amazement", q: "(She was amazed that the price was so low.)", s: "To her amazement, the price was so low." },
      { id: "expected", q: "(We expect that the team will win.)", s: "The team is expected to win." },
      { id: "let", q: "(My parents allow me to go out.)", s: "My parents let me go out." },
      { id: "notallowed", q: "(The school doesn't let students use phones.)", s: "Students are not allowed to use phones." },
      { id: "illegal", q: "(You mustn't steal.)", s: "It is against the law to steal." },
      { id: "permission", q: "(The teacher let us leave early.)", s: "We had the teacher's permission to leave early." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.",
    items: [
      { id: "noone", t: "We haven't told the students about the trip yet. ^BEEN^ → The students [[haven't been told/have not been told]] about the trip yet." },
      { id: "amazement", t: "Tom was amazed that he had won. ^AMAZEMENT^ → [[To Tom's amazement/to tom's amazement]], he had won." },
      { id: "expected", t: "People expect that the president will resign. ^EXPECTED^ → The president [[is expected to resign]]." },
      { id: "let", t: "My parents allow me to use their car. ^LET^ → My parents [[let me use]] their car." },
      { id: "permission", t: "The boss allowed us to leave early. ^PERMISSION^ → The boss [[gave us permission to]] leave early." },
      { id: "notallowed", t: "They don't let visitors take photos. ^ALLOWED^ → Visitors [[are not allowed to/aren't allowed to]] take photos." },
      { id: "illegal", t: "You mustn't hunt in this park. ^LAW^ → It is [[against the law to]] hunt in this park." }
    ] },
  { type: "tf", title: "Same meaning?", short: "Same meaning", instr: "Does the second sentence mean the same as the first, and is it correct?",
    items: [
      { id: "let", t: "They allow us to swim. → They let us to swim.", ok: false, fix: "They let us swim." },
      { id: "notallowed", t: "They don't let him drive. → He is not allowed to drive.", ok: true },
      { id: "expected", t: "We expect them to arrive soon. → They are expected to arrive soon.", ok: true },
      { id: "illegal", t: "One must not steal. → It is against law to steal.", ok: false, fix: "It is against the law to steal." },
      { id: "noone", t: "I haven't told anyone. → No one has been told.", ok: true },
      { id: "permission", t: "She is allowed to go. → She has permission to go.", ok: true },
      { id: "amazement", t: "I was amazed. → For my amazement, …", ok: false, fix: "To my amazement, …" },
      { id: "notallowed", t: "You can't smoke here. → Smoking is forbidden here.", ok: true }
    ] }
];
