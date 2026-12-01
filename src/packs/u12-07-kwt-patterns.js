// TITLE: Should You See Harry
// EYEBROW: Use of English B2 · Unit 12 · Key Transformations
// SUB: Seven transformation patterns: if you see → should you see, if not → unless / or else, only if → provided / as long as / on condition that, if he hadn't helped → had he not / but for / without, might → in case, what would you do if → suppose. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u12-kwt" };
const P = [
  {"id": "should", "phrase": "If you see Harry, … → Should you see Harry, …", "ru": "инверсия с should"},
  {"id": "unless", "phrase": "If he doesn't study, he won't pass. → He won't pass unless he studies. / He must study, or else…", "ru": "если не / иначе"},
  {"id": "provided", "phrase": "only if → provided (that) / as long as / on condition that", "ru": "только при условии"},
  {"id": "hadnot", "phrase": "If he hadn't helped me → Had he not helped me / But for his help / Without his help", "ru": "если бы не его помощь"},
  {"id": "incase", "phrase": "We might go swimming, so bring… → Bring your swimsuit in case we go swimming.", "ru": "на случай если"},
  {"id": "suppose", "phrase": "What would you do if…? → Suppose / Supposing …, what would you do?", "ru": "предположим"},
  {"id": "were", "phrase": "What would you do if the lights went out? → … were the lights to go out?", "ru": "инверсия с were to"}
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "should", q: "If you see Anna, tell her to call me.", o: ["Should you see Anna, tell her to call me.", "Should you saw Anna, tell her to call me.", "If should you see Anna, tell her to call me.", "Would you see Anna, tell her to call me."] },
      { id: "unless", q: "If you don't hurry, you'll miss the bus.", o: ["You'll miss the bus unless you hurry.", "You'll miss the bus unless you don't hurry.", "You'll miss the bus if you hurry.", "You'll miss the bus in case you hurry."] },
      { id: "provided", q: "You can stay only if you are quiet.", o: ["You can stay as long as you are quiet.", "You can stay unless you are quiet.", "You can stay in case you are quiet.", "You can stay as long you are quiet."] },
      { id: "hadnot", q: "If she hadn't helped me, I would have failed.", o: ["But for her help, I would have failed.", "But her help, I would have failed.", "Without she helped me, I would have failed.", "Unless her help, I would have failed."] },
      { id: "incase", q: "It might rain, so take an umbrella.", o: ["Take an umbrella in case it rains.", "Take an umbrella in case it will rain.", "Take an umbrella unless it rains.", "Take an umbrella if it might rain."] },
      { id: "suppose", q: "What would you do if you found a wallet?", o: ["Suppose you found a wallet, what would you do?", "Suppose you find a wallet, what would you did?", "Supposing you would find a wallet, what would you do?", "Suppose to find a wallet, what would you do?"] },
      { id: "were", q: "If he asked me, I would say yes.", o: ["Were he to ask me, I would say yes.", "Was he to ask me, I would say yes.", "Were he ask me, I would say yes.", "If were he to ask me, I would say yes."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "should", t: "If you need anything, ask me. → {{*Should|Would|Had}} you need anything, ask me." },
      { id: "unless", t: "You must leave now, or {{*else|otherwise|not}} you'll be late." },
      { id: "provided", t: "Paying in cash gets you a discount. → You get a discount {{*provided|unless|despite}} you pay in cash." },
      { id: "hadnot", t: "If it hadn't been for the rain, we'd have gone. → {{*Had|Have|If}} it not been for the rain, we'd have gone." },
      { id: "incase", t: "The shop may be closed, so phone first. → Phone first in {{*case|order|fact}} the shop is closed." },
      { id: "suppose", t: "What would you do if you won? → {{*Supposing|Unless|Provided}} you won, what would you do?" },
      { id: "were", t: "If you were to win, what would you buy? → {{*Were|Was|Had}} you to win, what would you buy?" }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.", note: "In the exam, contractions count as two words.",
    items: [
      { id: "should", t: "If you have any problems, call this number. ^SHOULD^ → [[Should you have any]] problems, call this number." },
      { id: "unless", t: "If you don't apologise, she won't forgive you. ^UNLESS^ → She won't forgive you [[unless you apologise]]." },
      { id: "provided", t: "You'll get the job only if you pass the test. ^CONDITION^ → You'll get the job [[on condition that you]] pass the test." },
      { id: "hadnot", t: "If Sam hadn't helped me, I wouldn't have finished. ^HAD^ → [[Had Sam not helped]] me, I wouldn't have finished." },
      { id: "incase", t: "You may get hungry, so take a sandwich. ^CASE^ → Take a sandwich [[in case you get]] hungry." },
      { id: "suppose", t: "What would you do if the car broke down? ^SUPPOSE^ → [[Suppose the car broke]] down, what would you do?" },
      { id: "were", t: "If she lost her job, she would move. ^WERE^ → [[Were she to lose]] her job, she would move." }
    ] },
  { type: "tf", title: "Same meaning?", short: "Right or wrong", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      {"id": "should", "t": "If you see Tom, say hi. → Should you see Tom, say hi.", "ok": true},
      {"id": "unless", "t": "If it doesn't rain, we'll go. → We'll go unless it rains.", "ok": true},
      {"id": "provided", "t": "Only if you finish your homework can you go out. → You can go out as long as you finish your homework.", "ok": true},
      {"id": "hadnot", "t": "If you hadn't warned us, we'd have got lost. → Without your warning, we'd have got lost.", "ok": true},
      {"id": "incase", "t": "It may snow, so take boots. → Take boots in case it snows.", "ok": true},
      {"id": "suppose", "t": "What would you do if you lost your keys? → Supposing you lost your keys, what would you do?", "ok": true},
      {"id": "were", "t": "If they offered me the job, I'd take it. → Were they to offer me the job, I'd take it.", "ok": true}
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      {"id": "should", "q": "(If you need help, call me.)", "s": "Should you need help call me."},
      {"id": "unless", "q": "(If you don't study, you won't pass.)", "s": "You won't pass unless you study."},
      {"id": "provided", "q": "(You can borrow it only if you return it.)", "s": "You can borrow it as long as you return it."},
      {"id": "hadnot", "q": "(If he hadn't helped me, I would have failed.)", "s": "But for his help I would have failed."},
      {"id": "incase", "q": "(You might need some money, so take some.)", "s": "Take some money in case you need it."},
      {"id": "suppose", "q": "(What would you say if you met a famous actor?)", "s": "Suppose you met a famous actor what would you say?"},
      {"id": "were", "q": "(If I won, I would buy a house.)", "s": "Were I to win I would buy a house."}
    ] }
];
