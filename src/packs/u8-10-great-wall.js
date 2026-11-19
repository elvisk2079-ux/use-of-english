// TITLE: The Great Wall of China
// EYEBROW: Use of English B2 · Unit 8 · Examination Practice A (Section 1) · Open cloze
// SUB: The small words from the open cloze “The Great Wall of China”: is known to be, is said to have, by, was built, put effort into, is made of, has been added to, protection from, put a stop to, what is more, won't be surpassed, refer to … as. Five drills, ending with a new text.
// BOARD: Your words
const META = { ls: "uoe-b2-u8-wall" };
const P = [
  { id: "isknown", phrase: "is known to be", ru: "известно, что (это)" },
  { id: "saidto", phrase: "is said to have begun", ru: "говорят, что началось" },
  { id: "by", phrase: "(built) by sb", ru: "кем-то (пассив)" },
  { id: "was", phrase: "was built", ru: "был построен" },
  { id: "into", phrase: "put (effort) into", ru: "вложить (силы) в" },
  { id: "madeof", phrase: "is made of", ru: "сделан из" },
  { id: "been", phrase: "has been added to / rebuilt", ru: "был дополнен / перестроен" },
  { id: "from", phrase: "protection from", ru: "защита от" },
  { id: "putstop", phrase: "put a stop to", ru: "положить конец" },
  { id: "more", phrase: "what is more", ru: "более того" },
  { id: "be", phrase: "won't be surpassed", ru: "не будет превзойдён" },
  { id: "referto", phrase: "refer to sth as", ru: "называть что-то (чем-то)" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "isknown", t: "The river {{*is|has|does}} known to be the longest in Europe." },
      { id: "isknown", t: "He is known {{*to|for|as}} be a good teacher." },
      { id: "saidto", t: "The castle is said {{*to|for|that}} have been built in 1200." },
      { id: "saidto", t: "She is said to {{*have|has|had}} lived here as a child." },
      { id: "by", t: "The bridge was designed {{*by|from|with}} a famous engineer." },
      { id: "by", t: "The wall was built {{*by|from|of}} thousands of workers." },
      { id: "was", t: "The reason it {{*was|is|has}} built in 1600 was to keep out enemies." },
      { id: "was", t: "The church {{*was|has|were}} destroyed in a fire in 1812." },
      { id: "into", t: "A lot of effort was put {{*into|on|at}} the project." },
      { id: "into", t: "She put her heart {{*into|on|for}} her work." },
      { id: "madeof", t: "The wall is made {{*of|by|with}} stone and brick." },
      { id: "madeof", t: "This ring is {{*made|done|built}} of gold." },
      { id: "been", t: "Over the years the house has {{*been|be|being}} rebuilt many times." },
      { id: "been", t: "New rooms have {{*been|be|was}} added to the hotel." },
      { id: "from", t: "The wall gave the city protection {{*from|of|for}} invaders." },
      { id: "from", t: "Trees give protection {{*from|of|at}} the wind." },
      { id: "putstop", t: "The new law {{*put|set|made}} a stop to illegal hunting." },
      { id: "putstop", t: "We must put a {{*stop|end up|finish}} to this." },
      { id: "more", t: "It's beautiful. What is {{*more|most|much}}, it's free to visit." },
      { id: "more", t: "{{*What|That|Which}} is more, the food was excellent." },
      { id: "be", t: "This record won't {{*be|been|being}} broken for years." },
      { id: "be", t: "The results will {{*be|been|have}} announced tomorrow." },
      { id: "referto", t: "Paris is often referred {{*to|as|at}} as the City of Light." },
      { id: "referto", t: "People refer to him {{*as|like|for}} “the professor”." }
    ] },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Open cloze practice: write ONE word in each gap.",
    items: [
      { id: "isknown", t: "The lake [[is]] known to be very deep." },
      { id: "saidto", t: "The house is said [[to]] be haunted." },
      { id: "by", t: "The song was written [[by]] my uncle." },
      { id: "was", t: "This museum [[was]] opened in 1990." },
      { id: "into", t: "Much work was put [[into]] the show." },
      { id: "madeof", t: "The table is made [[of]] wood." },
      { id: "been", t: "The road has [[been]] repaired." },
      { id: "from", t: "Sunglasses give protection [[from/against]] the sun." },
      { id: "putstop", t: "We must [[put]] a stop to the noise." },
      { id: "more", t: "What is [[more]], it's cheap." },
      { id: "be", t: "The record won't [[be]] beaten." },
      { id: "referto", t: "Moscow is sometimes referred [[to]] as the city of golden domes." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is each sentence correct?",
    items: [
      { id: "madeof", t: "The wall is made from stone and brick.", ok: true, fix: "made of / made from are both fine for materials" },
      { id: "saidto", t: "The wall is said to has begun in 300 BC.", ok: false, fix: "The wall is said to have begun in 300 BC." },
      { id: "by", t: "The wall was built from the Emperor.", ok: false, fix: "The wall was built by the Emperor." },
      { id: "been", t: "The wall has often been repaired.", ok: true },
      { id: "putstop", t: "The wall failed to put a stop to the invaders.", ok: true },
      { id: "referto", t: "It is referred as the greatest wonder.", ok: false, fix: "It is referred to as the greatest wonder." },
      { id: "more", t: "What more is, it divides the region.", ok: false, fix: "What is more, it divides the region." },
      { id: "from", t: "It gave protection from invaders.", ok: true },
      { id: "isknown", t: "It is known to be very long.", ok: true },
      { id: "into", t: "A lot of effort was put on building it.", ok: false, fix: "A lot of effort was put into building it." }
    ] },
  { type: "gaps", title: "Exam text: The Kremlin", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the text and write ONE word in each gap.",
    items: [
      { t: "The Moscow Kremlin [[is#isknown]] known to be one of the largest fortresses in Europe. The first wooden walls are said [[to#saidto]] have appeared in the 12th century. The red brick walls we see today were designed [[by#by]] Italian architects. The reason they [[were#was]] built was to protect the city. A huge amount of work was put [[into#into]] the building, which took over ten years. The walls are made [[of/from#madeof]] brick, and over the centuries towers have [[been#been]] added to them. The walls gave the city protection [[from/against#from]] enemies, but they did not [[put#putstop]] a stop to every attack. What is [[more#more]], the Kremlin is still the home of the government. Its beauty will not [[be#be]] forgotten by anyone who visits, and it is often referred [[to#referto]] as the heart of Russia." }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      { id: "isknown", ru: "Известно, что это самый старый мост.", en: "It is known to be the oldest bridge.", key: "is known to be" },
      { id: "saidto", ru: "Говорят, что дом построен в 1800 году.", en: "The house is said to have been built in 1800.", key: "is said to have been built" },
      { id: "madeof", ru: "Стол сделан из дерева.", en: "The table is made of wood.", key: "made (of|from) wood" },
      { id: "by", ru: "Картина написана Репиным.", en: "The picture was painted by Repin.", key: "painted by" },
      { id: "putstop", ru: "Полиция положила этому конец.", en: "The police put a stop to it.", key: "put a stop to" },
      { id: "referto", ru: "Его называют гением.", en: "He is referred to as a genius.", key: "referred to as|called" },
      { id: "more", ru: "Более того, это бесплатно.", en: "What is more, it's free.", key: "what is more|what'?s more" },
      { id: "from", ru: "Шлем даёт защиту от травм.", en: "A helmet gives protection from injury.", key: "protection (from|against)" },
      { id: "been", ru: "Дом был перестроен.", en: "The house has been rebuilt.", key: "(has|was|had) been rebuilt" }
    ] }
];
