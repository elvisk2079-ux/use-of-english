// TITLE: Break Down, Cut Out
// EYEBROW: Use of English B2 · Unit 7 · Phrasal Verbs A–B (break, burn, cut)
// SUB: Fourteen phrasal verbs: break down, break out, break into, break in, break up, burn out, burn down, cut out, cut down on, cut off, cut up, cut it out… Five drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u7-breakcut" };
const P = [
  { id: "breakdown", phrase: "break down (machine)", ru: "сломаться", en: "stop working (a car, a machine)", opt: "break down" },
  { id: "breakdown2", phrase: "break down (person)", ru: "не выдержать, расплакаться", en: "lose control of your feelings and cry", opt: "break down" },
  { id: "breakout", phrase: "break out", ru: "вспыхнуть, начаться", en: "start suddenly (a war, a fire, riots)" },
  { id: "breakinto", phrase: "break into", ru: "вломиться", en: "enter a building illegally" },
  { id: "breakin", phrase: "break in", ru: "перебить, вмешаться в разговор", en: "interrupt someone who is speaking" },
  { id: "breakup", phrase: "break up", ru: "расстаться", en: "end a relationship" },
  { id: "burnout", phrase: "burn out", ru: "выгореть, вымотаться", en: "become exhausted from too much work" },
  { id: "burndown", phrase: "burn down", ru: "сгореть дотла", en: "be destroyed by fire" },
  { id: "cutout", phrase: "cut out (of)", ru: "вырезать", en: "remove by cutting" },
  { id: "cutdown", phrase: "cut down on", ru: "сократить потребление", en: "reduce the amount of something" },
  { id: "cutoff", phrase: "cut off (sb speaking)", ru: "перебить, прервать", en: "interrupt someone; stop a phone call", opt: "cut off" },
  { id: "cutoff2", phrase: "be cut off (from)", ru: "быть отрезанным (от)", en: "be isolated from other places", opt: "cut off" },
  { id: "cutup", phrase: "cut up", ru: "нарезать", en: "cut into small pieces" },
  { id: "cutitout", phrase: "Cut it out!", ru: "Прекрати!", en: "Stop doing that! (informal)" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the particle", short: "Particle", instr: "Tap the word that completes the phrasal verb.",
    items: [
      { id: "breakdown", t: "I need a new car – my old one keeps breaking {{*down|up|out}}." },
      { id: "breakdown2", t: "She couldn't handle the stress and broke {{*down|in|out}} in tears." },
      { id: "breakout", t: "When the news was announced, riots broke {{*out|up|in}} across the country." },
      { id: "breakinto", t: "A thief broke {{*into|in|up}} the house and stole the jewels." },
      { id: "breakin", t: "I was telling the story when my sister broke {{*in|into|out}} to add something." },
      { id: "breakup", t: "They broke {{*up|down|out}} after three years together." },
      { id: "burnout", t: "If Peter doesn't stop working so hard, he'll burn {{*out|down|up}}." },
      { id: "burndown", t: "By the time the firefighters arrived, the barn had burnt {{*down|out|off}}." },
      { id: "cutout", t: "She cut the pictures {{*out|off|up}} of old magazines." },
      { id: "cutdown", t: "The doctor told me to cut {{*down on|out of|up}} junk food." },
      { id: "cutoff", t: "The speaker was cut {{*off|out|up}} by protesters many times." },
      { id: "cutoff2", t: "In winter the island is cut {{*off|out|down}} from the rest of the world." },
      { id: "cutup", t: "Always cut {{*up|off|out}} the meat for the dog." },
      { id: "cutitout", t: "The boys are shouting again. Tell them to cut it {{*out|off|up}}!" }
    ] },
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the definition and tap the phrasal verb." },
  { type: "gaps", title: "Write the particle", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "breakdown", t: "The lift has broken [[down]] again." },
      { id: "breakdown2", t: "When he heard the news, he broke [[down]] and cried." },
      { id: "breakout", t: "A fire broke [[out]] in the kitchen." },
      { id: "breakinto", t: "Someone broke [[into]] my car last night." },
      { id: "breakin", t: "Sorry to break [[in]], but dinner is ready." },
      { id: "breakup", t: "Did you hear that Kate and Jim broke [[up]]?" },
      { id: "burnout", t: "Teachers who work 12 hours a day often burn [[out]]." },
      { id: "burndown", t: "The old wooden church burnt [[down]] in 1900." },
      { id: "cutout", t: "Cut [[out]] the coupon and bring it to the shop." },
      { id: "cutdown", t: "I'm trying to cut [[down]] on sugar." },
      { id: "cutoff", t: "We were cut [[off]] in the middle of our phone call." },
      { id: "cutoff2", t: "After the snowstorm, the village was cut [[off]]." },
      { id: "cutup", t: "Cut [[up]] the vegetables for the soup." },
      { id: "cutitout", t: "Cut it [[out]]! I'm trying to work." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the phrasal verb correct?",
    items: [
      { id: "breakinto", t: "Thieves broke in our flat.", ok: false, fix: "Thieves broke into our flat." },
      { id: "breakout", t: "War broke out in 1939.", ok: true },
      { id: "breakup", t: "They broke down after a big argument and never saw each other again.", ok: false, fix: "They broke up after a big argument." },
      { id: "breakdown", t: "My laptop broke down during the exam.", ok: true },
      { id: "burndown", t: "The house burnt out completely – nothing was left.", ok: false, fix: "The house burnt down completely." },
      { id: "burnout", t: "She burnt out after years of working without holidays.", ok: true },
      { id: "cutdown", t: "You should cut down on coffee.", ok: true },
      { id: "cutup", t: "Cut out the onion into small pieces.", ok: false, fix: "Cut up the onion into small pieces." },
      { id: "cutoff2", t: "The village was cut off by the floods.", ok: true },
      { id: "cutitout", t: "Cut it out, both of you!", ok: true },
      { id: "breakin", t: "Please don't break in while I'm speaking.", ok: true },
      { id: "cutoff", t: "The line went dead – we were cut out.", ok: false, fix: "We were cut off." }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the phrasal verb.",
    items: [
      { id: "breakdown", ru: "Машина сломалась по дороге.", en: "The car broke down on the way.", key: "broke down" },
      { id: "breakout", ru: "Начался пожар.", en: "A fire broke out.", key: "broke out" },
      { id: "breakinto", ru: "Кто-то вломился в дом.", en: "Someone broke into the house.", key: "broke into" },
      { id: "breakup", ru: "Они расстались.", en: "They broke up.", key: "broke up|split up" },
      { id: "burnout", ru: "Он выгорел на работе.", en: "He burnt out at work.", key: "burn(t|ed)? out" },
      { id: "burndown", ru: "Дом сгорел дотла.", en: "The house burnt down.", key: "burn(t|ed) down" },
      { id: "cutdown", ru: "Сократи сладкое.", en: "Cut down on sweets.", key: "cut down on" },
      { id: "cutup", ru: "Нарежь хлеб.", en: "Cut up the bread.", key: "cut (up|the bread up)|slice" },
      { id: "cutoff2", ru: "Деревня оказалась отрезана от мира.", en: "The village was cut off from the world.", key: "cut off" },
      { id: "cutitout", ru: "Прекрати!", en: "Cut it out!", key: "cut it out|stop it" },
      { id: "breakdown2", ru: "Она не выдержала и расплакалась.", en: "She broke down and cried.", key: "broke down" }
    ] }
];
