// TITLE: Run Into, Hang On
// EYEBROW: Use of English B2 · Unit 9 · Phrasal Verbs A (mix, run, hang)
// SUB: Eleven phrasal verbs: mix with, mix up, run along, run away, run into, run over, run out of, hang about / around, hang up (on), hang on, hang out. Five drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u9-pvmix" };
const P = [
  { id: "mixwith", phrase: "mix with", ru: "общаться, вливаться в компанию", en: "socialise" },
  { id: "mixup", phrase: "mix up", ru: "путать", en: "confuse" },
  { id: "runalong", phrase: "run along", ru: "иди, ступай", en: "go away" },
  { id: "runaway", phrase: "run away (from)", ru: "сбежать", en: "leave, escape from" },
  { id: "runinto", phrase: "run into", ru: "случайно встретить", en: "meet unexpectedly" },
  { id: "runover", phrase: "run over", ru: "сбить (машиной)", en: "knock down with a vehicle" },
  { id: "runout", phrase: "run out of", ru: "закончиться (о запасе)", en: "have no more left" },
  { id: "hangabout", phrase: "hang about / around", ru: "болтаться, слоняться", en: "spend time somewhere doing nothing important" },
  { id: "hangup", phrase: "hang up (on sb)", ru: "повесить трубку", en: "end a phone call suddenly" },
  { id: "hangon", phrase: "hang on", ru: "подождать минутку", en: "wait for a short time" },
  { id: "hangout", phrase: "hang out (in / at)", ru: "часто бывать, тусоваться", en: "go somewhere often" }
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the phrasal verb." },
  { type: "gaps", title: "Choose the particle", short: "Particle", instr: "Tap the right word.",
    items: [
      { id: "mixwith", t: "At parties, Anna finds it easy to mix {{*with|up|out}} new people." },
      { id: "mixup", t: "I always mix {{*up|with|out}} the words “affect” and “effect”." },
      { id: "runalong", t: "“Run {{*along|away|into}} now, children, I'm busy.”" },
      { id: "runaway", t: "Our cat ran {{*away|along|over}} and never came back." },
      { id: "runinto", t: "Guess who I ran {{*into|over|out}} at the airport!" },
      { id: "runover", t: "Be careful – you nearly got run {{*over|into|away}} by that bus!" },
      { id: "runout", t: "We've run {{*out of|out|over}} milk. Can you buy some?" },
      { id: "hangabout", t: "Teenagers hang {{*about|up|on}} the shopping centre after school." },
      { id: "hangup", t: "He was so rude that I hung {{*up|on|out}} on him." },
      { id: "hangon", t: "Hang {{*on|up|about}} a second, I'll get my coat." },
      { id: "hangout", t: "Where do you usually hang {{*out|up|on}} at weekends?" }
    ] },
  { type: "gaps", title: "Write the verb", short: "Write it", instr: "Write the phrasal verb in the correct form.",
    items: [
      { id: "mixwith", t: "He doesn't [[mix]] with the other students much." },
      { id: "mixup", t: "The twins look so alike that teachers [[mix]] them up." },
      { id: "runalong", t: "“[[Run]] along and play,” said Grandma." },
      { id: "runaway", t: "The boy [[ran]] away from home at fifteen." },
      { id: "runinto", t: "I [[ran]] into my old teacher yesterday." },
      { id: "runover", t: "A dog was [[run]] over on our street." },
      { id: "runout", t: "The car has run [[out]] of petrol." },
      { id: "hangabout", t: "Don't [[hang]] about – we're late!" },
      { id: "hangup", t: "Please don't hang [[up]], I need to explain." },
      { id: "hangon", t: "Hang [[on]], I'll put you through." },
      { id: "hangout", t: "We used to hang [[out]] at the skate park." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the phrasal verb used correctly?",
    items: [
      { id: "mixwith", t: "She mixes well with everyone.", ok: true },
      { id: "mixup", t: "I always mix up their names.", ok: true },
      { id: "runalong", t: "Run along means “run very fast”.", ok: false, fix: "Run along means “go away”." },
      { id: "runaway", t: "The prisoner ran over from the prison.", ok: false, fix: "The prisoner ran away from the prison." },
      { id: "runinto", t: "I ran into Tom at the cinema – what a surprise!", ok: true },
      { id: "runover", t: "The hedgehog was run into by a car.", ok: false, fix: "The hedgehog was run over by a car." },
      { id: "runout", t: "We've run out of time.", ok: true },
      { id: "hangabout", t: "Stop hanging around and help me!", ok: true },
      { id: "hangup", t: "She hung on on me in anger.", ok: false, fix: "She hung up on me in anger." },
      { id: "hangon", t: "Hang on! I'm coming.", ok: true },
      { id: "hangout", t: "Where do you hang up with your friends?", ok: false, fix: "Where do you hang out with your friends?" }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the phrasal verb.",
    items: [
      { id: "mixwith", ru: "Ему трудно общаться с новыми людьми.", en: "It's hard for him to mix with new people.", key: "mix with" },
      { id: "mixup", ru: "Я всегда путаю их.", en: "I always mix them up.", key: "mix (them )?up" },
      { id: "runalong", ru: "Ступай, я занята.", en: "Run along, I'm busy.", key: "run along" },
      { id: "runaway", ru: "Собака сбежала.", en: "The dog ran away.", key: "ran away" },
      { id: "runinto", ru: "Я случайно встретил Аню в метро.", en: "I ran into Anya on the metro.", key: "ran into" },
      { id: "runover", ru: "Его чуть не сбила машина.", en: "He was nearly run over by a car.", key: "run over" },
      { id: "runout", ru: "У нас закончился хлеб.", en: "We've run out of bread.", key: "run out of" },
      { id: "hangabout", ru: "Не слоняйся без дела.", en: "Don't hang about.", key: "hang (about|around)" },
      { id: "hangup", ru: "Она бросила трубку.", en: "She hung up.", key: "hung up" },
      { id: "hangon", ru: "Подожди минутку!", en: "Hang on a minute!", key: "hang on" },
      { id: "hangout", ru: "Где вы обычно тусуетесь?", en: "Where do you usually hang out?", key: "hang out" }
    ] }
];
