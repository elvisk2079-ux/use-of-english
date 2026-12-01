// TITLE: Too Much Plastic
// EYEBROW: Use of English B2 · Unit 13 · Examination Practice A (Section 1) · Open cloze
// SUB: The twelve answers from the open cloze “Problems Caused by Cars”: stand out from, an influence on, a wide range of, other vehicles, heavy traffic, because of, end up, it's about time, serious about, stand by, common sense, in touch with. Five drills, ending with a new open cloze.
// BOARD: Your words
const META = { ls: "uoe-b2-u13-examA" };
const P = [
  {"id": "out", "phrase": "stand out from the rest", "ru": "выделяться"},
  {"id": "on", "phrase": "an influence on", "ru": "влияние на"},
  {"id": "wide", "phrase": "a wide range of", "ru": "широкий спектр"},
  {"id": "other", "phrase": "other vehicles", "ru": "другие транспортные средства"},
  {"id": "heavy", "phrase": "heavy traffic", "ru": "интенсивное движение"},
  {"id": "because", "phrase": "because of", "ru": "из-за"},
  {"id": "up", "phrase": "end up with", "ru": "в итоге получить"},
  {"id": "time", "phrase": "It's about time …", "ru": "давно пора"},
  {"id": "about", "phrase": "get serious about", "ru": "серьёзно взяться за"},
  {"id": "by", "phrase": "stand by", "ru": "поддерживать"},
  {"id": "common", "phrase": "common sense", "ru": "здравый смысл"},
  {"id": "with", "phrase": "be in touch with (issues)", "ru": "быть в курсе"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "out", t: "One problem stands {{*out|up|by}} from the rest." },
      { id: "on", t: "Cars have a negative influence {{*on|to|for}} the environment." },
      { id: "wide", t: "Cities face a {{*wide|long|heavy}} range of problems." },
      { id: "other", t: "Cars and {{*other|another|others}} vehicles cause pollution." },
      { id: "heavy", t: "There's always {{*heavy|strong|big}} traffic at 8 am." },
      { id: "because", t: "The city suffers {{*because|due|thanks}} of pollution." },
      { id: "up", t: "How did we end {{*up|out|off}} with such a problem?" },
      { id: "time", t: "It's about {{*time|hour|moment}} we did something." },
      { id: "about", t: "Our generation must get serious {{*about|of|for}} this issue." },
      { id: "by", t: "We must stand {{*by|for|out}} environmental groups." },
      { id: "common", t: "We could help just by using our {{*common|wide|general}} sense." },
      { id: "with", t: "We must be in touch {{*with|to|on}} such issues." }
    ] },
  { type: "gaps", title: "Write one word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "out", t: "Her painting stood [[out]] from the others." },
      { id: "on", t: "She's a good influence [[on]] him." },
      { id: "wide", t: "The shop sells a [[wide]] range of shoes." },
      { id: "other", t: "Buses and [[other]] vehicles were stuck." },
      { id: "heavy", t: "We got stuck in [[heavy]] traffic." },
      { id: "because", t: "The flight was late [[because]] of the snow." },
      { id: "up", t: "We ended [[up]] with too much food." },
      { id: "time", t: "It's high [[time]] you got up!" },
      { id: "about", t: "He's very serious [[about]] his studies." },
      { id: "by", t: "I'll stand [[by]] you whatever happens." },
      { id: "common", t: "It's [[common]] sense to recycle." },
      { id: "with", t: "Keep in touch [[with]] me!" }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "out", "t": "He stands out in a crowd.", "ok": true},
      {"id": "on", "t": "TV has a big influence to children.", "ok": false, "fix": "TV has a big influence on children."},
      {"id": "wide", "t": "There's a wide range of courses.", "ok": true},
      {"id": "other", "t": "Bikes and another vehicles were parked there.", "ok": false, "fix": "Bikes and other vehicles were parked there."},
      {"id": "heavy", "t": "The traffic was very strong.", "ok": false, "fix": "The traffic was very heavy."},
      {"id": "because", "t": "We stayed in because of the rain.", "ok": true},
      {"id": "up", "t": "We ended up in the wrong city.", "ok": true},
      {"id": "time", "t": "It's about time we left.", "ok": true},
      {"id": "about", "t": "Get serious with your work.", "ok": false, "fix": "Get serious about your work."},
      {"id": "by", "t": "Friends stand by each other.", "ok": true},
      {"id": "common", "t": "Use your general sense!", "ok": false, "fix": "Use your common sense!"},
      {"id": "with", "t": "Stay in touch with the news.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "out", "ru": "Она выделяется среди других.", "en": "She stands out from the others.", "key": "stands out"},
      {"id": "on", "ru": "Это влияет на здоровье.", "en": "It has an influence on health.", "key": "influence on"},
      {"id": "wide", "ru": "Широкий выбор книг.", "en": "A wide range of books.", "key": "wide range"},
      {"id": "other", "ru": "И другие машины тоже.", "en": "And other vehicles too.", "key": "other"},
      {"id": "heavy", "ru": "На дорогах пробки.", "en": "There's heavy traffic.", "key": "heavy traffic"},
      {"id": "because", "ru": "Из-за погоды мы остались дома.", "en": "Because of the weather, we stayed home.", "key": "because of"},
      {"id": "up", "ru": "Мы в итоге остались без денег.", "en": "We ended up with no money.", "key": "ended up"},
      {"id": "time", "ru": "Давно пора начать.", "en": "It's about time we started.", "key": "about time"},
      {"id": "about", "ru": "Пора серьёзно отнестись к этому.", "en": "It's time to get serious about it.", "key": "serious about"},
      {"id": "by", "ru": "Я поддержу тебя.", "en": "I'll stand by you.", "key": "stand by"},
      {"id": "common", "ru": "Это здравый смысл.", "en": "It's common sense.", "key": "common sense"},
      {"id": "with", "ru": "Будь на связи со мной.", "en": "Keep in touch with me.", "key": "touch with"}
    ] },
  { type: "gaps", title: "Exam text: Too much plastic", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write ONE word in each gap.",
    items: [ { t: "Of all the problems facing our oceans, one stands [[out#out]] from the rest: plastic. Plastic has a terrible influence [[on#on]] sea life. Every day, a wide [[range#wide]] of plastic objects – bottles, bags and [[other#other]] rubbish – end up in the sea. In some places, the rubbish is as [[heavy#heavy]] as traffic in a big city! Many sea birds die [[because#because]] of it. How did we end [[up#up]] like this? It's about [[time#time]] we all got serious [[about#about]] the problem. We should stand [[by#by]] groups that clean beaches and use our common [[sense#common]]: carry a reusable bag and stay in touch [[with#with]] local recycling projects." } ] }
];
