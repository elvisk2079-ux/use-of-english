// TITLE: Accused of Stealing
// EYEBROW: Use of English B2 · Unit 14 · Examination Practice B (Section 1) · Key word transformations
// SUB: The eight patterns from the Unit 14 exam transformations: accused sb of stealing, advised sb to stop, told sb not to call off, apologised for not telling, do you know if, suggested that sb (should) try, insisted on cooking, wondered what he wanted. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u14-examB" };
const P = [
  {"id": "accused", "phrase": "“He stole my money!” → She accused him of stealing her money.", "ru": "обвинила в краже"},
  {"id": "advised", "phrase": "“I think you should stop…” → advised her to stop…", "ru": "посоветовала"},
  {"id": "calloff", "phrase": "“Don't cancel your trip.” → We told John not to call off his trip.", "ru": "сказали не отменять"},
  {"id": "apologised", "phrase": "“I'm sorry I didn't tell you.” → He apologised for not telling us.", "ru": "извинился, что не сказал"},
  {"id": "know", "phrase": "Is the gallery open? → Do you know if the gallery is open?", "ru": "вы не знаете, открыта ли"},
  {"id": "suggested", "phrase": "“Why don't you try on…?” → He suggested (that) Mary (should) try on…", "ru": "предложил примерить"},
  {"id": "insisted", "phrase": "“You must let me cook dinner.” → Anne insisted on cooking dinner.", "ru": "настояла на том, чтобы"},
  {"id": "wondered", "phrase": "“What does he want?” she asked herself. → She wondered what he wanted.", "ru": "ей было интересно, чего он хочет"}
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "accused", q: "“You broke my phone!” Lucy shouted at Sam.", o: ["Lucy accused Sam of breaking her phone.", "Lucy accused Sam for breaking her phone.", "Lucy accused Sam to break her phone.", "Lucy accused to Sam of breaking her phone."] },
      { id: "advised", q: "“I think you should sleep more,” my mum said to me.", o: ["My mum advised me to sleep more.", "My mum advised me sleeping more.", "My mum advised to me sleep more.", "My mum advised me sleep more."] },
      { id: "calloff", q: "“Don't cancel the party,” we said to Ann.", o: ["We told Ann not to call off the party.", "We told Ann don't call off the party.", "We told Ann not call off the party.", "We said Ann not to call off the party."] },
      { id: "apologised", q: "“I'm sorry I didn't call you,” Max said to me.", o: ["Max apologised for not calling me.", "Max apologised for didn't call me.", "Max apologised to not calling me.", "Max apologised me for not calling."] },
      { id: "know", q: "Is the bank open on Saturday?", o: ["Do you know if the bank is open on Saturday?", "Do you know is the bank open on Saturday?", "Do you know if is the bank open on Saturday?", "Do you know the bank is open if Saturday?"] },
      { id: "suggested", q: "“Why don't you call her?” Tom asked me.", o: ["Tom suggested that I should call her.", "Tom suggested me to call her.", "Tom suggested that I calling her.", "Tom suggested to call her me."] },
      { id: "insisted", q: "“You must let me pay,” said Paul.", o: ["Paul insisted on paying.", "Paul insisted to pay.", "Paul insisted on to pay.", "Paul insisted paying on."] },
      { id: "wondered", q: "“Where is my bag?” Ann asked herself.", o: ["Ann wondered where her bag was.", "Ann wondered where was her bag.", "Ann wondered where is her bag.", "Ann wondered if where her bag was."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "accused", t: "“You cheated!” → He accused me {{*of|for|about}} cheating." },
      { id: "advised", t: "“You should stop worrying.” → She advised me {{*to stop|stopping|stop}} worrying." },
      { id: "calloff", t: "“Don't cancel the match.” → They told us not to call {{*off|out|up}} the match." },
      { id: "apologised", t: "“Sorry I'm late.” → She apologised {{*for|about|of}} being late." },
      { id: "know", t: "Where is the station? → Do you know where the station {{*is|is it|does}}?" },
      { id: "suggested", t: "“Why don't we eat out?” → She suggested {{*eating|to eat|eat}} out." },
      { id: "insisted", t: "“I really must drive you home.” → He insisted {{*on|to|for}} driving me home." },
      { id: "wondered", t: "“Why is he late?” I asked myself. → I wondered why he {{*was|is|was he}} late." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.", note: "In the exam, contractions count as two words.",
    items: [
      { id: "accused", t: "“He took my bike!” shouted the boy. ^ACCUSED^ → The boy [[accused him of taking]] his bike." },
      { id: "advised", t: "“I think you should stop drinking cola,” the dentist said to Tom. ^ADVISED^ → The dentist [[advised Tom to stop]] drinking cola." },
      { id: "calloff", t: "“Don't cancel your holiday because of me,” Gran said to us. ^OFF^ → Gran told us [[not to call off]] our holiday because of her." },
      { id: "apologised", t: "“I'm sorry I didn't help you,” Kate said to us. ^APOLOGISED^ → Kate [[apologised for not helping]] us." },
      { id: "know", t: "Does the shop close at six? ^KNOW^ → Do you [[know if the shop/know whether the shop]] closes at six?" },
      { id: "suggested", t: "“Why don't you take a taxi?” Dad asked me. ^SUGGESTED^ → Dad [[suggested that I take/suggested that I should take]] a taxi." },
      { id: "insisted", t: "“You really must let me wash up,” said Sue. ^INSISTED^ → Sue [[insisted on washing up]]." },
      { id: "wondered", t: "“What is she doing?” Tom asked himself. ^WONDERED^ → Tom [[wondered what she was]] doing." }
    ] },
  { type: "tf", title: "Same meaning?", short: "Right or wrong", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      {"id": "accused", "t": "“You lied!” → She accused me of lying.", "ok": true},
      {"id": "advised", "t": "“You should study more.” → He advised me to study more.", "ok": true},
      {"id": "calloff", "t": "“Don't cancel it.” → She told me not to call it off.", "ok": true},
      {"id": "apologised", "t": "“I'm sorry I lied.” → He apologised for lying.", "ok": true},
      {"id": "know", "t": "Is it far? → Do you know if it is far?", "ok": true},
      {"id": "suggested", "t": "“Why don't you rest?” → She suggested me to rest.", "ok": false, "fix": "She suggested that I (should) rest."},
      {"id": "insisted", "t": "“Let me help!” → She insisted on helping.", "ok": true},
      {"id": "wondered", "t": "“Who is that?” → She wondered who that was.", "ok": true}
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      {"id": "accused", "q": "(“He stole my money!” shouted the old lady.)", "s": "The old lady accused him of stealing her money."},
      {"id": "advised", "q": "(“I think you should stop eating so many sweets,” Mary's sister said to her.)", "s": "Mary's sister advised her to stop eating so many sweets."},
      {"id": "calloff", "q": "(“Don't cancel your trip because of us,” we said to John.)", "s": "We told John not to call off his trip."},
      {"id": "apologised", "q": "(“I'm sorry I didn't tell you the truth,” Peter said to us.)", "s": "Peter apologised for not telling us the truth."},
      {"id": "know", "q": "(Is the gallery open in the afternoon?)", "s": "Do you know if the gallery is open in the afternoon?"},
      {"id": "suggested", "q": "(“Why don't you try on a pair of jeans?” Peter asked Mary.)", "s": "Peter suggested that Mary should try on a pair of jeans."},
      {"id": "insisted", "q": "(“You really must let me cook dinner,” said Anne.)", "s": "Anne insisted on cooking dinner."},
      {"id": "wondered", "q": "(“What does he want to tell me?” Julie asked herself.)", "s": "Julie wondered what he wanted to tell her."}
    ] }
];
