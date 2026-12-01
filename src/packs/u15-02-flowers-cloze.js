// TITLE: Flowers Love People
// EYEBROW: Use of English B2 · Unit 15 · Review · Section 1 · Open cloze
// SUB: Twelve answers from the open cloze about the flower industry: if this is true, so profitable that, having difficulties, take sb by surprise, in demand, due to, despite, in order to, as long as, whereas, unless, out of business. Five drills, ending with a new open cloze.
// BOARD: Your words
const META = { ls: "uoe-b2-u15-flowers" };
const P = [
  {"id": "if", "phrase": "If this is true, …", "ru": "Если это правда…"},
  {"id": "so", "phrase": "so + adj + that", "ru": "так … что"},
  {"id": "having", "phrase": "be having difficulties (in) -ing", "ru": "испытывать трудности"},
  {"id": "taken", "phrase": "take sb by surprise", "ru": "застать врасплох"},
  {"id": "in", "phrase": "in demand", "ru": "пользуется спросом"},
  {"id": "due", "phrase": "due to", "ru": "из-за"},
  {"id": "despite", "phrase": "despite (this fact)", "ru": "несмотря на"},
  {"id": "order", "phrase": "in order to", "ru": "для того чтобы"},
  {"id": "long", "phrase": "as long as", "ru": "при условии что"},
  {"id": "whereas", "phrase": "whereas / while", "ru": "тогда как"},
  {"id": "unless", "phrase": "unless (= if not)", "ru": "если не"},
  {"id": "out", "phrase": "out of business", "ru": "разориться, закрыться"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "if", t: "{{*If|Unless|Whether}} this is true, we're in trouble." },
      { id: "so", t: "The shop has been {{*so|such|too}} successful that it opened a second one." },
      { id: "having", t: "Small shops have been {{*having|making|taking}} difficulties competing with big ones." },
      { id: "taken", t: "The new rival has {{*taken|made|brought}} everyone by surprise." },
      { id: "in", t: "Electric bikes are {{*in|on|at}} demand all over the world." },
      { id: "due", t: "They are popular {{*due|because|owing of}} to their low price." },
      { id: "despite", t: "{{*Despite|Although|However}} this, the company is still the leader." },
      { id: "order", t: "In {{*order|case|fact}} to help farmers, the government gave money." },
      { id: "long", t: "You can borrow it as {{*long|soon|far}} as you're careful." },
      { id: "whereas", t: "My sister loves maths, {{*whereas|despite|unless}} I prefer art." },
      { id: "unless", t: "{{*Unless|If|Whether}} we act now, it will be too late." },
      { id: "out", t: "Many small shops will soon be {{*out|off|away}} of business." }
    ] },
  { type: "gaps", title: "Write one word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "if", t: "[[If]] you're right, we should leave now." },
      { id: "so", t: "It was [[so]] cold that the lake froze." },
      { id: "having", t: "I'm [[having]] trouble with my computer." },
      { id: "taken", t: "The news [[took]] us by surprise." },
      { id: "in", t: "Good teachers are always [[in]] demand." },
      { id: "due", t: "The game was cancelled [[due/owing]] to rain." },
      { id: "despite", t: "[[Despite]] the rain, we had fun." },
      { id: "order", t: "He left early in [[order]] to catch the bus." },
      { id: "long", t: "I'll help as [[long]] as you pay me." },
      { id: "whereas", t: "He's tall, [[whereas/while]] his brother is short." },
      { id: "unless", t: "[[Unless]] you hurry, you'll miss the bus." },
      { id: "out", t: "The bakery went [[out]] of business." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "if", "t": "If it rains, we'll stay in.", "ok": true},
      {"id": "so", "t": "It was such hot that we stayed in.", "ok": false, "fix": "It was so hot that we stayed in."},
      {"id": "having", "t": "They are having problems with the car.", "ok": true},
      {"id": "taken", "t": "The storm made us by surprise.", "ok": false, "fix": "The storm took us by surprise."},
      {"id": "in", "t": "These shoes are on demand.", "ok": false, "fix": "These shoes are in demand."},
      {"id": "due", "t": "Due to the snow, schools closed.", "ok": true},
      {"id": "despite", "t": "Despite of the cold, we swam.", "ok": false, "fix": "Despite the cold, we swam."},
      {"id": "order", "t": "I study in order to pass.", "ok": true},
      {"id": "long", "t": "You can go as long as you're back by ten.", "ok": true},
      {"id": "whereas", "t": "I like tea, whereas she likes coffee.", "ok": true},
      {"id": "unless", "t": "Unless you don't study, you'll fail.", "ok": false, "fix": "Unless you study, you'll fail."},
      {"id": "out", "t": "The factory went out of business.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "if", "ru": "Если это так, я рад.", "en": "If that's true, I'm happy.", "key": "if"},
      {"id": "so", "ru": "Было так шумно, что я ушёл.", "en": "It was so noisy that I left.", "key": "so .*that"},
      {"id": "having", "ru": "У нас трудности.", "en": "We're having difficulties.", "key": "having"},
      {"id": "taken", "ru": "Это застало нас врасплох.", "en": "It took us by surprise.", "key": "took us by surprise"},
      {"id": "in", "ru": "Это пользуется спросом.", "en": "It's in demand.", "key": "in demand"},
      {"id": "due", "ru": "Из-за забастовки нет поездов.", "en": "Due to the strike, there are no trains.", "key": "due to"},
      {"id": "despite", "ru": "Несмотря на это, он победил.", "en": "Despite this, he won.", "key": "despite"},
      {"id": "order", "ru": "Я встал рано, чтобы успеть.", "en": "I got up early in order to be on time.", "key": "in order to"},
      {"id": "long", "ru": "Можешь, если вернёшь.", "en": "You can, as long as you return it.", "key": "as long as"},
      {"id": "whereas", "ru": "Я люблю зиму, а он лето.", "en": "I love winter, whereas he loves summer.", "key": "whereas|while"},
      {"id": "unless", "ru": "Если не поторопишься, опоздаешь.", "en": "Unless you hurry, you'll be late.", "key": "unless"},
      {"id": "out", "ru": "Магазин разорился.", "en": "The shop went out of business.", "key": "out of business"}
    ] },
  { type: "gaps", title: "Exam text: Italian coffee", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write ONE word in each gap.",
    items: [ { t: "The Italians say that coffee is life. [[If#if]] this is true, then Italy is very much alive! Coffee bars have been [[so#so]] popular that there is one on almost every corner. Recently, however, local bars have been [[having#having]] difficulties because of big international chains. These chains have [[taken#taken]] many bars by surprise. Their drinks are now [[in#in]] demand among teenagers, [[due/owing#due]] to their big sizes and sweet flavours. [[Despite#despite]] this, most Italians still drink a quick espresso at the bar. In [[order#order]] to help small bars, some towns offer lower taxes, as [[long#long]] as owners use local products. An Italian drinks about 600 cups a year, [[whereas/while#whereas]] a Briton drinks fewer than 300. [[Unless#unless]] things change, many old bars may soon be [[out#out]] of business." } ] }
];
