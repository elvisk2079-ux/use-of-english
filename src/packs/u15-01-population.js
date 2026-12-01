// TITLE: Population Facts
// EYEBROW: Use of English B2 · Unit 15 · Review · Section 1 · Multiple-choice cloze
// SUB: Twelve answers from the multiple-choice text “Population Facts”: compared to, take into account, sound like, statistics reveal, with respect to, the explanation given, pursue a career, avoid -ing, all the same, in spite of, cured, warn. Five drills, with a new exam-style text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u15-pop" };
const P = [
  {"id": "compared", "phrase": "compared to / with", "ru": "по сравнению с"},
  {"id": "takes", "phrase": "take sth into account", "ru": "учитывать"},
  {"id": "like", "phrase": "sound like", "ru": "звучать как"},
  {"id": "reveal", "phrase": "statistics reveal that", "ru": "статистика показывает"},
  {"id": "respect", "phrase": "with respect to", "ru": "что касается"},
  {"id": "given", "phrase": "the explanation given", "ru": "данное объяснение"},
  {"id": "pursue", "phrase": "pursue a career", "ru": "строить карьеру"},
  {"id": "avoid", "phrase": "avoid -ing", "ru": "избегать"},
  {"id": "allthesame", "phrase": "all the same", "ru": "тем не менее, всё равно"},
  {"id": "inspite", "phrase": "in spite of", "ru": "несмотря на"},
  {"id": "cured", "phrase": "be cured", "ru": "вылечиться"},
  {"id": "warn", "phrase": "warn that", "ru": "предупреждать, что"}
];
const DRILLS = [
  { type: "gaps", title: "Choose A, B, C or D", short: "A B C D", instr: "Tap the option that best fits each gap.",
    items: [
      { id: "compared", t: "Prices are high this year, {{*compared|combined|competed|unlike}} to last year." },
      { id: "takes", t: "The plan {{*takes|brings|has|gives}} into account the cost of fuel." },
      { id: "like", t: "A million euros may sound {{*like|as|alike|likewise}} a lot of money." },
      { id: "reveal", t: "Studies {{*reveal|give away|describe|speak out}} that teenagers sleep less than before." },
      { id: "respect", t: "With {{*respect|connection|view|relation}} to the price, it's fair." },
      { id: "given", t: "The reason {{*given|made|told|supported}} for the delay was the weather." },
      { id: "pursue", t: "She'd rather {{*pursue|chase|create|advance}} a career in science." },
      { id: "avoid", t: "Many people {{*avoid|prevent|omit|prohibit}} eating late at night." },
      { id: "allthesame", t: "It was raining. {{*All the same|After all|All in all|Once and for all}}, we went out." },
      { id: "inspite", t: "The town keeps growing {{*in spite of|whereas|although|even though}} the high prices." },
      { id: "cured", t: "Many diseases that were fatal in the past can now be {{*cured|healed|defeated|beaten}}." },
      { id: "warn", t: "Some experts {{*warn|accuse|threaten|advise}} that we are running out of water." }
    ] },
  { type: "gaps", title: "Exam text: Cities of the future", short: "Text", layout: "text", keepOrder: true, instr: "Read the whole text first. Then tap the best option for each gap.",
    items: [ { t: "By 2050, almost 70% of people will live in cities, {{*compared|combined|competed|unlike#compared}} to about 55% today. This figure {{*takes|brings|has|gives#takes}} into account the millions of people moving from villages. A city of 40 million may sound {{*like|as|alike|likewise#like}} science fiction, but statistics {{*reveal|give away|describe|speak out#reveal}} that such cities already exist in Asia. With {{*respect|connection|view|relation#respect}} to Europe, cities are growing more slowly. The explanation {{*given|made|told|supported#given}} for this is that young people want to {{*pursue|chase|create|advance#pursue}} careers in big companies. Many {{*avoid|prevent|omit|prohibit#avoid}} living in the countryside because there are few jobs. {{*All the same|After all|All in all|Once and for all#allthesame}}, cities will keep growing {{*in spite of|whereas|although|even though#inspite}} the traffic and pollution. Better hospitals mean more illnesses can be {{*cured|healed|defeated|beaten#cured}}. However, some experts {{*warn|accuse|threaten|advise#warn}} that our cities are already too crowded." } ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "No options now. Write ONE word in each gap.",
    items: [
      { id: "compared", t: "[[Compared]] with Moscow, our town is tiny." },
      { id: "takes", t: "We must [[take]] the weather into account." },
      { id: "like", t: "That sounds [[like]] a great idea!" },
      { id: "reveal", t: "The survey [[revealed]] some surprising facts." },
      { id: "respect", t: "With [[respect/regard]] to your question, the answer is no." },
      { id: "given", t: "No reason was [[given]] for the change." },
      { id: "pursue", t: "He wants to [[pursue]] a career in music." },
      { id: "avoid", t: "Try to [[avoid]] making the same mistake." },
      { id: "allthesame", t: "I was tired. All the [[same]], I went to the party." },
      { id: "inspite", t: "In [[spite]] of the rain, the match went on." },
      { id: "cured", t: "She was completely [[cured]]." },
      { id: "warn", t: "Doctors [[warn]] that sugar is harmful." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "compared", "t": "Compared to my brother, I'm tall.", "ok": true},
      {"id": "takes", "t": "They didn't take my age into account.", "ok": true},
      {"id": "like", "t": "It sounds as a good plan.", "ok": false, "fix": "It sounds like a good plan."},
      {"id": "reveal", "t": "The report revealed the truth.", "ok": true},
      {"id": "respect", "t": "With respect to your email, thank you.", "ok": true},
      {"id": "given", "t": "The explanation told was strange.", "ok": false, "fix": "The explanation given was strange."},
      {"id": "pursue", "t": "She chased a career in law.", "ok": false, "fix": "She pursued a career in law."},
      {"id": "avoid", "t": "I avoid to drive at night.", "ok": false, "fix": "I avoid driving at night."},
      {"id": "allthesame", "t": "He's annoying. All the same, I like him.", "ok": true},
      {"id": "inspite", "t": "In spite of the cold, they swam.", "ok": true},
      {"id": "cured", "t": "The wound was cured in a week.", "ok": false, "fix": "The wound healed in a week."},
      {"id": "warn", "t": "Scientists warn that the ice is melting.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "compared", "ru": "По сравнению с прошлым годом…", "en": "Compared to last year…", "key": "compared (to|with)"},
      {"id": "takes", "ru": "Учти цены.", "en": "Take the prices into account.", "key": "take .*into account"},
      {"id": "like", "ru": "Звучит как хороший план.", "en": "It sounds like a good plan.", "key": "sounds like"},
      {"id": "reveal", "ru": "Исследования показывают, что…", "en": "Studies reveal that…", "key": "reveal"},
      {"id": "respect", "ru": "Что касается вашего вопроса…", "en": "With respect to your question…", "key": "with (respect|regard) to"},
      {"id": "given", "ru": "Причина не была указана.", "en": "No reason was given.", "key": "given"},
      {"id": "pursue", "ru": "Она хочет сделать карьеру.", "en": "She wants to pursue a career.", "key": "pursue"},
      {"id": "avoid", "ru": "Я избегаю сладкого.", "en": "I avoid eating sweets.", "key": "avoid"},
      {"id": "allthesame", "ru": "Тем не менее, мы пошли.", "en": "All the same, we went.", "key": "all the same"},
      {"id": "inspite", "ru": "Несмотря на ветер, мы пошли.", "en": "In spite of the wind, we went.", "key": "in spite of"},
      {"id": "cured", "ru": "Эту болезнь можно вылечить.", "en": "This disease can be cured.", "key": "cured"},
      {"id": "warn", "ru": "Учёные предупреждают, что…", "en": "Scientists warn that…", "key": "warn"}
    ] }
];
