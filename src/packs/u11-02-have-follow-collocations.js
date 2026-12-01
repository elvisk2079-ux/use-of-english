// TITLE: Have Fun, Follow Directions
// EYEBROW: Use of English B2 · Unit 11 · Collocations A (have, follow)
// SUB: Twelve collocations with have and follow: have a party, have fun, have a meal, have an argument, have a holiday, have a meeting, have trouble with, have a shower, have time, have a headache, have a dream; follow instructions / directions. Five drills.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u11-have" };
const P = [
  {"id": "party", "phrase": "have a party / celebration", "ru": "устроить вечеринку / праздник"},
  {"id": "fun", "phrase": "have fun", "ru": "веселиться"},
  {"id": "meal", "phrase": "have a meal", "ru": "поесть, пообедать"},
  {"id": "argument", "phrase": "have an argument / a quarrel", "ru": "поссориться"},
  {"id": "holiday", "phrase": "have / take a holiday", "ru": "взять отпуск, отдыхать"},
  {"id": "meeting", "phrase": "have a meeting", "ru": "проводить собрание"},
  {"id": "trouble", "phrase": "have trouble (with)", "ru": "иметь проблемы с"},
  {"id": "shower", "phrase": "have / take a bath / shower", "ru": "принять ванну / душ"},
  {"id": "time", "phrase": "have / take time", "ru": "иметь время / не торопиться"},
  {"id": "headache", "phrase": "have a headache / toothache", "ru": "болит голова / зуб"},
  {"id": "dream", "phrase": "have a dream", "ru": "видеть сон; мечтать"},
  {"id": "follow", "phrase": "follow instructions / directions", "ru": "следовать инструкциям / указаниям"}
];
const DRILLS = [
  { type: "gaps", title: "Have, take or follow?", short: "Choose", instr: "Tap the verb that fits.",
    items: [
      { id: "party", t: "We're {{*having|making|taking}} a party on Saturday." },
      { id: "fun", t: "Did you {{*have|make|take}} fun at the fair?" },
      { id: "meal", t: "Let's {{*have|take|make}} a meal together after work." },
      { id: "argument", t: "My brother and I {{*had|took|made}} an argument about the TV." },
      { id: "holiday", t: "You work too hard. You should {{*have|make|follow}} a holiday." },
      { id: "meeting", t: "The teachers are {{*having|taking|following}} a meeting right now." },
      { id: "trouble", t: "I'm {{*having|taking|making}} trouble with my laptop." },
      { id: "shower", t: "I'll {{*have|make|do}} a shower and then go out." },
      { id: "time", t: "Do you {{*have|make|follow}} time for a coffee?" },
      { id: "headache", t: "I {{*have|take|make}} a terrible headache." },
      { id: "dream", t: "Last night I {{*had|made|took}} a strange dream." },
      { id: "follow", t: "{{*Follow|Take|Have}} the instructions on the box." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "party", t: "Let's [[have]] a party for her birthday." },
      { id: "fun", t: "[[Have]] fun at the concert!" },
      { id: "meal", t: "We [[had]] a lovely meal at the café." },
      { id: "argument", t: "They [[had]] a quarrel about money." },
      { id: "holiday", t: "We're going to [[have/take]] a holiday in Spain." },
      { id: "meeting", t: "We [[have]] a meeting every Monday." },
      { id: "trouble", t: "Do you [[have]] trouble with maths?" },
      { id: "shower", t: "She [[had/took]] a long hot bath." },
      { id: "time", t: "[[Take]] your time – there's no hurry." },
      { id: "headache", t: "She can't come – she [[has]] toothache." },
      { id: "dream", t: "I [[had]] a dream about flying." },
      { id: "follow", t: "We [[followed]] the directions and found the hotel." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "party", "t": "We made a party last night.", "ok": false, "fix": "We had a party last night."},
      {"id": "fun", "t": "We made a lot of fun at the beach.", "ok": false, "fix": "We had a lot of fun at the beach."},
      {"id": "meal", "t": "We had a meal in a Greek restaurant.", "ok": true},
      {"id": "argument", "t": "I took an argument with my dad.", "ok": false, "fix": "I had an argument with my dad."},
      {"id": "holiday", "t": "I need to take a holiday.", "ok": true},
      {"id": "meeting", "t": "The managers made a meeting.", "ok": false, "fix": "The managers had a meeting."},
      {"id": "trouble", "t": "He has trouble with his eyes.", "ok": true},
      {"id": "shower", "t": "I make a shower every morning.", "ok": false, "fix": "I have / take a shower every morning."},
      {"id": "time", "t": "I don't have time today.", "ok": true},
      {"id": "headache", "t": "I take a headache.", "ok": false, "fix": "I have a headache."},
      {"id": "dream", "t": "I saw a dream about you.", "ok": false, "fix": "I had a dream about you."},
      {"id": "follow", "t": "Make the instructions carefully.", "ok": false, "fix": "Follow the instructions carefully."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "party", "ru": "Мы устраиваем вечеринку.", "en": "We're having a party.", "key": "having a party"},
      {"id": "fun", "ru": "Повеселитесь!", "en": "Have fun!", "key": "have fun"},
      {"id": "meal", "ru": "Давай поедим вместе.", "en": "Let's have a meal together.", "key": "have a meal"},
      {"id": "argument", "ru": "Мы поссорились.", "en": "We had an argument.", "key": "had an? (argument|quarrel)"},
      {"id": "holiday", "ru": "Тебе нужен отпуск.", "en": "You should take a holiday.", "key": "(take|have) a holiday"},
      {"id": "meeting", "ru": "У нас собрание в два.", "en": "We have a meeting at two.", "key": "have a meeting"},
      {"id": "trouble", "ru": "У меня проблемы с телефоном.", "en": "I'm having trouble with my phone.", "key": "trouble with"},
      {"id": "shower", "ru": "Я приму душ.", "en": "I'll have a shower.", "key": "(have|take) a shower"},
      {"id": "time", "ru": "У меня нет времени.", "en": "I don't have time.", "key": "have time"},
      {"id": "headache", "ru": "У меня болит голова.", "en": "I have a headache.", "key": "have a headache"},
      {"id": "dream", "ru": "Мне приснился странный сон.", "en": "I had a strange dream.", "key": "had a .*dream"},
      {"id": "follow", "ru": "Следуй указаниям.", "en": "Follow the directions.", "key": "follow"}
    ] },
  { type: "gaps", title: "Text: A birthday weekend", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write have, had, follow or followed in each gap.",
    items: [ { t: "For my sixteenth birthday we [[had#party]] a big party. All my friends came and we [[had#fun]] a lot of fun. Before that, my family [[had#meal]] a meal in my favourite restaurant. My brother and I didn't [[have#argument]] a single argument all day! The next morning I [[had#headache]] a headache, so I [[had/took#shower]] a cold shower. Dad didn't [[have#time]] much time because he [[had#meeting]] a meeting at work. Then my new drone arrived. I [[had#trouble]] trouble with it at first, but I [[followed#follow]] the instructions and it worked. That night I [[had#dream]] a dream about flying over the city. Now I just want to [[have/take#holiday]] a holiday!" } ] }
];
