// TITLE: Reduce, Drop or Lower?
// EYEBROW: Use of English B2 · Unit 12 · Words Easily Confused H–I
// SUB: Fifteen words: produce, develop, increase, build up, create, progress, advance, improve; reduce, decrease, destroy, drop, lower, demolish, fall. Five drills.
// BOARD: Your words
const META = { ls: "uoe-b2-u12-confhi" };
const P = [
  {"id": "produce", "phrase": "produce", "ru": "производить", "en": "make goods or grow food"},
  {"id": "develop", "phrase": "develop", "ru": "развивать", "en": "make bigger or more advanced"},
  {"id": "increase", "phrase": "increase", "ru": "увеличивать(ся)", "en": "make or become larger in number"},
  {"id": "buildup", "phrase": "build up (confidence)", "ru": "укреплять, наращивать", "en": "make stronger little by little"},
  {"id": "create", "phrase": "create", "ru": "создавать", "en": "make something new"},
  {"id": "progress", "phrase": "progress (verb)", "ru": "продвигаться, делать успехи", "en": "get better or move forward"},
  {"id": "advance", "phrase": "advance", "ru": "продвигаться вперёд (о науке)", "en": "develop and become more modern"},
  {"id": "improve", "phrase": "improve", "ru": "улучшать(ся)", "en": "make or become better"},
  {"id": "reduce", "phrase": "reduce", "ru": "снижать, сокращать", "en": "make smaller in amount"},
  {"id": "decrease", "phrase": "decrease", "ru": "уменьшать(ся)", "en": "become or make less"},
  {"id": "destroy", "phrase": "destroy", "ru": "разрушить", "en": "damage so badly it can't be used"},
  {"id": "drop", "phrase": "drop", "ru": "уронить; упасть (о температуре)", "en": "let fall; become lower"},
  {"id": "lower", "phrase": "lower", "ru": "понизить (голос, цены)", "en": "make lower"},
  {"id": "demolish", "phrase": "demolish", "ru": "снести", "en": "pull down a building"},
  {"id": "fall", "phrase": "fall", "ru": "падать, снижаться", "en": "go down"}
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "produce", t: "Italy {{*produces|creates|builds up}} some of the best cars." },
      { id: "develop", t: "He hopes to {{*develop|produce|advance}} his business." },
      { id: "increase", t: "They want to {{*increase|improve|progress}} their profits." },
      { id: "buildup", t: "I try to {{*build up|produce|advance}} his confidence." },
      { id: "create", t: "Another loan will just {{*create|produce|develop}} more problems." },
      { id: "progress", t: "My French has {{*progressed|advanced to|created}} a lot this year." },
      { id: "advance", t: "Medicine has {{*advanced|built up|produced}} a lot in the last decade." },
      { id: "improve", t: "The weather has {{*improved|increased|produced}} a lot lately." },
      { id: "reduce", t: "You should {{*reduce|drop|demolish}} speed near schools." },
      { id: "decrease", t: "The number of tourists has {{*decreased|lowered|destroyed}} this year." },
      { id: "destroy", t: "The village was completely {{*destroyed|dropped|lowered}} by the earthquake." },
      { id: "drop", t: "Don't {{*drop|lower|reduce}} the eggs!" },
      { id: "lower", t: "{{*Lower|Drop|Decrease}} your voice – the baby is asleep." },
      { id: "demolish", t: "The old cinema was {{*demolished|dropped|lowered}} last year." },
      { id: "fall", t: "Prices {{*fell|lowered|demolished}} after Christmas." }
    ] },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Write the correct form of a word from the cards.",
    items: [
      { id: "produce", t: "The farm [[produces]] milk and cheese." },
      { id: "develop", t: "Children [[develop]] quickly." },
      { id: "increase", t: "Prices have [[increased]] by 10%." },
      { id: "buildup", t: "Exercise helps you [[build]] up strength." },
      { id: "create", t: "The artist [[created]] a huge mural." },
      { id: "progress", t: "Work on the bridge is [[progressing]] slowly." },
      { id: "advance", t: "Technology [[advances]] every year." },
      { id: "improve", t: "I want to [[improve]] my English." },
      { id: "reduce", t: "We need to [[reduce]] plastic waste." },
      { id: "decrease", t: "Sales [[decreased]] in winter." },
      { id: "destroy", t: "The fire [[destroyed]] the forest." },
      { id: "drop", t: "The temperature [[dropped/fell]] by ten degrees." },
      { id: "lower", t: "Hotels are [[lowering]] their rates." },
      { id: "demolish", t: "They plan to [[demolish]] the factory." },
      { id: "fall", t: "At night the temperature [[fell/dropped]] below zero." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the word used correctly?",
    items: [
      {"id": "produce", "t": "This factory produces shoes.", "ok": true},
      {"id": "develop", "t": "We need to develop new skills.", "ok": true},
      {"id": "increase", "t": "The population increased.", "ok": true},
      {"id": "buildup", "t": "Praise builds up children's confidence.", "ok": true},
      {"id": "create", "t": "She created a new app.", "ok": true},
      {"id": "progress", "t": "The patient is progressing well.", "ok": true},
      {"id": "advance", "t": "Science has advanced quickly.", "ok": true},
      {"id": "improve", "t": "My marks have improved.", "ok": true},
      {"id": "reduce", "t": "Reduce your speed!", "ok": true},
      {"id": "decrease", "t": "Crime has decreased.", "ok": true},
      {"id": "destroy", "t": "The storm destroyed many homes.", "ok": true},
      {"id": "drop", "t": "I dropped my phone.", "ok": true},
      {"id": "lower", "t": "Please lower the volume.", "ok": true},
      {"id": "demolish", "t": "The building was demolished with dynamite.", "ok": true},
      {"id": "fall", "t": "The temperature lowered at night.", "ok": false, "fix": "The temperature fell / dropped at night."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "produce", "ru": "Китай производит много чая.", "en": "China produces a lot of tea.", "key": "produces"},
      {"id": "develop", "ru": "Он развивает свой бизнес.", "en": "He's developing his business.", "key": "developing"},
      {"id": "increase", "ru": "Цены выросли.", "en": "Prices have increased.", "key": "increased"},
      {"id": "buildup", "ru": "Это укрепляет уверенность.", "en": "It builds up confidence.", "key": "builds? up"},
      {"id": "create", "ru": "Он создал игру.", "en": "He created a game.", "key": "created"},
      {"id": "progress", "ru": "Работа продвигается.", "en": "The work is progressing.", "key": "progressing"},
      {"id": "advance", "ru": "Наука шагнула вперёд.", "en": "Science has advanced.", "key": "advanced"},
      {"id": "improve", "ru": "Погода улучшилась.", "en": "The weather has improved.", "key": "improved"},
      {"id": "reduce", "ru": "Сократи расходы.", "en": "Reduce your spending.", "key": "reduce"},
      {"id": "decrease", "ru": "Число студентов уменьшилось.", "en": "The number of students has decreased.", "key": "decreased"},
      {"id": "destroy", "ru": "Пожар уничтожил дом.", "en": "The fire destroyed the house.", "key": "destroyed"},
      {"id": "drop", "ru": "Я уронил ключи.", "en": "I dropped my keys.", "key": "dropped"},
      {"id": "lower", "ru": "Говори тише.", "en": "Lower your voice.", "key": "lower"},
      {"id": "demolish", "ru": "Старый дом снесли.", "en": "The old house was demolished.", "key": "demolished"},
      {"id": "fall", "ru": "Цены упали.", "en": "Prices fell.", "key": "fell"}
    ] }
];
