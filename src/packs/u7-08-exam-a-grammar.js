// TITLE: Needn't Have Cooked
// EYEBROW: Use of English B2 · Unit 7 · Examination Practice A (Section 1) · Choose the correct answer
// SUB: The twelve grammar points from the multiple-choice exercise: needn't have done, good at, had better not, succeed in, can't be, break up, mind my leaving, must have felt, ought to, need washing, according to, used to be. Five drills.
// BOARD: Your grammar points
const META = { ls: "uoe-b2-u7-examA" };
const P = [
  { id: "needn't", phrase: "needn't have cooked", ru: "зря готовил (было не нужно)" },
  { id: "goodat", phrase: "good at", ru: "хорошо разбирается в" },
  { id: "hadbetter", phrase: "had better not go", ru: "лучше не ходить" },
  { id: "succeed", phrase: "succeed in reaching", ru: "суметь добраться" },
  { id: "cantbe", phrase: "It can't be Annie", ru: "Это не может быть Энни" },
  { id: "breakup", phrase: "break up", ru: "расстаться" },
  { id: "mindmy", phrase: "Would you mind my leaving…?", ru: "Вы не против, если я уйду…?" },
  { id: "musthave", phrase: "must have felt", ru: "наверное, чувствовал" },
  { id: "oughtto", phrase: "ought to drink", ru: "следует пить" },
  { id: "needwashing", phrase: "need washing", ru: "нужно постирать" },
  { id: "accordingto", phrase: "according to", ru: "согласно" },
  { id: "usedtobe", phrase: "There used to be…", ru: "Раньше здесь был…" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the correct answer", short: "Choose", instr: "Tap the correct answer, like in the book.",
    items: [
      { id: "needn't", t: "You needn't {{*have cooked|cook|to cook|to have cooked}} so much food. There's plenty left from yesterday." },
      { id: "needn't", t: "We needn't {{*have taken|take|to take|took}} umbrellas – it didn't rain at all." },
      { id: "goodat", t: "Susan hates Maths but she's really good {{*at|to|for|of}} Science." },
      { id: "goodat", t: "My dad is good {{*at|in|on|with}} fixing things." },
      { id: "hadbetter", t: "You had better {{*not go|not to go|don't go|to don't go}} out tonight. It's raining heavily." },
      { id: "hadbetter", t: "We'd better {{*leave|to leave|leaving|left}} now or we'll miss the train." },
      { id: "succeed", t: "The climbers didn't succeed {{*in reaching|to reach|to have reached|reach}} the peak." },
      { id: "succeed", t: "Did you succeed {{*in finding|to find|find|found}} a flat?" },
      { id: "cantbe", t: "It {{*can't|mustn't|wouldn't|shouldn't}} be Annie who is crossing the street – Annie's taller." },
      { id: "cantbe", t: "That {{*can't|mustn't|needn't|shouldn't}} be the right answer – it's too big." },
      { id: "breakup", t: "They won't get married after all. They broke {{*up|out|down|off}} two months ago!" },
      { id: "breakup", t: "Lisa and Tom broke {{*up|in|into|down}} after a big argument." },
      { id: "mindmy", t: "“Would you mind {{*my leaving|me leave|me to leave|me to leaving}} a little earlier today?”" },
      { id: "mindmy", t: "Would you mind {{*my asking|me ask|me to ask|I ask}} a personal question?" },
      { id: "musthave", t: "She must {{*have felt|feel|felt|be felt}} awful when she was told she had been fired." },
      { id: "musthave", t: "They must {{*have heard|hear|heard|be heard}} the news by now." },
      { id: "oughtto", t: "You {{*ought|should|must|used}} to drink lots of water when you're on a diet." },
      { id: "oughtto", t: "We {{*ought|must|should|had}} to tell her the truth." },
      { id: "needwashing", t: "Your jeans need {{*washing|to wash|wash|have washed}} before you wear them." },
      { id: "needwashing", t: "The windows need {{*cleaning|to clean|clean|cleaned}}." },
      { id: "accordingto", t: "{{*According to|Owing to|Apart from|Instead of}} the weather forecast, it will be cold at the weekend." },
      { id: "accordingto", t: "{{*According to|Thanks to|Instead of|Except for}} Mark, the party starts at eight." },
      { id: "usedtobe", t: "There used to {{*be|have been|were|being}} a coffee shop on that corner when I was young." },
      { id: "usedtobe", t: "There used to {{*be|being|been|was}} a lake here." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "needn't", t: "You needn't [[have]] bought bread – I bought some this morning." },
      { id: "goodat", t: "Are you good [[at]] drawing?" },
      { id: "hadbetter", t: "You had better [[not]] be late again!" },
      { id: "succeed", t: "He succeeded [[in]] passing the exam at last." },
      { id: "cantbe", t: "She [[can't/cannot]] be 40 – she looks 25!" },
      { id: "breakup", t: "Why did they break [[up]]?" },
      { id: "mindmy", t: "Would you mind [[my]] opening the window?" },
      { id: "musthave", t: "You must [[have]] been very tired after the trip." },
      { id: "oughtto", t: "You ought [[to]] call your grandmother." },
      { id: "needwashing", t: "The car needs [[washing/cleaning]]." },
      { id: "accordingto", t: "According [[to]] the timetable, the bus leaves at 9." },
      { id: "usedtobe", t: "There [[used]] to be a cinema in our street." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is each sentence correct?",
    items: [
      { id: "needn't", t: "You needn't have cooked so much.", ok: true },
      { id: "hadbetter", t: "You had better not to go.", ok: false, fix: "You had better not go." },
      { id: "succeed", t: "They succeeded to reach the top.", ok: false, fix: "They succeeded in reaching the top." },
      { id: "cantbe", t: "It mustn't be Annie – she's taller.", ok: false, fix: "It can't be Annie." },
      { id: "mindmy", t: "Would you mind my leaving early?", ok: true },
      { id: "musthave", t: "She must have felt awful.", ok: true },
      { id: "oughtto", t: "You ought drink more water.", ok: false, fix: "You ought to drink more water." },
      { id: "needwashing", t: "Your jeans need washing.", ok: true },
      { id: "usedtobe", t: "There used to being a shop here.", ok: false, fix: "There used to be a shop here." },
      { id: "goodat", t: "She's good in languages.", ok: false, fix: "She's good at languages." },
      { id: "breakup", t: "They broke up last year.", ok: true },
      { id: "accordingto", t: "According to the news, the road is closed.", ok: true }
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Put the words in order.",
    items: [
      { id: "needn't", s: "You needn't have bought so much food." },
      { id: "hadbetter", s: "You had better not go out tonight." },
      { id: "mindmy", s: "Would you mind my leaving a bit earlier?" },
      { id: "musthave", s: "She must have felt awful." },
      { id: "needwashing", s: "Your jeans need washing." },
      { id: "usedtobe", s: "There used to be a café on that corner." },
      { id: "succeed", s: "They didn't succeed in reaching the top." },
      { id: "cantbe", s: "It can't be Annie." }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key grammar.",
    items: [
      { id: "needn't", ru: "Зря ты столько готовила.", en: "You needn't have cooked so much.", key: "needn'?t have cooked" },
      { id: "hadbetter", ru: "Тебе лучше не выходить сегодня.", en: "You'd better not go out tonight.", key: "better not go" },
      { id: "succeed", ru: "Им удалось найти дорогу.", en: "They succeeded in finding the way.", key: "succeeded in finding" },
      { id: "cantbe", ru: "Это не может быть он.", en: "It can't be him.", key: "can'?t be|cannot be" },
      { id: "mindmy", ru: "Вы не против, если я уйду пораньше?", en: "Would you mind my leaving early?", key: "mind (my leaving|if i leave|if i left)" },
      { id: "musthave", ru: "Она, должно быть, очень устала.", en: "She must have been very tired.", key: "must have been" },
      { id: "needwashing", ru: "Машину нужно помыть.", en: "The car needs washing.", key: "needs (washing|to be washed)" },
      { id: "usedtobe", ru: "Раньше здесь был парк.", en: "There used to be a park here.", key: "used to be" },
      { id: "oughtto", ru: "Тебе следует позвонить маме.", en: "You ought to call your mum.", key: "ought to call|should call" },
      { id: "goodat", ru: "Я хорошо разбираюсь в химии.", en: "I'm good at chemistry.", key: "good at" }
    ] }
];
