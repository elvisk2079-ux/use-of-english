// TITLE: Miss or Lose?
// EYEBROW: Use of English B2 · Unit 8 · Collocations with miss and lose
// SUB: Seventeen collocations: lose interest, lose weight, lose your temper, lose your way, lose contact; miss a class, miss a chance, miss the train, miss your turn; lose or miss a match… Flashcards and six drills.
// BOARD: Your collocations
const META = { ls: "uoe-b2-u8-misslose" };
const P = [
  { id: "interest", phrase: "lose interest in", ru: "потерять интерес к" },
  { id: "competition", phrase: "lose a competition", ru: "проиграть соревнование" },
  { id: "money", phrase: "lose money", ru: "потерять деньги" },
  { id: "contact", phrase: "lose contact (with)", ru: "потерять связь" },
  { id: "weight", phrase: "lose weight", ru: "похудеть" },
  { id: "job", phrase: "lose your job", ru: "потерять работу" },
  { id: "patience", phrase: "lose (your) patience", ru: "потерять терпение" },
  { id: "control", phrase: "lose control (over)", ru: "потерять контроль" },
  { id: "temper", phrase: "lose your temper", ru: "выйти из себя" },
  { id: "way", phrase: "lose your way", ru: "заблудиться" },
  { id: "class", phrase: "miss a class / a meeting", ru: "пропустить урок / собрание" },
  { id: "chance", phrase: "miss a chance / an opportunity", ru: "упустить шанс" },
  { id: "train", phrase: "miss a train / a plane", ru: "опоздать на поезд / самолёт" },
  { id: "turn", phrase: "miss your turn", ru: "пропустить свою очередь" },
  { id: "person", phrase: "miss a person (= feel sad)", ru: "скучать по человеку" },
  { id: "lostperson", phrase: "lose a person (= die / leave)", ru: "потерять человека" },
  { id: "match", phrase: "lose a match / miss a match", ru: "проиграть матч / пропустить матч" }
];
const DRILLS = [
  { type: "gaps", title: "Miss or lose?", short: "Miss or lose", instr: "Tap the right verb.",
    items: [
      { id: "interest", t: "The children {{*lost|missed}} interest in the film after ten minutes." },
      { id: "competition", t: "Our team {{*lost|missed}} the competition by one point." },
      { id: "money", t: "He {{*lost|missed}} a lot of money on the stock market." },
      { id: "contact", t: "We {{*lost|missed}} contact after school." },
      { id: "weight", t: "She {{*lost|missed}} five kilos on her diet." },
      { id: "job", t: "Many people {{*lost|missed}} their jobs when the factory closed." },
      { id: "patience", t: "After an hour of waiting, I {{*lost|missed}} my patience." },
      { id: "control", t: "The driver {{*lost|missed}} control of the car on the ice." },
      { id: "temper", t: "Try not to {{*lose|miss}} your temper with the children." },
      { id: "way", t: "We {{*lost|missed}} our way in the forest." },
      { id: "class", t: "I {{*missed|lost}} a class because I was ill." },
      { id: "class", t: "Sorry, I {{*missed|lost}} the meeting – my train was late." },
      { id: "chance", t: "Don't {{*miss|lose}} this chance – it may never come again." },
      { id: "chance", t: "He {{*missed|lost}} the opportunity to study abroad." },
      { id: "train", t: "Hurry up or we'll {{*miss|lose}} the train!" },
      { id: "turn", t: "You weren't here when your name was called, so you {{*missed|lost}} your turn." },
      { id: "person", t: "I {{*miss|lose}} my grandparents – I haven't seen them for months." },
      { id: "lostperson", t: "She {{*lost|missed}} her father when she was ten." },
      { id: "match", t: "Our team {{*lost|missed}} the match 3–0." },
      { id: "match", t: "I {{*missed|lost}} the match because I was at work – who won?" }
    ],
    note: "LOSE = не иметь больше (weight, job, temper, way) или проиграть. MISS = пропустить, не успеть (class, train, chance) или скучать (I miss you)." },
  { type: "mcq", title: "What goes with it?", short: "Partner word", instr: "Tap the word that goes with the verb in capitals.",
    items: [
      { id: "weight", q: "LOSE …", o: ["weight", "the bus", "a class", "a chance"] },
      { id: "temper", q: "LOSE your …", o: ["temper", "train", "turn", "lesson"] },
      { id: "way", q: "LOSE your … in the city", o: ["way", "turn", "chance", "class"] },
      { id: "train", q: "MISS the …", o: ["train", "weight", "temper", "job"] },
      { id: "chance", q: "MISS a …", o: ["chance", "weight", "temper", "control"] },
      { id: "class", q: "MISS a …", o: ["class", "money", "contact", "patience"] },
      { id: "interest", q: "LOSE … in sth", o: ["interest", "chance", "turn", "train"] },
      { id: "contact", q: "LOSE … with old friends", o: ["contact", "chance", "turn", "class"] },
      { id: "control", q: "LOSE … of the car", o: ["control", "chance", "turn", "train"] },
      { id: "turn", q: "MISS your …", o: ["turn", "weight", "temper", "job"] },
      { id: "job", q: "LOSE your …", o: ["job", "lesson", "plane", "turn"] },
      { id: "patience", q: "LOSE …", o: ["patience", "the plane", "an opportunity", "a meeting"] }
    ] },
  { type: "gaps", title: "Write miss or lose", short: "Write it", instr: "Write miss or lose in the right form.",
    items: [
      { id: "interest", t: "Don't [[lose]] interest in your studies!" },
      { id: "competition", t: "We [[lost]] the competition, but we had fun." },
      { id: "money", t: "I [[lost]] my wallet with all my money." },
      { id: "contact", t: "We [[lost]] contact when she moved to Canada." },
      { id: "weight", t: "I want to [[lose]] weight before summer." },
      { id: "job", t: "If you're late again, you'll [[lose]] your job." },
      { id: "patience", t: "The teacher finally [[lost]] her patience." },
      { id: "control", t: "He [[lost]] control and started shouting." },
      { id: "temper", t: "My dad never [[loses]] his temper." },
      { id: "way", t: "Take a map so you don't [[lose]] your way." },
      { id: "class", t: "I've never [[missed]] a class this year." },
      { id: "chance", t: "You [[missed]] a great opportunity!" },
      { id: "train", t: "We [[missed]] the last bus and had to walk." },
      { id: "turn", t: "If you don't roll the dice, you'll [[miss]] your turn." },
      { id: "person", t: "I'll [[miss]] you when you go!" },
      { id: "match", t: "Spartak [[lost]] the match yesterday." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the verb correct?",
    items: [
      { id: "train", t: "I lost the bus this morning.", ok: false, fix: "I missed the bus this morning." },
      { id: "weight", t: "She has lost a lot of weight.", ok: true },
      { id: "chance", t: "Don't lose this opportunity!", ok: false, fix: "Don't miss this opportunity!" },
      { id: "temper", t: "He lost his temper and shouted.", ok: true },
      { id: "class", t: "I lost two lessons last week because I was ill.", ok: false, fix: "I missed two lessons last week." },
      { id: "person", t: "I miss you so much!", ok: true },
      { id: "way", t: "We missed our way in the mountains.", ok: false, fix: "We lost our way in the mountains." },
      { id: "match", t: "We lost the match 2–1.", ok: true },
      { id: "contact", t: "We lost contact years ago.", ok: true },
      { id: "turn", t: "Wait – you've missed your turn!", ok: true },
      { id: "interest", t: "I missed interest in football.", ok: false, fix: "I lost interest in football." },
      { id: "control", t: "The pilot lost control of the plane.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for miss or lose.",
    items: [
      { id: "train", ru: "Мы опоздали на поезд.", en: "We missed the train.", key: "missed the train" },
      { id: "weight", ru: "Я похудела.", en: "I've lost weight.", key: "lost weight" },
      { id: "temper", ru: "Он вышел из себя.", en: "He lost his temper.", key: "lost his temper" },
      { id: "way", ru: "Мы заблудились.", en: "We lost our way.", key: "lost our way|got lost" },
      { id: "chance", ru: "Не упусти шанс!", en: "Don't miss the chance!", key: "miss (the|this|a|your) chance" },
      { id: "person", ru: "Я скучаю по тебе.", en: "I miss you.", key: "miss you" },
      { id: "class", ru: "Я пропустила урок.", en: "I missed a class.", key: "missed (a|the) (class|lesson)" },
      { id: "interest", ru: "Он потерял интерес к музыке.", en: "He lost interest in music.", key: "lost interest in" },
      { id: "job", ru: "Она потеряла работу.", en: "She lost her job.", key: "lost her job" },
      { id: "contact", ru: "Мы потеряли связь.", en: "We lost contact.", key: "lost (contact|touch)" },
      { id: "patience", ru: "Я теряю терпение!", en: "I'm losing my patience!", key: "losing (my )?patience" },
      { id: "match", ru: "Мы проиграли матч.", en: "We lost the match.", key: "lost the (match|game)" }
    ] }
  ,{ type: "gaps", title: "One more round", short: "One more", instr: "Tap or write the right word.",
    items: [
      { id: "competition", t: "We {{*lost|missed}} the competition by one point." },
      { id: "competition", t: "If you don't train, you'll {{*lose|miss}} the competition." },
      { id: "money", t: "He {{*lost|missed}} a lot of money on the stock market." },
      { id: "money", t: "Don't {{*lose|miss}} your money – keep it in a safe place." },
      { id: "lostperson", t: "She {{*lost|missed}} her grandfather last year." },
      { id: "lostperson", t: "The company {{*lost|missed}} its best manager to a rival." },
      { id: "lostperson", t: "Many children {{*lose|miss}} a parent in a war." }
    ] }
];
