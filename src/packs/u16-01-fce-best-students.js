// TITLE: The Best Students
// EYEBROW: Use of English B2 · Practice Tests · FCE Test · Part 1 · Multiple-choice cloze
// SUB: Twelve answers from the FCE test text “The Best Students”: actively involved, manage to, although, raise children, hand in, achieve results, experience, a positive effect, eager to, suffer from, nevertheless, improve prospects. Five drills, with a new exam-style text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-t-best" };
const P = [
  {"id": "involved", "phrase": "be (actively) involved in", "ru": "активно участвовать в"},
  {"id": "manage", "phrase": "manage to do", "ru": "суметь"},
  {"id": "although", "phrase": "although + clause", "ru": "хотя"},
  {"id": "raise", "phrase": "raise children", "ru": "растить детей"},
  {"id": "handin", "phrase": "hand in (essays)", "ru": "сдавать (работы)"},
  {"id": "achieve", "phrase": "achieve (excellent) results", "ru": "добиться (отличных) результатов"},
  {"id": "experienced", "phrase": "experience (life's pleasures)", "ru": "испытать"},
  {"id": "effect", "phrase": "a positive effect on", "ru": "положительное влияние на"},
  {"id": "eager", "phrase": "eager to learn", "ru": "жаждущий, стремящийся"},
  {"id": "suffer", "phrase": "suffer from (anxiety)", "ru": "страдать от"},
  {"id": "nevertheless", "phrase": "nevertheless", "ru": "тем не менее"},
  {"id": "improves", "phrase": "improve (job prospects)", "ru": "улучшать"}
];
const DRILLS = [
  { type: "gaps", title: "Choose A, B, C or D", short: "A B C D", instr: "Tap the option that best fits each gap.",
    items: [
      { id: "involved", t: "Parents should be actively {{*involved|included|related|combined}} in school life." },
      { id: "manage", t: "Despite the rain, we {{*managed|succeeded|were able|could}} to finish the race." },
      { id: "although", t: "{{*Although|Despite|However|In spite of}} she works full-time, she studies at night." },
      { id: "raise", t: "It isn't easy to work and {{*raise|rise|grow|develop}} three children." },
      { id: "handin", t: "Mature students always hand {{*in|over|out|up}} their essays on time." },
      { id: "achieve", t: "Hard-working students {{*achieve|fulfil|reach|earn}} excellent results." },
      { id: "experienced", t: "Older students have {{*experienced|known|found out|recognised}} many of life's ups and downs." },
      { id: "effect", t: "Sport has a positive {{*effect|affect|conclusion|consequence}} on your mood." },
      { id: "eager", t: "Young children are {{*eager|anxious|interested|impatient}} to learn new things." },
      { id: "suffer", t: "Many students {{*suffer|tolerate|resist|complain}} from exam stress." },
      { id: "nevertheless", t: "The course is hard. {{*Nevertheless|Likewise|Furthermore|Otherwise}}, most students pass." },
      { id: "improves", t: "A degree {{*improves|creates|progresses|advances}} your job prospects." }
    ] },
  { type: "gaps", title: "Exam text: Learning online", short: "Text", layout: "text", keepOrder: true, instr: "Read the whole text first. Then tap the best option for each gap.",
    items: [ { t: "More and more adults are taking online courses. Teachers say they are often {{*involved|included|related|combined#involved}} in every part of the course. Many have little free time, but they still {{*manage|succeed|able|capable#manage}} to study every evening. {{*Although|Despite|However|In spite of#although}} most of them have jobs and children to {{*raise|rise|grow|develop#raise}}, they hand {{*in|over|out|up#handin}} their assignments on time and {{*achieve|fulfil|reach|earn#achieve}} very good marks. Because they have {{*experienced|known|found out|recognised#experienced}} real working life, they understand why learning matters. This has a positive {{*effect|affect|conclusion|consequence#effect}} on their motivation and makes them {{*eager|anxious|interested|impatient#eager}} to learn. On the other hand, some {{*suffer|tolerate|resist|complain#suffer}} from tiredness. {{*Nevertheless|Likewise|Furthermore|Otherwise#nevertheless}}, finishing a course gives them confidence and {{*improves|creates|progresses|advances#improves}} their chances of a better job." } ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "No options now. Write ONE word in each gap.",
    items: [
      { id: "involved", t: "She's [[involved]] in many school clubs." },
      { id: "manage", t: "Did you [[manage]] to find the keys?" },
      { id: "although", t: "[[Although]] it was late, nobody was tired." },
      { id: "raise", t: "She [[raised]] four kids on her own." },
      { id: "handin", t: "Please hand [[in]] your homework." },
      { id: "achieve", t: "Our team [[achieved]] great success." },
      { id: "experienced", t: "Have you ever [[experienced]] an earthquake?" },
      { id: "effect", t: "Music has a calming [[effect]] on me." },
      { id: "eager", t: "She was [[eager]] to start her new job." },
      { id: "suffer", t: "He [[suffers]] from back pain." },
      { id: "nevertheless", t: "It was raining. [[Nevertheless/However]], we went out." },
      { id: "improves", t: "Reading [[improves]] your vocabulary." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "involved", "t": "He's included in a lot of charity work.", "ok": false, "fix": "He's involved in a lot of charity work."},
      {"id": "manage", "t": "I succeeded to pass the exam.", "ok": false, "fix": "I managed to pass the exam. / I succeeded in passing."},
      {"id": "although", "t": "Despite she was tired, she went out.", "ok": false, "fix": "Although she was tired, she went out."},
      {"id": "raise", "t": "They rose two children in the village.", "ok": false, "fix": "They raised two children in the village."},
      {"id": "handin", "t": "Hand out your tests to the teacher.", "ok": false, "fix": "Hand in your tests to the teacher."},
      {"id": "achieve", "t": "She achieved her goal.", "ok": true},
      {"id": "experienced", "t": "I've experienced real fear.", "ok": true},
      {"id": "effect", "t": "Sleep has a big affect on health.", "ok": false, "fix": "Sleep has a big effect on health."},
      {"id": "eager", "t": "He's eager to help.", "ok": true},
      {"id": "suffer", "t": "She suffers from anxiety.", "ok": true},
      {"id": "nevertheless", "t": "It was cold. Nevertheless, we swam.", "ok": true},
      {"id": "improves", "t": "Practice progresses your skills.", "ok": false, "fix": "Practice improves your skills."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "involved", "ru": "Он участвует в проекте.", "en": "He's involved in the project.", "key": "involved"},
      {"id": "manage", "ru": "Мне удалось успеть.", "en": "I managed to get there in time.", "key": "managed"},
      {"id": "although", "ru": "Хотя было поздно, мы гуляли.", "en": "Although it was late, we went for a walk.", "key": "although"},
      {"id": "raise", "ru": "Они вырастили троих детей.", "en": "They raised three children.", "key": "raised"},
      {"id": "handin", "ru": "Сдайте эссе в пятницу.", "en": "Hand in your essays on Friday.", "key": "hand in"},
      {"id": "achieve", "ru": "Он добился отличных результатов.", "en": "He achieved excellent results.", "key": "achieved"},
      {"id": "experienced", "ru": "Я пережил многое.", "en": "I've experienced a lot.", "key": "experienced"},
      {"id": "effect", "ru": "Это хорошо влияет на меня.", "en": "It has a good effect on me.", "key": "effect"},
      {"id": "eager", "ru": "Она очень хочет учиться.", "en": "She's eager to learn.", "key": "eager"},
      {"id": "suffer", "ru": "Он страдает от бессонницы.", "en": "He suffers from insomnia.", "key": "suffers"},
      {"id": "nevertheless", "ru": "Тем не менее, я попробую.", "en": "Nevertheless, I'll try.", "key": "nevertheless"},
      {"id": "improves", "ru": "Это улучшит твой английский.", "en": "It will improve your English.", "key": "improve"}
    ] }
];
