// TITLE: A Deadly Job
// EYEBROW: Use of English B2 · Unit 12 · Examination Practice A (Section 2) · Multiple-choice cloze
// SUB: The twelve answers from the multiple-choice text “A Deadly Job”: secure a living, produced by, head for, incurable diseases, protect yourself, endanger, in pain, suffer from, recover, harmed, give up, as long as. Five drills, with a new exam-style text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u12-deadly" };
const P = [
  {"id": "secure", "phrase": "secure a living", "ru": "зарабатывать на жизнь"},
  {"id": "produced", "phrase": "produced by", "ru": "производимый"},
  {"id": "for", "phrase": "head for", "ru": "направляться к"},
  {"id": "diseases", "phrase": "incurable diseases", "ru": "неизлечимые болезни"},
  {"id": "protect", "phrase": "protect yourself", "ru": "защитить себя"},
  {"id": "endangers", "phrase": "endanger your health", "ru": "подвергать опасности здоровье"},
  {"id": "pain", "phrase": "be in pain", "ru": "испытывать боль"},
  {"id": "suffer", "phrase": "suffer from", "ru": "страдать от"},
  {"id": "recover", "phrase": "never recover from", "ru": "никогда не выздороветь"},
  {"id": "harmed", "phrase": "harmed beyond repair", "ru": "непоправимо подорван"},
  {"id": "up", "phrase": "give up (a job)", "ru": "бросить (работу)"},
  {"id": "aslong", "phrase": "as long as", "ru": "пока, при условии что"}
];
const DRILLS = [
  { type: "gaps", title: "Choose A, B, C or D", short: "A B C D", instr: "Tap the option that best fits each gap.",
    items: [
      { id: "secure", t: "Fishing is the only way to {{*secure|support|protect|defend}} a living here." },
      { id: "produced", t: "The honey {{*produced|increased|developed|built up}} by these bees is famous." },
      { id: "for", t: "Every morning the workers head {{*for|on|into|at}} the mine." },
      { id: "diseases", t: "The dust causes many incurable {{*diseases|sicknesses|injuries|infections}}." },
      { id: "protect", t: "They wear only a scarf to {{*protect|guard|rescue|support}} themselves." },
      { id: "endangers", t: "This kind of work {{*endangers|risks|decreases|warns}} their health." },
      { id: "pain", t: "Many of them are often in {{*pain|ache|difficulty|illness}}." },
      { id: "suffer", t: "As they get older, they {{*suffer|injure|hurt|collapse}} from lung problems." },
      { id: "recover", t: "It's an illness from which they never {{*recover|overcome|cure|heal}}." },
      { id: "harmed", t: "Their health is {{*harmed|hurt|injured|wounded}} beyond repair." },
      { id: "up", t: "They have no intention of giving {{*up|back|away|in}} their job." },
      { id: "aslong", t: "{{*As long as|Unless|Even if|In case}} it pays the bills, they'll keep doing it." }
    ] },
  { type: "gaps", title: "Exam text: Divers of the deep", short: "Text", layout: "text", keepOrder: true, instr: "Read the whole text first. Then tap the best option for each gap.",
    items: [ { t: "In some coastal villages, diving for pearls is the only way to {{*secure|support|protect|defend#secure}} a living. The pearls {{*produced|increased|developed|built up#produced}} by the oysters here are among the finest in the world. Early every morning, the divers head {{*for|on|into|at#for}} the deep waters. Over the years, many develop serious {{*diseases|sicknesses|injuries|infections#diseases}} of the ears and lungs. They have only a simple mask to {{*protect|guard|rescue|support#protect}} themselves. Diving so deep {{*endangers|risks|decreases|warns#endangers}} their health, and many are often in {{*pain|ache|difficulty|illness#pain}}. As they get older, they {{*suffer|injure|hurt|collapse#suffer}} from bad backs, and some never fully {{*recover|overcome|cure|heal#recover}}. Their hearing may be {{*harmed|hurt|injured|wounded#harmed}} beyond repair. Still, they refuse to give {{*up|back|away|in#up}} diving. {{*As long as|Unless|Even if|In case#aslong}} the sea feeds their families, they will keep going down." } ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "No options now. Write ONE word in each gap.",
    items: [
      { id: "secure", t: "He works two jobs to [[secure/earn]] a living." },
      { id: "produced", t: "Most of the salt [[produced]] here is exported." },
      { id: "for", t: "The ship was heading [[for]] the port." },
      { id: "diseases", t: "Malaria is one of the world's deadliest [[diseases]]." },
      { id: "protect", t: "Wear gloves to [[protect]] your hands." },
      { id: "endangers", t: "Bad diet [[endangers]] your health." },
      { id: "pain", t: "The old man was in a lot of [[pain]]." },
      { id: "suffer", t: "Many miners [[suffer]] from coughs." },
      { id: "recover", t: "She [[recovered]] from the flu quickly." },
      { id: "harmed", t: "The trees were [[harmed/damaged]] by the pollution." },
      { id: "up", t: "She won't give [[up]] her job." },
      { id: "aslong", t: "As [[long]] as you're happy, I'm happy." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "secure", "t": "She protects a living by selling fruit.", "ok": false, "fix": "She secures / earns a living by selling fruit."},
      {"id": "produced", "t": "The cheese produced on this farm is delicious.", "ok": true},
      {"id": "for", "t": "We headed to at the mountains.", "ok": false, "fix": "We headed for the mountains."},
      {"id": "diseases", "t": "Smoking causes many sicknesses like cancer.", "ok": false, "fix": "Smoking causes many diseases like cancer."},
      {"id": "protect", "t": "Wear a mask to protect yourself.", "ok": true},
      {"id": "endangers", "t": "Smoking warns your health.", "ok": false, "fix": "Smoking endangers your health."},
      {"id": "pain", "t": "She was in ache all night.", "ok": false, "fix": "She was in pain all night."},
      {"id": "suffer", "t": "He suffers from asthma.", "ok": true},
      {"id": "recover", "t": "He never cured from the illness.", "ok": false, "fix": "He never recovered from the illness."},
      {"id": "harmed", "t": "The fish were harmed by the oil.", "ok": true},
      {"id": "up", "t": "He gave in his job to travel.", "ok": false, "fix": "He gave up his job to travel."},
      {"id": "aslong", "t": "You can stay as long as you're quiet.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "secure", "ru": "Он зарабатывает на жизнь рыбалкой.", "en": "He secures a living by fishing.", "key": "secures|earns"},
      {"id": "produced", "ru": "Мёд, производимый здесь, очень вкусный.", "en": "The honey produced here is delicious.", "key": "produced"},
      {"id": "for", "ru": "Они направились к горе.", "en": "They headed for the mountain.", "key": "headed for"},
      {"id": "diseases", "ru": "Это вызывает болезни.", "en": "It causes diseases.", "key": "diseases"},
      {"id": "protect", "ru": "Защити себя от солнца.", "en": "Protect yourself from the sun.", "key": "protect"},
      {"id": "endangers", "ru": "Это опасно для здоровья.", "en": "It endangers your health.", "key": "endangers"},
      {"id": "pain", "ru": "Он испытывает боль.", "en": "He's in pain.", "key": "in pain"},
      {"id": "suffer", "ru": "Она страдает от мигреней.", "en": "She suffers from migraines.", "key": "suffers"},
      {"id": "recover", "ru": "Он полностью выздоровел.", "en": "He has fully recovered.", "key": "recovered"},
      {"id": "harmed", "ru": "Природе нанесён вред.", "en": "Nature has been harmed.", "key": "harmed"},
      {"id": "up", "ru": "Он бросил работу.", "en": "He gave up his job.", "key": "gave up"},
      {"id": "aslong", "ru": "Пока платят, я буду работать.", "en": "As long as they pay, I'll work.", "key": "as long as"}
    ] }
];
