// TITLE: Had to Be Put Off
// EYEBROW: Use of English B2 · Unit 8 · Examination Practice B (Section 1) · Key word transformations
// SUB: The patterns from the Unit 8 exam transformations: had to be put off, has been informed, was being used, are believed to have resulted from, is not allowed to, is forbidden to, were seen to leave, got the coach's permission to. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u8-examB" };
const P = [
  { id: "putoff", phrase: "had to postpone → had to be put off", ru: "пришлось отложить (пассив)" },
  { id: "informed", phrase: "haven't told anyone → No one has been informed", ru: "никому не сообщили" },
  { id: "beingused", phrase: "someone was using → was being used", ru: "был занят (пассив Continuous)" },
  { id: "resulted", phrase: "Experts believe … were caused by → are believed to have resulted from", ru: "считается, что стали результатом" },
  { id: "notallowed", phrase: "doesn't let him → he is not allowed to", ru: "ему не разрешают" },
  { id: "forbidden", phrase: "We mustn't → It is forbidden to", ru: "запрещено" },
  { id: "seento", phrase: "saw two students leave → were seen to leave", ru: "видели, как они ушли" },
  { id: "permissionto", phrase: "let the players → got the coach's permission to", ru: "получили разрешение" }
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "putoff", q: "They had to postpone the match until next week.", o: ["The match had to be put off until next week.", "The match had to put off until next week.", "The match had to be putted off until next week.", "The match had been put off until next week."] },
      { id: "informed", q: "We haven't told anyone about the change.", o: ["No one has been informed about the change.", "No one has informed about the change.", "Anyone hasn't been informed about the change.", "No one have been informed about the change."] },
      { id: "beingused", q: "We took the stairs because someone was using the lift.", o: ["The lift was being used so we took the stairs.", "The lift was used so we took the stairs.", "The lift was using so we took the stairs.", "The lift had being used so we took the stairs."] },
      { id: "resulted", q: "Experts believe that the landslides were caused by floods.", o: ["The landslides are believed to have resulted from floods.", "The landslides are believed to have resulted in floods.", "The landslides are believed to result from floods.", "The landslides believe to have resulted from floods."] },
      { id: "notallowed", q: "She doesn't let him smoke in the house.", o: ["He is not allowed to smoke in the house.", "He is not let to smoke in the house.", "He is not allowed smoking in the house.", "He doesn't allow to smoke in the house."] },
      { id: "forbidden", q: "We mustn't park on the yellow line.", o: ["It is forbidden to park on the yellow line.", "It is forbidden parking on the yellow line.", "It forbids to park on the yellow line.", "It is forbid to park on the yellow line."] },
      { id: "seento", q: "The teacher saw two students leave the school.", o: ["Two students were seen to leave the school.", "Two students were seen leave the school.", "Two students were saw to leave the school.", "Two students seen to leave the school."] },
      { id: "permissionto", q: "The coach let the players take the day off.", o: ["The players got the coach's permission to take the day off.", "The players got the coach's permission for take the day off.", "The players got permission of the coach taking the day off.", "The players were let to take the day off."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "putoff", t: "They had to cancel the trip. → The trip had to {{*be|been|being}} cancelled." },
      { id: "putoff", t: "We postponed the party. → The party was put {{*off|out|up}}." },
      { id: "informed", t: "Nobody has told me. → I haven't been {{*informed|informing|inform}}." },
      { id: "beingused", t: "Someone was using the computer. → The computer was {{*being|been|be}} used." },
      { id: "resulted", t: "The fire caused the damage. → The damage resulted {{*from|in|of}} the fire." },
      { id: "notallowed", t: "They don't let us talk. → We aren't {{*allowed|let|permit}} to talk." },
      { id: "forbidden", t: "You mustn't swim here. → Swimming is {{*forbidden|forbid|forbidding}} here." },
      { id: "seento", t: "I heard her sing. → She was heard {{*to sing|sing|singing to}}." },
      { id: "permissionto", t: "Mum let me go. → I had Mum's {{*permission|allowance|permit}} to go." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.",
    items: [
      { id: "putoff", t: "They had to postpone the match until next week. ^PUT^ → The match [[had to be put off]] until next week." },
      { id: "informed", t: "We haven't told anyone about the change in our plans. ^INFORMED^ → No one [[has been informed about]] the change in our plans." },
      { id: "beingused", t: "We had to go up the stairs because someone was using the lift. ^SO^ → The lift [[was being used so]] we had to go up the stairs." },
      { id: "resulted", t: "Experts believe that the landslides were caused by recent floods. ^RESULTED^ → The landslides are [[believed to have resulted from]] recent floods." },
      { id: "notallowed", t: "She doesn't let him smoke in the house. ^ALLOWED^ → He [[is not allowed to smoke/isn't allowed to smoke]] in the house." },
      { id: "forbidden", t: "We mustn't park on the yellow line. ^FORBIDDEN^ → It [[is forbidden to park]] on the yellow line." },
      { id: "seento", t: "The teacher saw two students leave the school. ^WERE^ → Two students [[were seen to leave]] the school." },
      { id: "permissionto", t: "The coach let the players take the day off. ^PERMISSION^ → The players [[got the coach's permission to/had the coach's permission to]] take the day off." }
    ],
    note: "In the exam, contractions count as two words: isn't = is not. Check that you have used between two and five words." },
  { type: "tf", title: "Same meaning?", short: "Same meaning", instr: "Does the second sentence mean the same as the first, and is it correct?",
    items: [
      { id: "putoff", t: "They postponed the concert. → The concert was put off.", ok: true },
      { id: "seento", t: "I saw him leave. → He was seen leave.", ok: false, fix: "He was seen to leave." },
      { id: "resulted", t: "Floods caused the landslides. → The landslides resulted in floods.", ok: false, fix: "The landslides resulted from floods." },
      { id: "notallowed", t: "She doesn't let him smoke. → He isn't allowed to smoke.", ok: true },
      { id: "beingused", t: "Someone was using the lift. → The lift was being used.", ok: true },
      { id: "forbidden", t: "We mustn't park here. → It is forbidden to park here.", ok: true },
      { id: "informed", t: "We haven't told anyone. → Anyone hasn't been informed.", ok: false, fix: "No one has been informed." },
      { id: "permissionto", t: "The coach let us go. → We got the coach's permission to go.", ok: true }
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      { id: "putoff", q: "(They had to postpone the game.)", s: "The game had to be put off." },
      { id: "informed", q: "(Nobody has told the parents.)", s: "The parents haven't been informed." },
      { id: "beingused", q: "(Someone was using the room.)", s: "The room was being used." },
      { id: "seento", q: "(Someone saw him enter the shop.)", s: "He was seen to enter the shop." },
      { id: "forbidden", q: "(You mustn't take photos here.)", s: "It is forbidden to take photos here." },
      { id: "notallowed", q: "(They don't let us use phones.)", s: "We are not allowed to use phones." },
      { id: "resulted", q: "(People believe the fire caused the damage.)", s: "The damage is believed to have resulted from the fire." }
    ] }
];
