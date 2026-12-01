// TITLE: He Denied Stealing It
// EYEBROW: Use of English B2 · Unit 14 · Grammar Revision: Reported Speech
// SUB: Twelve reporting patterns: tell sb to / say to sb, warn sb that / not to, threaten to, complain that / about, promise to, deny -ing, advise sb to, suggest -ing / that sb (should), admit (to) -ing, ask if / why (no question order), explain that, apologise for -ing. Five drills.
// BOARD: Your reporting verbs
const META = { ls: "uoe-b2-u14-reported" };
const P = [
  {"id": "tell", "phrase": "tell sb to do / say (that)", "ru": "сказать кому-то сделать"},
  {"id": "warn", "phrase": "warn sb that / (not) to", "ru": "предупредить"},
  {"id": "threaten", "phrase": "threaten to do", "ru": "угрожать"},
  {"id": "complain", "phrase": "complain that / about -ing", "ru": "жаловаться"},
  {"id": "promise", "phrase": "promise (not) to / that", "ru": "обещать"},
  {"id": "deny", "phrase": "deny -ing", "ru": "отрицать"},
  {"id": "advise", "phrase": "advise sb to do", "ru": "советовать"},
  {"id": "suggest", "phrase": "suggest -ing / that sb (should) do", "ru": "предложить"},
  {"id": "admit", "phrase": "admit (to) -ing / that", "ru": "признать"},
  {"id": "ask", "phrase": "ask (sb) if / why + statement order", "ru": "спросить, … ли / почему"},
  {"id": "explain", "phrase": "explain (to sb) that", "ru": "объяснить"},
  {"id": "apologise", "phrase": "apologise (to sb) for -ing", "ru": "извиниться за"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "tell", t: "He {{*told|said|said to}} me to speak more politely." },
      { id: "warn", t: "Her mum warned her {{*that|to that|about that}} she would fall." },
      { id: "threaten", t: "The man threatened {{*to call|calling|that call}} the police." },
      { id: "complain", t: "John complained {{*that|to that|for}} Fay was late again." },
      { id: "promise", t: "Ben promised {{*not to tell|to not telling|not tell}} another lie." },
      { id: "deny", t: "He denied {{*stealing|to steal|steal}} the wallet." },
      { id: "advise", t: "The doctor advised Mr Farrow {{*to take|taking|take}} the pills." },
      { id: "suggest", t: "My brother suggested {{*going|to go|us to go}} on a boat trip." },
      { id: "admit", t: "My colleague admitted {{*ruining|to ruin|ruin}} the printer." },
      { id: "ask", t: "The teacher asked Mary why she {{*hadn't done|didn't she do|hasn't done}} her homework." },
      { id: "explain", t: "She explained {{*that|to me that|me that}} she needed the money." },
      { id: "apologise", t: "She apologised {{*for being|that she was|to be}} late." }
    ] },
  { type: "mcq", title: "Which report is correct?", short: "Correct one", instr: "Tap the correct reported sentence.",
    items: [
      { id: "tell", q: "“Sit down, Tom,” said the teacher.", o: ["The teacher told Tom to sit down.", "The teacher said Tom to sit down.", "The teacher told to Tom sit down.", "The teacher told Tom sit down."] },
      { id: "warn", q: "“Don't touch the wire!” he said to me.", o: ["He warned me not to touch the wire.", "He warned me to not touch the wire.", "He warned me don't touch the wire.", "He warned to me not touch the wire."] },
      { id: "complain", q: "“My soup is cold!” she said.", o: ["She complained that her soup was cold.", "She complained her soup is cold yesterday.", "She complained for her soup being cold.", "She complained me that her soup was cold."] },
      { id: "suggest", q: "“Let's have a picnic,” said Anna.", o: ["Anna suggested having a picnic.", "Anna suggested to have a picnic.", "Anna suggested us to have a picnic.", "Anna suggested have a picnic."] },
      { id: "ask", q: "“Do you like tea?” he asked me.", o: ["He asked me if I liked tea.", "He asked me did I like tea.", "He asked me if did I like tea.", "He asked me do I like tea."] }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "tell", t: "She [[told]] us to wait outside." },
      { id: "warn", t: "He warned us [[not]] to swim there." },
      { id: "threaten", t: "He threatened [[to]] tell my parents." },
      { id: "complain", t: "She complained [[about]] the food being cold." },
      { id: "promise", t: "My dad promised [[to]] drive me to school." },
      { id: "deny", t: "She denied [[having]] taken the money." },
      { id: "advise", t: "She advised me [[to]] see a doctor." },
      { id: "suggest", t: "She suggested that we [[should/go]] … – write one word: She suggested that we [[should]] leave early." },
      { id: "admit", t: "He admitted [[to]] cheating." },
      { id: "ask", t: "He asked me [[if/whether]] I liked my job." },
      { id: "explain", t: "He explained [[to]] us that the train was late." },
      { id: "apologise", t: "Peter apologised [[for]] not telling the truth." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "tell", "t": "He said me to sit down.", "ok": false, "fix": "He told me to sit down."},
      {"id": "warn", "t": "She warned me not to be late.", "ok": true},
      {"id": "threaten", "t": "She threatened to leave.", "ok": true},
      {"id": "complain", "t": "He complained about his coffee being cold.", "ok": true},
      {"id": "promise", "t": "He promised that he would call.", "ok": true},
      {"id": "deny", "t": "He denied to break the window.", "ok": false, "fix": "He denied breaking the window."},
      {"id": "advise", "t": "He advised me to rest.", "ok": true},
      {"id": "suggest", "t": "He suggested us to go home.", "ok": false, "fix": "He suggested going home / that we (should) go home."},
      {"id": "admit", "t": "She admitted that she was wrong.", "ok": true},
      {"id": "ask", "t": "She asked me what was I doing.", "ok": false, "fix": "She asked me what I was doing."},
      {"id": "explain", "t": "He explained me the rules.", "ok": false, "fix": "He explained the rules to me."},
      {"id": "apologise", "t": "He apologised that he was rude.", "ok": false, "fix": "He apologised for being rude."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "tell", "ru": "Он сказал мне подождать.", "en": "He told me to wait.", "key": "told me to"},
      {"id": "warn", "ru": "Он предупредил нас не опаздывать.", "en": "He warned us not to be late.", "key": "warned .*not to"},
      {"id": "threaten", "ru": "Он пригрозил уйти.", "en": "He threatened to leave.", "key": "threatened to"},
      {"id": "complain", "ru": "Она пожаловалась на шум.", "en": "She complained about the noise.", "key": "complained about"},
      {"id": "promise", "ru": "Она обещала позвонить.", "en": "She promised to call.", "key": "promised to"},
      {"id": "deny", "ru": "Он отрицал, что лгал.", "en": "He denied lying.", "key": "denied"},
      {"id": "advise", "ru": "Врач посоветовал мне отдохнуть.", "en": "The doctor advised me to rest.", "key": "advised me to"},
      {"id": "suggest", "ru": "Он предложил пойти в кино.", "en": "He suggested going to the cinema.", "key": "suggested"},
      {"id": "admit", "ru": "Он признался, что солгал.", "en": "He admitted lying.", "key": "admitted"},
      {"id": "ask", "ru": "Он спросил, где я живу.", "en": "He asked where I lived.", "key": "asked"},
      {"id": "explain", "ru": "Она объяснила, что опоздала.", "en": "She explained that she was late.", "key": "explained that"},
      {"id": "apologise", "ru": "Он извинился за опоздание.", "en": "He apologised for being late.", "key": "apologised for"}
    ] }
];
