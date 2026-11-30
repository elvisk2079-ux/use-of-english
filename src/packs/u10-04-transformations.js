// TITLE: Need Not Have Brought
// EYEBROW: Use of English B2 · Unit 10 · Review · Section 1 · Key word transformations
// SUB: Eight patterns from the review transformations: it is forbidden to, need not have done, had sth broken into, by ourselves, didn't succeed in, is expected to set up, seems to be, must have done. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u10-kwt" };
const P = [
  { id: "forbidden", phrase: "It's against the law. → It is forbidden to…", ru: "запрещено" },
  { id: "neednt", phrase: "There was no need for you to… → You need not have…", ru: "можно было не делать (но сделал)" },
  { id: "brokeninto", phrase: "A burglar entered his flat. → He had his flat broken into.", ru: "к нему вломились" },
  { id: "byourselves", phrase: "No one helped us. → We did it by ourselves.", ru: "сами" },
  { id: "succeed", phrase: "He failed to… → He didn't succeed in …ing", ru: "не удалось" },
  { id: "expected", phrase: "People expect her to… → She is expected to…", ru: "от неё ожидают" },
  { id: "seems", phrase: "I get the impression that… → He seems to be…", ru: "кажется, что он…" },
  { id: "musthave", phrase: "I believe she did it. → She must have done it.", ru: "наверное, сделала" }
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "forbidden", q: "Smoking in the building is against the rules.", o: ["It is forbidden to smoke in the building.", "It is forbidden smoking in the building.", "It forbids to smoke in the building.", "It is forbid to smoke in the building."] },
      { id: "neednt", q: "There was no need for you to cook – we ate out.", o: ["You need not have cooked – we ate out.", "You must not have cooked – we ate out.", "You didn't need cook – we ate out.", "You need not cook – we ate out."] },
      { id: "brokeninto", q: "Someone broke into Anna's car last night.", o: ["Anna had her car broken into last night.", "Anna broke into her car last night.", "Anna had broken into her car last night.", "Anna's car had her broken into last night."] },
      { id: "byourselves", q: "Nobody helped us paint the fence.", o: ["We painted the fence by ourselves.", "We painted the fence by us.", "We painted ourselves the fence.", "We painted the fence on ourselves."] },
      { id: "succeed", q: "She failed to find her keys.", o: ["She didn't succeed in finding her keys.", "She didn't succeed to find her keys.", "She didn't succeed finding her keys.", "She succeeded in not finding her keys."] },
      { id: "expected", q: "People expect him to win the race.", o: ["He is expected to win the race.", "He is expected winning the race.", "He expects to win the race.", "It is expected him to win the race."] },
      { id: "seems", q: "I get the impression that Tom is tired.", o: ["Tom seems to be tired.", "Tom seems being tired.", "Tom is seemed to be tired.", "Tom seems that he is tired."] },
      { id: "musthave", q: "I'm sure he locked the door.", o: ["He must have locked the door.", "He must locked the door.", "He can't have locked the door.", "He must had locked the door."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "forbidden", t: "You mustn't park here. → It is {{*forbidden|forbid|forbidding}} to park here." },
      { id: "neednt", t: "It wasn't necessary to bring food. → You {{*needn't|mustn't|couldn't}} have brought food." },
      { id: "brokeninto", t: "A thief entered our house. → We had our house {{*broken|break|breaking}} into." },
      { id: "byourselves", t: "Nobody helped us. → We did it all by {{*ourselves|ourself|us}}." },
      { id: "succeed", t: "He failed to pass. → He didn't succeed {{*in|to|at}} passing." },
      { id: "expected", t: "They expect the film to be a hit. → The film is {{*expected|expecting|expect}} to be a hit." },
      { id: "seems", t: "It looks as if she is upset. → She {{*seems|seem|is seemed}} to be upset." },
      { id: "musthave", t: "I'm sure they forgot. → They must {{*have|had|has}} forgotten." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.",
    items: [
      { id: "forbidden", t: "Cycling in the park is against the rules. ^FORBIDDEN^ → It [[is forbidden to cycle]] in the park." },
      { id: "neednt", t: "There was no need for you to buy a present. ^NOT^ → You [[need not have bought/needn't have bought]] a present." },
      { id: "brokeninto", t: "Thieves entered the Browns' garage on Sunday. ^INTO^ → The Browns [[had their garage broken into]] on Sunday." },
      { id: "byourselves", t: "Nobody helped us decorate the hall. ^BY^ → We [[decorated the hall by ourselves]]." },
      { id: "succeed", t: "They failed to reach the top. ^SUCCEED^ → They [[didn't succeed in reaching/did not succeed in reaching]] the top." },
      { id: "expected", t: "People expect him to open his own café soon. ^SET^ → He [[is expected to set up]] his own café soon." },
      { id: "seems", t: "I get the impression that Mark is angry about something. ^SEEMS^ → Mark [[seems to be angry/seems angry]] about something." },
      { id: "musthave", t: "I believe she left her bag on the bus. ^MUST^ → She [[must have left her bag]] on the bus." }
    ],
    note: "In the exam, contractions count as two words: needn't = need not." },
  { type: "tf", title: "Same meaning?", short: "Same meaning", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      { id: "forbidden", t: "You can't swim here by law. → It is forbidden to swim here.", ok: true },
      { id: "neednt", t: "There was no need to call. → You mustn't have called.", ok: false, fix: "You needn't have called." },
      { id: "brokeninto", t: "Someone broke into his office. → He had broken into his office.", ok: false, fix: "He had his office broken into." },
      { id: "byourselves", t: "No one helped us. → We did it by ourselves.", ok: true },
      { id: "succeed", t: "I failed to open it. → I didn't succeed to open it.", ok: false, fix: "I didn't succeed in opening it." },
      { id: "expected", t: "People expect her to win. → She is expected to win.", ok: true },
      { id: "seems", t: "I think he's busy. → He seems to be busy.", ok: true },
      { id: "musthave", t: "I'm sure she heard us. → She must have heard us.", ok: true }
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      { id: "forbidden", q: "(Feeding the animals is against the rules.)", s: "It is forbidden to feed the animals." },
      { id: "neednt", q: "(There was no need for you to wait.)", s: "You needn't have waited." },
      { id: "brokeninto", q: "(Someone broke into our flat.)", s: "We had our flat broken into." },
      { id: "byourselves", q: "(Nobody helped us.)", s: "We did it by ourselves." },
      { id: "succeed", q: "(He failed to fix the car.)", s: "He didn't succeed in fixing the car." },
      { id: "expected", q: "(People expect the team to win.)", s: "The team is expected to win." },
      { id: "seems", q: "(I get the impression that she's happy.)", s: "She seems to be happy." },
      { id: "musthave", q: "(I believe he missed the bus.)", s: "He must have missed the bus." }
    ] }
];
