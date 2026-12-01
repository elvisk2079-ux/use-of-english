// TITLE: A Wild Hunt
// EYEBROW: Use of English B2 · Unit 11 · Examination Practice A (Section 2) · Multiple-choice cloze
// SUB: The twelve answers from the multiple-choice text “A Wild Hunt”: ignore, rob, criminals, avoid, chase, however, close off, take measures, shocked by, put the blame on, accuse of, take responsibility. Five drills, with a new exam-style text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u11-hunt" };
const P = [
  {"id": "ignore", "phrase": "cannot ignore sth", "ru": "нельзя игнорировать"},
  {"id": "rob", "phrase": "rob a shop / bank", "ru": "ограбить магазин"},
  {"id": "criminals", "phrase": "criminals", "ru": "преступники"},
  {"id": "avoid", "phrase": "avoid getting caught", "ru": "избежать поимки"},
  {"id": "chase", "phrase": "start chasing sb", "ru": "начать погоню"},
  {"id": "however", "phrase": "However, …", "ru": "Однако, …"},
  {"id": "off", "phrase": "close off (roads, exits)", "ru": "перекрыть"},
  {"id": "taken", "phrase": "take (security) measures", "ru": "принять меры"},
  {"id": "by", "phrase": "shocked by", "ru": "потрясён (чем-то)"},
  {"id": "blame", "phrase": "put the blame on", "ru": "свалить вину на"},
  {"id": "accused", "phrase": "accuse sb of incompetence", "ru": "обвинять в некомпетентности"},
  {"id": "took", "phrase": "take responsibility for", "ru": "взять на себя ответственность"}
];
const DRILLS = [
  { type: "gaps", title: "Choose A, B, C or D", short: "A B C D", instr: "Tap the option that best fits each gap.",
    items: [
      { id: "ignore", t: "We cannot {{*ignore|neglect|forget|omit}} the problem of crime in our cities." },
      { id: "rob", t: "Two men {{*robbed|stole|shoplifted|hijacked}} a jewellery shop yesterday." },
      { id: "criminals", t: "The {{*criminals|convicts|pickpockets|burglars}} had planned everything carefully." },
      { id: "avoid", t: "The thieves {{*avoided|escaped|prevented|stopped}} getting caught for weeks." },
      { id: "chase", t: "Two officers started {{*chasing|arresting|hunting|following}} the car at high speed." },
      { id: "however", t: "{{*However|Despite|Therefore|Although}}, the robbers got away." },
      { id: "off", t: "All the roads were closed {{*off|down|up|away}} immediately." },
      { id: "taken", t: "Strict security measures were {{*taken|followed|put|made}} at the airport." },
      { id: "by", t: "Many people were shocked {{*by|with|about|from}} the police tactics." },
      { id: "blame", t: "They put the {{*blame|fault|accusation|cause}} on the police." },
      { id: "accused", t: "Journalists {{*accused|charged|blamed|convicted}} the mayor of incompetence." },
      { id: "took", t: "In the end, the chief {{*took|got|recognised|received}} responsibility for the mistakes." }
    ] },
  { type: "gaps", title: "Exam text: The museum heist", short: "Text", layout: "text", keepOrder: true, instr: "Read the whole text first. Then tap the best option for each gap.",
    items: [ { t: "Art crime is a problem that museums cannot {{*ignore|neglect|forget|omit#ignore}}. Last month, two men {{*robbed|stole|shoplifted|hijacked#rob}} a small museum in Paris in the middle of the night. The {{*criminals|convicts|pickpockets|burglars#criminals}} had studied the building for weeks, and for a while they {{*avoided|escaped|prevented|stopped#avoid}} getting caught. A night guard saw them leaving and started {{*chasing|arresting|hunting|following#chase}} them on foot. {{*However|Despite|Therefore|Although#however}}, they disappeared into the dark streets. The whole area was closed {{*off|down|up|away#off}}, and strict measures were {{*taken|followed|put|made#taken}} at train stations. Some tourists were shocked {{*by|with|about|from#by}} the long queues and put the {{*blame|fault|accusation|cause#blame}} on the museum. Newspapers {{*accused|charged|blamed|convicted#accused}} the director of not protecting the paintings. In the end, he {{*took|got|recognised|received#took}} responsibility and promised better alarms." } ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "No options now. Write ONE word in each gap.",
    items: [
      { id: "ignore", t: "Don't [[ignore]] the warning signs." },
      { id: "rob", t: "The gang [[robbed]] three banks." },
      { id: "criminals", t: "The police are looking for two [[criminals]]." },
      { id: "avoid", t: "He managed to [[avoid]] being seen." },
      { id: "chase", t: "The police [[chased]] the thieves through the streets." },
      { id: "however", t: "It was a good plan. [[However]], it failed." },
      { id: "off", t: "The area was closed [[off]] by the police." },
      { id: "taken", t: "New measures will be [[taken]] to stop crime." },
      { id: "by", t: "We were shocked [[by/at]] the news." },
      { id: "blame", t: "Don't put the [[blame]] on me." },
      { id: "accused", t: "She [[accused]] him of lying." },
      { id: "took", t: "The manager [[took]] responsibility for the problem." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "ignore", "t": "We can't neglect the facts.", "ok": false, "fix": "We can't ignore the facts."},
      {"id": "rob", "t": "They stole a petrol station.", "ok": false, "fix": "They robbed a petrol station."},
      {"id": "criminals", "t": "The criminals escaped in a red car.", "ok": true},
      {"id": "avoid", "t": "They escaped being caught.", "ok": false, "fix": "They avoided being caught. (escape + from a place)"},
      {"id": "chase", "t": "The police chased the stolen car.", "ok": true},
      {"id": "however", "t": "Despite, they escaped.", "ok": false, "fix": "However, they escaped."},
      {"id": "off", "t": "The bridge was closed off.", "ok": true},
      {"id": "taken", "t": "The school made measures against bullying.", "ok": false, "fix": "The school took measures against bullying."},
      {"id": "by", "t": "I was shocked from his words.", "ok": false, "fix": "I was shocked by his words."},
      {"id": "blame", "t": "They put the fault on the driver.", "ok": false, "fix": "They put the blame on the driver."},
      {"id": "accused", "t": "They blamed him of the crime.", "ok": false, "fix": "They accused him of the crime."},
      {"id": "took", "t": "He took responsibility for the delay.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "ignore", "ru": "Мы не можем игнорировать это.", "en": "We can't ignore it.", "key": "ignore"},
      {"id": "rob", "ru": "Они ограбили магазин.", "en": "They robbed a shop.", "key": "robbed"},
      {"id": "criminals", "ru": "Преступники сбежали.", "en": "The criminals escaped.", "key": "criminals"},
      {"id": "avoid", "ru": "Он избежал наказания.", "en": "He avoided punishment.", "key": "avoided"},
      {"id": "chase", "ru": "Полиция погналась за ними.", "en": "The police chased them.", "key": "chased"},
      {"id": "however", "ru": "Однако они сбежали.", "en": "However, they escaped.", "key": "however"},
      {"id": "off", "ru": "Улицу перекрыли.", "en": "The street was closed off.", "key": "closed off"},
      {"id": "taken", "ru": "Были приняты строгие меры.", "en": "Strict measures were taken.", "key": "taken"},
      {"id": "by", "ru": "Мы были потрясены этим.", "en": "We were shocked by it.", "key": "shocked (by|at)"},
      {"id": "blame", "ru": "Они обвинили полицию.", "en": "They put the blame on the police.", "key": "blame"},
      {"id": "accused", "ru": "Его обвинили в некомпетентности.", "en": "He was accused of incompetence.", "key": "accused"},
      {"id": "took", "ru": "Я беру ответственность на себя.", "en": "I take responsibility.", "key": "take responsibility"}
    ] }
];
