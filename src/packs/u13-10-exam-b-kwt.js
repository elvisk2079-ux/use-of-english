// TITLE: If Only We Could Visit
// EYEBROW: Use of English B2 · Unit 13 · Examination Practice B (Section 1) · Key word transformations
// SUB: The nine patterns from the Unit 13 exam transformations: it's about time you paid back, we wish we had installed, as if he had studied, would rather not play, if only we could, prefers to sing rather than play, would rather not have spent, I'd rather you didn't let me down, I wish he didn't complain. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u13-examB" };
const P = [
  {"id": "payback", "phrase": "You ought to return the money. → It's about time you paid back the money.", "ru": "пора вернуть"},
  {"id": "installed", "phrase": "We regret not having installed… → We wish we had installed…", "ru": "жалеем, что не установили"},
  {"id": "asifstudied", "phrase": "you'd think he had studied it → He spoke as if he had studied it", "ru": "говорил так, будто изучал"},
  {"id": "ratherplay", "phrase": "doesn't feel like playing → would rather not play", "ru": "не хочется"},
  {"id": "ifonly", "phrase": "It's a pity we can't visit… → If only we could visit…", "ru": "если бы только мы могли"},
  {"id": "ratherthan", "phrase": "doesn't like A as much as B → prefers to do B rather than A", "ru": "предпочитает … а не …"},
  {"id": "rathernothave", "phrase": "didn't want to spend…, but he did → would rather not have spent", "ru": "лучше бы не проводил"},
  {"id": "letdown", "phrase": "Please don't disappoint me. → I'd rather you didn't let me down.", "ru": "лучше бы ты меня не подводил"},
  {"id": "wishhe", "phrase": "I can't stand him complaining. → I wish he didn't / wouldn't complain.", "ru": "хоть бы он не жаловался"}
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "payback", q: "You should return my book.", o: ["It's about time you gave back my book.", "It's about time you give back my book.", "It's about time for you gave back my book.", "It's about time you have given back my book."] },
      { id: "installed", q: "We regret not having bought insurance.", o: ["We wish we had bought insurance.", "We wish we bought insurance.", "We wish we have bought insurance.", "We wish we would buy insurance."] },
      { id: "asifstudied", q: "If you heard her, you'd think she had lived in Paris.", o: ["She talks as if she had lived in Paris.", "She talks as if she lives in Paris for years.", "She talks as if she has lived in Paris.", "She talks like if she had lived in Paris."] },
      { id: "ratherplay", q: "I don't feel like cooking tonight.", o: ["I'd rather not cook tonight.", "I'd rather not to cook tonight.", "I'd rather don't cook tonight.", "I'd not rather cook tonight."] },
      { id: "ifonly", q: "It's a pity we can't stay longer.", o: ["If only we could stay longer.", "If only we can stay longer.", "If only we would stay longer.", "If only could we stay longer."] },
      { id: "ratherthan", q: "Max doesn't like cycling as much as running.", o: ["Max prefers to run rather than cycle.", "Max prefers to run rather than cycling.", "Max prefers run rather than cycle.", "Max prefers to run than to cycle."] },
      { id: "rathernothave", q: "She didn't want to go to the party, but she went.", o: ["She would rather not have gone to the party.", "She would rather not go to the party yesterday.", "She would rather not to have gone to the party.", "She had rather not gone to the party."] },
      { id: "letdown", q: "Please don't call me after ten.", o: ["I'd rather you didn't call me after ten.", "I'd rather you don't call me after ten.", "I'd rather you not call me after ten.", "I'd rather not you called me after ten."] },
      { id: "wishhe", q: "I hate it when my brother takes my things.", o: ["I wish my brother wouldn't take my things.", "I wish my brother won't take my things.", "I wish my brother doesn't take my things.", "I wish I wouldn't take my brother's things."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "payback", t: "You ought to repay the loan. → It's time you {{*paid|pay|will pay}} back the loan." },
      { id: "installed", t: "I regret not studying harder. → I wish I {{*had|have|would}} studied harder." },
      { id: "asifstudied", t: "You'd think he had seen a ghost. → He looked as {{*if|so|well}} he had seen a ghost." },
      { id: "ratherplay", t: "She doesn't feel like going out. → She would rather {{*not go|not to go|don't go}} out." },
      { id: "ifonly", t: "It's a pity I can't drive. → If only I {{*could|can|would}} drive." },
      { id: "ratherthan", t: "Ann likes reading more than watching TV. → Ann prefers to read rather {{*than|to|from}} watch TV." },
      { id: "rathernothave", t: "I didn't want to eat there, but I did. → I'd rather not {{*have eaten|eat|ate}} there." },
      { id: "letdown", t: "Please don't disappoint us. → I'd rather you didn't let us {{*down|out|off}}." },
      { id: "wishhe", t: "I can't stand her shouting. → I wish she {{*wouldn't|won't|doesn't}} shout." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.", note: "In the exam, contractions count as two words.",
    items: [
      { id: "payback", t: "You ought to return the money you borrowed. ^BACK^ → It's about time [[you paid back/you gave back]] the money you borrowed." },
      { id: "installed", t: "They regret not having taken photos. ^WISH^ → They [[wish they had taken]] photos." },
      { id: "asifstudied", t: "If you had heard him, you'd think he had been there. ^IF^ → He spoke [[as if he had been]] there." },
      { id: "ratherplay", t: "Tom doesn't feel like swimming today. ^RATHER^ → Tom [[would rather not swim]] today." },
      { id: "ifonly", t: "It's a pity we can't go to the concert. ^ONLY^ → [[If only we could go]] to the concert." },
      { id: "ratherthan", t: "Julie doesn't like dancing as much as singing. ^RATHER^ → Julie prefers [[to sing rather than]] dance." },
      { id: "rathernothave", t: "He didn't want to work on Sunday, but he did. ^RATHER^ → He [[would rather not have worked]] on Sunday." },
      { id: "letdown", t: "Please don't disappoint me again. ^LET^ → I'd rather you [[didn't let me down]] again." },
      { id: "wishhe", t: "I can't stand Ben being late all the time. ^WISH^ → [[I wish Ben wasn't/I wish Ben weren't]] late all the time." }
    ] },
  { type: "tf", title: "Same meaning?", short: "Right or wrong", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      {"id": "payback", "t": "You should pay me back. → It's time you paid me back.", "ok": true},
      {"id": "installed", "t": "I regret selling my bike. → I wish I hadn't sold my bike.", "ok": true},
      {"id": "asifstudied", "t": "You'd think she was the boss. → She acts as if she were the boss.", "ok": true},
      {"id": "ratherplay", "t": "He doesn't feel like talking. → He'd rather not talk.", "ok": true},
      {"id": "ifonly", "t": "It's a pity we can't come. → If only we could come.", "ok": true},
      {"id": "ratherthan", "t": "He likes tea more than coffee. → He prefers to drink tea rather than coffee.", "ok": true},
      {"id": "rathernothave", "t": "I didn't want to come, but I did. → I'd rather not have come.", "ok": true},
      {"id": "letdown", "t": "Please don't be late. → I'd rather you weren't late.", "ok": true},
      {"id": "wishhe", "t": "I can't stand the noise. → I wish it were quieter.", "ok": true}
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      {"id": "payback", "q": "(You ought to return the money.)", "s": "It's about time you paid back the money."},
      {"id": "installed", "q": "(We regret not having installed an alarm system.)", "s": "We wish we had installed an alarm system."},
      {"id": "asifstudied", "q": "(If you heard him, you'd think he had studied the subject.)", "s": "He spoke as if he had studied the subject."},
      {"id": "ratherplay", "q": "(Dennis doesn't feel like playing football today.)", "s": "Dennis would rather not play football today."},
      {"id": "ifonly", "q": "(It's a pity we can't visit the gallery.)", "s": "If only we could visit the gallery."},
      {"id": "ratherthan", "q": "(Julie doesn't like playing the guitar as much as she likes singing.)", "s": "Julie prefers to sing rather than play the guitar."},
      {"id": "rathernothave", "q": "(Michael didn't want to spend his holidays in London, but he did.)", "s": "Michael would rather not have spent his holidays in London."},
      {"id": "letdown", "q": "(Please don't disappoint me this time.)", "s": "I'd rather you didn't let me down this time."},
      {"id": "wishhe", "q": "(I can't stand Ronnie complaining about everything.)", "s": "I wish Ronnie didn't complain about everything."}
    ] }
];
