// TITLE: Exam Time
// EYEBROW: Use of English B2 · Unit 10 · Review · Section 1 · Multiple-choice cloze
// SUB: Twelve answers from the multiple-choice text about exams: put pressure on, see sb succeeding, financially well off, have no intention of, consult, a variety of, in the long run, apart from, turn to, agree on, instructions, reassure. Five drills, with a new exam-style text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u10-exam" };
const P = [
  { id: "put", phrase: "put pressure on sb", ru: "давить на кого-то" },
  { id: "succeeding", phrase: "see sb succeeding", ru: "видеть, как кто-то добивается успеха" },
  { id: "financially", phrase: "financially well off", ru: "финансово обеспеченный" },
  { id: "intention", phrase: "have no intention of doing", ru: "не иметь намерения" },
  { id: "consulted", phrase: "consult sb (on a matter)", ru: "консультироваться с" },
  { id: "variety", phrase: "a variety of options", ru: "разнообразные варианты" },
  { id: "run", phrase: "in the long run", ru: "в долгосрочной перспективе" },
  { id: "apart", phrase: "apart from", ru: "помимо, кроме" },
  { id: "turn", phrase: "turn to sb", ru: "обратиться к кому-то (за помощью)" },
  { id: "agree", phrase: "agree on sth", ru: "договориться о" },
  { id: "instructions", phrase: "follow sb's instructions", ru: "следовать указаниям" },
  { id: "reassure", phrase: "reassure sb that", ru: "успокоить, заверить" }
];
const DRILLS = [
  { type: "gaps", title: "Choose A, B, C or D", short: "A B C D", instr: "Tap the option that best fits each gap.",
    items: [
      { id: "put", t: "Coaches shouldn't {{*put|set|force|bring}} too much pressure on young players." },
      { id: "succeeding", t: "I'd love to see you {{*succeeding|to succeed|have succeeded|been succeeding}} in your career." },
      { id: "financially", t: "After ten years of hard work, they are {{*financially|richly|economically|valuably}} well off." },
      { id: "intention", t: "I have no {{*intention|demand|opinion|reaction}} of selling my old guitar." },
      { id: "consulted", t: "Have you {{*consulted|recommended|suggested|advised}} a lawyer on this matter?" },
      { id: "variety", t: "The college offers a {{*variety|sum|amount|selection}} of evening courses." },
      { id: "run", t: "Saving a little every month will help you in the long {{*run|time|term|process}}." },
      { id: "apart", t: "{{*Apart from|Instead of|Nevertheless|As far as}} English, she also teaches French." },
      { id: "turn", t: "Children need someone they can {{*turn|communicate|depend|apply}} to for help." },
      { id: "agree", t: "We finally {{*agreed|approved|accepted|confirmed}} on a date for the trip." },
      { id: "instructions", t: "Follow the doctor's {{*instructions|clues|announcements|directions}} carefully." },
      { id: "reassure", t: "The pilot tried to {{*reassure|ensure|insure|make sure}} the passengers that everything was fine." }
    ] },
  { type: "gaps", title: "Exam text: Starting a new school", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the whole text first. Then tap the best option for each gap.",
    items: [
      { t: "Moving to a new school can {{*put|set|force|bring#put}} a lot of pressure on teenagers. Parents want to see their children {{*succeeding|to succeed|have succeeded|been succeeding#succeeding}} quickly, both in class and with friends. Some families move because they want to be more {{*financially|richly|economically|valuably#financially}} secure, but the children often have no {{*intention|demand|opinion|reaction#intention}} of making new friends at first. Teachers who have been {{*consulted|recommended|suggested|advised#consulted}} about this say that schools should offer a {{*variety|sum|amount|selection#variety}} of clubs and activities. In the long {{*run|time|term|process#run}}, this helps new pupils feel at home. {{*Apart from|Instead of|Nevertheless|As far as#apart}} clubs, every new pupil should have an older student they can {{*turn|communicate|depend|apply#turn}} to. Parents and children can also {{*agree|approve|accept|confirm#agree}} on simple goals for the first month. If they follow the school counsellor's {{*instructions|clues|announcements|directions#instructions}}, most children settle in within weeks. Above all, parents need to {{*reassure|ensure|insure|make sure#reassure}} their children that it is normal to feel nervous." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "No options now. Write ONE word in each gap.",
    items: [
      { id: "put", t: "Don't [[put]] pressure on her – she's doing her best." },
      { id: "succeeding", t: "We all want to see our kids [[succeeding]] at school." },
      { id: "financially", t: "His parents are [[financially]] well off." },
      { id: "intention", t: "She has no [[intention]] of moving abroad." },
      { id: "consulted", t: "You should have [[consulted]] a doctor." },
      { id: "variety", t: "There's a wide [[variety]] of food at the market." },
      { id: "run", t: "It's cheaper in the long [[run]]." },
      { id: "apart", t: "[[Apart]] from the rain, the holiday was perfect." },
      { id: "turn", t: "I don't know who to [[turn]] to." },
      { id: "agree", t: "Can we [[agree]] on a price?" },
      { id: "instructions", t: "Read the [[instructions]] before you start the test." },
      { id: "reassure", t: "The teacher tried to [[reassure]] the nervous students." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is each sentence correct?",
    items: [
      { id: "put", t: "Exams set a lot of pressure on students.", ok: false, fix: "Exams put a lot of pressure on students." },
      { id: "succeeding", t: "I want to see you succeeding.", ok: true },
      { id: "financially", t: "They are economically well off.", ok: false, fix: "They are financially well off." },
      { id: "intention", t: "I have no intention to give up.", ok: false, fix: "I have no intention of giving up." },
      { id: "consulted", t: "We consulted an expert on the matter.", ok: true },
      { id: "variety", t: "There's a big amount of options.", ok: false, fix: "There's a wide variety of options." },
      { id: "run", t: "In the long run, it will pay off.", ok: true },
      { id: "apart", t: "Apart from Tom, everyone came.", ok: true },
      { id: "turn", t: "You can always turn to me.", ok: true },
      { id: "agree", t: "We agreed on a plan.", ok: true },
      { id: "instructions", t: "Follow the clues on the box to assemble the shelf.", ok: false, fix: "Follow the instructions on the box." },
      { id: "reassure", t: "She ensured me that all was well.", ok: false, fix: "She reassured me that all was well." }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key phrase.",
    items: [
      { id: "put", ru: "Не дави на меня!", en: "Don't put pressure on me!", key: "put pressure" },
      { id: "succeeding", ru: "Я хочу видеть, как ты добиваешься успеха.", en: "I want to see you succeeding.", key: "succeeding" },
      { id: "financially", ru: "Они хорошо обеспечены.", en: "They're financially well off.", key: "well off" },
      { id: "intention", ru: "Я не собираюсь сдаваться.", en: "I have no intention of giving up.", key: "intention of" },
      { id: "consulted", ru: "Ты консультировался с врачом?", en: "Have you consulted a doctor?", key: "consulted" },
      { id: "variety", ru: "Есть много разных вариантов.", en: "There's a variety of options.", key: "variety of" },
      { id: "run", ru: "В долгосрочной перспективе это выгодно.", en: "In the long run, it's worth it.", key: "in the long run" },
      { id: "apart", ru: "Кроме Анны, все пришли.", en: "Apart from Anna, everyone came.", key: "apart from" },
      { id: "turn", ru: "Мне не к кому обратиться.", en: "I have nobody to turn to.", key: "turn to" },
      { id: "agree", ru: "Мы договорились о времени.", en: "We agreed on the time.", key: "agreed on" },
      { id: "instructions", ru: "Следуй инструкциям.", en: "Follow the instructions.", key: "instructions" },
      { id: "reassure", ru: "Мама успокоила меня.", en: "Mum reassured me.", key: "reassured" }
    ] }
];
