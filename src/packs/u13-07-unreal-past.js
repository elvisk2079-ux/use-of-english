// TITLE: I Wish, I'd Rather
// EYEBROW: Use of English B2 · Unit 13 · Grammar Revision: Unreal Past
// SUB: Twelve patterns: as if + past / past perfect, wish to (= want), I wish + past (now), I wish + past perfect (past regret), I wish you would (annoyance), If only, I'd rather + bare infinitive, I'd rather you + past, prefer A to B, prefer to … rather than, had better, it's (high) time + past. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u13-unreal" };
const P = [
  {"id": "asif", "phrase": "as if / as though + past (unreal now) / past perfect (unreal past)", "ru": "как будто"},
  {"id": "wishto", "phrase": "I wish to … (= I want to, formal)", "ru": "я хочу (официально)"},
  {"id": "wishpast", "phrase": "I wish + past simple / could (present wish)", "ru": "жаль, что не… (сейчас)"},
  {"id": "wishpp", "phrase": "I wish + past perfect (past regret)", "ru": "жаль, что (тогда)…"},
  {"id": "wishwould", "phrase": "I wish you would / wouldn't … (annoyance)", "ru": "хоть бы ты (не)… (раздражение)"},
  {"id": "ifonly", "phrase": "If only … (stronger wish)", "ru": "если бы только"},
  {"id": "rather", "phrase": "I'd rather (not) + bare infinitive / have done", "ru": "я бы предпочёл (не)"},
  {"id": "ratheryou", "phrase": "I'd rather you + past (another person)", "ru": "я бы предпочёл, чтобы ты…"},
  {"id": "prefer", "phrase": "prefer A to B / prefer to do rather than do", "ru": "предпочитать"},
  {"id": "better", "phrase": "had better + bare infinitive", "ru": "лучше бы (совет)"},
  {"id": "time", "phrase": "It's (high / about) time + past", "ru": "пора бы уже"},
  {"id": "betterif", "phrase": "It would have been better if + past perfect", "ru": "было бы лучше, если бы"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "asif", t: "He talks as if he {{*were|is|had}} a lawyer, but he isn't." },
      { id: "wishto", t: "I {{*wish to|wish I|wish that}} speak to the manager." },
      { id: "wishpast", t: "I wish I {{*had|have|would have}} more free time." },
      { id: "wishpp", t: "I wish I {{*had trusted|trusted|would trust}} my instincts last summer." },
      { id: "wishwould", t: "I wish you {{*wouldn't|didn't to|won't}} leave your rubbish here." },
      { id: "ifonly", t: "If only I {{*could|can|will}} get away more often!" },
      { id: "rather", t: "I'd rather {{*not go|not to go|don't go}} out tonight." },
      { id: "ratheryou", t: "I'd rather you {{*didn't|don't|wouldn't to}} smoke in here." },
      { id: "prefer", t: "He prefers swimming {{*to|than|from}} diving." },
      { id: "better", t: "You'd better {{*see|to see|seeing}} a doctor." },
      { id: "time", t: "It's about time they {{*realised|realise|will realise}} the truth." },
      { id: "betterif", t: "It would have been better if you {{*had seen|saw|have seen}} a doctor." }
    ] },
  { type: "mcq", title: "Which sentence is correct?", short: "Correct one", instr: "Tap the correct sentence.",
    items: [
      { id: "asif", q: "Which is correct?", o: ["She spoke as if she had known me for years.", "She spoke as if she knows me for years.", "She spoke as if she has known me for years.", "She spoke as if she would know me for years."] },
      { id: "wishto", q: "Which is correct?", o: ["I wish to make a complaint.", "I wish making a complaint.", "I wish I make a complaint.", "I wish to making a complaint."] },
      { id: "wishpast", q: "Which is correct?", o: ["I wish I could fly.", "I wish I can fly.", "I wish I will fly.", "I wish I flew yesterday."] },
      { id: "wishpp", q: "Which is correct?", o: ["I wish I had studied harder last year.", "I wish I studied harder last year.", "I wish I would study harder last year.", "I wish I have studied harder last year."] },
      { id: "wishwould", q: "Which is correct?", o: ["I wish the neighbours would turn the music down.", "I wish I would turn the music down.", "I wish the neighbours will turn the music down.", "I wish the neighbours turned down the music yesterday."] },
      { id: "ifonly", q: "Which is correct?", o: ["If only I had known!", "If only I knew yesterday!", "If only I have known!", "If only I would know yesterday!"] },
      { id: "rather", q: "Which is correct?", o: ["I'd rather not have gone at all.", "I'd rather not to have gone at all.", "I'd rather not had gone at all.", "I'd rather didn't go at all yesterday."] },
      { id: "ratheryou", q: "Which is correct?", o: ["I'd rather we stayed at home tonight.", "I'd rather we stay at home tonight.", "I'd rather us to stay at home tonight.", "I'd rather we will stay at home tonight."] },
      { id: "prefer", q: "Which is correct?", o: ["I prefer to stay in rather than go out.", "I prefer to stay in rather than going out.", "I prefer stay in than go out.", "I prefer to stay in than to go out."] },
      { id: "better", q: "Which is correct?", o: ["You'd better not be late.", "You'd better not to be late.", "You'd not better be late.", "You'd better don't be late."] },
      { id: "time", q: "Which is correct?", o: ["It's high time you got a job.", "It's high time you get a job.", "It's high time for you get a job.", "It's high time you will get a job."] },
      { id: "betterif", q: "Which is correct?", o: ["You should have called me.", "You had better have called me.", "You'd better called me yesterday.", "You should had called me."] }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "asif", t: "It looks [[as]] if it's going to rain." },
      { id: "wishto", t: "I [[wish]] to make something clear." },
      { id: "wishpast", t: "I wish I [[knew]] the answer. (know)" },
      { id: "wishpp", t: "I wish I [[had]] listened to you." },
      { id: "wishwould", t: "I wish it [[would]] stop raining!" },
      { id: "ifonly", t: "If [[only]] we had more time!" },
      { id: "rather", t: "I'd rather [[stay]] at home tonight. (stay)" },
      { id: "ratheryou", t: "I'd rather you [[told]] me the truth. (tell)" },
      { id: "prefer", t: "Most people would rather [[spend]] holidays in a resort. (spend)" },
      { id: "better", t: "We'd [[better]] leave now." },
      { id: "time", t: "It's time we [[bought]] a new car. (buy)" },
      { id: "betterif", t: "It would have been better if we [[had]] left earlier." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "asif", "t": "He acts as if he were the boss.", "ok": true},
      {"id": "wishto", "t": "I wish to apply for the job.", "ok": true},
      {"id": "wishpast", "t": "I wish I am taller.", "ok": false, "fix": "I wish I were / was taller."},
      {"id": "wishpp", "t": "I wish I didn't eat so much yesterday.", "ok": false, "fix": "I wish I hadn't eaten so much yesterday."},
      {"id": "wishwould", "t": "I wish I would stop eating sweets.", "ok": false, "fix": "I wish I could stop eating sweets. (wish + would – different subject)"},
      {"id": "ifonly", "t": "If only I were rich!", "ok": true},
      {"id": "rather", "t": "I'd rather to walk.", "ok": false, "fix": "I'd rather walk."},
      {"id": "ratheryou", "t": "I'd rather you came tomorrow.", "ok": true},
      {"id": "prefer", "t": "I prefer tea than coffee.", "ok": false, "fix": "I prefer tea to coffee."},
      {"id": "better", "t": "You had better to hurry.", "ok": false, "fix": "You had better hurry."},
      {"id": "time", "t": "It's time for us to go.", "ok": true},
      {"id": "betterif", "t": "It would have been better if you told me yesterday.", "ok": false, "fix": "…if you had told me yesterday."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "asif", "ru": "Он ведёт себя так, будто он здесь главный.", "en": "He acts as if he were the boss.", "key": "as if|as though"},
      {"id": "wishto", "ru": "Я хотел бы поговорить с директором.", "en": "I wish to speak to the director.", "key": "wish to"},
      {"id": "wishpast", "ru": "Жаль, что я не умею плавать.", "en": "I wish I could swim.", "key": "wish i could"},
      {"id": "wishpp", "ru": "Жаль, что я не пошёл.", "en": "I wish I had gone.", "key": "wish i had"},
      {"id": "wishwould", "ru": "Хоть бы ты перестал жаловаться.", "en": "I wish you would stop complaining.", "key": "wish you would"},
      {"id": "ifonly", "ru": "Если бы я только знал!", "en": "If only I had known!", "key": "if only"},
      {"id": "rather", "ru": "Я бы лучше остался дома.", "en": "I'd rather stay at home.", "key": "rather stay"},
      {"id": "ratheryou", "ru": "Я бы предпочёл, чтобы ты пришёл позже.", "en": "I'd rather you came later.", "key": "rather you came"},
      {"id": "prefer", "ru": "Я предпочитаю чай кофе.", "en": "I prefer tea to coffee.", "key": "prefer tea to"},
      {"id": "better", "ru": "Тебе лучше пойти домой.", "en": "You'd better go home.", "key": "better go"},
      {"id": "time", "ru": "Пора нам уходить.", "en": "It's time we left.", "key": "time we left"},
      {"id": "betterif", "ru": "Было бы лучше, если бы ты позвонил.", "en": "It would have been better if you had called.", "key": "had called"}
    ] }
];
