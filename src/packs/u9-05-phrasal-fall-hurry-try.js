// TITLE: Fall Out, Try On
// EYEBROW: Use of English B2 · Unit 9 · Phrasal Verbs B (fall, hurry, try)
// SUB: Seven phrasal verbs: fall for, fall out (with), fall behind, fall apart, hurry up, try on, try out. Flashcards and six drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u9-pvfall" };
const P = [
  { id: "fallfor", phrase: "fall for", ru: "влюбиться в", en: "be strongly attracted to" },
  { id: "fallout", phrase: "fall out (with sb)", ru: "поссориться (с кем-то)", en: "have an argument with" },
  { id: "fallbehind", phrase: "fall behind", ru: "отстать", en: "not make enough progress" },
  { id: "fallapart", phrase: "fall apart", ru: "развалиться", en: "stop existing or working" },
  { id: "hurryup", phrase: "hurry up", ru: "поторопиться", en: "do something quickly" },
  { id: "tryon", phrase: "try on", ru: "примерить", en: "put on clothes to see if they fit" },
  { id: "tryout", phrase: "try out", ru: "испытать, опробовать", en: "test" }
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the phrasal verb." },
  { type: "gaps", title: "Choose the particle", short: "Particle", instr: "Tap the right word.",
    items: [
      { id: "fallfor", t: "She fell {{*for|out|apart}} a French boy on holiday." },
      { id: "fallfor", t: "Don't fall {{*for|behind|apart}} that old trick!" },
      { id: "fallout", t: "Tom fell {{*out|for|apart}} with his brother over money." },
      { id: "fallbehind", t: "I was ill for two weeks and fell {{*behind|out|apart}} with my homework." },
      { id: "fallapart", t: "My old trainers are falling {{*apart|behind|out}}." },
      { id: "fallapart", t: "The band fell {{*apart|for|behind}} after their singer left." },
      { id: "hurryup", t: "Hurry {{*up|on|out}}! The film starts in five minutes." },
      { id: "tryon", t: "Can I try {{*on|out|up}} these jeans, please?" },
      { id: "tryout", t: "We tried {{*out|on|up}} the new app and it works well." }
    ] },
  { type: "gaps", title: "Write the verb", short: "Write it", instr: "Write the verb or particle in the correct form.",
    items: [
      { id: "fallfor", t: "He [[fell]] for her the moment he saw her." },
      { id: "fallout", t: "Have you [[fallen]] out with Kate again?" },
      { id: "fallbehind", t: "If you miss lessons, you'll fall [[behind]]." },
      { id: "fallapart", t: "The old chair fell [[apart]] when I sat on it." },
      { id: "hurryup", t: "Tell him to hurry [[up]]." },
      { id: "tryon", t: "She [[tried]] on five dresses but bought none." },
      { id: "tryout", t: "You can try [[out]] the bike before you buy it." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the phrasal verb used correctly?",
    items: [
      { id: "fallfor", t: "Many people fall for fake news.", ok: true },
      { id: "fallout", t: "I fell out to my best friend.", ok: false, fix: "I fell out with my best friend." },
      { id: "fallbehind", t: "Our team fell behind in the second half.", ok: true },
      { id: "fallapart", t: "The company fell behind when the boss left – it closed.", ok: false, fix: "The company fell apart when the boss left." },
      { id: "hurryup", t: "Hurry up or we'll miss the bus.", ok: true },
      { id: "tryon", t: "Try out this jacket – it looks your size.", ok: false, fix: "Try on this jacket." },
      { id: "tryout", t: "Scientists tried out the new medicine on mice.", ok: true }
    ] },
  { type: "gaps", title: "Text: A shopping trip", short: "Text", layout: "text", keepOrder: true,
    instr: "Read the text and tap the right particle.",
    items: [
      { t: "Last Saturday Mia and I went shopping. I'd fallen {{*out|for|apart#fallout}} with my sister, so I wanted to forget about it. Mia kept saying “Hurry {{*up|on|out#hurryup}}!” because she wanted to see everything. My old bag was falling {{*apart|behind|out#fallapart}}, so I needed a new one. In the first shop I tried {{*on|out|up#tryon}} a red coat and immediately fell {{*for|out|behind#fallfor}} it. Then we tried {{*out|on|up#tryout}} the new VR games in the electronics shop. We stayed so long that I fell {{*behind|apart|for#fallbehind}} with my weekend homework!" }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the phrasal verb.",
    items: [
      { id: "fallfor", ru: "Он влюбился в неё.", en: "He fell for her.", key: "fell for" },
      { id: "fallout", ru: "Я поссорился с другом.", en: "I fell out with my friend.", key: "fell out with" },
      { id: "fallbehind", ru: "Не отставай!", en: "Don't fall behind!", key: "fall behind" },
      { id: "fallapart", ru: "Старый дом разваливается.", en: "The old house is falling apart.", key: "falling apart" },
      { id: "hurryup", ru: "Поторопись!", en: "Hurry up!", key: "hurry up" },
      { id: "tryon", ru: "Можно примерить?", en: "Can I try it on?", key: "try (it )?on" },
      { id: "tryout", ru: "Давай опробуем новую камеру.", en: "Let's try out the new camera.", key: "try (it )?out" }
    ] }
];
