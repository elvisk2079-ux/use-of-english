// TITLE: In Reality, In the Long Run
// EYEBROW: Use of English B2 · Unit 9 · Prepositional Phrases A (in)
// SUB: Fourteen phrases with in: in reality, in my opinion, in return, in a mess, in general, in particular, in detail, in the long run, in conclusion, in addition, in person, in any case, in pairs, in half. Five drills, ending with a new text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u9-prepin" };
const P = [
  { id: "reality", phrase: "in reality", ru: "в действительности" },
  { id: "opinion", phrase: "in my opinion", ru: "по моему мнению" },
  { id: "return", phrase: "in return (for)", ru: "взамен, в ответ" },
  { id: "mess", phrase: "in a mess", ru: "в беспорядке" },
  { id: "general", phrase: "in general", ru: "в целом, вообще" },
  { id: "particular", phrase: "in particular", ru: "в частности, особенно" },
  { id: "detail", phrase: "in detail", ru: "подробно" },
  { id: "longrun", phrase: "in the long run", ru: "в долгосрочной перспективе" },
  { id: "conclusion", phrase: "in conclusion / in summary", ru: "в заключение / подводя итог" },
  { id: "addition", phrase: "in addition (to)", ru: "кроме того, в дополнение к" },
  { id: "person", phrase: "in person", ru: "лично" },
  { id: "anycase", phrase: "in any case", ru: "в любом случае" },
  { id: "pairs", phrase: "in pairs", ru: "парами" },
  { id: "half", phrase: "in half", ru: "пополам" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the phrase", short: "Choose", instr: "Tap the phrase that fits.",
    items: [
      { id: "reality", t: "He looks confident, but {{*in reality|in person|in pairs}} he's very shy." },
      { id: "opinion", t: "{{*In my opinion|In my reality|In my detail}}, the book is better than the film." },
      { id: "return", t: "I helped him with maths and {{*in return|in addition|in any case}} he fixed my bike." },
      { id: "mess", t: "After the party the kitchen was {{*in a mess|in a detail|in a half}}." },
      { id: "general", t: "{{*In general|In particular|In person}}, people here are very friendly." },
      { id: "particular", t: "I love Italian food, pizza {{*in particular|in general|in return}}." },
      { id: "detail", t: "The guide explained the history of the castle {{*in detail|in half|in pairs}}." },
      { id: "longrun", t: "Learning a language is hard, but it pays off {{*in the long run|in the long way|in a long time}}." },
      { id: "conclusion", t: "{{*In conclusion|In return|In half}}, I believe school uniforms are a good idea." },
      { id: "addition", t: "{{*In addition|In return|In reality}} to English, she speaks French." },
      { id: "person", t: "I'd rather tell her the news {{*in person|in pairs|in particular}} than by text." },
      { id: "anycase", t: "It might rain, but {{*in any case|in pairs|in detail}} we're going." },
      { id: "pairs", t: "Work {{*in pairs|in half|in person}} and ask each other the questions." },
      { id: "half", t: "Cut the apple {{*in half|in pairs|in two halfs}}." }
    ] },
  { type: "mcq", title: "What does it mean?", short: "Meaning", instr: "Tap the meaning of the phrase in quotes.",
    items: [
      { id: "reality", q: "“In reality”, the hotel was small and dirty.", o: ["actually, as things really were", "in my dreams", "on the website", "luckily"] },
      { id: "opinion", q: "“In my opinion”, it's too expensive.", o: ["I think", "Everyone knows", "It's a fact that", "Luckily"] },
      { id: "return", q: "She gave me a book “in return”.", o: ["as a thank-you for what I did", "by mistake", "again", "back to the library"] },
      { id: "mess", q: "His room is always “in a mess”.", o: ["untidy", "clean", "locked", "full of people"] },
      { id: "general", q: "“In general”, I go to bed early.", o: ["usually, on the whole", "only today", "never", "especially"] },
      { id: "particular", q: "I liked the second song “in particular”.", o: ["especially", "a little", "not at all", "in general"] },
      { id: "detail", q: "Describe the man “in detail”.", o: ["giving all the small facts", "quickly", "in one word", "politely"] },
      { id: "longrun", q: "It will save money “in the long run”.", o: ["after a long time", "immediately", "never", "while running"] },
      { id: "conclusion", q: "“In conclusion”, …", o: ["To sum up, …", "First of all, …", "On the other hand, …", "For example, …"] },
      { id: "addition", q: "“In addition”, the flat has a garden.", o: ["Also", "However", "So", "Instead"] },
      { id: "person", q: "You must apply “in person”.", o: ["yourself, not by post or phone", "with a friend", "by email", "very quickly"] },
      { id: "anycase", q: "I don't know if I can come. “In any case”, I'll call you.", o: ["Whatever happens", "In case of fire", "Never", "Maybe"] },
      { id: "pairs", q: "The students worked “in pairs”.", o: ["two together", "alone", "in big groups", "quietly"] },
      { id: "half", q: "Fold the paper “in half”.", o: ["into two equal parts", "a little", "many times", "carefully"] }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "reality", t: "In [[reality]], nobody knows the answer." },
      { id: "opinion", t: "In my [[opinion]], he's right." },
      { id: "return", t: "What can I give you in [[return]] for your help?" },
      { id: "mess", t: "My desk is in a [[mess]]." },
      { id: "general", t: "In [[general]], teenagers love music." },
      { id: "particular", t: "Nobody in [[particular]] was to blame." },
      { id: "detail", t: "We discussed the plan in [[detail]]." },
      { id: "longrun", t: "It's cheaper in the long [[run]]." },
      { id: "conclusion", t: "In [[conclusion/summary]], it was a great trip." },
      { id: "addition", t: "In [[addition]] to the salary, you get a car." },
      { id: "person", t: "I've never met her in [[person]]." },
      { id: "anycase", t: "In any [[case]], it's too late now." },
      { id: "pairs", t: "Socks are sold in [[pairs]]." },
      { id: "half", t: "Break the chocolate in [[half]]." }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the phrase.",
    items: [
      { id: "reality", ru: "В действительности всё было иначе.", en: "In reality, everything was different.", key: "in reality" },
      { id: "opinion", ru: "По моему мнению, это хорошая идея.", en: "In my opinion, it's a good idea.", key: "in my opinion" },
      { id: "return", ru: "Что ты хочешь взамен?", en: "What do you want in return?", key: "in return" },
      { id: "mess", ru: "В комнате беспорядок.", en: "The room is in a mess.", key: "in a mess" },
      { id: "general", ru: "В целом мне нравится школа.", en: "In general, I like school.", key: "in general" },
      { id: "particular", ru: "Мне нравится спорт, особенно теннис.", en: "I like sport, tennis in particular.", key: "in particular" },
      { id: "detail", ru: "Расскажи подробно.", en: "Tell me in detail.", key: "in detail" },
      { id: "longrun", ru: "В долгосрочной перспективе это выгодно.", en: "In the long run, it pays off.", key: "in the long run" },
      { id: "conclusion", ru: "В заключение хочу сказать спасибо.", en: "In conclusion, I want to say thank you.", key: "in (conclusion|summary)" },
      { id: "addition", ru: "Кроме того, это бесплатно.", en: "In addition, it's free.", key: "in addition" },
      { id: "person", ru: "Я хочу встретить его лично.", en: "I want to meet him in person.", key: "in person" },
      { id: "anycase", ru: "В любом случае я позвоню.", en: "In any case, I'll call.", key: "in any case" },
      { id: "pairs", ru: "Работайте парами.", en: "Work in pairs.", key: "in pairs" },
      { id: "half", ru: "Разрежь торт пополам.", en: "Cut the cake in half.", key: "in half" }
    ] },
  { type: "gaps", title: "Text: A school exchange", short: "Text", layout: "text", keepOrder: true,
    instr: "Read the text and tap the phrase that fits each gap.",
    items: [
      { t: "Last spring our class went on an exchange to Spain. {{*In general|In half|In pairs#general}}, it was a great experience. We stayed with families {{*in pairs|in half|in detail#pairs}}, so nobody was alone. Our hosts gave us a room, and {{*in return|in reality|in person#return}} we helped with the housework. I must admit that my room was often {{*in a mess|in a detail|in a return#mess}}! Before the trip I thought Spanish would be easy, but {{*in reality|in addition|in pairs#reality}} I understood very little. {{*In addition|In return|In half#addition}} to lessons, we visited Madrid and Toledo. I loved the museums, the Prado {{*in particular|in general|in person#particular}}. Our guide explained every painting {{*in detail|in half|in pairs#detail}}. It was amazing to see Velázquez's paintings {{*in person|in pairs|in return#person}}. One day we baked a huge cake and cut it {{*in half|in pairs|in person#half}} to share with the other class. {{*In my opinion|In my reality|In my half#opinion}}, everyone should try an exchange. It may be expensive, but {{*in the long run|in the long way|in a long run#longrun}} it is worth it. {{*In any case|In any pairs|In any detail#anycase}}, I'm going again next year. {{*In conclusion|In return|In half#conclusion}}, it was the best trip of my life." }
    ] }
];
