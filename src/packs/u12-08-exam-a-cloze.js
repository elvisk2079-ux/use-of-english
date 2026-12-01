// TITLE: Seasick at Sea
// EYEBROW: Use of English B2 · Unit 12 · Examination Practice A (Section 1) · Open cloze
// SUB: The twelve answers from the open cloze “Taking to the Skies”: travel by plane, while others, brought about, as often as possible, can prevent, in case of, it would be wise, suffer from, ask whether, if you have, bring it along, out of breath. Five drills, ending with a new open cloze.
// BOARD: Your words
const META = { ls: "uoe-b2-u12-examA" };
const P = [
  {"id": "by", "phrase": "travel by plane / train", "ru": "путешествовать самолётом"},
  {"id": "while", "phrase": "… , while others …", "ru": "…, тогда как другие…"},
  {"id": "about", "phrase": "brought about by", "ru": "вызванный чем-то"},
  {"id": "possible", "phrase": "as often as possible", "ru": "как можно чаще"},
  {"id": "can", "phrase": "you can / may prevent", "ru": "вы можете предотвратить"},
  {"id": "case", "phrase": "in case of (+ noun)", "ru": "в случае"},
  {"id": "would", "phrase": "it would / might be wise to", "ru": "было бы разумно"},
  {"id": "from", "phrase": "suffer from", "ru": "страдать от"},
  {"id": "whether", "phrase": "ask whether / if", "ru": "спросить, … ли"},
  {"id": "if", "phrase": "If you have …, don't forget …", "ru": "Если у вас есть…"},
  {"id": "along", "phrase": "bring sth along", "ru": "взять с собой"},
  {"id": "out", "phrase": "out of breath", "ru": "запыхаться"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "by", t: "Do you prefer to travel {{*by|on|with}} train?" },
      { id: "while", t: "Some people love flying, {{*while|during|despite}} others hate it." },
      { id: "about", t: "The problem is brought {{*about|up|round}} by changes in air pressure." },
      { id: "possible", t: "Drink water as often as {{*possible|possibly|can}}." },
      { id: "can", t: "If you stretch, you {{*can|must|need}} prevent stiff legs." },
      { id: "case", t: "In {{*case|event of|order}} of fire, use the stairs." },
      { id: "would", t: "It {{*would|will to|should to}} be wise to book early." },
      { id: "from", t: "If you suffer {{*from|of|with}} back problems, ask your doctor." },
      { id: "whether", t: "Ask your doctor {{*whether|that|what}} it's safe to travel." },
      { id: "if", t: "{{*If|Unless|Whether}} you have a cold, stay at home." },
      { id: "along", t: "Don't forget to bring your medicine {{*along|about|round}}." },
      { id: "out", t: "I can climb the stairs without getting {{*out|off|short}} of breath." }
    ] },
  { type: "gaps", title: "Write one word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "by", t: "We went to Paris [[by]] plane." },
      { id: "while", t: "Some kids like maths, [[while/whereas]] others prefer art." },
      { id: "about", t: "What brought [[about]] the change?" },
      { id: "possible", t: "Come as soon as [[possible]]." },
      { id: "can", t: "Washing hands [[can/may]] prevent many illnesses." },
      { id: "case", t: "In [[case]] of emergency, break the glass." },
      { id: "would", t: "It [[would/might]] be a good idea to take a map." },
      { id: "from", t: "She suffers [[from]] travel sickness." },
      { id: "whether", t: "I wonder [[whether/if]] the shop is open." },
      { id: "if", t: "[[If]] you feel ill, tell the crew." },
      { id: "along", t: "Bring your passport [[along]]." },
      { id: "out", t: "He was [[out]] of breath after the run." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "by", "t": "I came here with bus.", "ok": false, "fix": "I came here by bus."},
      {"id": "while", "t": "Some people swim, while others sunbathe.", "ok": true},
      {"id": "about", "t": "The crisis was brought up by bad decisions.", "ok": false, "fix": "The crisis was brought about by bad decisions."},
      {"id": "possible", "t": "Practise as often as possible.", "ok": true},
      {"id": "can", "t": "Exercise can prevent back pain.", "ok": true},
      {"id": "case", "t": "In case of rain, the concert will be indoors.", "ok": true},
      {"id": "would", "t": "It would be wise to check the weather.", "ok": true},
      {"id": "from", "t": "He suffers of headaches.", "ok": false, "fix": "He suffers from headaches."},
      {"id": "whether", "t": "Ask him that he's coming.", "ok": false, "fix": "Ask him whether / if he's coming."},
      {"id": "if", "t": "Unless you have a ticket, you can board.", "ok": false, "fix": "If you have a ticket, you can board."},
      {"id": "along", "t": "Bring along some snacks.", "ok": true},
      {"id": "out", "t": "She was out of breath.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "by", "ru": "Мы поехали поездом.", "en": "We travelled by train.", "key": "by train"},
      {"id": "while", "ru": "Одни читают, а другие спят.", "en": "Some people read, while others sleep.", "key": "while|whereas"},
      {"id": "about", "ru": "Это вызвано стрессом.", "en": "It's brought about by stress.", "key": "brought about"},
      {"id": "possible", "ru": "Приходи как можно скорее.", "en": "Come as soon as possible.", "key": "as possible"},
      {"id": "can", "ru": "Это может помочь.", "en": "It can help.", "key": "can|may"},
      {"id": "case", "ru": "В случае пожара звоните 112.", "en": "In case of fire, call 112.", "key": "in case of"},
      {"id": "would", "ru": "Было бы разумно подождать.", "en": "It would be wise to wait.", "key": "would be wise"},
      {"id": "from", "ru": "Я страдаю от морской болезни.", "en": "I suffer from seasickness.", "key": "suffer from"},
      {"id": "whether", "ru": "Спроси, можно ли нам прийти.", "en": "Ask whether we can come.", "key": "whether|if"},
      {"id": "if", "ru": "Если у тебя есть вопросы, спроси.", "en": "If you have questions, ask.", "key": "if"},
      {"id": "along", "ru": "Возьми с собой воду.", "en": "Bring some water along.", "key": "along"},
      {"id": "out", "ru": "Я запыхался.", "en": "I'm out of breath.", "key": "out of breath"}
    ] },
  { type: "gaps", title: "Exam text: Seasick at sea", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write ONE word in each gap.",
    items: [ { t: "Every summer thousands of people travel [[by#by]] ferry to the Greek islands. Some passengers enjoy the trip, [[while/whereas/but#while]] others feel terrible. Seasickness is brought [[about#about]] by the movement of the ship. So what can you do? Stay on deck and look at the horizon as often as [[possible#possible]]; this [[can/may/will#can]] prevent dizziness. In [[case#case]] of nausea, eat dry biscuits. It [[would/might/could#would]] also be wise to sit in the middle of the ship. If you suffer [[from#from]] seasickness often, ask a pharmacist [[whether/if#whether]] there are tablets for it. [[If#if]] you have tablets, remember to bring them [[along#along]]. And don't run up the stairs – being [[out#out]] of breath makes it worse!" } ] }
];
