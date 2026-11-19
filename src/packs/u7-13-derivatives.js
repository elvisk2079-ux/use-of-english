// TITLE: Darken, Darkness, Depth
// EYEBROW: Use of English B2 · Unit 7 · Derivatives: -en, -ness, -th, -ance, -ence, -ency, -cy
// SUB: Verbs and nouns made from adjectives: darken / darkness, widen / width, strengthen / strength, distance, intelligence, efficiency, privacy, shortness / shortage, secret / secrecy. Ten patterns, five drills, ending with an exam-style text.
// BOARD: Your word patterns
const META = { ls: "uoe-b2-u7-deriv" };
const P = [
  { id: "en", phrase: "adj → -en / -ness: dark → darken → darkness", ru: "fresh, hard, loose, quick, sharp, thick, weak" },
  { id: "th", phrase: "broad → broaden → breadth, deep → deepen → depth, wide → widen → width", ru: "существительные на -th" },
  { id: "noun", phrase: "high → height → heighten, long → length → lengthen, strong → strength → strengthen", ru: "глагол от существительного" },
  { id: "fright", phrase: "fright → frighten, threat → threaten", ru: "пугать, угрожать" },
  { id: "short", phrase: "short → shortness / shortage", ru: "краткость / нехватка, дефицит" },
  { id: "ance", phrase: "-ant → -ance: importance, ignorance, tolerance", ru: "arrogant, relevant, reluctant, significant" },
  { id: "ence", phrase: "-ent → -ence: distance, patience, violence, evidence", ru: "absent, confident, convenient, silent, innocent" },
  { id: "ency", phrase: "-ent → -ency / -ancy: fluency, efficiency, urgency, vacancy", ru: "consistent, frequent, pregnant, proficient" },
  { id: "cy", phrase: "-te → -cy: privacy, accuracy, literacy, adequacy", ru: "immediate, intimate, obstinate" },
  { id: "secret", phrase: "secret → a secret / secrecy", ru: "тайна / секретность" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Right form", instr: "Tap the correct form of the word.",
    items: [
      { id: "en", t: "I find the {{*darkness|darken|dark}} in this forest unbearable." },
      { id: "en", t: "She decided to {{*darken|darkness|dark}} her hair." },
      { id: "en", t: "Amanda has a {{*weakness|weaken|weakly}} for sweets." },
      { id: "th", t: "The {{*depth|deepness|deepen}} of the lake has never been measured." },
      { id: "th", t: "They're going to {{*widen|width|wideness}} the road." },
      { id: "th", t: "Travelling helps to {{*broaden|breadth|broadness}} your mind." },
      { id: "noun", t: "Exercise will {{*strengthen|strength|strong}} your back muscles." },
      { id: "noun", t: "Multiply the {{*length|longness|lengthen}} by the width." },
      { id: "noun", t: "What's the {{*height|highness|heighten}} of this tower?" },
      { id: "fright", t: "The loud noise {{*frightened|fright|frightful}} the baby." },
      { id: "fright", t: "The boss {{*threatened|threat|threatening}} to fire him." },
      { id: "short", t: "There was a {{*shortage|shortness|shorten}} of water that summer." },
      { id: "short", t: "The doctor asked about my {{*shortness|shortage|shorten}} of breath." },
      { id: "ance", t: "Don't underestimate the {{*importance|importancy|importence}} of sleep." },
      { id: "ance", t: "His {{*ignorance|ignorence|ignorancy}} of the rules caused problems." },
      { id: "ence", t: "The suspect was released because of lack of {{*evidence|evidency|evidance}}." },
      { id: "ence", t: "I apologised for the {{*inconvenience|inconvenient|inconveniency}} I had caused." },
      { id: "ence", t: "The government tried to reduce {{*violence|violency|violance}}." },
      { id: "ency", t: "{{*Fluency|Fluence|Fluentness}} in two languages is essential for this job." },
      { id: "ency", t: "The new machines have increased {{*efficiency|efficience|efficientness}}." },
      { id: "cy", t: "I hate the lack of {{*privacy|privateness|privance}} in a shared flat." },
      { id: "cy", t: "In some countries {{*illiteracy|illiterateness|illiterance}} is still very high." },
      { id: "secret", t: "The project was planned in great {{*secrecy|secret|secretness}}." },
      { id: "secret", t: "Can you keep a {{*secret|secrecy|secretly}}?" }
    ],
    note: "deep → depth, wide → width, broad → breadth, long → length, strong → strength, high → height. short → shortness (краткость) / shortage (нехватка)." },
  { type: "mcq", title: "Odd one out", short: "Odd one out", instr: "One word in each group does not exist. Tap it.",
    items: [
      { id: "en", q: "darken · weaken · ?", o: ["bigen", "sharpen", "freshen"] },
      { id: "th", q: "depth · width · ?", o: ["highth", "breadth", "length"] },
      { id: "noun", q: "strengthen · lengthen · ?", o: ["shorthen", "heighten", "frighten"] },
      { id: "ance", q: "importance · tolerance · ?", o: ["patiance", "relevance", "ignorance"] },
      { id: "ence", q: "patience · silence · ?", o: ["importence", "confidence", "absence"] },
      { id: "ency", q: "fluency · urgency · ?", o: ["patiency", "frequency", "efficiency"] },
      { id: "cy", q: "privacy · accuracy · ?", o: ["fortunacy", "literacy", "adequacy"] },
      { id: "short", q: "shortness · shortage · ?", o: ["shortity", "shorten", "shortly"] },
      { id: "fright", q: "frighten · threaten · ?", o: ["dangeren", "lighten", "brighten"] },
      { id: "secret", q: "secret · secrecy · ?", o: ["secretance", "secretly", "secretive"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals.",
    items: [
      { id: "en", t: "Despite being a keen camper, I find the [[darkness]] ^DARK^ in this forest [[unbearable#ence]] ^BEARABLE^." },
      { id: "th", t: "To [[broaden]] ^BROAD^ your shoulders, do push-ups." },
      { id: "ence", t: "The suspect was released because of lack of [[evidence]] ^EVIDENT^." },
      { id: "ence", t: "I apologised for the [[inconvenience]] ^CONVENIENT^ I had caused." },
      { id: "ency", t: "[[Fluency]] ^FLUENT^ in two languages is essential for an interpreter." },
      { id: "short", t: "The council restricted water use due to a [[shortage]] ^SHORT^ of water." },
      { id: "cy", t: "There are complaints about the [[inadequacy]] ^ADEQUATE^ of facilities." },
      { id: "ence", t: "The government attempted to reduce [[violence]] ^VIOLENT^." },
      { id: "th", t: "The [[depth]] ^DEEP^ of the lake has never been measured." },
      { id: "noun", t: "Multiply its [[length]] ^LONG^ by its [[width#th]] ^WIDE^." },
      { id: "noun", t: "Exercise to [[strengthen]] ^STRONG^ your back muscles." },
      { id: "en", t: "She has a [[weakness]] ^WEAK^ for sweets." },
      { id: "ence", t: "Delays caused growing [[impatience]] ^PATIENT^ among the passengers." },
      { id: "cy", t: "The percentage of [[illiteracy]] ^LITERATE^ is still high in some countries." },
      { id: "ance", t: "The [[importance]] ^IMPORTANT^ of good sleep is often ignored." },
      { id: "ency", t: "Your work lacks [[consistency]] ^CONSISTENT^." },
      { id: "fright", t: "Don't [[frighten]] ^FRIGHT^ the cat!" },
      { id: "secret", t: "The wedding was arranged in total [[secrecy]] ^SECRET^." },
      { id: "cy", t: "Please respect my [[privacy]] ^PRIVATE^." },
      { id: "ance", t: "Her [[reluctance]] ^RELUCTANT^ to help surprised me." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      { id: "th", t: "What is the deepness of the river?", ok: false, fix: "What is the depth of the river?" },
      { id: "noun", t: "He has great strength.", ok: true },
      { id: "ence", t: "Patience is a virtue.", ok: true },
      { id: "ency", t: "His fluence in English is amazing.", ok: false, fix: "His fluency in English is amazing." },
      { id: "cy", t: "Celebrities have no privateness.", ok: false, fix: "Celebrities have no privacy." },
      { id: "short", t: "There is a shortness of nurses.", ok: false, fix: "There is a shortage of nurses." },
      { id: "en", t: "Let's freshen up before dinner.", ok: true },
      { id: "ance", t: "I don't understand the importancy of this.", ok: false, fix: "…the importance of this." },
      { id: "fright", t: "Big dogs frighten me.", ok: true },
      { id: "secret", t: "They kept the plan in secrecy.", ok: true }
    ] },
  { type: "gaps", title: "Exam text: Our village", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the text and write the correct form of the word in capitals.",
    items: [
      { t: "I love the [[quietness#en]] ^QUIET^ of our village, especially at night, when the [[darkness#en]] ^DARK^ is total and the stars are bright. The only problem is the [[distance#ence]] ^DISTANT^ to the nearest town. Last year the council promised to [[widen#th]] ^WIDE^ the road, but nothing has happened. There is also a [[shortage#short]] ^SHORT^ of shops, and the [[inadequacy#cy]] ^ADEQUATE^ of public transport is a real problem. Still, people here have great [[patience#ence]] ^PATIENT^ and a lot of [[strength#noun]] ^STRONG^. And, unlike in the city, you have complete [[privacy#cy]] ^PRIVATE^. The [[importance#ance]] ^IMPORTANT^ of that cannot be overestimated!" }
    ] }
];
