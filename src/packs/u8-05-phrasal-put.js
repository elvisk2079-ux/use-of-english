// TITLE: Put Off, Put Up With
// EYEBROW: Use of English B2 · Unit 8 · Phrasal Verbs A (put)
// SUB: Eleven phrasal verbs with put: put on (clothes), put on (weight), put up with, put off, put sb through, put away, put aside, put out, put sb up, put through (on the phone), put into. Flashcards and six drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u8-put" };
const P = [
  { id: "onwear", phrase: "put on (clothes)", ru: "надеть", en: "start wearing", opt: "put on" },
  { id: "upwith", phrase: "put up with", ru: "терпеть, мириться с", en: "tolerate something unpleasant" },
  { id: "off", phrase: "put off", ru: "откладывать, переносить", en: "postpone" },
  { id: "through", phrase: "put yourself through", ru: "подвергать себя", en: "make yourself suffer something" },
  { id: "away", phrase: "put away", ru: "убрать на место", en: "put something in its usual place" },
  { id: "aside", phrase: "put aside", ru: "откладывать (деньги)", en: "save money for later" },
  { id: "ongain", phrase: "put on (weight)", ru: "набрать (вес)", en: "gain weight", opt: "put on" },
  { id: "out", phrase: "put out", ru: "потушить", en: "extinguish (a fire, a cigarette)" },
  { id: "upguest", phrase: "put sb up", ru: "приютить, дать переночевать", en: "let someone stay at your home" },
  { id: "throughphone", phrase: "put sb through (to)", ru: "соединить (по телефону)", en: "connect someone by phone" },
  { id: "into", phrase: "put (work, effort) into", ru: "вложить (силы) в", en: "devote time or energy to" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the particle", short: "Particle", instr: "Tap the word that completes the phrasal verb.",
    items: [
      { id: "onwear", t: "It was summer, but I still had to put {{*on|up|out}} a jumper at night." },
      { id: "onwear", t: "Put {{*on|off|away}} your coat – it's cold outside." },
      { id: "upwith", t: "Jane shouldn't have to put up {{*with|to|for}} that noisy class." },
      { id: "upwith", t: "I can't put {{*up with|off|out}} this noise any longer!" },
      { id: "off", t: "We'll have to put {{*off|out|away}} the barbecue if the rain continues." },
      { id: "off", t: "Stop putting {{*off|on|up}} your homework – do it now!" },
      { id: "through", t: "Why must you put yourself {{*through|into|up}} all this stress?" },
      { id: "away", t: "The students were told to put {{*away|aside|off}} their books." },
      { id: "away", t: "Put your toys {{*away|out|through}} before dinner." },
      { id: "aside", t: "I put money {{*aside|away|up}} every month for my summer holidays." },
      { id: "aside", t: "Try to put {{*aside|out|off}} a little money each week." },
      { id: "ongain", t: "Jason put {{*on|up|in}} a lot of weight over the summer." },
      { id: "out", t: "The man asked me to put {{*out|off|away}} my cigarette." },
      { id: "out", t: "Firefighters put {{*out|off|up}} the fire in an hour." },
      { id: "upguest", t: "I was happy to put my friend {{*up|on|through}} for the summer." },
      { id: "upguest", t: "Can you put me {{*up|out|off}} for the night?" },
      { id: "throughphone", t: "Just a minute, sir. I'll put you {{*through|up|into}} to Mr Jones." },
      { id: "into", t: "I have put a lot of work {{*into|through|up}} this project." }
    ],
    note: "put on: clothes AND weight. put up with = терпеть. put sb up = приютить. put sb through = соединить (по телефону)." },
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the definition and tap the phrasal verb." },
  { type: "gaps", title: "Write the particle", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "onwear", t: "Put [[on]] your shoes – we're leaving." },
      { id: "upwith", t: "How do you put up [[with]] his jokes?" },
      { id: "off", t: "The match was put [[off]] because of the snow." },
      { id: "through", t: "Don't put yourself [[through]] so much worry." },
      { id: "away", t: "Put your phone [[away]] during the lesson." },
      { id: "aside", t: "She puts [[aside]] 10% of her salary." },
      { id: "ongain", t: "I've put [[on]] three kilos since New Year." },
      { id: "out", t: "Put [[out]] the candles before you go to bed." },
      { id: "upguest", t: "My aunt put us [[up]] when we visited Moscow." },
      { id: "throughphone", t: "Could you put me [[through]] to the manager?" },
      { id: "into", t: "She put all her energy [[into]] her new business." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the phrasal verb correct?",
    items: [
      { id: "off", t: "We put off the meeting until Friday.", ok: true },
      { id: "upwith", t: "I can't put up his rudeness.", ok: false, fix: "I can't put up with his rudeness." },
      { id: "out", t: "Put off the fire!", ok: false, fix: "Put out the fire!" },
      { id: "ongain", t: "He put on weight on holiday.", ok: true },
      { id: "upguest", t: "Can you put me up for a night?", ok: true },
      { id: "away", t: "Put aside your toys – it's bedtime.", ok: false, fix: "Put away your toys." },
      { id: "aside", t: "I put aside some money for a new phone.", ok: true },
      { id: "throughphone", t: "Hold on, I'll put you through.", ok: true },
      { id: "into", t: "He put a lot of effort into his essay.", ok: true },
      { id: "onwear", t: "Put up your coat, it's cold.", ok: false, fix: "Put on your coat." }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the phrasal verb.",
    items: [
      { id: "onwear", ru: "Надень шапку.", en: "Put on your hat.", key: "put (on|your hat on)" },
      { id: "upwith", ru: "Я не могу это терпеть.", en: "I can't put up with it.", key: "put up with" },
      { id: "off", ru: "Не откладывай на завтра.", en: "Don't put it off until tomorrow.", key: "put (it )?off" },
      { id: "out", ru: "Потуши свечу.", en: "Put out the candle.", key: "put (out|the candle out)" },
      { id: "ongain", ru: "Я поправилась на два кило.", en: "I've put on two kilos.", key: "put on" },
      { id: "upguest", ru: "Можешь приютить меня на ночь?", en: "Can you put me up for the night?", key: "put me up" },
      { id: "away", ru: "Убери телефон.", en: "Put your phone away.", key: "put (away|your phone away)" },
      { id: "aside", ru: "Я откладываю деньги на отпуск.", en: "I put money aside for my holiday.", key: "put .*aside|save" },
      { id: "throughphone", ru: "Соедините меня с директором.", en: "Put me through to the director.", key: "put me through" },
      { id: "into", ru: "Он вложил много сил в проект.", en: "He put a lot of effort into the project.", key: "put .*into" }
    ] }
  ,{ type: "gaps", title: "One more round", short: "One more", instr: "Tap or write the right word.",
    items: [
      { id: "through", t: "Why do you put yourself {{*through|off|up}} such stress?" }
    ] }
];
