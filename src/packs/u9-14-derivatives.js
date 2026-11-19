// TITLE: Livelier, Specialises, Unsolved
// EYEBROW: Use of English B2 · Unit 9 · Derivatives: choosing the right form
// SUB: After you find the word, find its form: plural nouns, comparatives and superlatives, verbs in -s, -ed and -ing, past participles, -ing / -ed adjectives and -ly adverbs. Ten patterns, five drills, ending with an exam-style text.
// BOARD: Your forms
const META = { ls: "uoe-b2-u9-deriv" };
const P = [
  { id: "plural", phrase: "plural noun: responsibilities, countries, scientists", ru: "множественное число (y → ies)" },
  { id: "comparative", phrase: "comparative: darker, livelier, luckier", ru: "сравнительная степень (y → ier)" },
  { id: "superlative", phrase: "superlative: the fastest, the thirstiest", ru: "превосходная степень" },
  { id: "third", phrase: "3rd person -s: specialises, dislikes", ru: "he / she → -s" },
  { id: "pastsimple", phrase: "past simple: memorised, lightened", ru: "прошедшее время" },
  { id: "ing", phrase: "-ing form: managing, modernising, spending", ru: "герундий / причастие" },
  { id: "pp", phrase: "past participle: achieved, cancelled, unsolved", ru: "третья форма" },
  { id: "ingadj", phrase: "-ing adjective: annoying, boring", ru: "вызывающий чувство" },
  { id: "edadj", phrase: "-ed adjective: disappointed, interested", ru: "испытывающий чувство" },
  { id: "adverb", phrase: "-ly adverb: successfully, thoughtlessly", ru: "наречие" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Right form", instr: "Tap the correct form of the word.",
    items: [
      { id: "plural", t: "A manager has many {{*responsibilities|responsibility|responsible}}. ^RESPONSIBLE^" },
      { id: "plural", t: "Many {{*countries|country|countrys}} joined the agreement. ^COUNTRY^" },
      { id: "comparative", t: "The streets are {{*livelier|more lively than|liveliest}} in summer than in winter. ^LIVE^" },
      { id: "comparative", t: "My brother is {{*luckier|more lucky|luckiest}} than me. ^LUCK^" },
      { id: "superlative", t: "That was the {{*fastest|faster|most fast}} I could run. ^FAST^" },
      { id: "third", t: "Dr Lee {{*specialises|specialise|specialised in}} in heart surgery. ^SPECIAL^" },
      { id: "third", t: "She {{*dislikes|unlikes|dislike}} getting up early. ^LIKE^" },
      { id: "pastsimple", t: "I {{*memorised|memorise|memory}} the code yesterday. ^MEMORY^" },
      { id: "pastsimple", t: "The new lamp {{*lightened|lighted|lightly}} up the room. ^LIGHT^" },
      { id: "ing", t: "Old buildings need {{*modernising|modernise|modern}}. ^MODERN^" },
      { id: "ing", t: "She keeps {{*spending|spend|spent}} money on clothes. ^SPEND^" },
      { id: "pp", t: "The mystery remains {{*unsolved|unsolving|solved}}. ^SOLVE^" },
      { id: "pp", t: "The match was {{*cancelled|cancelling|cancel}} because of rain. ^CANCEL^" },
      { id: "ingadj", t: "His behaviour was really {{*annoying|annoyed|annoy}}. ^ANNOY^" },
      { id: "ingadj", t: "We had a very {{*boring|bored|bore}} lesson. ^BORE^" },
      { id: "edadj", t: "There were a lot of {{*disappointed|disappointing|disappoint}} faces. ^DISAPPOINT^" },
      { id: "adverb", t: "She runs the company {{*successfully|successful|success}}. ^SUCCESS^" },
      { id: "adverb", t: "He spends money {{*thoughtlessly|thoughtless|thoughtful}}. ^THOUGHT^" }
    ] },
  { type: "mcq", title: "What form do you need?", short: "Which form", instr: "Look at the gap. What form does the word need?",
    items: [
      { id: "plural", q: "Many ___ are working on the project. (SCIENCE)", o: ["a plural noun: scientists", "a singular noun: scientist", "an adjective: scientific", "an adverb: scientifically"] },
      { id: "comparative", q: "The colour is too light. Paint it ___. (DARK)", o: ["a comparative: darker", "a noun: darkness", "a verb: darken", "a superlative: darkest"] },
      { id: "superlative", q: "This is the ___ day of the year. (HOT)", o: ["a superlative: hottest", "a comparative: hotter", "a noun: heat", "an adverb: hotly"] },
      { id: "third", q: "My cat ___ fish. (LIKE – negative meaning)", o: ["a verb with -s: dislikes", "an adjective: unlikely", "a noun: dislike", "a verb without -s: dislike"] },
      { id: "pastsimple", q: "Yesterday I ___ the poem. (MEMORY)", o: ["past simple: memorised", "present: memorise", "noun: memories", "adjective: memorable"] },
      { id: "ing", q: "A ___ director runs the company. (MANAGE)", o: ["-ing form: managing", "past participle: managed", "noun: management", "noun: manager"] },
      { id: "pp", q: "The bridge was ___ in 1990. (BUILD)", o: ["past participle: built", "past simple: builded", "-ing form: building", "noun: builder"] },
      { id: "ingadj", q: "The film was ___. (INTEREST)", o: ["-ing adjective: interesting", "-ed adjective: interested", "noun: interest", "adverb: interestingly"] },
      { id: "edadj", q: "The children were ___ by the news. (EXCITE)", o: ["-ed adjective: excited", "-ing adjective: exciting", "noun: excitement", "verb: excite"] },
      { id: "adverb", q: "She sang ___. (BEAUTY)", o: ["an adverb: beautifully", "an adjective: beautiful", "a noun: beauty", "a verb: beautify"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals.",
    items: [
      { id: "plural", t: "Most [[scientists]] ^SCIENCE^ agree on this." },
      { id: "plural", t: "What are the [[chances]] ^CHANCE^ of winning?" },
      { id: "comparative", t: "I'm [[thirstier]] ^THIRST^ now than before." },
      { id: "comparative", t: "The new flat is [[bigger]] ^BIG^ than the old one." },
      { id: "superlative", t: "It was the [[happiest]] ^HAPPY^ day of my life." },
      { id: "third", t: "He [[specialises/specializes]] ^SPECIAL^ in old cars." },
      { id: "pastsimple", t: "The sun [[brightened]] ^BRIGHT^ up the day." },
      { id: "ing", t: "Finding a [[parking]] ^PARK^ space is hard here." },
      { id: "pp", t: "Many goals have been [[achieved]] ^ACHIEVE^." },
      { id: "pp", t: "Help from [[developed]] ^DEVELOP^ countries is needed." },
      { id: "ingadj", t: "The noise was so [[annoying]] ^ANNOY^ that we left." },
      { id: "edadj", t: "I was [[disappointed]] ^DISAPPOINT^ with my mark." },
      { id: "adverb", t: "He drove [[carefully]] ^CARE^ in the snow." },
      { id: "adverb", t: "She solved the problem [[successfully]] ^SUCCESS^." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      { id: "plural", t: "There are many beautiful citys in Italy.", ok: false, fix: "There are many beautiful cities in Italy." },
      { id: "comparative", t: "Things are more lively here in summer.", ok: false, fix: "Things are livelier here in summer." },
      { id: "superlative", t: "He's the luckiest person I know.", ok: true },
      { id: "third", t: "She dislike cold weather.", ok: false, fix: "She dislikes cold weather." },
      { id: "pastsimple", t: "I memorised all the dates.", ok: true },
      { id: "ing", t: "The city needs modernising.", ok: true },
      { id: "pp", t: "The problem is still unsolving.", ok: false, fix: "The problem is still unsolved." },
      { id: "ingadj", t: "The lesson was so bored that I fell asleep.", ok: false, fix: "The lesson was so boring that I fell asleep." },
      { id: "edadj", t: "We were disappointed by the result.", ok: true },
      { id: "adverb", t: "He spoke thoughtless.", ok: false, fix: "He spoke thoughtlessly." }
    ] },
  { type: "gaps", title: "Exam text: A city in summer", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the text and write the correct form of the word in capitals.",
    items: [
      { t: "Our town is much [[livelier#comparative]] ^LIVE^ in summer than in winter. Tourists from many [[countries#plural]] ^COUNTRY^ come here. It is the [[busiest#superlative]] ^BUSY^ time of the year. The hotel owner, Mr Ross, [[specialises/specializes#third]] ^SPECIAL^ in family holidays. Last year he [[modernised/modernized#pastsimple]] ^MODERN^ all the rooms and now he is [[planning#ing]] ^PLAN^ a new pool. Not all plans are [[achieved#pp]] ^ACHIEVE^, of course. Locals find the traffic [[annoying#ingadj]] ^ANNOY^, and some of them are [[disappointed#edadj]] ^DISAPPOINT^ with the noise. Still, the town is run [[successfully#adverb]] ^SUCCESS^, and everyone agrees that summer is the best season." }
    ] }
];
