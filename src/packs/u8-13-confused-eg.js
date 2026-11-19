// TITLE: Mention, Reveal or Report?
// EYEBROW: Use of English B2 · Unit 8 · Words Easily Confused E–G
// SUB: Fifteen words: reliable, responsible, reasonable, respectable; mention, refer, express, comment, report; announce, inform, confess, introduce, reveal, publish. Flashcards and six drills.
// BOARD: Your words
const META = { ls: "uoe-b2-u8-confEG" };
const P = [
  { id: "reliable", phrase: "reliable", ru: "надёжный", en: "that you can trust or depend on" },
  { id: "responsible", phrase: "responsible (for)", ru: "ответственный (за)", en: "having the duty to look after something" },
  { id: "reasonable", phrase: "reasonable", ru: "разумный; приемлемый (о цене)", en: "fair and not too expensive; sensible" },
  { id: "respectable", phrase: "respectable", ru: "уважаемый, приличный", en: "considered good by society" },
  { id: "mention", phrase: "mention", ru: "упомянуть", en: "say something briefly" },
  { id: "refer", phrase: "refer to (as)", ru: "называть; ссылаться на", en: "call something by a name; talk about" },
  { id: "express", phrase: "express", ru: "выражать", en: "show a feeling or opinion in words" },
  { id: "comment", phrase: "comment (on)", ru: "комментировать", en: "give an opinion about something" },
  { id: "report", phrase: "report", ru: "сообщать, докладывать", en: "tell people or the police officially" },
  { id: "announce", phrase: "announce", ru: "объявить", en: "tell people officially and publicly" },
  { id: "inform", phrase: "inform", ru: "сообщить, уведомить", en: "give someone information officially" },
  { id: "confess", phrase: "confess (to)", ru: "признаться", en: "admit you have done something wrong" },
  { id: "introduce", phrase: "introduce", ru: "представить; ввести", en: "present someone; bring in something new" },
  { id: "reveal", phrase: "reveal", ru: "раскрыть, разоблачить", en: "make a secret known" },
  { id: "publish", phrase: "publish", ru: "опубликовать, издать", en: "print and sell a book or article" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "reliable", t: "She's a very {{*reliable|reasonable|respectable}} person – you can always turn to her." },
      { id: "reliable", t: "My old car is very {{*reliable|responsible|reasonable}} – it never breaks down." },
      { id: "responsible", t: "At camp, each teacher was {{*responsible|reliable|reasonable}} for twenty students." },
      { id: "reasonable", t: "I bought the TV because the price was very {{*reasonable|reliable|respectable}}." },
      { id: "respectable", t: "Judges are considered {{*respectable|reasonable|responsible}} members of society." },
      { id: "mention", t: "The children didn't {{*mention|refer|report}} anything about the trip until the last minute." },
      { id: "refer", t: "Most western economies are {{*referred|mentioned|commented}} to as “free markets”." },
      { id: "express", t: "The woman {{*expressed|commented|reported}} her dissatisfaction to the builder." },
      { id: "comment", t: "The politician refused to {{*comment|mention|express}} on the new tax laws." },
      { id: "report", t: "He {{*reported|announced|mentioned}} the theft of his briefcase to the police." },
      { id: "report", t: "My manager asked me to {{*report|refer|express}} back to her after the seminar." },
      { id: "announce", t: "The minister {{*announced|informed|revealed}} that there would be no wage increases." },
      { id: "inform", t: "If you lose your credit card, {{*inform|announce|confess}} the bank immediately." },
      { id: "confess", t: "When the thief {{*confessed|revealed|informed}} to the robbery, he was charged." },
      { id: "introduce", t: "The headmaster {{*introduced|presented|informed}} the new teacher to the class." },
      { id: "introduce", t: "The potato was {{*introduced|announced|published}} to Europe in the 16th century." },
      { id: "reveal", t: "The journalist refused to {{*reveal|inform|confess}} her source." },
      { id: "publish", t: "The author {{*published|revealed|announced}} his new novel last week." }
    ],
    note: "inform SOMEONE (inform the bank). announce SOMETHING (announce the news). confess TO a crime. reveal a secret / source. refer to sth AS…" },
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the definition and tap the word." },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Write the missing word in the right form.",
    bank: ["reliable", "responsible", "reasonable", "respectable", "mention", "refer", "express", "comment", "report", "announce", "inform", "confess", "reveal", "publish"],
    items: [
      { id: "reliable", t: "We need a [[reliable]] babysitter." },
      { id: "responsible", t: "Who is [[responsible]] for this mess?" },
      { id: "reasonable", t: "The prices here are very [[reasonable]]." },
      { id: "respectable", t: "He comes from a [[respectable]] family." },
      { id: "mention", t: "Did she [[mention]] where she was going?" },
      { id: "refer", t: "He [[refers]] to his wife as “the boss”." },
      { id: "express", t: "It's hard to [[express]] my feelings in English." },
      { id: "comment", t: "Please don't [[comment]] on my hair." },
      { id: "report", t: "The accident was [[reported]] in the newspapers." },
      { id: "announce", t: "They [[announced]] their engagement yesterday." },
      { id: "inform", t: "Please [[inform]] us if you change your address." },
      { id: "confess", t: "He finally [[confessed]] that he had lied." },
      { id: "reveal", t: "She refused to [[reveal]] her age." },
      { id: "publish", t: "Her first book was [[published]] in 2019." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the word correct?",
    items: [
      { id: "inform", t: "Please announce me if anything changes.", ok: false, fix: "Please inform me if anything changes." },
      { id: "announce", t: "They announced the winners.", ok: true },
      { id: "reliable", t: "My watch is very reasonable – it's always right.", ok: false, fix: "My watch is very reliable." },
      { id: "reasonable", t: "The rent is reasonable.", ok: true },
      { id: "confess", t: "He confessed to stealing the bike.", ok: true },
      { id: "reveal", t: "Never reveal your password.", ok: true },
      { id: "comment", t: "He refused to comment about the story.", ok: false, fix: "He refused to comment on the story." },
      { id: "report", t: "We reported the accident to the police.", ok: true },
      { id: "refer", t: "He is often mentioned to as a genius.", ok: false, fix: "He is often referred to as a genius." },
      { id: "responsible", t: "She's responsible for the budget.", ok: true },
      { id: "publish", t: "The magazine published my letter.", ok: true },
      { id: "introduce", t: "Let me introduce my friend Max.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the right word.",
    items: [
      { id: "reliable", ru: "Он надёжный друг.", en: "He's a reliable friend.", key: "reliable" },
      { id: "responsible", ru: "Кто за это отвечает?", en: "Who is responsible for this?", key: "responsible for" },
      { id: "reasonable", ru: "Цены разумные.", en: "The prices are reasonable.", key: "reasonable" },
      { id: "mention", ru: "Он не упомянул об этом.", en: "He didn't mention it.", key: "mention" },
      { id: "inform", ru: "Сообщите в банк.", en: "Inform the bank.", key: "inform|tell" },
      { id: "announce", ru: "Объявили результаты.", en: "The results were announced.", key: "announced" },
      { id: "confess", ru: "Он признался во всём.", en: "He confessed everything.", key: "confessed|admitted" },
      { id: "reveal", ru: "Не раскрывай секрет!", en: "Don't reveal the secret!", key: "reveal|tell" },
      { id: "publish", ru: "Книгу издали в прошлом году.", en: "The book was published last year.", key: "published" },
      { id: "express", ru: "Трудно выразить словами.", en: "It's hard to express in words.", key: "express" },
      { id: "report", ru: "Я сообщила о краже в полицию.", en: "I reported the theft to the police.", key: "reported" },
      { id: "comment", ru: "Без комментариев.", en: "No comment.", key: "comment" }
    ] }
  ,{ type: "gaps", title: "One more round", short: "One more", instr: "Tap or write the right word.",
    items: [
      { id: "respectable", t: "She comes from a {{*respectable|responsible|reliable}} family." }
    ] }
];
