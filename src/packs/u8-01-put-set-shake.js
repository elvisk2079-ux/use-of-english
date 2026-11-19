// TITLE: Set an Example
// EYEBROW: Use of English B2 · Unit 8 · Collocations with leave, put, set, shake
// SUB: Seventeen collocations: put a stop to, put pressure on, put the blame on, set fire to, set an example, set a date, set foot in, shake hands, shake your head, leave a message… Flashcards and six drills.
// BOARD: Your collocations
const META = { ls: "uoe-b2-u8-putset" };
const P = [
  { id: "stop", phrase: "put a stop to", ru: "положить конец" },
  { id: "pressure", phrase: "put pressure on sb", ru: "оказывать давление на" },
  { id: "blame", phrase: "put the blame on sb", ru: "свалить вину на" },
  { id: "effort", phrase: "put (a lot of) effort into", ru: "вложить много сил в" },
  { id: "fire", phrase: "set fire to sth", ru: "поджечь" },
  { id: "example", phrase: "set an example", ru: "подавать пример" },
  { id: "table", phrase: "set the table", ru: "накрыть на стол" },
  { id: "alarm", phrase: "set the alarm clock", ru: "завести будильник" },
  { id: "foot", phrase: "set foot in", ru: "ступить, переступить порог" },
  { id: "standards", phrase: "set (high) standards", ru: "устанавливать (высокие) требования" },
  { id: "eyes", phrase: "set eyes on", ru: "увидеть (впервые)" },
  { id: "task", phrase: "set sb a task", ru: "дать задание" },
  { id: "free", phrase: "set sb free", ru: "освободить" },
  { id: "date", phrase: "set a date", ru: "назначить дату" },
  { id: "hands", phrase: "shake hands with sb", ru: "пожать руку" },
  { id: "head", phrase: "shake your head", ru: "покачать головой" },
  { id: "message", phrase: "leave a message", ru: "оставить сообщение" }
];
const DRILLS = [
  { type: "gaps", title: "Which verb?", short: "Which verb", instr: "Tap the right verb.",
    items: [
      { id: "stop", t: "The headmaster decided to {{*put|set|shake}} a stop to bullying." },
      { id: "pressure", t: "Don't {{*put|set|leave}} pressure on her – she's doing her best." },
      { id: "blame", t: "Don't {{*put|set|shake}} the blame on him. He's not responsible." },
      { id: "effort", t: "Ian {{*put|set|left}} a lot of effort into repairing that old car." },
      { id: "fire", t: "Someone {{*set|put|left}} fire to the old barn." },
      { id: "example", t: "Parents should {{*set|put|shake}} a good example to their children." },
      { id: "table", t: "Can you {{*set|put|leave}} the table for dinner?" },
      { id: "alarm", t: "Did you {{*set|put|shake}} the alarm clock for six?" },
      { id: "foot", t: "I'll never {{*set|put|leave}} foot in that restaurant again!" },
      { id: "standards", t: "The university has {{*set|put|left}} very high standards." },
      { id: "eyes", t: "She loved the house the minute she {{*set|put|shook}} eyes on it." },
      { id: "task", t: "Mrs Smith {{*set|put|left}} her children the task of clearing out the attic." },
      { id: "free", t: "After years in prison, the innocent man was finally {{*set|put|left}} free." },
      { id: "date", t: "They're engaged, but they haven't {{*set|put|shaken}} a date for the wedding yet." },
      { id: "hands", t: "The two presidents {{*shook|set|put}} hands." },
      { id: "head", t: "Jerry {{*shook|set|put}} his head in disappointment." },
      { id: "message", t: "He wasn't at home, so I {{*left|put|set}} a message." }
    ],
    note: "SET – правила, даты, примеры, будильник, стол (set the table, set a date). PUT – давление, вина, усилия (put pressure on, put the blame on)." },
  { type: "mcq", title: "What goes with it?", short: "Partner word", instr: "Tap the word that goes with the verb in capitals.",
    items: [
      { id: "stop", q: "PUT a … to sth", o: ["stop", "fire", "foot", "date"] },
      { id: "pressure", q: "PUT … on sb", o: ["pressure", "example", "table", "hands"] },
      { id: "blame", q: "PUT the … on sb", o: ["blame", "fault", "guilt", "mistake"] },
      { id: "effort", q: "PUT a lot of … into sth", o: ["effort", "fire", "task", "standard"] },
      { id: "fire", q: "SET … to sth", o: ["fire", "pressure", "blame", "stop"] },
      { id: "example", q: "SET a good …", o: ["example", "pressure", "blame", "message"] },
      { id: "table", q: "SET the … for dinner", o: ["table", "head", "hand", "pressure"] },
      { id: "alarm", q: "SET the … for 7 am", o: ["alarm clock", "watch", "time", "hour"] },
      { id: "foot", q: "never SET … in that place", o: ["foot", "eyes", "hands", "head"] },
      { id: "eyes", q: "the minute I SET … on her", o: ["eyes", "foot", "hands", "head"] },
      { id: "date", q: "SET a … for the wedding", o: ["date", "day", "time table", "calendar"] },
      { id: "hands", q: "SHAKE … with sb", o: ["hands", "heads", "arms", "fingers"] },
      { id: "head", q: "SHAKE your … (= no)", o: ["head", "hand", "foot", "eyes"] },
      { id: "message", q: "LEAVE a …", o: ["message", "call", "phone", "talk"] },
      { id: "free", q: "SET the prisoners …", o: ["free", "freedom", "loose", "away"] },
      { id: "task", q: "SET sb the … of cleaning", o: ["task", "job work", "homework", "duty work"] },
      { id: "standards", q: "SET high …", o: ["standards", "levels up", "heights", "marks up"] }
    ] },
  { type: "gaps", title: "Write the verb", short: "Write it", instr: "Write put, set, shake or leave in the right form.",
    items: [
      { id: "stop", t: "We must [[put]] a stop to this noise." },
      { id: "pressure", t: "My parents [[put]] a lot of pressure on me to study law." },
      { id: "blame", t: "She always [[puts]] the blame on her brother." },
      { id: "effort", t: "They [[put]] a lot of effort into the school play." },
      { id: "fire", t: "The rioters [[set]] fire to a car." },
      { id: "example", t: "As the oldest, you should [[set]] an example." },
      { id: "table", t: "Please [[set]] the table – dinner is ready." },
      { id: "alarm", t: "I forgot to [[set]] my alarm and overslept." },
      { id: "foot", t: "He has never [[set]] foot in a gym." },
      { id: "eyes", t: "I fell in love with him the moment I [[set]] eyes on him." },
      { id: "free", t: "The birds were [[set]] free from their cages." },
      { id: "date", t: "Have they [[set]] a date for the meeting?" },
      { id: "hands", t: "When they met, they [[shook]] hands." },
      { id: "head", t: "She [[shook]] her head – the answer was no." },
      { id: "message", t: "Can I [[leave]] a message for Mr Brown?" },
      { id: "task", t: "The teacher [[set]] us the task of writing a poem." },
      { id: "standards", t: "This school [[sets]] high standards for its students." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the verb correct?",
    items: [
      { id: "table", t: "Can you put the table, please?", ok: false, fix: "Can you set / lay the table, please?" },
      { id: "fire", t: "Someone set fire to the rubbish bins.", ok: true },
      { id: "blame", t: "Don't set the blame on me!", ok: false, fix: "Don't put the blame on me!" },
      { id: "example", t: "Teachers should set a good example.", ok: true },
      { id: "date", t: "Have you put a date for the wedding?", ok: false, fix: "Have you set a date for the wedding?" },
      { id: "hands", t: "They shook hands and sat down.", ok: true },
      { id: "pressure", t: "Don't put pressure on him.", ok: true },
      { id: "stop", t: "We need to set a stop to this.", ok: false, fix: "We need to put a stop to this." },
      { id: "message", t: "I left a message on his phone.", ok: true },
      { id: "foot", t: "I'll never put foot in that shop again.", ok: false, fix: "I'll never set foot in that shop again." },
      { id: "eyes", t: "I loved it the moment I set eyes on it.", ok: true },
      { id: "effort", t: "She put a lot of effort into her essay.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the collocation.",
    items: [
      { id: "table", ru: "Накрой на стол.", en: "Set the table.", key: "(set|lay) the table" },
      { id: "alarm", ru: "Я завела будильник на семь.", en: "I set the alarm for seven.", key: "set (the|my) alarm" },
      { id: "example", ru: "Подавай хороший пример.", en: "Set a good example.", key: "set a (good )?example" },
      { id: "fire", ru: "Кто-то поджёг сарай.", en: "Someone set fire to the shed.", key: "set fire to|set .* on fire" },
      { id: "blame", ru: "Не сваливай вину на меня.", en: "Don't put the blame on me.", key: "put the blame on|blame me" },
      { id: "stop", ru: "Пора положить этому конец.", en: "It's time to put a stop to this.", key: "put a stop to" },
      { id: "date", ru: "Они назначили дату свадьбы.", en: "They set a date for the wedding.", key: "set a date" },
      { id: "hands", ru: "Мы пожали друг другу руки.", en: "We shook hands.", key: "shook hands" },
      { id: "head", ru: "Он покачал головой.", en: "He shook his head.", key: "shook his head" },
      { id: "message", ru: "Оставьте сообщение.", en: "Leave a message.", key: "leave a message" },
      { id: "pressure", ru: "Не дави на меня.", en: "Don't put pressure on me.", key: "put pressure on|pressure" },
      { id: "foot", ru: "Я туда ни ногой!", en: "I'll never set foot there!", key: "set foot" }
    ] }
  ,{ type: "gaps", title: "One more round", short: "One more", instr: "Tap or write the right word.",
    items: [
      { id: "standards", t: "Our coach {{*sets|puts|makes}} very high standards." },
      { id: "task", t: "The teacher {{*set|put|made}} us a difficult task." },
      { id: "free", t: "They {{*set|put|let}} the bird free." }
    ] }
];
