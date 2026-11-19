// TITLE: Guess, Suppose or Estimate?
// EYEBROW: Use of English B2 · Unit 7 · Words Easily Confused C–D
// SUB: Thirteen words: assume, guess, suppose, estimate, calculate, predict; idea, view, thought, point, aspect, respect, matter. Five drills.
// BOARD: Your words
const META = { ls: "uoe-b2-u7-confCD" };
const P = [
  { id: "assume", phrase: "assume", ru: "предполагать, допускать", en: "think something is true without proof" },
  { id: "guess", phrase: "guess", ru: "угадать, догадаться", en: "give an answer without knowing for sure" },
  { id: "suppose", phrase: "suppose / be supposed to", ru: "полагать / должен (по плану)", en: "think probably; be expected to do something" },
  { id: "estimate", phrase: "estimate", ru: "оценить (приблизительно)", en: "judge the size or value roughly" },
  { id: "calculate", phrase: "calculate", ru: "подсчитать, рассчитать", en: "find a number using maths" },
  { id: "predict", phrase: "predict", ru: "предсказать", en: "say what will happen in the future" },
  { id: "idea", phrase: "idea (have no idea)", ru: "идея; понятие", en: "a plan or suggestion; knowledge" },
  { id: "view", phrase: "view (in my view)", ru: "мнение (по-моему)", en: "an opinion" },
  { id: "thought", phrase: "thought (the thought of)", ru: "мысль", en: "something you think about" },
  { id: "point", phrase: "point (there's no point in)", ru: "смысл; пункт, довод", en: "a reason; an opinion in a discussion" },
  { id: "aspect", phrase: "aspect", ru: "аспект, сторона", en: "one part or feature of something" },
  { id: "respect", phrase: "respect (for)", ru: "уважение", en: "a feeling that someone is good and important" },
  { id: "matter", phrase: "matter (as a matter of fact)", ru: "дело, вопрос (вообще-то)", en: "a subject or situation" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "assume", t: "I {{*assume|predict|estimate}} you've already had lunch." },
      { id: "assume", t: "Don't {{*assume|calculate|estimate}} that everyone knows the rules." },
      { id: "guess", t: "I hadn't studied, so I had to {{*guess|predict|calculate}} most of the answers." },
      { id: "guess", t: "{{*Guess|Calculate|Estimate}} who I saw today!" },
      { id: "suppose", t: "We were {{*supposed|guessed|assumed}} to play football today, but it was cancelled." },
      { id: "suppose", t: "I {{*suppose|predict|calculate}} you're right." },
      { id: "estimate", t: "We had {{*estimated|guessed|predicted}} the value of the house at around $60,000." },
      { id: "estimate", t: "Experts {{*estimate|guess|suppose}} that the repairs will cost a million." },
      { id: "calculate", t: "We hadn't {{*calculated|guessed|supposed}} the cost of the renovation." },
      { id: "calculate", t: "Can you {{*calculate|predict|assume}} how much we spent?" },
      { id: "predict", t: "It's almost impossible to {{*predict|estimate|calculate}} what the future holds." },
      { id: "predict", t: "Nobody {{*predicted|calculated|supposed}} that our team would win." },
      { id: "idea", t: "He has no {{*idea|view|aspect}} about this problem." },
      { id: "idea", t: "The decorator gave me some good {{*ideas|views|aspects}}." },
      { id: "view", t: "In my {{*view|idea|thought}}, the education system should change." },
      { id: "view", t: "What's your {{*view|idea|aspect}} on school uniforms?" },
      { id: "thought", t: "I can't bear the {{*thought|idea of|view}} of going back to work." },
      { id: "thought", t: "That's an interesting {{*thought|aspect|respect}}!" },
      { id: "point", t: "There's no {{*point|idea|view}} in talking to Clark about this problem." },
      { id: "point", t: "He made some interesting {{*points|aspects|matters}} in his speech." },
      { id: "aspect", t: "You should consider all {{*aspects|points|views}} of his proposal." },
      { id: "aspect", t: "The worst {{*aspect|point|view}} of the job is the long hours." },
      { id: "respect", t: "She's very rude and has no {{*respect|regard of|view}} for anyone." },
      { id: "respect", t: "Children should show {{*respect|aspect|matter}} for older people." },
      { id: "matter", t: "As a {{*matter|point|thought}} of fact, I hired a decorator." },
      { id: "matter", t: "It's a private {{*matter|aspect|view}} – I don't want to discuss it." }
    ],
    note: "be supposed to = должен (по плану, но…). There's no POINT in doing. In my VIEW = по-моему. as a MATTER of fact = вообще-то." },
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the definition and tap the word." },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Write the missing word in the right form.",
    bank: ["assume", "guess", "suppose", "estimate", "calculate", "predict", "idea", "view", "thought", "point", "aspect", "respect", "matter"],
    items: [
      { id: "assume", t: "I [[assumed]] you knew – sorry!" },
      { id: "guess", t: "Can you [[guess]] how old my grandmother is?" },
      { id: "suppose", t: "You're [[supposed]] to wear a uniform at school." },
      { id: "estimate", t: "Scientists [[estimate]] that there are a million species of insects." },
      { id: "calculate", t: "Use a calculator to [[calculate]] the total." },
      { id: "predict", t: "The weather forecast [[predicts]] rain for tomorrow." },
      { id: "idea", t: "I have no [[idea]] where my phone is." },
      { id: "view", t: "In my [[view]], homework is useful." },
      { id: "thought", t: "The [[thought]] of exams makes me nervous." },
      { id: "point", t: "What's the [[point]] of learning Latin?" },
      { id: "aspect", t: "Money is an important [[aspect]] of the problem." },
      { id: "respect", t: "I have great [[respect]] for doctors." },
      { id: "matter", t: "As a [[matter]] of fact, I agree with you." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the word correct?",
    items: [
      { id: "point", t: "There's no idea in waiting.", ok: false, fix: "There's no point in waiting." },
      { id: "view", t: "In my view, it's too expensive.", ok: true },
      { id: "suppose", t: "We are supposed to leave at nine.", ok: true },
      { id: "predict", t: "Nobody can calculate the future.", ok: false, fix: "Nobody can predict the future." },
      { id: "estimate", t: "They estimated the cost at $500.", ok: true },
      { id: "idea", t: "I have no idea where he is.", ok: true },
      { id: "respect", t: "He has no aspect for his teachers.", ok: false, fix: "He has no respect for his teachers." },
      { id: "matter", t: "As a point of fact, I've never been there.", ok: false, fix: "As a matter of fact, I've never been there." },
      { id: "thought", t: "I hate the thought of leaving.", ok: true },
      { id: "guess", t: "I didn't know the answer, so I guessed.", ok: true },
      { id: "assume", t: "I assume you've heard the news.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the right word.",
    items: [
      { id: "guess", ru: "Угадай, кого я видела!", en: "Guess who I saw!", key: "guess" },
      { id: "suppose", ru: "Мы должны были встретиться в шесть.", en: "We were supposed to meet at six.", key: "supposed to" },
      { id: "predict", ru: "Никто не может предсказать будущее.", en: "Nobody can predict the future.", key: "predict" },
      { id: "idea", ru: "Понятия не имею.", en: "I have no idea.", key: "no idea" },
      { id: "view", ru: "По-моему, это ошибка.", en: "In my view, it's a mistake.", key: "in my (view|opinion)" },
      { id: "point", ru: "Нет смысла спорить.", en: "There's no point in arguing.", key: "no point" },
      { id: "respect", ru: "Я очень уважаю своего учителя.", en: "I have great respect for my teacher.", key: "respect" },
      { id: "thought", ru: "Сама мысль о школе меня пугает.", en: "The very thought of school scares me.", key: "thought of" },
      { id: "calculate", ru: "Подсчитай, сколько мы потратили.", en: "Calculate how much we spent.", key: "calculate|count|work out" },
      { id: "matter", ru: "Вообще-то, я уже знаю.", en: "As a matter of fact, I already know.", key: "as a matter of fact|actually" }
    ] }
];
