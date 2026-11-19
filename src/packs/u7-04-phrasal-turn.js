// TITLE: Turn Up, Turn Down
// EYEBROW: Use of English B2 · Unit 7 · Phrasal Verbs C (turn)
// SUB: Nine phrasal verbs with turn: turn off, turn on, turn into, turn out, turn up (arrive), turn up (volume), turn down (volume), turn down (reject), turn to. Five drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u7-turn" };
const P = [
  { id: "off", phrase: "turn off", ru: "выключить", en: "switch off" },
  { id: "on", phrase: "turn on", ru: "включить", en: "switch on" },
  { id: "into", phrase: "turn into", ru: "превратиться в", en: "change and become something else" },
  { id: "out", phrase: "turn out (to be)", ru: "оказаться", en: "happen or end in a particular way" },
  { id: "uparrive", phrase: "turn up (= arrive)", ru: "появиться, прийти", en: "arrive, often unexpectedly", opt: "turn up" },
  { id: "upvol", phrase: "turn up (volume, heat)", ru: "сделать громче / сильнее", en: "increase the sound or heat", opt: "turn up" },
  { id: "downvol", phrase: "turn down (volume, heat)", ru: "сделать тише / слабее", en: "reduce the sound or heat", opt: "turn down" },
  { id: "downreject", phrase: "turn down (= reject)", ru: "отклонить, отказать", en: "say no to an offer or request", opt: "turn down" },
  { id: "to", phrase: "turn to (sb)", ru: "обратиться к", en: "go to someone for help" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the particle", short: "Particle", instr: "Tap the word that completes the phrasal verb.",
    items: [
      { id: "off", t: "Turn {{*off|on|up}} the heater – it's very hot in here." },
      { id: "off", t: "Don't forget to turn {{*off|into|to}} the lights when you leave." },
      { id: "on", t: "Don't forget to turn {{*on|off|out}} the alarm when you leave home." },
      { id: "on", t: "It's dark – can you turn {{*on|down|out}} the light?" },
      { id: "into", t: "John has turned {{*into|out|to}} a reliable worker." },
      { id: "into", t: "The caterpillar turned {{*into|to|out}} a beautiful butterfly." },
      { id: "out", t: "It turned {{*out|up|into}} to be a great party." },
      { id: "out", t: "The weather turned {{*out|off|to}} better than we expected." },
      { id: "uparrive", t: "More people turned {{*up|out|on}} at the meeting than I expected." },
      { id: "uparrive", t: "He turned {{*up|down|into}} at my door at midnight." },
      { id: "upvol", t: "She heard her favourite song and turned {{*up|on|out}} the radio full blast." },
      { id: "upvol", t: "I'm cold – can you turn {{*up|down|off}} the heating?" },
      { id: "downvol", t: "Can you turn {{*down|up|off}} the music? I can't hear you." },
      { id: "downvol", t: "Turn {{*down|up|into}} the oven to 150 degrees." },
      { id: "downreject", t: "My visa application was turned {{*down|off|out}} again." },
      { id: "downreject", t: "She turned {{*down|up|to}} the job because the salary was low." },
      { id: "to", t: "You can always turn {{*to|into|on}} me for help." },
      { id: "to", t: "When I have problems, I turn {{*to|up|out}} my grandmother." }
    ] },
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the definition and tap the phrasal verb." },
  { type: "gaps", title: "Write the particle", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "off", t: "Please turn [[off]] your phones." },
      { id: "on", t: "Turn [[on]] the TV – the match is starting." },
      { id: "into", t: "The old factory was turned [[into]] a museum." },
      { id: "out", t: "It turned [[out]] that he was her brother." },
      { id: "uparrive", t: "Only five students turned [[up]] for the lesson." },
      { id: "upvol", t: "Turn [[up]] the volume – I love this song!" },
      { id: "downvol", t: "Please turn the TV [[down]] – the baby is sleeping." },
      { id: "downreject", t: "They offered him the job, but he turned it [[down]]." },
      { id: "to", t: "Who do you turn [[to]] when you need advice?" }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the phrasal verb correct?",
    items: [
      { id: "out", t: "The film turned out to be boring.", ok: true },
      { id: "downreject", t: "He turned off the job offer.", ok: false, fix: "He turned down the job offer." },
      { id: "uparrive", t: "She didn't turn up to the party.", ok: true },
      { id: "downvol", t: "Turn up the music, please – it's too loud!", ok: false, fix: "Turn down the music – it's too loud!" },
      { id: "into", t: "The frog turned into a prince.", ok: true },
      { id: "to", t: "You can turn to me any time.", ok: true },
      { id: "on", t: "Turn off the light – I can't see anything!", ok: false, fix: "Turn on the light – I can't see anything!" },
      { id: "upvol", t: "Turn up the heating, it's freezing.", ok: true },
      { id: "out", t: "It turned up that she was right.", ok: false, fix: "It turned out that she was right." }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the phrasal verb.",
    items: [
      { id: "off", ru: "Выключи компьютер.", en: "Turn off the computer.", key: "turn (off|it off|the computer off)|switch off" },
      { id: "on", ru: "Включи свет.", en: "Turn on the light.", key: "turn on|switch on|turn the light on" },
      { id: "into", ru: "Гараж превратили в спальню.", en: "The garage was turned into a bedroom.", key: "turned into" },
      { id: "out", ru: "Оказалось, что он прав.", en: "It turned out that he was right.", key: "turned out" },
      { id: "uparrive", ru: "Пришли только трое.", en: "Only three people turned up.", key: "turned up|came" },
      { id: "downvol", ru: "Сделай музыку тише.", en: "Turn down the music.", key: "turn (down|the music down)" },
      { id: "downreject", ru: "Она отказалась от предложения.", en: "She turned down the offer.", key: "turned (down|the offer down)" },
      { id: "to", ru: "Мне не к кому обратиться.", en: "I have nobody to turn to.", key: "turn to" },
      { id: "upvol", ru: "Сделай погромче!", en: "Turn it up!", key: "turn (it )?up" }
    ] }
];
