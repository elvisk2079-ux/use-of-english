// TITLE: Take After, Take Up
// EYEBROW: Use of English B2 · Unit 11 · Phrasal Verbs A (take)
// SUB: Nine phrasal verbs with take: take off (clothes), take on, take back, take after, take off (plane), take up, take over, take off (= leave suddenly), take up (space), take in. Flashcards and six drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u11-pvtake" };
const P = [
  {"id": "remove", "phrase": "take off (clothes, shoes)", "ru": "снимать", "en": "remove"},
  {"id": "accept", "phrase": "take on (work, responsibility)", "ru": "брать на себя", "en": "accept (work or responsibility)"},
  {"id": "return", "phrase": "take back", "ru": "вернуть (в магазин)", "en": "return"},
  {"id": "resemble", "phrase": "take after", "ru": "быть похожим на (родственника)", "en": "look like, resemble (a parent)"},
  {"id": "leaveground", "phrase": "take off (plane)", "ru": "взлететь", "en": "leave the ground"},
  {"id": "begin", "phrase": "take up (a hobby)", "ru": "заняться (хобби)", "en": "begin, become interested in"},
  {"id": "control", "phrase": "take over", "ru": "взять под контроль, перенять", "en": "gain control of"},
  {"id": "leave", "phrase": "take off (= leave suddenly)", "ru": "внезапно уйти", "en": "leave suddenly without telling anyone"},
  {"id": "occupy", "phrase": "take up (space, time)", "ru": "занимать (место, время)", "en": "fill, occupy"},
  {"id": "understand", "phrase": "take in", "ru": "понять, усвоить", "en": "fully understand"}
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "remove", t: "Please take {{*off|in|up}} your shoes in the house." },
      { id: "accept", t: "I can't take {{*on|in|over}} any more work this month." },
      { id: "return", t: "The shoes were too small, so I took them {{*back|off|in}}." },
      { id: "resemble", t: "Anna really takes {{*after|over|up}} her father." },
      { id: "leaveground", t: "The plane took {{*off|up|over}} on time." },
      { id: "begin", t: "I've taken {{*up|on|in}} yoga." },
      { id: "control", t: "A big company took {{*over|up|off}} our local bakery." },
      { id: "leave", t: "Why did you take {{*off|up|over}} without saying goodbye?" },
      { id: "occupy", t: "This sofa takes {{*up|in|on}} too much space." },
      { id: "understand", t: "It was too much information to take {{*in|on|up}}." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "remove", t: "He took [[off]] his jacket because it was hot." },
      { id: "accept", t: "She took [[on]] the role of team captain." },
      { id: "return", t: "You can take it [[back]] if it doesn't work." },
      { id: "resemble", t: "Who do you take [[after]], your mum or your dad?" },
      { id: "leaveground", t: "Fasten your seat belts – we're about to take [[off]]." },
      { id: "begin", t: "He took [[up]] chess when he retired." },
      { id: "control", t: "Who will take [[over]] when the boss retires?" },
      { id: "leave", t: "He just took [[off]] in the middle of the party." },
      { id: "occupy", t: "Homework takes [[up]] all my evenings." },
      { id: "understand", t: "I was so tired I didn't take [[in]] a word." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "remove", "t": "Take on your coat – it's warm inside.", "ok": false, "fix": "Take off your coat – it's warm inside."},
      {"id": "accept", "t": "Don't take on too much.", "ok": true},
      {"id": "return", "t": "I took the broken kettle back to the shop.", "ok": true},
      {"id": "resemble", "t": "He takes up his grandfather – same eyes, same smile.", "ok": false, "fix": "He takes after his grandfather."},
      {"id": "leaveground", "t": "The plane took up at 7 am.", "ok": false, "fix": "The plane took off at 7 am."},
      {"id": "begin", "t": "Why don't you take up a sport?", "ok": true},
      {"id": "control", "t": "The new manager took off the company.", "ok": false, "fix": "The new manager took over the company."},
      {"id": "leave", "t": "She took off without a word.", "ok": true},
      {"id": "occupy", "t": "The piano takes up half the room.", "ok": true},
      {"id": "understand", "t": "Did you take on what the teacher said?", "ok": false, "fix": "Did you take in what the teacher said?"}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "remove", "ru": "Сними куртку.", "en": "Take off your jacket.", "key": "take (your jacket )?off"},
      {"id": "accept", "ru": "Не бери на себя слишком много.", "en": "Don't take on too much.", "key": "take on"},
      {"id": "return", "ru": "Я вернул телефон в магазин.", "en": "I took the phone back to the shop.", "key": "took .*back"},
      {"id": "resemble", "ru": "Она похожа на маму.", "en": "She takes after her mum.", "key": "takes after"},
      {"id": "leaveground", "ru": "Самолёт взлетел.", "en": "The plane took off.", "key": "took off"},
      {"id": "begin", "ru": "Я занялся плаванием.", "en": "I've taken up swimming.", "key": "taken up|took up"},
      {"id": "control", "ru": "Сын возглавит бизнес.", "en": "His son will take over the business.", "key": "take over"},
      {"id": "leave", "ru": "Он внезапно ушёл.", "en": "He took off suddenly.", "key": "took off"},
      {"id": "occupy", "ru": "Это занимает много времени.", "en": "It takes up a lot of time.", "key": "takes up"},
      {"id": "understand", "ru": "Я не всё понял.", "en": "I didn't take it all in.", "key": "take .*in"}
    ] },
  { type: "gaps", title: "Text: Like father, like son", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and tap the particle.",
    items: [ { t: "My cousin Leo really takes {{*after|over|up#resemble}} his dad. Both love planes. Leo has just taken {{*up|in|off#begin}} flying lessons. His first lesson was amazing: the little plane took {{*off|up|on#leaveground}} smoothly. Before getting in, he had to take {{*off|in|on#remove}} his ring and watch. The instructor talked a lot, and Leo couldn't take {{*in|up|over#understand}} everything. Leo's model planes take {{*up|in|off#occupy}} his whole bedroom. He even bought a radio, but he took it {{*back|off|up#return}} because it was broken. His dad's company is small, and one day Leo will take {{*over|after|in#control}}. For now he has taken {{*on|in|off#accept}} a part-time job at the airport café. Last week he took {{*off|over|back#leave}} early without telling anyone – he wanted to watch the planes land!" } ] }
];
