// TITLE: My Computer Needs Updating
// EYEBROW: Use of English B2 · Unit 9 · Key Transformations
// SUB: Six transformation patterns: needs doing, have sth done by sb, get sb to do, all by myself / on my own, a cousin of mine, had / got sth done = made sure. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u9-kwt" };
const P = [
  { id: "needs", phrase: "Someone must fix it. → It needs fixing.", ru: "needs + -ing" },
  { id: "havedoneby", phrase: "A bank sponsored our show. → We had our show sponsored by a bank.", ru: "have sth done by sb" },
  { id: "getsbto", phrase: "I need an expert to check it. → I need to get an expert to check it.", ru: "get sb to do" },
  { id: "bymyself", phrase: "No one helped me. → I did it (all) by myself / on my own.", ru: "сам, без помощи" },
  { id: "ofmine", phrase: "One of my cousins… → A cousin of mine…", ru: "a … of mine / yours / ours" },
  { id: "madesure", phrase: "We made sure the books were returned. → We had the books returned.", ru: "had / got sth done" }
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "needs", q: "Someone must clean the windows.", o: ["The windows need cleaning.", "The windows need clean.", "The windows need to cleaning.", "The windows are needing clean."] },
      { id: "needs", q: "Somebody has to cut the grass.", o: ["The grass needs cutting.", "The grass needs cut.", "The grass needs to cut.", "The grass is needed cutting."] },
      { id: "havedoneby", q: "A famous designer decorated their flat.", o: ["They had their flat decorated by a famous designer.", "They decorated their flat by a famous designer.", "They had a famous designer decorated their flat.", "They had their flat decorate by a famous designer."] },
      { id: "getsbto", q: "A mechanic must check my brakes.", o: ["I need to get a mechanic to check my brakes.", "I need to get a mechanic check my brakes.", "I need to get my brakes check by a mechanic.", "I need a mechanic checking my brakes."] },
      { id: "bymyself", q: "Nobody helped me build the shed.", o: ["I built the shed all by myself.", "I built the shed by me.", "I built the shed on myself.", "I built myself the shed."] },
      { id: "ofmine", q: "One of my aunts is a vet.", o: ["An aunt of mine is a vet.", "An aunt of me is a vet.", "An aunt of my is a vet.", "A my aunt is a vet."] },
      { id: "madesure", q: "She made sure that the letters were posted.", o: ["She had the letters posted.", "She posted the letters herself.", "She had posted the letters.", "The letters had her posted."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "needs", t: "Someone must repair the fence. → The fence needs {{*repairing|repair|repaired}}." },
      { id: "havedoneby", t: "A professional photographed the wedding. → They had the wedding {{*photographed|photograph|photographing}} by a professional." },
      { id: "getsbto", t: "I'll ask Dad to drive us. → I'll get Dad {{*to drive|drive|driving}} us." },
      { id: "bymyself", t: "No one helped her. → She did it on her {{*own|self|alone}}." },
      { id: "bymyself", t: "No one helped us. → We did it all by {{*ourselves|ourself|us}}." },
      { id: "ofmine", t: "One of our friends is coming. → A friend of {{*ours|our|us}} is coming." },
      { id: "madesure", t: "I made sure the files were sent. → I {{*had|made|let}} the files sent." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.",
    items: [
      { id: "needs", t: "Somebody should iron these shirts. ^NEED^ → These shirts [[need ironing/need to be ironed]]." },
      { id: "havedoneby", t: "A local company built our garage. ^HAD^ → We [[had our garage built]] by a local company." },
      { id: "getsbto", t: "I want a plumber to fix the shower. ^GET^ → I want to [[get a plumber to fix]] the shower." },
      { id: "bymyself", t: "Nobody helped him write the song. ^BY^ → He wrote the song [[by himself/all by himself]]." },
      { id: "ofmine", t: "One of my classmates won the prize. ^MINE^ → A [[classmate of mine]] won the prize." },
      { id: "madesure", t: "We made sure that the rubbish was taken away. ^GOT^ → We [[got the rubbish taken]] away." },
      { id: "needs", t: "Someone has to check the tyres. ^CHECKING^ → The tyres [[need checking/needs checking]]." }
    ],
    note: "In the exam, contractions count as two words. Use between two and five words." },
  { type: "tf", title: "Same meaning?", short: "Same meaning", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      { id: "needs", t: "Someone must wash the car. → The car needs washing.", ok: true },
      { id: "havedoneby", t: "An artist painted my portrait. → I painted my portrait by an artist.", ok: false, fix: "I had my portrait painted by an artist." },
      { id: "getsbto", t: "I'll ask Ann to help. → I'll get Ann help.", ok: false, fix: "I'll get Ann to help." },
      { id: "bymyself", t: "Nobody helped me. → I did it on my own.", ok: true },
      { id: "ofmine", t: "One of my uncles is a pilot. → An uncle of mine is a pilot.", ok: true },
      { id: "madesure", t: "I made sure the door was locked. → I had locked the door.", ok: false, fix: "I had / got the door locked." },
      { id: "needs", t: "Someone has to paint the gate. → The gate needs paint.", ok: false, fix: "The gate needs painting." }
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      { id: "needs", q: "(Someone must tidy this room.)", s: "This room needs tidying." },
      { id: "havedoneby", q: "(A bank sponsored the festival.)", s: "They had the festival sponsored by a bank." },
      { id: "getsbto", q: "(An electrician must check the lights.)", s: "We need to get an electrician to check the lights." },
      { id: "bymyself", q: "(Nobody helped me.)", s: "I did it all by myself." },
      { id: "ofmine", q: "(One of my friends lives in Rome.)", s: "A friend of mine lives in Rome." },
      { id: "madesure", q: "(He made sure the tickets were booked.)", s: "He had the tickets booked." }
    ] }
];
