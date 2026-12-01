// TITLE: Take Part In, Have Respect For
// EYEBROW: Use of English B2 · Unit 11 · Collocations B (have / take + preposition)
// SUB: Thirteen expressions with have or take and a preposition: take part in, take advantage of, have respect for, take into account, have an idea of, have no intention of, take your eyes off, take responsibility for, have difficulty in, take no notice of, have confidence in, have an interest in, take pride in. Five drills.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u11-haveprep" };
const P = [
  {"id": "part", "phrase": "take part in", "ru": "принимать участие в"},
  {"id": "advantage", "phrase": "take advantage of", "ru": "воспользоваться"},
  {"id": "respect", "phrase": "have respect for", "ru": "уважать"},
  {"id": "account", "phrase": "take sth into account", "ru": "учитывать"},
  {"id": "idea", "phrase": "have an idea of / about", "ru": "иметь представление о"},
  {"id": "intention", "phrase": "have no intention of", "ru": "не иметь намерения"},
  {"id": "eyes", "phrase": "take your eyes off", "ru": "отвести глаза от"},
  {"id": "responsibility", "phrase": "take responsibility for", "ru": "взять ответственность за"},
  {"id": "difficulty", "phrase": "have difficulty (in) doing", "ru": "с трудом делать"},
  {"id": "notice", "phrase": "take no notice of", "ru": "не обращать внимания на"},
  {"id": "confidence", "phrase": "have confidence in", "ru": "верить в"},
  {"id": "interest", "phrase": "have an interest in", "ru": "интересоваться"},
  {"id": "pride", "phrase": "take pride in", "ru": "гордиться"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the preposition", short: "Choose", instr: "Tap the right preposition.",
    items: [
      { id: "part", t: "Ten schools will take part {{*in|on|at}} the competition." },
      { id: "advantage", t: "Take advantage {{*of|from|for}} the sunny weather!" },
      { id: "respect", t: "The students have great respect {{*for|to|of}} their coach." },
      { id: "account", t: "Take the traffic {{*into|in|on}} account." },
      { id: "idea", t: "Do you have any idea {{*of|for|in}} how this works?" },
      { id: "intention", t: "I have no intention {{*of|to|for}} leaving." },
      { id: "eyes", t: "He couldn't take his eyes {{*off|out|away}} the painting." },
      { id: "responsibility", t: "The captain took responsibility {{*for|of|on}} the defeat." },
      { id: "difficulty", t: "I have difficulty {{*in|on|with to}} remembering names." },
      { id: "notice", t: "Take no notice {{*of|to|for}} what he says." },
      { id: "confidence", t: "You need to have more confidence {{*in|on|at}} yourself." },
      { id: "interest", t: "I have no interest {{*in|for|on}} football." },
      { id: "pride", t: "She takes pride {{*in|of|for}} her garden." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "part", t: "Did you take part [[in]] the race?" },
      { id: "advantage", t: "We took advantage [[of]] the sale." },
      { id: "respect", t: "You should have respect [[for]] older people." },
      { id: "account", t: "Did they take her age [[into]] account?" },
      { id: "idea", t: "I have no idea [[of/about]] what happened." },
      { id: "intention", t: "He has no intention [[of]] paying." },
      { id: "eyes", t: "Don't take your eyes [[off]] the road!" },
      { id: "responsibility", t: "You must take responsibility [[for]] your actions." },
      { id: "difficulty", t: "She had difficulty [[in]] finding a flat." },
      { id: "notice", t: "Nobody took any notice [[of]] the sign." },
      { id: "confidence", t: "I have complete confidence [[in]] you." },
      { id: "interest", t: "He has a strong interest [[in]] history." },
      { id: "pride", t: "We take great pride [[in]] our school." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "part", "t": "I took part on the school play.", "ok": false, "fix": "I took part in the school play."},
      {"id": "advantage", "t": "Don't take advantage of his kindness.", "ok": true},
      {"id": "respect", "t": "I have no respect to liars.", "ok": false, "fix": "I have no respect for liars."},
      {"id": "account", "t": "We must take the cost into account.", "ok": true},
      {"id": "idea", "t": "She has no idea of the price.", "ok": true},
      {"id": "intention", "t": "I have no intention to sell my car.", "ok": false, "fix": "I have no intention of selling my car."},
      {"id": "eyes", "t": "I couldn't take my eyes off her.", "ok": true},
      {"id": "responsibility", "t": "She took responsibility of the project.", "ok": false, "fix": "She took responsibility for the project."},
      {"id": "difficulty", "t": "He has difficulty to sleep.", "ok": false, "fix": "He has difficulty (in) sleeping."},
      {"id": "notice", "t": "Take no notice of them.", "ok": true},
      {"id": "confidence", "t": "She has no confidence on herself.", "ok": false, "fix": "She has no confidence in herself."},
      {"id": "interest", "t": "I have a big interest for music.", "ok": false, "fix": "I have a big interest in music."},
      {"id": "pride", "t": "He takes pride in his work.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "part", "ru": "Я участвовал в конкурсе.", "en": "I took part in the competition.", "key": "part in"},
      {"id": "advantage", "ru": "Воспользуйся скидкой.", "en": "Take advantage of the discount.", "key": "advantage of"},
      {"id": "respect", "ru": "Я уважаю его.", "en": "I have respect for him.", "key": "respect for"},
      {"id": "account", "ru": "Учти расходы.", "en": "Take the costs into account.", "key": "into account"},
      {"id": "idea", "ru": "Ты имеешь представление, как это работает?", "en": "Do you have any idea of how it works?", "key": "idea (of|about)"},
      {"id": "intention", "ru": "Я не собираюсь уходить.", "en": "I have no intention of leaving.", "key": "intention of"},
      {"id": "eyes", "ru": "Я не мог отвести от неё глаз.", "en": "I couldn't take my eyes off her.", "key": "eyes off"},
      {"id": "responsibility", "ru": "Я беру ответственность за это.", "en": "I take responsibility for it.", "key": "responsibility for"},
      {"id": "difficulty", "ru": "Мне трудно понимать его.", "en": "I have difficulty understanding him.", "key": "difficulty"},
      {"id": "notice", "ru": "Не обращай на них внимания.", "en": "Take no notice of them.", "key": "notice of"},
      {"id": "confidence", "ru": "Я верю в тебя.", "en": "I have confidence in you.", "key": "confidence in"},
      {"id": "interest", "ru": "Я интересуюсь искусством.", "en": "I have an interest in art.", "key": "interest in"},
      {"id": "pride", "ru": "Я горжусь своей работой.", "en": "I take pride in my work.", "key": "pride in"}
    ] },
  { type: "gaps", title: "Text: The young chef", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the missing preposition in each gap.",
    items: [ { t: "Last year Mila took part [[in#part]] a cooking contest for teenagers. At first she had no intention [[of#intention]] entering, but her teacher had real confidence [[in#confidence]] her. Mila had difficulty [[in#difficulty]] choosing a dish, so she took advantage [[of#advantage]] her grandmother's old recipes. She had no idea [[of/about#idea]] how strict the judges would be. They took everything [[into#account]] account: taste, speed and how clean the kitchen was. Mila took responsibility [[for#responsibility]] every step and took no notice [[of#notice]] the noise around her. The judges couldn't take their eyes [[off#eyes]] her chocolate cake. Mila has always had an interest [[in#interest]] cooking, and she has huge respect [[for#respect]] her grandmother. Now she takes pride [[in#pride]] her silver medal." } ] }
];
