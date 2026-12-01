// TITLE: Stand Out, Save Up
// EYEBROW: Use of English B2 · Unit 13 · Phrasal Verbs A (lie, stand, sit, save)
// SUB: Nine phrasal verbs: lie down, lie around, stand by (sb), stand up for, stand out, stand by (= be ready), stand for, sit back, save up. Flashcards and six drills.
// BOARD: Your phrasal verbs
const META = { ls: "uoe-b2-u13-pvstand" };
const P = [
  {"id": "liedown", "phrase": "lie down", "ru": "прилечь", "en": "rest on a bed or sofa"},
  {"id": "liearound", "phrase": "lie / leave around", "ru": "валяться (где попало)", "en": "leave sth somewhere untidily"},
  {"id": "standby", "phrase": "stand by sb", "ru": "поддерживать (в трудную минуту)", "en": "support"},
  {"id": "standup", "phrase": "stand up for", "ru": "отстаивать, защищать", "en": "defend"},
  {"id": "standout", "phrase": "stand out", "ru": "выделяться", "en": "be noticeable"},
  {"id": "ready", "phrase": "stand by (= be ready)", "ru": "быть наготове", "en": "be ready for action"},
  {"id": "standfor", "phrase": "stand for", "ru": "означать (о сокращении)", "en": "represent"},
  {"id": "sitback", "phrase": "sit back", "ru": "откинуться, расслабиться", "en": "settle comfortably in a chair"},
  {"id": "saveup", "phrase": "save up (for)", "ru": "копить (на)", "en": "economise"}
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "liedown", t: "I'm tired – I'll lie {{*down|around|back}} for an hour." },
      { id: "liearound", t: "Don't leave your clothes lying {{*around|down|by}}!" },
      { id: "standby", t: "Only one friend stood {{*by|for|out}} me when I was in trouble." },
      { id: "standup", t: "You must stand up {{*for|by|out}} your rights." },
      { id: "standout", t: "With that pink hair, she really stands {{*out|by|up}}." },
      { id: "ready", t: "Ambulances were standing {{*by|out|for}} in case of trouble." },
      { id: "standfor", t: "What does “UN” stand {{*for|by|up}}?" },
      { id: "sitback", t: "Just sit {{*back|down by|out}} and enjoy the film." },
      { id: "saveup", t: "He's saving {{*up|out|by}} for a new bike." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "liedown", t: "Why don't you lie [[down]] for a while?" },
      { id: "liearound", t: "His toys were lying [[around/about]] everywhere." },
      { id: "standby", t: "I'll always stand [[by]] you." },
      { id: "standup", t: "Stand up [[for]] your friends." },
      { id: "standout", t: "His essay stood [[out]] from the rest." },
      { id: "ready", t: "Firefighters are standing [[by]]." },
      { id: "standfor", t: "BBC stands [[for]] British Broadcasting Corporation." },
      { id: "sitback", t: "Sit [[back]] and relax." },
      { id: "saveup", t: "I'm saving [[up]] to buy a laptop." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "liedown", "t": "Lie down and rest.", "ok": true},
      {"id": "liearound", "t": "Your shoes are lying around.", "ok": true},
      {"id": "standby", "t": "She stood by him through hard times.", "ok": true},
      {"id": "standup", "t": "She stood up for her little brother.", "ok": true},
      {"id": "standout", "t": "Bright colours stand out.", "ok": true},
      {"id": "ready", "t": "The police are standing by.", "ok": true},
      {"id": "standfor", "t": "What does EU stand by?", "ok": false, "fix": "What does EU stand for?"},
      {"id": "sitback", "t": "Sit back and enjoy the ride.", "ok": true},
      {"id": "saveup", "t": "She saved up for a year.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "liedown", "ru": "Приляг ненадолго.", "en": "Lie down for a while.", "key": "lie down"},
      {"id": "liearound", "ru": "Не разбрасывай вещи.", "en": "Don't leave things lying around.", "key": "lying around"},
      {"id": "standby", "ru": "Я тебя поддержу.", "en": "I'll stand by you.", "key": "stand by"},
      {"id": "standup", "ru": "Отстаивай свои права.", "en": "Stand up for your rights.", "key": "stand up for"},
      {"id": "standout", "ru": "Он выделяется в толпе.", "en": "He stands out in a crowd.", "key": "stands out"},
      {"id": "ready", "ru": "Врачи наготове.", "en": "Doctors are standing by.", "key": "standing by"},
      {"id": "standfor", "ru": "Что означает это сокращение?", "en": "What does it stand for?", "key": "stand for"},
      {"id": "sitback", "ru": "Расслабься и наслаждайся.", "en": "Sit back and enjoy it.", "key": "sit back"},
      {"id": "saveup", "ru": "Я коплю на телефон.", "en": "I'm saving up for a phone.", "key": "saving up"}
    ] },
  { type: "gaps", title: "Text: The concert", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the missing particle.",
    items: [ { t: "Last summer I saved [[up#saveup]] for months to see my favourite band, MSR. (I still don't know what MSR stands [[for#standfor]]!) My parents thought it was a waste of money, but my sister stood [[by#standby]] me and even stood up [[for#standup]] me when they argued. At the concert, the singer really stood [[out#standout]] in her gold jacket. Paramedics were standing [[by#ready]] near the stage. During the slow songs, I sat [[back#sitback]] and closed my eyes. When I got home at 2 am, I was so tired I lay [[down#liedown]] on the sofa and fell asleep – with my clothes lying [[around#liearound]] everywhere." } ] }
];
