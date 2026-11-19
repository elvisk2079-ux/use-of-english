// TITLE: Can't Have Turned It Down
// EYEBROW: Use of English B2 · Unit 7 · Examination Practice B (Section 1) · Key word transformations
// SUB: The patterns from the Unit 7 exam transformations: can't have turned down, need not have brought, had better not, would you like me to, cut down on, must have invited, never used to, must not, may have been under the impression, should not have, doesn't have to. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u7-examB" };
const P = [
  { id: "canthave", phrase: "I'm sure he hasn't… → He can't have …", ru: "не может быть, чтобы он…" },
  { id: "neednothave", phrase: "There was no need… → need not have …", ru: "зря (было не нужно)" },
  { id: "hadbetternot", phrase: "If I were you, I wouldn't… → You had better not …", ru: "тебе лучше не…" },
  { id: "likeme", phrase: "Shall I…? → Would you like me to …?", ru: "Хочешь, я…?" },
  { id: "cutdown", phrase: "doesn't eat so many → needs to cut down on", ru: "нужно сократить" },
  { id: "musthave", phrase: "I expect she has… → She must have …", ru: "наверняка она уже…" },
  { id: "neverused", phrase: "was never in the habit of → never used to", ru: "раньше никогда не…" },
  { id: "mustnot", phrase: "is not allowed → You must not …", ru: "нельзя" },
  { id: "impression", phrase: "Perhaps she thought… → She may have been under the impression…", ru: "возможно, она думала, что…" },
  { id: "shouldnthave", phrase: "It was wrong of you to… → You should not have …", ru: "не следовало" },
  { id: "doesnthave", phrase: "is not obliged to → doesn't have to", ru: "не обязан" }
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Read the first sentence. Tap the sentence with the same meaning.",
    items: [
      { id: "canthave", q: "I'm sure he hasn't refused such a good offer.", o: ["He can't have turned down such a good offer.", "He mustn't have turned down such a good offer.", "He can't turn down such a good offer.", "He needn't have turned down such a good offer."] },
      { id: "neednothave", q: "There was no need for them to bring so much food (but they did).", o: ["They need not have brought so much food.", "They need not bring so much food.", "They must not have brought so much food.", "They didn't need bring so much food."] },
      { id: "hadbetternot", q: "If I were you, I wouldn't stay in the sun.", o: ["You had better not stay in the sun.", "You had not better stay in the sun.", "You had better not to stay in the sun.", "You better had not stay in the sun."] },
      { id: "likeme", q: "Shall I water the plants for you?", o: ["Would you like me to water the plants?", "Would you like me water the plants?", "Would you like that I water the plants?", "Would you like me watering the plants?"] },
      { id: "musthave", q: "I expect that she has invited everyone.", o: ["She must have invited everyone.", "She must invite everyone.", "She can't have invited everyone.", "She must had invited everyone."] },
      { id: "neverused", q: "As a child, David was never in the habit of eating cornflakes.", o: ["As a child, David never used to eat cornflakes.", "As a child, David never used to eating cornflakes.", "As a child, David wasn't used to eat cornflakes.", "As a child, David never use to eat cornflakes."] },
      { id: "mustnot", q: "Smoking is not allowed in the building.", o: ["You must not smoke in the building.", "You don't have to smoke in the building.", "You needn't smoke in the building.", "You can't to smoke in the building."] },
      { id: "impression", q: "Perhaps Julie thought that you would check the report.", o: ["Julie may have been under the impression that you would check the report.", "Julie may be under the impression that you checked the report.", "Julie may have been in the impression that you would check the report.", "Julie must have been under the impression that you checked it."] },
      { id: "shouldnthave", q: "It was wrong of you to steal that book.", o: ["You should not have stolen that book.", "You must not have stolen that book.", "You should not steal that book.", "You needn't have stolen that book."] },
      { id: "doesnthave", q: "She is not obliged to cook if she doesn't have time.", o: ["She doesn't have to cook if she doesn't have time.", "She mustn't cook if she doesn't have time.", "She doesn't have cook if she doesn't have time.", "She hasn't to cooking if she doesn't have time."] },
      { id: "cutdown", q: "It's necessary that he doesn't eat so many sweets.", o: ["He needs to cut down on sweets.", "He needs to cut off sweets.", "He needs to cut out on sweets.", "He needs cutting down sweets."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "canthave", t: "I'm sure she hasn't forgotten. → She {{*can't|mustn't|needn't}} have forgotten." },
      { id: "neednothave", t: "It wasn't necessary to book, but we did. → We need not {{*have|had|to}} booked." },
      { id: "hadbetternot", t: "Don't be late, or you'll be in trouble. → You had better {{*not|don't|no}} be late." },
      { id: "likeme", t: "Shall I help you? → Would you like {{*me|I|my}} to help you?" },
      { id: "cutdown", t: "Eat less sugar. → Cut {{*down|out|off}} on sugar." },
      { id: "musthave", t: "I'm sure they've left. → They {{*must|can't|should}} have left." },
      { id: "neverused", t: "He wasn't in the habit of reading. → He never {{*used|use|was used}} to read." },
      { id: "mustnot", t: "Phones are not allowed in the exam. → You {{*must|don't have to|needn't}} not use phones in the exam." },
      { id: "impression", t: "Perhaps he thought you were busy. → He may have been under the {{*impression|idea|thought}} that you were busy." },
      { id: "shouldnthave", t: "It was wrong of you to shout. → You {{*shouldn't|mustn't|needn't}} have shouted." },
      { id: "doesnthave", t: "You're not obliged to come. → You don't {{*have|must|need}} to come." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.",
    items: [
      { id: "canthave", t: "I'm sure he hasn't refused such a good offer. ^TURNED^ → He [[can't have turned down/cannot have turned down]] such a good offer." },
      { id: "neednothave", t: "There was no need for the climbers to bring so many supplies. ^NOT^ → The climbers [[need not have brought]] so many supplies." },
      { id: "hadbetternot", t: "If I were you, I wouldn't stay in the sun without sunscreen. ^HAD^ → You [[had better not stay]] in the sun without sunscreen." },
      { id: "likeme", t: "Shall I water the plants for you? ^LIKE^ → Would [[you like me to water]] the plants for you?" },
      { id: "cutdown", t: "It is necessary that he doesn't eat so many sweets. ^CUT^ → He [[needs to cut down on/must cut down on]] sweets." },
      { id: "musthave", t: "I expect that she has invited everyone to her party. ^MUST^ → She [[must have invited everyone]] to her party." },
      { id: "neverused", t: "As a child, David was never in the habit of eating cornflakes. ^USED^ → As a child, David [[never used to eat]] cornflakes." },
      { id: "mustnot", t: "Smoking is not allowed in the building. ^MUST^ → You [[must not smoke/mustn't smoke]] in the building." },
      { id: "impression", t: "Perhaps Julie thought that you would check the report. ^IMPRESSION^ → Julie may [[have been under the impression]] that you would check the report." },
      { id: "shouldnthave", t: "It was wrong of you to steal that book. ^SHOULD^ → You [[should not have stolen/shouldn't have stolen]] that book." },
      { id: "doesnthave", t: "She is not obliged to cook if she doesn't have time. ^HAVE^ → She [[doesn't have to cook/does not have to cook]] if she doesn't have time." }
    ],
    note: "Contractions count as two words: can't = can not. Check that you have used between two and five words." },
  { type: "tf", title: "Same meaning?", short: "Same meaning", instr: "Does the second sentence mean the same as the first, and is it correct?",
    items: [
      { id: "canthave", t: "I'm sure he didn't lie. → He can't have lied.", ok: true },
      { id: "mustnot", t: "Swimming is not allowed. → You don't have to swim.", ok: false, fix: "You must not swim. (don't have to = не обязан)" },
      { id: "doesnthave", t: "He isn't obliged to work on Sundays. → He doesn't have to work on Sundays.", ok: true },
      { id: "likeme", t: "Shall I carry your bag? → Would you like me to carry your bag?", ok: true },
      { id: "neverused", t: "He was never in the habit of smoking. → He never used to smoking.", ok: false, fix: "He never used to smoke." },
      { id: "shouldnthave", t: "It was wrong of you to lie. → You mustn't have lied.", ok: false, fix: "You shouldn't have lied." },
      { id: "musthave", t: "I expect they have arrived. → They must have arrived.", ok: true },
      { id: "hadbetternot", t: "If I were you, I wouldn't go. → You'd better not go.", ok: true },
      { id: "impression", t: "Perhaps she thought it was free. → She may have been under the impression that it was free.", ok: true }
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      { id: "canthave", q: "(I'm sure she hasn't refused the job.)", s: "She can't have turned down the job." },
      { id: "likeme", q: "(Shall I open the window?)", s: "Would you like me to open the window?" },
      { id: "musthave", q: "(I expect he has finished.)", s: "He must have finished." },
      { id: "shouldnthave", q: "(It was wrong of you to shout.)", s: "You should not have shouted." },
      { id: "doesnthave", q: "(He isn't obliged to come.)", s: "He doesn't have to come." },
      { id: "neednothave", q: "(There was no need for us to hurry, but we did.)", s: "We need not have hurried." },
      { id: "cutdown", q: "(You should eat less sugar.)", s: "You should cut down on sugar." }
    ] }
];
