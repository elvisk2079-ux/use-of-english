// TITLE: The Rubik's Cube
// EYEBROW: Use of English B2 · Unit 9 · Examination Practice A (Section 1) · Open cloze
// SUB: The twelve answers from the open cloze “The VW Beetle” in new sentences: by all accounts, a generation of, on his own, criticised for, discourage from, had it rebuilt, complaints about, improve their model, fall for, of which, go on sale, one. Five drills, ending with a new open cloze.
// BOARD: Your words
const META = { ls: "uoe-b2-u9-examA" };
const P = [
  { id: "byall", phrase: "by all accounts", ru: "по общему мнению" },
  { id: "genof", phrase: "a whole generation of people", ru: "целое поколение людей" },
  { id: "ownown", phrase: "on his own", ru: "сам, в одиночку" },
  { id: "critfor", phrase: "be criticised for", ru: "подвергаться критике за" },
  { id: "discfrom", phrase: "discourage sb from doing", ru: "отбить охоту, отговорить" },
  { id: "hadrebuilt", phrase: "had / got its factory rebuilt", ru: "фабрику ему перестроили (каузатив)" },
  { id: "complabout", phrase: "complaints about", ru: "жалобы на" },
  { id: "their", phrase: "improve their model", ru: "улучшить свою модель" },
  { id: "fellfor", phrase: "fall for", ru: "влюбиться в, увлечься" },
  { id: "ofwhich", phrase: "a high percentage of which", ru: "большая часть которых" },
  { id: "onsale", phrase: "go on sale", ru: "поступить в продажу" },
  { id: "one", phrase: "the original one", ru: "оригинальный (чтобы не повторять сущ.)" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "byall", t: "{{*By|On|In}} all accounts, the concert was amazing." },
      { id: "genof", t: "The Beatles inspired a whole generation {{*of|for|from}} musicians." },
      { id: "ownown", t: "She built the website on her {{*own|self|alone}}." },
      { id: "critfor", t: "The film was criticised {{*for|about|of}} being too long." },
      { id: "discfrom", t: "Bad weather didn't discourage us {{*from|of|to}} camping." },
      { id: "hadrebuilt", t: "After the fire, the school {{*had|made|let}} its gym rebuilt." },
      { id: "complabout", t: "There were many complaints {{*about|for|on}} the noise." },
      { id: "their", t: "The students worked hard to improve {{*their|there|they're}} English." },
      { id: "fellfor", t: "Millions of fans fell {{*for|on|in}} the new game." },
      { id: "ofwhich", t: "He wrote twenty books, most {{*of|from|in}} which became bestsellers." },
      { id: "onsale", t: "The new phone goes {{*on|in|for}} sale next week." },
      { id: "one", t: "I don't like this jacket. I prefer the black {{*one|it|that}}." }
    ] },
  { type: "gaps", title: "Write one word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "byall", t: "[[By]] all accounts, he is a brilliant cook." },
      { id: "genof", t: "This song defined a generation [[of]] teenagers." },
      { id: "ownown", t: "He travelled round the world on his [[own]]." },
      { id: "critfor", t: "The mayor was criticised [[for]] his decision." },
      { id: "discfrom", t: "Nothing could discourage her [[from]] dancing." },
      { id: "hadrebuilt", t: "The town [[had/got]] its old bridge repaired." },
      { id: "complabout", t: "We had no complaints [[about]] the hotel." },
      { id: "their", t: "The designers tried to improve [[their/the]] product." },
      { id: "fellfor", t: "Everyone fell [[for]] the little puppy." },
      { id: "ofwhich", t: "We sold 500 tickets, half of [[which]] were for children." },
      { id: "onsale", t: "Tickets go [[on]] sale on Monday." },
      { id: "one", t: "This model is better than the old [[one]]." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      { id: "byall", t: "On all accounts, the trip was a success.", ok: false, fix: "By all accounts, the trip was a success." },
      { id: "genof", t: "It changed a whole generation of children.", ok: true },
      { id: "ownown", t: "She did it on herself.", ok: false, fix: "She did it on her own / by herself." },
      { id: "critfor", t: "He was criticised for his rude words.", ok: true },
      { id: "discfrom", t: "Don't discourage him to try.", ok: false, fix: "Don't discourage him from trying." },
      { id: "hadrebuilt", t: "The museum had its roof replaced.", ok: true },
      { id: "complabout", t: "There were complaints of the food.", ok: false, fix: "There were complaints about the food." },
      { id: "their", t: "The team improved there results.", ok: false, fix: "The team improved their results." },
      { id: "fellfor", t: "Everybody fell for the new design.", ok: true },
      { id: "ofwhich", t: "He has three cars, two of them are red.", ok: false, fix: "He has three cars, two of which are red." },
      { id: "onsale", t: "The book went on sale in May.", ok: true },
      { id: "one", t: "My new laptop is faster than my old one.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      { id: "byall", ru: "По общему мнению, она отличный врач.", en: "By all accounts, she's an excellent doctor.", key: "by all accounts" },
      { id: "genof", ru: "Целое поколение детей выросло на этой книге.", en: "A whole generation of children grew up with this book.", key: "generation of" },
      { id: "ownown", ru: "Он сделал это сам.", en: "He did it on his own.", key: "on his own|by himself" },
      { id: "critfor", ru: "Его критиковали за цену.", en: "It was criticised for its price.", key: "critici[sz]ed for" },
      { id: "discfrom", ru: "Ничто не отговорит меня от поездки.", en: "Nothing will discourage me from going.", key: "discourage .*from" },
      { id: "hadrebuilt", ru: "Им отремонтировали дом.", en: "They had their house repaired.", key: "(had|got) .* (repaired|rebuilt|renovated)" },
      { id: "complabout", ru: "Были жалобы на шум.", en: "There were complaints about the noise.", key: "complaints? about" },
      { id: "their", ru: "Они улучшили свою модель.", en: "They improved their model.", key: "their" },
      { id: "fellfor", ru: "Все влюбились в этот город.", en: "Everyone fell for this city.", key: "fell for" },
      { id: "ofwhich", ru: "У него десять картин, три из которых проданы.", en: "He has ten paintings, three of which are sold.", key: "of which" },
      { id: "onsale", ru: "Игра поступит в продажу в декабре.", en: "The game goes on sale in December.", key: "on sale" },
      { id: "one", ru: "Мне нужен новый телефон, этот старый.", en: "I need a new one, this one is old.", key: "one" }
    ] },
  { type: "gaps", title: "Exam text: The Rubik's Cube", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the text and write ONE word in each gap.",
    items: [
      { t: "The Rubik's Cube is one of the most famous toys ever made. [[By#byall]] all accounts, it entertained a whole generation [[of#genof]] children in the 1980s. It was invented in 1974 by Ernő Rubik, a Hungarian teacher who worked on it on his [[own#ownown]]. At first the puzzle was criticised [[for#critfor]] being too difficult, but this did not discourage Rubik [[from#discfrom]] selling it. Later a toy company [[had/got#hadrebuilt]] the cube redesigned to make it turn more easily. Although there were still complaints [[about#complabout]] its difficulty, the company kept improving [[their/its/the#their]] product. Soon millions of people fell [[for#fellfor]] the colourful cube. By 1982, over 100 million cubes had been sold, many [[of#ofwhich]] were bought in the USA. In 2014 a new version went [[on#onsale]] sale. It is not just a copy of the original [[one#one]] – it is faster and lighter." }
    ] }
];
