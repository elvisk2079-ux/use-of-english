// TITLE: Such a Lot of Traffic
// EYEBROW: Use of English B2 · Unit 11 · Examination Practice B (Section 1) · Key word transformations
// SUB: The ten patterns from the Unit 11 exam transformations: despite being suspicious of, no matter how, such a lot of, due to the risk, so difficult that, with the aim of, so as not to, take pride in, such a … that, so that … doesn't. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u11-examB" };
const P = [
  {"id": "suspicious", "phrase": "Although they suspected him → Despite being suspicious of him", "ru": "несмотря на подозрения"},
  {"id": "nomatter", "phrase": "However busy she is → no matter how busy she is", "ru": "как бы ни"},
  {"id": "alot", "phrase": "so much traffic that → such a lot of traffic that", "ru": "так много … что"},
  {"id": "risk", "phrase": "because it was considered risky → due to the risk involved", "ru": "из-за риска"},
  {"id": "sodifficult", "phrase": "not easy enough for them to do → so difficult that they couldn't do it", "ru": "так трудно, что не смогли"},
  {"id": "aim", "phrase": "wants to buy, so he saves → saving with the aim of buying", "ru": "с целью купить"},
  {"id": "soas", "phrase": "to avoid hitting → so as not to hit", "ru": "чтобы не"},
  {"id": "pride", "phrase": "He is proud of his work, but… → Even though he takes pride in his work, …", "ru": "хотя он гордится"},
  {"id": "suchthat", "phrase": "so frightful that → such a frightful accident that", "ru": "такой … что"},
  {"id": "sothat", "phrase": "in order not to wake up late → so that he doesn't wake up late", "ru": "чтобы не"}
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "suspicious", q: "Although the teacher suspected the boy, she said nothing.", o: ["Despite being suspicious of the boy, the teacher said nothing.", "Despite suspicious of the boy, the teacher said nothing.", "Despite she was suspicious of the boy, the teacher said nothing.", "Despite being suspicious about of the boy, the teacher said nothing."] },
      { id: "nomatter", q: "However tired he is, he always reads to his kids.", o: ["He always reads to his kids, no matter how tired he is.", "He always reads to his kids, no matter tired he is.", "He always reads to his kids, no matter how he is tired.", "He always reads to his kids, how tired no matter he is."] },
      { id: "alot", q: "There was so much snow that the school closed.", o: ["There was such a lot of snow that the school closed.", "There was so a lot of snow that the school closed.", "There was such lot of snow that the school closed.", "There was such a lots of snow that the school closed."] },
      { id: "risk", q: "The trip was cancelled because it was considered dangerous.", o: ["The trip was cancelled due to the danger involved.", "The trip was cancelled due to it was dangerous.", "The trip was cancelled due the danger involved.", "The trip was cancelled because of dangerous."] },
      { id: "sodifficult", q: "The test wasn't easy enough for us to finish.", o: ["The test was so difficult that we couldn't finish it.", "The test was so difficult that we couldn't finish.", "The test was such difficult that we couldn't finish it.", "The test was too difficult that we couldn't finish it."] },
      { id: "aim", q: "She wants to travel, so she's learning Spanish.", o: ["She's learning Spanish with the aim of travelling.", "She's learning Spanish with the aim to travel.", "She's learning Spanish with the aim travelling.", "She's learning Spanish aim of travelling."] },
      { id: "soas", q: "He turned left to avoid hitting the dog.", o: ["He turned left so as not to hit the dog.", "He turned left so as to not hit the dog.", "He turned left so not as to hit the dog.", "He turned left as not to hit the dog."] },
      { id: "pride", q: "She's proud of her garden, but she isn't boastful.", o: ["Even though she takes pride in her garden, she isn't boastful.", "Even though she takes pride of her garden, she isn't boastful.", "Even she takes pride in her garden, she isn't boastful.", "Even though takes pride in her garden, she isn't boastful."] },
      { id: "suchthat", q: "That storm was so terrible that we'll never forget it.", o: ["It was such a terrible storm that we'll never forget it.", "It was so a terrible storm that we'll never forget it.", "It was such terrible storm that we'll never forget it.", "It was a such terrible storm that we'll never forget it."] },
      { id: "sothat", q: "I set an alarm in order not to oversleep.", o: ["I set an alarm so that I don't oversleep.", "I set an alarm so that I not oversleep.", "I set an alarm so that don't oversleep.", "I set an alarm so I that don't oversleep."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "suspicious", t: "Although we suspected her, we trusted her. → Despite being suspicious {{*of|for|about of}} her, we trusted her." },
      { id: "nomatter", t: "However hard it is, I'll finish. → I'll finish, no {{*matter|mind|way}} how hard it is." },
      { id: "alot", t: "There was so much food that we couldn't finish it. → There was such a {{*lot|many|much}} of food that we couldn't finish it." },
      { id: "risk", t: "The climb was stopped because it was risky. → The climb was stopped due {{*to|of|for}} the risk involved." },
      { id: "sodifficult", t: "The book wasn't easy enough for me to read. → The book was {{*so|such|too}} difficult that I couldn't read it." },
      { id: "aim", t: "He wants to win, so he trains every day. → He trains every day with the aim of {{*winning|win|to win}}." },
      { id: "soas", t: "She whispered to avoid waking the baby. → She whispered so as {{*not to|to not|not}} wake the baby." },
      { id: "pride", t: "He's proud of his team, but he's modest. → Even though he takes pride {{*in|of|for}} his team, he's modest." },
      { id: "suchthat", t: "The concert was so good that I went again. → It was {{*such a|so|such}} good concert that I went again." },
      { id: "sothat", t: "She makes a list in order not to forget anything. → She makes a list so that she {{*doesn't|won't to|not}} forget anything." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.", note: "In the exam, contractions count as two words.",
    items: [
      { id: "suspicious", t: "Although the guards suspected the man, they let him in. ^SUSPICIOUS^ → Despite [[being suspicious of]] the man, the guards let him in." },
      { id: "nomatter", t: "However cold it is, she goes swimming. ^MATTER^ → She goes swimming, [[no matter how cold]] it is." },
      { id: "alot", t: "There was so much noise that I couldn't sleep. ^LOT^ → There was [[such a lot of]] noise that I couldn't sleep." },
      { id: "risk", t: "The match was called off because it was considered risky. ^DUE^ → The match was called off [[due to the risk]] involved." },
      { id: "sodifficult", t: "The task was not easy enough for the kids to do. ^SO^ → The task [[was so difficult that]] the kids couldn't do it." },
      { id: "aim", t: "She wants to buy a bike, so she's saving. ^AIM^ → She's saving [[with the aim of buying]] a bike." },
      { id: "soas", t: "He braked to avoid hitting the cat. ^AS^ → He braked [[so as not to hit]] the cat." },
      { id: "pride", t: "She is proud of her work, but she isn't arrogant. ^PRIDE^ → Even though she [[takes pride in her]] work, she isn't arrogant." },
      { id: "suchthat", t: "That day was so exciting that I'll never forget it. ^SUCH^ → It was [[such an exciting day that]] I'll never forget it." },
      { id: "sothat", t: "He takes notes in order not to forget. ^THAT^ → He takes notes [[so that he doesn't]] forget." }
    ] },
  { type: "tf", title: "Same meaning?", short: "Right or wrong", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      {"id": "suspicious", "t": "Although I suspected him, I lent him money. → Despite suspecting him, I lent him money.", "ok": true},
      {"id": "nomatter", "t": "However late it is, call me. → No matter how late it is, call me.", "ok": true},
      {"id": "alot", "t": "There was so much rain that the road flooded. → There was such a lot of rain that the road flooded.", "ok": true},
      {"id": "risk", "t": "The race was cancelled because of the risk. → The race was cancelled due to the risk involved.", "ok": true},
      {"id": "sodifficult", "t": "The maths problem wasn't easy enough for him to solve. → It was so difficult that he couldn't solve it.", "ok": true},
      {"id": "aim", "t": "He's studying with the aim of becoming a doctor.", "ok": true},
      {"id": "soas", "t": "I left early to avoid missing the bus. → I left early so as not to miss the bus.", "ok": true},
      {"id": "pride", "t": "He is proud of his cooking. → He takes pride in his cooking.", "ok": true},
      {"id": "suchthat", "t": "The film was so sad that we cried. → It was such sad film that we cried.", "ok": false, "fix": "It was such a sad film that we cried."},
      {"id": "sothat", "t": "I wrote it down in order not to forget. → I wrote it down so that I wouldn't forget.", "ok": true}
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      {"id": "suspicious", "q": "(Although the police suspected him, they let him go.)", "s": "Despite being suspicious of him the police let him go."},
      {"id": "nomatter", "q": "(However bad things are, she smiles.)", "s": "She smiles no matter how bad things are."},
      {"id": "alot", "q": "(There was so much homework that I stayed up late.)", "s": "There was such a lot of homework that I stayed up late."},
      {"id": "risk", "q": "(The flight was cancelled because it was considered risky.)", "s": "The flight was cancelled due to the risk involved."},
      {"id": "sodifficult", "q": "(The quiz wasn't easy enough for anyone to finish.)", "s": "The quiz was so difficult that nobody could finish it."},
      {"id": "aim", "q": "(They want to buy a car, so they are saving.)", "s": "They are saving with the aim of buying a car."},
      {"id": "soas", "q": "(I wrote it down to avoid forgetting it.)", "s": "I wrote it down so as not to forget it."},
      {"id": "pride", "q": "(He is proud of his work, but he is modest.)", "s": "Even though he takes pride in his work he is modest."},
      {"id": "suchthat", "q": "(The joke was so funny that we all laughed.)", "s": "It was such a funny joke that we all laughed."},
      {"id": "sothat", "q": "(He uses two alarms in order not to wake up late.)", "s": "He uses two alarms so that he doesn't wake up late."}
    ] }
];
