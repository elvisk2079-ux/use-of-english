// TITLE: The Model T Ford
// EYEBROW: Use of English B2 · Unit 13 · Examination Practice B (Section 2) · Word formation
// SUB: Ten word families from the word formation text “The Model T Ford”: achievements, development, inventor, known, employment, workers, consumers, reliable, improvements, owners. Five drills, ending with a new exam-style text.
// BOARD: Your word families
const META = { ls: "uoe-b2-u13-fordwf" };
const P = [
  {"id": "achieve", "phrase": "ACHIEVE → achievement", "ru": "достижение"},
  {"id": "develop", "phrase": "DEVELOP → development, developer", "ru": "развитие"},
  {"id": "invent", "phrase": "INVENT → inventor, invention", "ru": "изобретатель; изобретение"},
  {"id": "know", "phrase": "KNOW → known, knowledge, unknown", "ru": "известный; знание"},
  {"id": "employ", "phrase": "EMPLOY → employment, employer, employee, unemployment", "ru": "работа, занятость"},
  {"id": "work", "phrase": "WORK → worker, workers", "ru": "рабочий"},
  {"id": "consume", "phrase": "CONSUME → consumer, consumption", "ru": "потребитель; потребление"},
  {"id": "rely", "phrase": "RELY → reliable, unreliable, reliability", "ru": "надёжный"},
  {"id": "improve", "phrase": "IMPROVE → improvement", "ru": "улучшение"},
  {"id": "own", "phrase": "OWN → owner, ownership", "ru": "владелец; владение"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct form of the word.",
    items: [
      { id: "achieve", t: "Winning the cup was a great {{*achievement|achieving|achiever}}. ^ACHIEVE^" },
      { id: "develop", t: "The {{*development|developing|developer}} of the internet changed everything. ^DEVELOP^" },
      { id: "invent", t: "The {{*inventor|invention|inventer}} of the phone was Bell. ^INVENT^" },
      { id: "know", t: "It came to be {{*known|knowing|knowledge}} as the assembly line. ^KNOW^" },
      { id: "employ", t: "The factory offered {{*employment|employ|employer}} to thousands. ^EMPLOY^" },
      { id: "work", t: "Thousands of {{*workers|workings|works}} lost their jobs. ^WORK^" },
      { id: "consume", t: "Lower prices are good for {{*consumers|consumptions|consumings}}. ^CONSUME^" },
      { id: "rely", t: "Modern cars are more {{*reliable|reliant|relying}} than old ones. ^RELY^" },
      { id: "improve", t: "There have been many {{*improvements|improvings|improvations}} to the design. ^IMPROVE^" },
      { id: "own", t: "Car {{*owners|ownings|owns}} must pay road tax. ^OWN^" }
    ] },
  { type: "mcq", title: "Which form?", short: "Which one", instr: "Tap the word that matches the description.",
    items: [
      { id: "achieve", q: "Which is the NOUN?", o: ["achievement", "achievance", "achievation", "achievery"] },
      { id: "develop", q: "Which word is a PERSON?", o: ["developer", "development", "developing", "developed"] },
      { id: "invent", q: "Which word is a PERSON?", o: ["inventor", "invention", "inventive", "inventer"] },
      { id: "know", q: "Which is the NOUN?", o: ["knowledge", "known", "knowing", "knowable"] },
      { id: "employ", q: "Which word means “having no job”?", o: ["unemployment", "disemployment", "employlessness", "nonemployment"] },
      { id: "work", q: "Which word is a PERSON?", o: ["worker", "working", "workable", "workmanship"] },
      { id: "consume", q: "Which is the NOUN meaning “how much is used”?", o: ["consumption", "consumer", "consuming", "consumation"] },
      { id: "rely", q: "Which word means “you can't trust it”?", o: ["unreliable", "disreliable", "irreliable", "nonreliable"] },
      { id: "improve", q: "Which is the NOUN?", o: ["improvement", "improvation", "improvance", "improvity"] },
      { id: "own", q: "Which word means “the fact of owning sth”?", o: ["ownership", "ownerness", "ownhood", "owning"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals. Each family appears twice.",
    items: [
      { id: "achieve", t: "Landing on the Moon was a huge [[achievement]] ^ACHIEVE^." },
      { id: "achieve", t: "She's a high [[achiever]] ^ACHIEVE^ at school." },
      { id: "develop", t: "Children's [[development]] ^DEVELOP^ is fast." },
      { id: "develop", t: "She works as a software [[developer]] ^DEVELOP^." },
      { id: "invent", t: "Edison was a famous [[inventor]] ^INVENT^." },
      { id: "invent", t: "The wheel was a great [[invention]] ^INVENT^." },
      { id: "know", t: "The singer is [[known]] ^KNOW^ all over the world." },
      { id: "know", t: "He has wide [[knowledge]] ^KNOW^ of history." },
      { id: "employ", t: "[[Unemployment]] ^EMPLOY^ is high in the area." },
      { id: "employ", t: "The company is a big [[employer]] ^EMPLOY^ in town." },
      { id: "work", t: "Factory [[workers]] ^WORK^ went on strike." },
      { id: "work", t: "She's a hard [[worker]] ^WORK^." },
      { id: "consume", t: "[[Consumers]] ^CONSUME^ want cheaper goods." },
      { id: "consume", t: "Our energy [[consumption]] ^CONSUME^ is too high." },
      { id: "rely", t: "My old bike is very [[unreliable]] ^RELY^." },
      { id: "rely", t: "She's a [[reliable]] ^RELY^ friend." },
      { id: "improve", t: "Your English shows a big [[improvement]] ^IMPROVE^." },
      { id: "improve", t: "They made [[improvements]] ^IMPROVE^ to the station." },
      { id: "own", t: "The dog's [[owner]] ^OWN^ apologised." },
      { id: "own", t: "Home [[ownership]] ^OWN^ is rising." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      {"id": "achieve", "t": "It was his greatest achievment.", "ok": false, "fix": "It was his greatest achievement."},
      {"id": "develop", "t": "The developement of the town was slow.", "ok": false, "fix": "The development of the town was slow."},
      {"id": "invent", "t": "Who was the invention of the radio?", "ok": false, "fix": "Who was the inventor of the radio?"},
      {"id": "know", "t": "The artist is unknown.", "ok": true},
      {"id": "employ", "t": "He's looking for employment.", "ok": true},
      {"id": "work", "t": "The works were paid weekly.", "ok": false, "fix": "The workers were paid weekly."},
      {"id": "consume", "t": "Consumers have the right to complain.", "ok": true},
      {"id": "rely", "t": "He's a very relyable person.", "ok": false, "fix": "He's a very reliable person."},
      {"id": "improve", "t": "There's been an improvment.", "ok": false, "fix": "There's been an improvement."},
      {"id": "own", "t": "The owner of the shop is friendly.", "ok": true}
    ] },
  { type: "gaps", title: "Exam text: The smartphone", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the correct form of the word in capitals.",
    items: [ { t: "One of the greatest [[achievements#achieve]] ^ACHIEVE^ of modern technology is the [[development#develop]] ^DEVELOP^ of the smartphone. No single [[inventor#invent]] ^INVENT^ created it; many companies worked on it. What came to be [[known#know]] ^KNOW^ as the iPhone appeared in 2007. The phone industry now offers [[employment#employ]] ^EMPLOY^ to millions of [[workers#work]] ^WORK^ around the world. Prices have fallen, which is good news for [[consumers#consume]] ^CONSUME^. Phones have also become more [[reliable#rely]] ^RELY^, and constant [[improvements#improve]] ^IMPROVE^ to cameras make them a pleasure to use. Today, almost every teenager is a proud phone [[owner#own]] ^OWN^." } ] }
];
