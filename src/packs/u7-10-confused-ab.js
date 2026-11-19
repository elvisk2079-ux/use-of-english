// TITLE: Realise or Recognise?
// EYEBROW: Use of English B2 · Unit 7 · Words Easily Confused A–B
// SUB: Twelve verbs people mix up: think, consider, regard, believe, mean; realise, understand, recognise, meet, introduce, present, appreciate. Five drills.
// BOARD: Your words
const META = { ls: "uoe-b2-u7-confAB" };
const P = [
  { id: "think", phrase: "think (of / about)", ru: "думать", en: "have an opinion; have an idea in your mind" },
  { id: "consider", phrase: "consider", ru: "рассматривать, обдумывать", en: "think carefully about something before deciding" },
  { id: "regard", phrase: "regard (as)", ru: "считать (кем-то, чем-то)", en: "think of someone or something in a particular way" },
  { id: "believe", phrase: "believe", ru: "верить; полагать", en: "think that something is true" },
  { id: "mean", phrase: "mean", ru: "иметь в виду; собираться", en: "intend to say or do something" },
  { id: "realise", phrase: "realise", ru: "осознать, понять", en: "become aware of a fact" },
  { id: "understand", phrase: "understand", ru: "понимать", en: "know the meaning of something" },
  { id: "recognise", phrase: "recognise", ru: "узнать (кого-то знакомого)", en: "know someone because you have seen them before" },
  { id: "meet", phrase: "meet", ru: "встретить; познакомиться", en: "see someone for the first time or by arrangement" },
  { id: "introduce", phrase: "introduce (sb to sb)", ru: "представить, познакомить", en: "tell people each other's names" },
  { id: "present", phrase: "present", ru: "вести (программу); вручать", en: "host a TV show; give a prize" },
  { id: "appreciate", phrase: "appreciate", ru: "ценить, быть благодарным", en: "be thankful for something" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "think", t: "I don't {{*think|consider|regard}} he really means what he says." },
      { id: "think", t: "I've been {{*thinking|regarding|meaning}} of taking a holiday." },
      { id: "consider", t: "Please {{*consider|regard|think}} my offer and call me if you decide to sell." },
      { id: "consider", t: "We're {{*considering|regarding|meaning}} moving to the coast." },
      { id: "regard", t: "The death penalty is {{*regarded|thought|meant}} as a barbaric practice by most people." },
      { id: "regard", t: "She is {{*regarded|believed|considered of}} as one of the best singers of her time." },
      { id: "believe", t: "I {{*believe|regard|mean}} I deserve a holiday because I've worked hard all year." },
      { id: "believe", t: "Please {{*believe|regard|consider}} me – I'm telling the truth." },
      { id: "mean", t: "I didn't {{*mean|think|believe}} to offend you." },
      { id: "mean", t: "What does this word {{*mean|think|regard}}?" },
      { id: "realise", t: "The teacher didn't {{*realise|recognise|appreciate}} that the students hadn't understood." },
      { id: "realise", t: "I suddenly {{*realised|recognised|introduced}} I'd left my keys at home." },
      { id: "understand", t: "You must {{*understand|recognise|realise of}} that I want to do this on my own." },
      { id: "understand", t: "I don't {{*understand|recognise|present}} this question." },
      { id: "recognise", t: "That's the journalist who presents the news. Don't you {{*recognise|realise|meet}} her?" },
      { id: "recognise", t: "I didn't {{*recognise|realise|understand}} you with short hair!" },
      { id: "meet", t: "One day I'd like to {{*meet|introduce|know}} my favourite film star." },
      { id: "meet", t: "I haven't {{*met|introduced|recognised}} her before." },
      { id: "introduce", t: "Aren't you going to {{*introduce|present|meet}} me to your friend?" },
      { id: "introduce", t: "Let me {{*introduce|present|meet}} myself – I'm Anna." },
      { id: "present", t: "She {{*presents|introduces|appreciates}} the evening news on Channel 1." },
      { id: "present", t: "The mayor {{*presented|introduced|recognised}} the winners with their medals." },
      { id: "appreciate", t: "I {{*appreciate|realise|regard}} your help." },
      { id: "appreciate", t: "We really {{*appreciate|understand|recognise}} everything you've done for us." }
    ],
    note: "realise = осознать (факт). recognise = узнать (лицо, голос). regard AS = считать кем-то: She is regarded as… introduce sb TO sb; present a TV show." },
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the definition and tap the word." },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Write the missing word in the right form.",
    bank: ["think", "consider", "regard", "believe", "mean", "realise", "understand", "recognise", "meet", "introduce", "present", "appreciate"],
    items: [
      { id: "think", t: "What do you [[think]] of my new dress?" },
      { id: "consider", t: "Have you ever [[considered]] becoming a teacher?" },
      { id: "regard", t: "He is [[regarded]] as a genius." },
      { id: "believe", t: "I don't [[believe]] in ghosts." },
      { id: "mean", t: "Sorry, I didn't [[mean]] to hurt you." },
      { id: "realise", t: "Do you [[realise/realize]] how late it is?" },
      { id: "understand", t: "I can't [[understand]] why she left." },
      { id: "recognise", t: "I [[recognised/recognized]] his voice on the phone." },
      { id: "meet", t: "Nice to [[meet]] you!" },
      { id: "introduce", t: "Can I [[introduce]] you to my sister?" },
      { id: "present", t: "Who [[presents]] that quiz show?" },
      { id: "appreciate", t: "I'd [[appreciate]] it if you called me back." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the word correct?",
    items: [
      { id: "recognise", t: "I didn't realise her in the new glasses.", ok: false, fix: "I didn't recognise her in the new glasses." },
      { id: "realise", t: "I didn't realise it was so late.", ok: true },
      { id: "introduce", t: "Let me present you to my parents.", ok: false, fix: "Let me introduce you to my parents." },
      { id: "regard", t: "He is regarded as the best player.", ok: true },
      { id: "regard", t: "He is regarded the best player.", ok: false, fix: "He is regarded as the best player." },
      { id: "meet", t: "I'd love to know a famous actor in person.", ok: false, fix: "I'd love to meet a famous actor." },
      { id: "appreciate", t: "I really appreciate your support.", ok: true },
      { id: "consider", t: "We're considering buying a new car.", ok: true },
      { id: "mean", t: "I didn't mean to be rude.", ok: true },
      { id: "present", t: "She presents a cooking show.", ok: true },
      { id: "understand", t: "I can't recognise what you're saying.", ok: false, fix: "I can't understand what you're saying." },
      { id: "believe", t: "I believe you.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the right word.",
    items: [
      { id: "recognise", ru: "Я тебя не узнала!", en: "I didn't recognise you!", key: "recogni[sz]e" },
      { id: "realise", ru: "Я поняла, что опаздываю.", en: "I realised I was late.", key: "reali[sz]ed" },
      { id: "introduce", ru: "Познакомь меня со своей подругой.", en: "Introduce me to your friend.", key: "introduce" },
      { id: "meet", ru: "Мы познакомились в школе.", en: "We met at school.", key: "met" },
      { id: "regard", ru: "Его считают лучшим врачом.", en: "He is regarded as the best doctor.", key: "regarded as|considered" },
      { id: "appreciate", ru: "Я ценю твою помощь.", en: "I appreciate your help.", key: "appreciate" },
      { id: "mean", ru: "Я не хотела тебя обидеть.", en: "I didn't mean to offend you.", key: "mean to" },
      { id: "consider", ru: "Мы думаем о переезде.", en: "We're considering moving.", key: "considering|thinking (of|about)" },
      { id: "present", ru: "Она ведёт новости.", en: "She presents the news.", key: "presents" },
      { id: "understand", ru: "Я не понимаю этот вопрос.", en: "I don't understand this question.", key: "understand" }
    ] }
];
