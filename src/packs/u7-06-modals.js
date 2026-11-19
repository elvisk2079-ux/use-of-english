// TITLE: Must, Can't, Needn't Have
// EYEBROW: Use of English B2 · Unit 7 · Grammar Revision: Modal Verbs
// SUB: Twelve modal patterns: must / have to, should / ought to / had better, would / used to, could / was able to, must be / can't be, must have done / can't have done, needn't / didn't need to / needn't have, should have done. Five drills.
// BOARD: Your modal patterns
const META = { ls: "uoe-b2-u7-modals" };
const P = [
  { id: "musthave", phrase: "must / have to + verb (no to after must)", ru: "должен (must – сам решил, have to – обстоятельства)" },
  { id: "should", phrase: "should / ought to / had better + verb", ru: "следует, лучше бы" },
  { id: "would", phrase: "would / used to (past habits)", ru: "бывало, раньше (would – только действия)" },
  { id: "ability", phrase: "could / was able to", ru: "мог (вообще) / смог (в конкретной ситуации)" },
  { id: "beable", phrase: "will be able to / have been able to", ru: "can не имеет будущего и перфекта" },
  { id: "hadto", phrase: "had to / will have to", ru: "must не имеет прошедшего и будущего" },
  { id: "mustbe", phrase: "must be (sure: yes)", ru: "наверняка (уверенность)" },
  { id: "cantbe", phrase: "can't be (sure: no)", ru: "не может быть (не mustn't be)" },
  { id: "musthavedone", phrase: "must have done / can't have done", ru: "наверняка сделал / не мог сделать" },
  { id: "needn't", phrase: "needn't / don't need to / don't have to", ru: "не нужно" },
  { id: "needn'thave", phrase: "didn't need to vs needn't have done", ru: "не нужно было (и не делал) / зря сделал" },
  { id: "shouldhave", phrase: "should have done / ought to have done", ru: "следовало (но не сделал)" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct option.",
    items: [
      { id: "musthave", t: "I must {{*wash|to wash|washing}} my car." },
      { id: "musthave", t: "In my job I {{*have to|must to|have}} wear a uniform." },
      { id: "should", t: "You ought {{*to apologise|apologise|apologising}}." },
      { id: "should", t: "You'd better {{*not go|not to go|don't go}} out tonight. It's raining heavily." },
      { id: "would", t: "As children, they {{*would|used|were}} go for long bike rides every summer." },
      { id: "would", t: "There {{*used to|would|use to}} be a café on that corner." },
      { id: "ability", t: "The injured athlete {{*was able to|could|can}} finish the race." },
      { id: "ability", t: "Bill {{*could|was able|can}} run quite fast when he was young." },
      { id: "beable", t: "If it doesn't rain, we'll {{*be able to|can|could}} play tennis." },
      { id: "beable", t: "I haven't {{*been able to|could|can}} contact Mike this week." },
      { id: "hadto", t: "I {{*had to|must|musted}} return some books to the library yesterday." },
      { id: "hadto", t: "We'll {{*have to|must|had to}} work hard next week." },
      { id: "mustbe", t: "He works all day. He {{*must|can't|mustn't}} be tired." },
      { id: "cantbe", t: "It {{*can't|mustn't|must}} be Annie crossing the street – Annie's taller." },
      { id: "cantbe", t: "He {{*can't|mustn't|needn't}} be at home now – he's always at work at this time." },
      { id: "musthavedone", t: "She must {{*have felt|feel|felt}} awful when she was told she had been fired." },
      { id: "musthavedone", t: "He {{*can't have|mustn't have|needn't have}} stolen the money – he was with me all evening." },
      { id: "needn't", t: "You {{*needn't|mustn't|can't}} come tomorrow – we've finished." },
      { id: "needn't", t: "Ruth {{*doesn't need to|needs not|doesn't need}} see the doctor today." },
      { id: "needn'thave", t: "You {{*needn't have cooked|didn't need cook|mustn't have cooked}} so much food. There's plenty left." },
      { id: "needn'thave", t: "It was Sunday, so I {{*didn't need to|needn't have|mustn't}} get up early. I stayed in bed till ten." },
      { id: "shouldhave", t: "I {{*should have taken|should take|must take}} a taxi instead of the bus." },
      { id: "shouldhave", t: "You {{*ought to have|ought|ought have}} told me earlier!" }
    ],
    note: "must be / can't be – about now. must have done / can't have done – about the past. mustn't = нельзя (NOT для догадок). needn't have done = сделал, хотя было не нужно." },
  { type: "mcq", title: "Which sentence is correct?", short: "Correct one", instr: "Only one sentence is correct. Tap it.",
    items: [
      { id: "musthave", q: "Rules", o: ["You must wear a seat belt.", "You must to wear a seat belt.", "You must wearing a seat belt.", "You musts wear a seat belt."] },
      { id: "should", q: "Advice", o: ["You had better see a doctor.", "You had better to see a doctor.", "You have better see a doctor.", "You better had see a doctor."] },
      { id: "would", q: "Past habit", o: ["My grandfather would go fishing every morning.", "My grandfather would to go fishing every morning.", "My grandfather was use to go fishing every morning.", "My grandfather used go fishing every morning."] },
      { id: "cantbe", q: "Deduction", o: ["She can't be at school – it's Sunday.", "She mustn't be at school – it's Sunday.", "She needn't be at school – it's Sunday.", "She can't to be at school – it's Sunday."] },
      { id: "musthavedone", q: "Past deduction", o: ["They must have left already.", "They must left already.", "They must had left already.", "They must leave already."] },
      { id: "needn'thave", q: "Unnecessary action", o: ["You needn't have bought milk – we've got plenty.", "You needn't buy milk – we had plenty yesterday.", "You didn't need buying milk.", "You mustn't have bought milk."] },
      { id: "beable", q: "Future ability", o: ["Soon you'll be able to swim.", "Soon you'll can swim.", "Soon you can will swim.", "Soon you'll could swim."] },
      { id: "shouldhave", q: "Regret", o: ["I should have studied harder.", "I should studied harder.", "I should had studied harder.", "I should to have studied harder."] },
      { id: "hadto", q: "Past obligation", o: ["I had to wait for an hour.", "I must wait for an hour yesterday.", "I musted wait for an hour.", "I have had to wait yesterday."] },
      { id: "ability", q: "One difficult success in the past", o: ["After hours of trying, he was able to open the door.", "After hours of trying, he could to open the door.", "After hours of trying, he can open the door.", "After hours of trying, he could opened the door."] }
    ] },
  { type: "gaps", title: "Write the modal", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "musthave", t: "My car broke down, so I [[had]] to take the bus." },
      { id: "should", t: "You [[ought]] to drink lots of water on a diet." },
      { id: "should", t: "I think he had [[better]] see a doctor." },
      { id: "would", t: "As children, they [[used]] to spend every summer at the lake." },
      { id: "ability", t: "The cave was secret, so they were [[able]] to explore it alone." },
      { id: "mustbe", t: "He [[must]] have been feeling sick – he couldn't eat a thing." },
      { id: "cantbe", t: "That [[can't/cannot]] be true! I don't believe it." },
      { id: "musthavedone", t: "She looks happy. She must [[have]] passed the test." },
      { id: "needn't", t: "Your jeans need [[washing]] before you wear them." },
      { id: "needn'thave", t: "The climbers [[need]] not have brought so many supplies." },
      { id: "shouldhave", t: "You should not [[have]] stolen that book." },
      { id: "hadto", t: "I've never [[had]] to wait more than ten minutes here." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      { id: "musthave", t: "I must to go now.", ok: false, fix: "I must go now." },
      { id: "should", t: "You should to apologise.", ok: false, fix: "You should apologise." },
      { id: "would", t: "Peter would wash his car every Saturday.", ok: true },
      { id: "would", t: "Peter would have a dog when he was a child.", ok: false, fix: "Peter used to have a dog… (would – только для действий)" },
      { id: "cantbe", t: "He mustn't be home now – he's at work.", ok: false, fix: "He can't be home now." },
      { id: "musthavedone", t: "He can't have stolen the money.", ok: true },
      { id: "needn't", t: "Ruth need see the doctor today.", ok: false, fix: "Ruth needs to see the doctor today." },
      { id: "needn't", t: "Ruth needn't see the doctor today.", ok: true },
      { id: "shouldhave", t: "You had better have apologised.", ok: false, fix: "You should have apologised." },
      { id: "beable", t: "I'll can help you tomorrow.", ok: false, fix: "I'll be able to help you tomorrow." },
      { id: "mustbe", t: "He must be watching TV.", ok: true },
      { id: "needn'thave", t: "They needn't have returned the books today – but they did.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the modal.",
    items: [
      { id: "mustbe", ru: "Он наверняка устал.", en: "He must be tired.", key: "must be tired" },
      { id: "cantbe", ru: "Это не может быть правдой.", en: "It can't be true.", key: "can'?t be true|cannot be true" },
      { id: "musthavedone", ru: "Она, должно быть, забыла.", en: "She must have forgotten.", key: "must have forgotten" },
      { id: "musthavedone", ru: "Он не мог это сделать.", en: "He can't have done it.", key: "can'?t have done|couldn'?t have done|cannot have done" },
      { id: "needn'thave", ru: "Зря ты столько купила.", en: "You needn't have bought so much.", key: "needn'?t have bought" },
      { id: "shouldhave", ru: "Тебе следовало мне сказать.", en: "You should have told me.", key: "should have told" },
      { id: "should", ru: "Тебе лучше не опаздывать.", en: "You'd better not be late.", key: "better not be late" },
      { id: "hadto", ru: "Мне пришлось ждать час.", en: "I had to wait for an hour.", key: "had to wait" },
      { id: "beable", ru: "Ты сможешь прийти завтра?", en: "Will you be able to come tomorrow?", key: "be able to come" },
      { id: "needn't", ru: "Тебе не нужно приходить.", en: "You don't need to come.", key: "needn'?t come|don'?t (need|have) to come" },
      { id: "would", ru: "Раньше здесь был кинотеатр.", en: "There used to be a cinema here.", key: "used to be" }
    ] }
];
