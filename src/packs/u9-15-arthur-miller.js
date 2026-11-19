// TITLE: Arthur Miller
// EYEBROW: Use of English B2 · Unit 9 · Examination Practice A (Section 2) · Multiple-choice cloze
// SUB: Twelve answers from the multiple-choice text “Arthur Miller”: lose control of, criticise, way of life, tell a story, get in the way of, disapprove of, on average, discuss, anxious about, fall apart, in detail, question. Five drills, with a new exam-style text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u9-miller" };
const P = [
  { id: "lost", phrase: "lose control of", ru: "потерять контроль над" },
  { id: "criticise", phrase: "criticise", ru: "критиковать" },
  { id: "way", phrase: "the modern way of life", ru: "современный образ жизни" },
  { id: "tells", phrase: "tell a story", ru: "рассказывать историю" },
  { id: "in", phrase: "get in the way of", ru: "мешать, стоять на пути" },
  { id: "disapprove", phrase: "disapprove of", ru: "не одобрять" },
  { id: "average", phrase: "on average", ru: "в среднем" },
  { id: "discuss", phrase: "discuss social issues", ru: "обсуждать социальные проблемы" },
  { id: "about", phrase: "anxious about", ru: "тревожиться о" },
  { id: "apart", phrase: "fall apart", ru: "разваливаться" },
  { id: "detail", phrase: "in detail", ru: "подробно" },
  { id: "question", phrase: "question values", ru: "ставить под сомнение ценности" }
];
const DRILLS = [
  { type: "gaps", title: "Choose A, B, C or D", short: "A B C D", instr: "Tap the option that best fits each gap.",
    items: [
      { id: "lost", t: "The driver {{*lost|failed|missed|wasted}} control of the car on the ice." },
      { id: "lost", t: "The teacher {{*lost|missed|failed|wasted}} control of the class." },
      { id: "criticise", t: "Journalists often {{*criticise|disapprove|complain|protest}} the government." },
      { id: "way", t: "Fast food is part of the modern {{*way|course|approach|manner}} of life." },
      { id: "tells", t: "The film {{*tells|says|speaks|debates}} the story of a young dancer." },
      { id: "in", t: "Don't let fear get {{*in|under|by|out of}} the way of your dreams." },
      { id: "disapprove", t: "Her parents {{*disapprove|object|argue|doubt}} of her boyfriend." },
      { id: "average", t: "{{*On average|On demand|By force|At first sight}}, teenagers sleep seven hours a night." },
      { id: "discuss", t: "The book {{*discusses|talks|wonders|applies}} problems like poverty and crime." },
      { id: "about", t: "Many students are anxious {{*about|of|with|for}} their exams." },
      { id: "apart", t: "Their marriage fell {{*apart|in|out|behind}} after two years." },
      { id: "detail", t: "The report describes the accident {{*in detail|in pairs|in person|in half}}." },
      { id: "question", t: "Young people often {{*question|inquire|ask|appeal}} their parents' values." }
    ] },
  { type: "gaps", title: "Exam text: Charles Dickens", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the whole text first. Then tap the best option for each gap.",
    items: [
      { t: "Charles Dickens was born in England in 1812. When he was twelve, his father {{*lost|failed|missed|wasted#lost}} control of the family's money and was sent to prison for debt. Young Charles had to work in a factory, and later he would {{*criticise|disapprove|complain|protest#criticise}} the cruel treatment of poor children in his novels. He attacked the Victorian {{*way|course|approach|manner#way}} of life, where money mattered more than people. His novel “Oliver Twist” {{*tells|says|speaks|debates#tells}} the story of an orphan boy. Oliver's poverty gets {{*in|under|by|out of#in}} the way of a happy life, and the rich people around him {{*disapprove|argue|object|doubt#disapprove}} of him. {{*On average|On demand|By force|At first sight#average}}, Dickens wrote a novel every two years. His books {{*discuss|talk|wonder|apply#discuss}} the problems that ordinary people were anxious {{*about|of|with|for#about}}: families that fall {{*apart|behind|out|in#apart}}, hunger and unfair laws. He describes the streets of London {{*in detail|in pairs|in person|in half#detail}}, and he makes readers {{*question|inquire|ask|appeal#question}} the values of their society." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "No options now. Write ONE word in each gap.",
    items: [
      { id: "lost", t: "He [[lost]] control of his temper." },
      { id: "criticise", t: "It's easy to [[criticise]] others." },
      { id: "way", t: "Life in the village is a different [[way]] of life." },
      { id: "tells", t: "Grandpa [[tells]] the best stories." },
      { id: "in", t: "Don't let anything get [[in]] the way of your studies." },
      { id: "disapprove", t: "I [[disapprove]] of smoking." },
      { id: "average", t: "On [[average]], we sell 100 books a day." },
      { id: "discuss", t: "Let's [[discuss]] this problem." },
      { id: "about", t: "She's anxious [[about]] her health." },
      { id: "apart", t: "The old car is falling [[apart]]." },
      { id: "detail", t: "Explain it in [[detail]]." },
      { id: "question", t: "Scientists [[question]] everything." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is each sentence correct?",
    items: [
      { id: "lost", t: "She missed control of the bike.", ok: false, fix: "She lost control of the bike." },
      { id: "criticise", t: "He criticised the plan.", ok: true },
      { id: "way", t: "I love the Italian manner of life.", ok: false, fix: "I love the Italian way of life." },
      { id: "tells", t: "The book says the story of a family.", ok: false, fix: "The book tells the story of a family." },
      { id: "in", t: "The noise got in the way of my work.", ok: true },
      { id: "disapprove", t: "My mum disapproves my clothes.", ok: false, fix: "My mum disapproves of my clothes." },
      { id: "average", t: "In average, I read two books a month.", ok: false, fix: "On average, I read two books a month." },
      { id: "discuss", t: "We discussed about the trip.", ok: false, fix: "We discussed the trip." },
      { id: "about", t: "I'm anxious about the results.", ok: true },
      { id: "apart", t: "The band fell apart in 2010.", ok: true },
      { id: "detail", t: "He described it in detail.", ok: true },
      { id: "question", t: "Don't be afraid to question the rules.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key phrase.",
    items: [
      { id: "lost", ru: "Он потерял контроль над машиной.", en: "He lost control of the car.", key: "lost control" },
      { id: "criticise", ru: "Критики раскритиковали фильм.", en: "Critics criticised the film.", key: "critici[sz]ed" },
      { id: "way", ru: "Мне нравится их образ жизни.", en: "I like their way of life.", key: "way of life" },
      { id: "tells", ru: "Фильм рассказывает историю собаки.", en: "The film tells the story of a dog.", key: "tells" },
      { id: "in", ru: "Не мешай мне.", en: "Don't get in my way.", key: "in (my|the) way" },
      { id: "disapprove", ru: "Учитель не одобряет списывание.", en: "The teacher disapproves of cheating.", key: "disapproves? of" },
      { id: "average", ru: "В среднем это стоит 10 долларов.", en: "On average, it costs 10 dollars.", key: "on average" },
      { id: "discuss", ru: "Пьеса обсуждает проблемы общества.", en: "The play discusses social problems.", key: "discuss(es)?" },
      { id: "about", ru: "Он тревожится о работе.", en: "He's anxious about his job.", key: "anxious about" },
      { id: "apart", ru: "Компания развалилась.", en: "The company fell apart.", key: "fell apart" },
      { id: "detail", ru: "Опиши это подробно.", en: "Describe it in detail.", key: "in detail" },
      { id: "question", ru: "Он ставит под сомнение всё.", en: "He questions everything.", key: "questions?" }
    ] }
];
