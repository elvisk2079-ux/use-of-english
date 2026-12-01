// TITLE: She Blamed Him for Missing It
// EYEBROW: Use of English B2 · Unit 14 · Key Transformations
// SUB: Six transformation patterns: “You should…” → advised / suggested / insisted on, “Don't…” → told not to / forbade / didn't let, “It's your fault” → blamed sb for, “I'll do it” → offered / promised / agreed to, “If only I knew” → she wished she knew, direct question → asked / wondered if. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u14-kwt" };
const P = [
  {"id": "advise", "phrase": "“You should exercise more.” → The doctor advised me to / suggested that I (should) / insisted on my …", "ru": "посоветовал"},
  {"id": "forbid", "phrase": "“Don't move the desks.” → told / ordered them not to / forbade them to / didn't let them", "ru": "запретил"},
  {"id": "blame", "phrase": "“We missed the plane and it's your fault.” → She blamed him for missing the plane.", "ru": "обвинить"},
  {"id": "offer", "phrase": "“I'll do the shopping.” → Mike offered / promised / agreed to do the shopping.", "ru": "предложил, пообещал"},
  {"id": "wished", "phrase": "“If only I knew how to do it.” → She wished she knew how to do it.", "ru": "она жалела, что не знает"},
  {"id": "askif", "phrase": "“Have you ever been to Japan?” → He asked / wondered if she had ever been to Japan.", "ru": "спросил, был ли"}
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "advise", q: "“You should drink more water,” the nurse told me.", o: ["The nurse advised me to drink more water.", "The nurse advised me drinking more water.", "The nurse advised to me drink more water.", "The nurse advised that I drinking more water."] },
      { id: "forbid", q: "“Don't use your phones,” the teacher said to us.", o: ["The teacher told us not to use our phones.", "The teacher told us don't use our phones.", "The teacher told us to not using our phones.", "The teacher said us not to use our phones."] },
      { id: "blame", q: "“It's your fault we lost,” Tom said to me.", o: ["Tom blamed me for losing.", "Tom blamed me of losing.", "Tom blamed on me for losing.", "Tom blamed me to lose."] },
      { id: "offer", q: "“I'll carry your bag,” Sam said to me.", o: ["Sam offered to carry my bag.", "Sam offered carrying my bag.", "Sam offered me carry my bag.", "Sam offered that carry my bag."] },
      { id: "wished", q: "“If only I could sing,” said Lily.", o: ["Lily wished she could sing.", "Lily wished she can sing.", "Lily wished if she could sing.", "Lily wished to sing could."] },
      { id: "askif", q: "“Are you hungry?” Mum asked me.", o: ["Mum asked me if I was hungry.", "Mum asked me was I hungry.", "Mum asked me if was I hungry.", "Mum asked me am I hungry."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "advise", t: "“You should rest,” he said. → He suggested that I {{*should|would|must to}} rest." },
      { id: "forbid", t: "“Don't leave the room.” → The teacher forbade us {{*to leave|leaving|leave}} the room." },
      { id: "blame", t: "“You broke it!” → She blamed me {{*for|of|about}} breaking it." },
      { id: "offer", t: "“I'll help you,” said Ann. → Ann {{*offered|suggested|admitted}} to help me." },
      { id: "wished", t: "“If only I had more time,” he said. → He wished he {{*had|has|would have}} more time." },
      { id: "askif", t: "“Is the museum open?” → Do you know {{*if|that|what}} the museum is open?" }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.", note: "In the exam, contractions count as two words.",
    items: [
      { id: "advise", t: "“I think you should apologise,” Mum said to me. ^ADVISED^ → Mum [[advised me to apologise]]." },
      { id: "forbid", t: "“Don't touch the paintings,” the guard said to us. ^NOT^ → The guard [[told us not to]] touch the paintings." },
      { id: "blame", t: "“It's your fault that we're late,” Anna said to Ben. ^BLAMED^ → Anna [[blamed Ben for being]] late." },
      { id: "offer", t: "“I'll wash the car tomorrow,” said Dad. ^PROMISED^ → Dad [[promised to wash the]] car the next day." },
      { id: "wished", t: "“If only I knew the answer,” said Kim. ^WISHED^ → Kim [[wished she knew]] the answer." },
      { id: "askif", t: "“Have you seen my keys?” Tom asked me. ^IF^ → Tom asked me [[if I had seen]] his keys." }
    ] },
  { type: "tf", title: "Same meaning?", short: "Right or wrong", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      {"id": "advise", "t": "“You should see a dentist.” → She advised me to see a dentist.", "ok": true},
      {"id": "forbid", "t": "“Don't go out.” → My dad didn't let me go out.", "ok": true},
      {"id": "blame", "t": "“You lost the keys!” → He blamed me for losing the keys.", "ok": true},
      {"id": "offer", "t": "“I'll cook dinner.” → He agreed to cook dinner.", "ok": true},
      {"id": "wished", "t": "“If only I were taller.” → He wished he were taller.", "ok": true},
      {"id": "askif", "t": "“What do you want?” → She wondered what I wanted.", "ok": true}
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      {"id": "advise", "q": "(“You should exercise more,” the doctor said to me.)", "s": "The doctor advised me to exercise more."},
      {"id": "forbid", "q": "(“Don't move the desks,” said the teacher.)", "s": "The teacher told the students not to move the desks."},
      {"id": "blame", "q": "(“We missed the plane and you're responsible for that,” his wife said to him.)", "s": "His wife blamed him for missing the plane."},
      {"id": "offer", "q": "(“I'll do the shopping,” said Mike.)", "s": "Mike offered to do the shopping."},
      {"id": "wished", "q": "(“If only I knew how to operate the machine,” she said.)", "s": "She wished she knew how to operate the machine."},
      {"id": "askif", "q": "(“Have you ever been to Japan, Julie?” asked Ben.)", "s": "Ben asked Julie if she had ever been to Japan."}
    ] }
];
