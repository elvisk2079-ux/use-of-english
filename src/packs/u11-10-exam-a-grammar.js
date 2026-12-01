// TITLE: For Fear of Catching a Cold
// EYEBROW: Use of English B2 · Unit 11 · Examination Practice A (Section 1) · Grammar
// SUB: The ten points from the multiple-choice grammar task: with the aim of -ing, so as to, confidence in, such nice people, take after, for fear of -ing, so as not to, as (= because), put the blame on, in case + present. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u11-examA" };
const P = [
  {"id": "aim", "phrase": "with the aim of -ing", "ru": "с целью"},
  {"id": "soasto", "phrase": "so as to + verb", "ru": "чтобы"},
  {"id": "confidence", "phrase": "have confidence in", "ru": "верить в"},
  {"id": "such", "phrase": "such + adj + plural noun (no a)", "ru": "такие … что"},
  {"id": "after", "phrase": "take after (a parent)", "ru": "быть похожим на"},
  {"id": "fear", "phrase": "for fear of -ing", "ru": "из страха, чтобы не"},
  {"id": "notto", "phrase": "so as not to", "ru": "чтобы не"},
  {"id": "as", "phrase": "As (= because) + clause", "ru": "так как"},
  {"id": "blameon", "phrase": "put the blame on sb", "ru": "свалить вину на"},
  {"id": "incase", "phrase": "in case + present simple", "ru": "на случай если"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "aim", t: "They set up a club with the aim {{*of helping|of help|to helping|helping}} lonely people." },
      { id: "soasto", t: "I recorded the lesson so as {{*to watch|watching|I watch|to watching}} it again." },
      { id: "confidence", t: "You need more confidence {{*in|for|at|of}} your own ideas." },
      { id: "such", t: "They are {{*such|such a|so|a so}} kind people that everyone loves them." },
      { id: "after", t: "She's beautiful – she has taken {{*after|over|on|up}} her mother." },
      { id: "fear", t: "He wore a hat for fear {{*of getting|to get|of get|getting}} sunburnt." },
      { id: "notto", t: "Close the door quietly so as {{*not to|to not|don't|not}} wake Grandma." },
      { id: "as", t: "{{*As|Because of|While|Due to}} the weather was fine, we went for a swim." },
      { id: "blameon", t: "Don't put the blame {{*on|in|at|for}} me!" },
      { id: "incase", t: "Take a jumper in case it {{*gets|will get|would get|getting}} colder." }
    ] },
  { type: "mcq", title: "Which sentence is correct?", short: "Correct one", instr: "Tap the correct sentence.",
    items: [
      { id: "aim", q: "Which is correct?", o: ["We started a blog with the aim of sharing recipes.", "We started a blog with the aim to sharing recipes.", "We started a blog with the aim of share recipes.", "We started a blog with aim sharing recipes."] },
      { id: "soasto", q: "Which is correct?", o: ["She left early so as to avoid the traffic.", "She left early so as avoiding the traffic.", "She left early so as to avoided the traffic.", "She left early so to avoid the traffic."] },
      { id: "confidence", q: "Which is correct?", o: ["I have complete confidence in our team.", "I have complete confidence on our team.", "I have complete confidence to our team.", "I have complete confidence of our team."] },
      { id: "such", q: "Which is correct?", o: ["They're such good friends that they share everything.", "They're such a good friends that they share everything.", "They're so good friends that they share everything.", "They're a such good friends that they share everything."] },
      { id: "after", q: "Which is correct?", o: ["He takes after his grandfather.", "He takes over his grandfather.", "He takes up his grandfather.", "He takes on his grandfather."] },
      { id: "fear", q: "Which is correct?", o: ["She didn't say anything for fear of upsetting him.", "She didn't say anything for fear to upset him.", "She didn't say anything for fear of upset him.", "She didn't say anything due to fear upset him."] },
      { id: "notto", q: "Which is correct?", o: ["I set two alarms so as not to oversleep.", "I set two alarms so as to not oversleep.", "I set two alarms so as don't oversleep.", "I set two alarms so not as to oversleep."] },
      { id: "as", q: "Which is correct?", o: ["As it was late, we took a taxi.", "Because of it was late, we took a taxi.", "Due to it was late, we took a taxi.", "As of it was late, we took a taxi."] },
      { id: "blameon", q: "Which is correct?", o: ["They put the blame on the referee.", "They put the blame to the referee.", "They put the blame for the referee.", "They put the blame at the referee."] },
      { id: "incase", q: "Which is correct?", o: ["Bring some water in case you get thirsty.", "Bring some water in case you will get thirsty.", "Bring some water in case you would get thirsty.", "Bring some water in case of you get thirsty."] }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "aim", t: "He's saving with the aim [[of]] buying a flat." },
      { id: "soasto", t: "He spoke slowly so as [[to]] be understood." },
      { id: "confidence", t: "Have confidence [[in]] yourself!" },
      { id: "such", t: "They were [[such]] noisy neighbours that we moved." },
      { id: "after", t: "Who do you take [[after]]?" },
      { id: "fear", t: "I kept quiet for fear [[of]] making a mistake." },
      { id: "notto", t: "Speak softly so as [[not]] to disturb anyone." },
      { id: "as", t: "[[As/Since]] the shop was closed, we went home." },
      { id: "blameon", t: "He always puts the blame [[on]] others." },
      { id: "incase", t: "Save the file in case the computer [[crashes]]." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "aim", "t": "She moved to London with the aim to find a job.", "ok": false, "fix": "…with the aim of finding a job."},
      {"id": "soasto", "t": "I called her so as to say sorry.", "ok": true},
      {"id": "confidence", "t": "She has no confidence at herself.", "ok": false, "fix": "She has no confidence in herself."},
      {"id": "such", "t": "It was such a lovely weather.", "ok": false, "fix": "It was such lovely weather. (uncountable – no a)"},
      {"id": "after", "t": "My brother takes after our dad.", "ok": true},
      {"id": "fear", "t": "He took a map for fear of getting lost.", "ok": true},
      {"id": "notto", "t": "He drove slowly so as to not hit anyone.", "ok": false, "fix": "He drove slowly so as not to hit anyone."},
      {"id": "as", "t": "Due to it was raining, we stayed in.", "ok": false, "fix": "As / Because it was raining, we stayed in."},
      {"id": "blameon", "t": "She put the blame on her sister.", "ok": true},
      {"id": "incase", "t": "Take my number in case you will need help.", "ok": false, "fix": "Take my number in case you need help."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "aim", "ru": "Мы копим с целью купить дом.", "en": "We're saving with the aim of buying a house.", "key": "aim of"},
      {"id": "soasto", "ru": "Я встал рано, чтобы успеть.", "en": "I got up early so as to be on time.", "key": "so as to"},
      {"id": "confidence", "ru": "Я верю в тебя.", "en": "I have confidence in you.", "key": "confidence in"},
      {"id": "such", "ru": "Они такие милые люди!", "en": "They're such nice people!", "key": "such nice"},
      {"id": "after", "ru": "Ты похож на отца.", "en": "You take after your father.", "key": "take after"},
      {"id": "fear", "ru": "Он молчал, боясь ошибиться.", "en": "He kept quiet for fear of making a mistake.", "key": "for fear of"},
      {"id": "notto", "ru": "Я ушёл рано, чтобы не опоздать.", "en": "I left early so as not to be late.", "key": "so as not to"},
      {"id": "as", "ru": "Так как было солнечно, мы пошли на пляж.", "en": "As it was sunny, we went to the beach.", "key": "as|since"},
      {"id": "blameon", "ru": "Не сваливай вину на других.", "en": "Don't put the blame on others.", "key": "blame on"},
      {"id": "incase", "ru": "Возьми деньги на всякий случай.", "en": "Take some money in case you need it.", "key": "in case"}
    ] }
];
