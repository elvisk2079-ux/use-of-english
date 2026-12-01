// TITLE: Bring Up, Give In
// EYEBROW: Use of English B2 · Unit 12 · Phrasal Verbs A (bring, give)
// SUB: Twelve phrasal verbs: bring up, bring along, bring back, bring about, bring round, give away (free), give up (stop), give out, give up (a job), give away (a secret), give back, give in. Flashcards and six drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u12-pvbring" };
const P = [
  {"id": "bringup", "phrase": "bring up", "ru": "воспитывать", "en": "raise (a child)"},
  {"id": "along", "phrase": "bring along", "ru": "привести / принести с собой", "en": "take with you"},
  {"id": "back", "phrase": "bring back (memories)", "ru": "напоминать, возвращать (воспоминания)", "en": "recall, remind"},
  {"id": "about", "phrase": "bring about", "ru": "вызывать, приводить к", "en": "cause"},
  {"id": "round", "phrase": "bring round", "ru": "привести в сознание", "en": "make conscious again"},
  {"id": "giveaway", "phrase": "give away (free)", "ru": "раздавать бесплатно", "en": "give free of charge"},
  {"id": "giveup", "phrase": "give up (a habit)", "ru": "бросить (привычку)", "en": "stop having or doing sth"},
  {"id": "giveout", "phrase": "give out", "ru": "раздавать", "en": "distribute"},
  {"id": "quit", "phrase": "give up (a job)", "ru": "уйти (с работы)", "en": "quit, resign from"},
  {"id": "reveal", "phrase": "give away (a secret)", "ru": "выдать (секрет)", "en": "reveal"},
  {"id": "giveback", "phrase": "give back", "ru": "вернуть", "en": "return"},
  {"id": "givein", "phrase": "give in", "ru": "сдаться", "en": "admit being defeated"}
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "bringup", t: "She was brought {{*up|round|about}} by her grandparents." },
      { id: "along", t: "You can bring your sister {{*along|about|back}} to the party." },
      { id: "back", t: "This song brings {{*back|up|round}} happy memories." },
      { id: "about", t: "The internet has brought {{*about|along|up}} huge changes." },
      { id: "round", t: "The doctor managed to bring her {{*round|about|back}} after she fainted." },
      { id: "giveaway", t: "The shop is giving {{*away|out|up}} free T-shirts." },
      { id: "giveup", t: "My dad has given {{*up|in|out}} smoking." },
      { id: "giveout", t: "The teacher gave {{*out|in|up}} the test papers." },
      { id: "quit", t: "She gave {{*up|away|back}} her job to travel the world." },
      { id: "reveal", t: "Don't give {{*away|out|in}} the ending of the film!" },
      { id: "giveback", t: "Can you give me {{*back|away|out}} my pen?" },
      { id: "givein", t: "Never give {{*in|out|away}}!" }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "bringup", t: "Bringing [[up]] children is hard work." },
      { id: "along", t: "Bring [[along]] a friend if you like." },
      { id: "back", t: "Old photos bring [[back]] my childhood." },
      { id: "about", t: "What brought [[about]] the change?" },
      { id: "round", t: "We splashed water on his face to bring him [[round]]." },
      { id: "giveaway", t: "She gave [[away]] all her old toys." },
      { id: "giveup", t: "I'm trying to give [[up]] sugar." },
      { id: "giveout", t: "A man was giving [[out]] leaflets." },
      { id: "quit", t: "He had to give [[up]] his job when he moved." },
      { id: "reveal", t: "Her face gave [[away]] the secret." },
      { id: "giveback", t: "Give it [[back]]!" },
      { id: "givein", t: "After hours of arguing, Dad finally gave [[in]]." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "bringup", "t": "He was brought up in Spain.", "ok": true},
      {"id": "along", "t": "Bring along your swimsuit.", "ok": true},
      {"id": "back", "t": "That smell brings back memories.", "ok": true},
      {"id": "about", "t": "The new law brought up many changes.", "ok": false, "fix": "The new law brought about many changes."},
      {"id": "round", "t": "They brought him round quickly.", "ok": true},
      {"id": "giveaway", "t": "They're giving away free tickets.", "ok": true},
      {"id": "giveup", "t": "Give up eating junk food.", "ok": true},
      {"id": "giveout", "t": "She gave in the books to each student.", "ok": false, "fix": "She gave out the books to each student."},
      {"id": "quit", "t": "I gave up my job last year.", "ok": true},
      {"id": "reveal", "t": "He gave out our secret.", "ok": false, "fix": "He gave away our secret."},
      {"id": "giveback", "t": "Did you give back the money?", "ok": true},
      {"id": "givein", "t": "The team didn't give up – they never gave in.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "bringup", "ru": "Меня воспитала бабушка.", "en": "I was brought up by my grandmother.", "key": "brought up"},
      {"id": "along", "ru": "Возьми с собой друга.", "en": "Bring a friend along.", "key": "bring .*along"},
      {"id": "back", "ru": "Это напоминает мне детство.", "en": "It brings back my childhood.", "key": "brings back"},
      {"id": "about", "ru": "Это привело к переменам.", "en": "It brought about changes.", "key": "brought about"},
      {"id": "round", "ru": "Его привели в чувство.", "en": "They brought him round.", "key": "brought .*round"},
      {"id": "giveaway", "ru": "Они раздают бесплатные билеты.", "en": "They're giving away free tickets.", "key": "giving away"},
      {"id": "giveup", "ru": "Я бросил кофе.", "en": "I've given up coffee.", "key": "given up"},
      {"id": "giveout", "ru": "Раздай листовки.", "en": "Give out the leaflets.", "key": "give out"},
      {"id": "quit", "ru": "Она ушла с работы.", "en": "She gave up her job.", "key": "gave up"},
      {"id": "reveal", "ru": "Не выдавай секрет.", "en": "Don't give away the secret.", "key": "give away"},
      {"id": "giveback", "ru": "Верни мне книгу.", "en": "Give me back my book.", "key": "give .*back"},
      {"id": "givein", "ru": "Я не сдамся.", "en": "I won't give in.", "key": "give in"}
    ] },
  { type: "gaps", title: "Text: Grandma's kitchen", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and tap the right particle.",
    items: [ { t: "I was brought {{*up|about|round#bringup}} by my grandmother. The smell of her kitchen still brings {{*back|about|along#back}} wonderful memories. Every Sunday I brought {{*along|about|back#along}} a friend for lunch. She had given {{*up|in|away#quit}} her job as a nurse to look after me, and she never gave {{*in|out|away#givein}}, even when life was hard. Once I fainted in the garden and she brought me {{*round|up|about#round}} with cold water. At Christmas she gave {{*away|up|in#giveaway}} cakes to the neighbours and gave {{*out|in|up#giveout}} sweets to all the children. She never gave {{*away|back|out#reveal}} the secret of her famous pie. When I borrowed money, I always gave it {{*back|away|out#giveback}}. Her love brought {{*about|along|round#about}} a big change in my life. The only thing she gave {{*up|in|out#giveup}} was sugar in her tea!" } ] }
];
