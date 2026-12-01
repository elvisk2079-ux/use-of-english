// TITLE: Had He Not Been Wearing
// EYEBROW: Use of English B2 · Unit 15 · Review · Section 1 · Key word transformations
// SUB: Eight patterns from the review transformations: so as not to, suggested taking part, looked as though, despite being a heavy smoker, in case you get lost, it's time they knocked down, wanted to know whether, could have been injured had he not. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u15-kwt" };
const P = [
  {"id": "soas", "phrase": "… because we didn't want to … → so as not to …", "ru": "чтобы не"},
  {"id": "part", "phrase": "“Why don't we participate?” → She suggested taking part / that we take part…", "ru": "предложил принять участие"},
  {"id": "though", "phrase": "you'd assume they had seen a ghost → They looked as though they had seen a ghost.", "ru": "выглядели так, будто"},
  {"id": "smoker", "phrase": "Although he smokes heavily → Despite being a heavy smoker", "ru": "несмотря на то, что он много курит"},
  {"id": "incase", "phrase": "You might get lost, so take your phone. → Take your phone in case you get lost.", "ru": "на случай если"},
  {"id": "time", "phrase": "They had better demolish… → It's time they knocked down…", "ru": "пора бы снести"},
  {"id": "whether", "phrase": "“Do you speak Spanish?” he asked. → He wanted to know whether she spoke Spanish.", "ru": "хотел узнать, говорит ли"},
  {"id": "injured", "phrase": "… was wearing protection, so he wasn't badly hurt → He could have been injured had he not been wearing…", "ru": "мог бы пострадать, если бы не"}
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "soas", q: "We left early because we didn't want to miss the start.", o: ["We left early so as not to miss the start.", "We left early so as to not miss the start.", "We left early for not to miss the start.", "We left early so not as to miss the start."] },
      { id: "part", q: "“Why don't we join the club?” said Lisa.", o: ["Lisa suggested joining the club.", "Lisa suggested to join the club.", "Lisa suggested us to join the club.", "Lisa suggested join the club."] },
      { id: "though", q: "By her face, you'd think she had won the lottery.", o: ["She looked as though she had won the lottery.", "She looked as though she won the lottery tomorrow.", "She looked as though had she won the lottery.", "She looked though she had won the lottery."] },
      { id: "smoker", q: "Although she eats a lot, she's very thin.", o: ["Despite eating a lot, she's very thin.", "Despite she eats a lot, she's very thin.", "Despite of eating a lot, she's very thin.", "Despite eat a lot, she's very thin."] },
      { id: "incase", q: "You might get hungry, so take a snack.", o: ["Take a snack in case you get hungry.", "Take a snack in case you will get hungry.", "Take a snack unless you get hungry.", "Take a snack in case of you get hungry."] },
      { id: "time", q: "They should repair the old bridge.", o: ["It's time they repaired the old bridge.", "It's time they repair the old bridge.", "It's time for they repaired the old bridge.", "It's time they have repaired the old bridge."] },
      { id: "whether", q: "“Are you coming?” Tom asked me.", o: ["Tom wanted to know whether I was coming.", "Tom wanted to know whether was I coming.", "Tom wanted to know am I coming.", "Tom wanted to know whether I am coming yesterday."] },
      { id: "injured", q: "Luckily, she was wearing a seat belt, so she wasn't hurt.", o: ["She could have been hurt had she not been wearing a seat belt.", "She could be hurt had she not worn a seat belt yesterday.", "She could have been hurt if she has not worn a seat belt.", "She could have hurt had she not been wearing a seat belt."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "soas", t: "I whispered because I didn't want to wake her. → I whispered so as {{*not to|to not|not}} wake her." },
      { id: "part", t: "“Let's enter the race.” → He suggested {{*taking|to take|take}} part in the race." },
      { id: "though", t: "You'd think he hadn't slept. → He looked as {{*though|well|so}} he hadn't slept." },
      { id: "smoker", t: "Although he drives fast, he's never had an accident. → Despite being a fast {{*driver|drive|driving}}, he's never had an accident." },
      { id: "incase", t: "It might rain, so take a coat. → Take a coat in case it {{*rains|will rain|rained}}." },
      { id: "time", t: "They'd better pull down that wall. → It's time they {{*pulled|pull|will pull}} down that wall." },
      { id: "whether", t: "“Can you swim?” she asked. → She asked {{*whether|that|what}} I could swim." },
      { id: "injured", t: "Luckily he had a helmet. → He could have been killed {{*had|has|if}} he not had a helmet." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.", note: "In the exam, contractions count as two words.",
    items: [
      { id: "soas", t: "We took the back road because we didn't want to get stuck. ^AS^ → We took the back road [[so as not to]] get stuck." },
      { id: "part", t: "“Why don't we participate in the quiz?” said Ben. ^PART^ → Ben suggested [[taking part in/that we take part in]] the quiz." },
      { id: "though", t: "By his face, you'd assume he had heard bad news. ^THOUGH^ → He looked [[as though he had]] heard bad news." },
      { id: "smoker", t: "Although he smokes heavily, he won't see a doctor. ^SMOKER^ → Despite [[being a heavy smoker]], he won't see a doctor." },
      { id: "incase", t: "You might need money, so take your card. ^IN^ → Take your card [[in case you need]] money." },
      { id: "time", t: "The council had better demolish the old factory. ^DOWN^ → It's time the council [[knocked down/pulled down]] the old factory." },
      { id: "whether", t: "“Do you like jazz, Anna?” he asked. ^WHETHER^ → He wanted to know [[whether Anna liked]] jazz." },
      { id: "injured", t: "Fortunately, the cyclist wore a helmet, so he wasn't badly hurt. ^INJURED^ → The cyclist [[could have been injured/would have been injured]] had he not worn a helmet." }
    ] },
  { type: "tf", title: "Same meaning?", short: "Right or wrong", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      {"id": "soas", "t": "I left early because I didn't want to be late. → I left early so as not to be late.", "ok": true},
      {"id": "part", "t": "“Let's take part.” → She suggested that we take part.", "ok": true},
      {"id": "though", "t": "You'd think she was ill. → She looked as though she were ill.", "ok": true},
      {"id": "smoker", "t": "Although he's rich, he's mean. → Despite being rich, he's mean.", "ok": true},
      {"id": "incase", "t": "You might get cold. → Take a jumper in case you get cold.", "ok": true},
      {"id": "time", "t": "You'd better go. → It's time you went.", "ok": true},
      {"id": "whether", "t": "“Is it far?” → He asked whether it was far.", "ok": true},
      {"id": "injured", "t": "Luckily I had a map, so I didn't get lost. → I would have got lost had I not had a map.", "ok": true}
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      {"id": "soas", "q": "(We took the ring road because we didn't want to get caught in traffic.)", "s": "We took the ring road so as not to get caught in traffic."},
      {"id": "part", "q": "(“Why don't we participate in the game?” my friend said.)", "s": "My friend suggested taking part in the game."},
      {"id": "though", "q": "(By the look on their faces, you'd assume they had seen a ghost.)", "s": "They looked as though they had seen a ghost."},
      {"id": "smoker", "q": "(Although he smokes heavily, he refuses to see a doctor.)", "s": "Despite being a heavy smoker he refuses to see a doctor."},
      {"id": "incase", "q": "(You might get lost, so take your phone.)", "s": "Take your phone in case you get lost."},
      {"id": "time", "q": "(They had better demolish that old building.)", "s": "It's time they knocked down that old building."},
      {"id": "whether", "q": "(“Do you speak Spanish fluently, Vanessa?” he asked.)", "s": "He wanted to know whether Vanessa spoke Spanish fluently."},
      {"id": "injured", "q": "(Fortunately, he was wearing protective clothing, so he wasn't injured.)", "s": "He could have been injured had he not been wearing protective clothing."}
    ] }
];
