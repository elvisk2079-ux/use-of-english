// TITLE: The Same Age As
// EYEBROW: Use of English B2 · Practice Tests · FCE Test · Part 4 · Key word transformations
// SUB: Eight patterns from the FCE test transformations: as old as → the same age as, strongly advise → had better, might → in case, postpone → be put off, although → no matter how, “No, I won't” → refused to, if … not → unless, should → it's about time. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-t-kwt" };
const P = [
  {"id": "same", "phrase": "as old as → the same age as", "ru": "того же возраста"},
  {"id": "better", "phrase": "I'd strongly advise you to… → You had better…", "ru": "тебе лучше бы"},
  {"id": "incase", "phrase": "… because it might get colder → in case it gets colder", "ru": "на случай если"},
  {"id": "putoff", "phrase": "They had to postpone the match. → The match had to be put off.", "ru": "матч пришлось отложить"},
  {"id": "nomatter", "phrase": "Although he tries hard, he never wins. → … no matter how hard he tries.", "ru": "как бы он ни старался"},
  {"id": "refused", "phrase": "“No, I won't pick you up.” → He refused to pick him up.", "ru": "отказался"},
  {"id": "unless", "phrase": "You won't … if you don't … → You won't … unless you …", "ru": "если не"},
  {"id": "abouttime", "phrase": "You should learn… → It's about time you learnt…", "ru": "давно пора"}
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "same", q: "Tom is as tall as his dad.", o: ["Tom is the same height as his dad.", "Tom is the same height like his dad.", "Tom is the same tall as his dad.", "Tom has the same height than his dad."] },
      { id: "better", q: "I strongly advise you to call her.", o: ["You had better call her.", "You had better to call her.", "You had better calling her.", "You had better called her."] },
      { id: "incase", q: "Take a torch because it might get dark.", o: ["Take a torch in case it gets dark.", "Take a torch in case it will get dark.", "Take a torch in case of it gets dark.", "Take a torch unless it gets dark."] },
      { id: "putoff", q: "They had to postpone the concert.", o: ["The concert had to be put off.", "The concert had to put off.", "The concert had been put off to.", "The concert had to be put out."] },
      { id: "nomatter", q: "Although she practises a lot, she never improves.", o: ["She never improves, no matter how much she practises.", "She never improves, no matter how she practises much.", "She never improves, no matter much she practises.", "She never improves, how much no matter she practises."] },
      { id: "refused", q: "“No, I won't lend you my car,” Dad said to me.", o: ["Dad refused to lend me his car.", "Dad refused lending me his car.", "Dad refused me to lend his car.", "Dad refused that he lend me his car."] },
      { id: "unless", q: "You won't pass if you don't study.", o: ["You won't pass unless you study.", "You won't pass unless you don't study.", "You won't pass if you study.", "You won't pass unless you will study."] },
      { id: "abouttime", q: "You should learn to cook.", o: ["It's about time you learnt to cook.", "It's about time you learn to cook.", "It's about time for you learnt to cook.", "It's about time you have learnt to cook."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "same", t: "Anna is as old as me. → Anna is the same age {{*as|like|than}} me." },
      { id: "better", t: "I'd advise you to rest. → You'd better {{*rest|to rest|resting}}." },
      { id: "incase", t: "It might rain, so take a coat. → Take a coat in case it {{*rains|will rain|would rain}}." },
      { id: "putoff", t: "We postponed the trip. → The trip was put {{*off|out|away}}." },
      { id: "nomatter", t: "Although I try hard, I can't do it. → I can't do it, no matter how {{*hard|hardly|much hard}} I try." },
      { id: "refused", t: "“No, I won't help you.” → She refused {{*to help|helping|help}} me." },
      { id: "unless", t: "We'll miss the bus if we don't hurry. → We'll miss the bus {{*unless|if|in case}} we hurry." },
      { id: "abouttime", t: "You should find a job. → It's about time you {{*found|find|will find}} a job." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.", note: "In the exam, contractions count as two words.",
    items: [
      { id: "same", t: "My bag is as heavy as yours. ^SAME^ → My bag is [[the same weight as]] yours." },
      { id: "better", t: "I would strongly advise you to say sorry for being late. ^BETTER^ → You [[had better say sorry]] for being late." },
      { id: "incase", t: "Take some money because you might need a taxi. ^CASE^ → Take some money [[in case you need]] a taxi." },
      { id: "putoff", t: "They had to postpone the wedding until June. ^OFF^ → The wedding [[had to be put off]] until June." },
      { id: "nomatter", t: "Although he runs fast, he never wins. ^MATTER^ → He never wins, [[no matter how fast]] he runs." },
      { id: "refused", t: "“No, I won't give you a lift to school,” said Mum to Tom. ^REFUSED^ → Mum [[refused to give Tom]] a lift to school." },
      { id: "unless", t: "You won't get better if you don't rest. ^UNLESS^ → You won't get better [[unless you rest]]." },
      { id: "abouttime", t: "You should learn how to drive. ^ABOUT^ → It's [[about time you learnt/about time you learned]] how to drive." }
    ] },
  { type: "tf", title: "Same meaning?", short: "Right or wrong", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      {"id": "same", "t": "Judy is as old as Helen. → Judy is the same age as Helen.", "ok": true},
      {"id": "better", "t": "I advise you to leave. → You had better leave.", "ok": true},
      {"id": "incase", "t": "Take water because you might get thirsty. → Take water in case you get thirsty.", "ok": true},
      {"id": "putoff", "t": "They postponed the meeting. → The meeting was put off.", "ok": true},
      {"id": "nomatter", "t": "Although I study, I forget. → No matter how much I study, I forget.", "ok": true},
      {"id": "refused", "t": "“I won't come.” → He refused to come.", "ok": true},
      {"id": "unless", "t": "If you don't eat, you'll be hungry. → Unless you eat, you'll be hungry.", "ok": true},
      {"id": "abouttime", "t": "You should go to bed. → It's about time you went to bed.", "ok": true}
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      {"id": "same", "q": "(Judy is as old as Helen.)", "s": "Judy is the same age as Helen."},
      {"id": "better", "q": "(I would strongly advise you to apologise for your mistake.)", "s": "You had better apologise for your mistake."},
      {"id": "incase", "q": "(Take a coat because it might get colder in the evening.)", "s": "Take a coat in case it gets colder in the evening."},
      {"id": "putoff", "q": "(They had to postpone the match until Friday.)", "s": "The match had to be put off until Friday."},
      {"id": "nomatter", "q": "(Although he tries hard, he never wins a game.)", "s": "He never wins a game no matter how hard he tries."},
      {"id": "refused", "q": "(“No, I won't pick you up from the airport,” said Nick to James.)", "s": "Nick refused to pick James up from the airport."},
      {"id": "unless", "q": "(You won't become fitter if you don't exercise more.)", "s": "You won't become fitter unless you exercise more."},
      {"id": "abouttime", "q": "(You should learn how to operate the washing machine.)", "s": "It's about time you learnt how to operate the washing machine."}
    ] }
];
