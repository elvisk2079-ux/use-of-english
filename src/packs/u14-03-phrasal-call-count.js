// TITLE: Call Off, Count On
// EYEBROW: Use of English B2 · Unit 14 · Phrasal Verbs (call, speak, tell, count)
// SUB: Ten phrasal verbs: call up, call back, call off, call out, call at, speak up, tell apart, count in, count out, count on. Flashcards and six drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u14-pvcall" };
const P = [
  {"id": "callup", "phrase": "call up", "ru": "позвонить", "en": "make a phone call"},
  {"id": "callback", "phrase": "call back", "ru": "перезвонить", "en": "return a phone call"},
  {"id": "calloff", "phrase": "call off", "ru": "отменить", "en": "cancel"},
  {"id": "callout", "phrase": "call out", "ru": "выкрикнуть", "en": "shout loudly"},
  {"id": "callat", "phrase": "call at", "ru": "заглянуть, зайти", "en": "pay a short visit (to a place)"},
  {"id": "speakup", "phrase": "speak up", "ru": "говорить громче", "en": "speak more loudly"},
  {"id": "tellapart", "phrase": "tell apart", "ru": "различать", "en": "distinguish"},
  {"id": "countin", "phrase": "count sb in", "ru": "включить (в число участников)", "en": "include"},
  {"id": "countout", "phrase": "count sb out", "ru": "исключить, не рассчитывать на", "en": "exclude"},
  {"id": "counton", "phrase": "count on", "ru": "рассчитывать на", "en": "rely on"}
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "callup", t: "Why don't you call your grandma {{*up|off|out}}?" },
      { id: "callback", t: "I'm busy now – can I call you {{*back|up|at}} later?" },
      { id: "calloff", t: "The match was called {{*off|out|back}} because of the snow." },
      { id: "callout", t: "Someone called {{*out|off|up}} my name in the crowd." },
      { id: "callat", t: "I called {{*at|on to|in}} the office to pick up my laptop." },
      { id: "speakup", t: "Speak {{*up|out|on}}, please – I can't hear you." },
      { id: "tellapart", t: "I can never tell the twins {{*apart|out|off}}." },
      { id: "countin", t: "Fishing on Saturday? Count me {{*in|out|on}}!" },
      { id: "countout", t: "I'm too tired – count me {{*out|in|off}}." },
      { id: "counton", t: "You can always count {{*on|in|at}} your brother for help." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "callup", t: "I'll call you [[up]] tonight." },
      { id: "callback", t: "The manager promised to call [[back]] after lunch." },
      { id: "calloff", t: "They called [[off]] the wedding." },
      { id: "callout", t: "The teacher called [[out]] the winners' names." },
      { id: "callat", t: "The train calls [[at]] every station." },
      { id: "speakup", t: "Could you speak [[up]] a bit?" },
      { id: "tellapart", t: "Can you tell these two birds [[apart]]?" },
      { id: "countin", t: "“Who wants pizza?” “Count me [[in]]!”" },
      { id: "countout", t: "If he's still ill, count Dave [[out]] of the match." },
      { id: "counton", t: "I'm counting [[on]] you!" }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "callup", "t": "Call me up when you're free.", "ok": true},
      {"id": "callback", "t": "Please call me back.", "ok": true},
      {"id": "calloff", "t": "The concert was called out.", "ok": false, "fix": "The concert was called off."},
      {"id": "callout", "t": "She called out for help.", "ok": true},
      {"id": "callat", "t": "I'll call at the shop on my way home.", "ok": true},
      {"id": "speakup", "t": "Speak up! We can't hear.", "ok": true},
      {"id": "tellapart", "t": "It's hard to tell them apart.", "ok": true},
      {"id": "countin", "t": "Count me in for the trip.", "ok": true},
      {"id": "countout", "t": "Count me out of the race.", "ok": true},
      {"id": "counton", "t": "Don't count on the weather.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "callup", "ru": "Позвони ей.", "en": "Call her up.", "key": "call .*up"},
      {"id": "callback", "ru": "Я перезвоню.", "en": "I'll call you back.", "key": "call .*back"},
      {"id": "calloff", "ru": "Пикник отменили.", "en": "The picnic was called off.", "key": "called off"},
      {"id": "callout", "ru": "Он громко позвал меня.", "en": "He called out my name.", "key": "called out"},
      {"id": "callat", "ru": "Я заеду в банк.", "en": "I'll call at the bank.", "key": "call at"},
      {"id": "speakup", "ru": "Говори громче!", "en": "Speak up!", "key": "speak up"},
      {"id": "tellapart", "ru": "Я не могу их различить.", "en": "I can't tell them apart.", "key": "tell .*apart"},
      {"id": "countin", "ru": "Я с вами!", "en": "Count me in!", "key": "count me in"},
      {"id": "countout", "ru": "На меня не рассчитывайте.", "en": "Count me out.", "key": "count me out"},
      {"id": "counton", "ru": "Можешь на меня рассчитывать.", "en": "You can count on me.", "key": "count on"}
    ] },
  { type: "gaps", title: "Text: The birthday surprise", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the missing particle.",
    items: [ { t: "For Mia's birthday, I called [[up#callup]] all her friends to plan a surprise. Ben said, “Count me [[in#countin]]!” but Tom said, “Count me [[out#countout]] – I'm away.” I knew I could count [[on#counton]] Mia's sister to keep the secret. On Saturday morning I called [[at#callat]] the bakery for the cake. The baker was on the phone and said, “Sorry, I'll call you [[back#callback]].” Then it started to snow, and I was afraid we'd have to call [[off#calloff]] the party. But everyone came! When Mia walked in, we all called [[out#callout]] “Surprise!” Her grandma said, “Speak [[up#speakup]], I can't hear!” Mia's twin cousins came too – I still can't tell them [[apart#tellapart]]." } ] }
];
