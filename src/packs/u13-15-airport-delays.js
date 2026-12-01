// TITLE: Airport Delays
// EYEBROW: Use of English B2 · Unit 13 · Examination Practice A (Section 2) · Multiple-choice cloze
// SUB: The twelve answers from the multiple-choice text “Airport Delays”: appeal to, allow yourself time, bring to sb's attention, convince, let down, continue, gain, as if, would rather be, customers, affect, a common sight. Five drills, with a new exam-style text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u13-airport" };
const P = [
  {"id": "appeal", "phrase": "appeal to sb", "ru": "нравиться кому-то"},
  {"id": "allow", "phrase": "allow (yourself) time", "ru": "заложить время"},
  {"id": "attention", "phrase": "bring sth to sb's attention", "ru": "сообщить, обратить внимание"},
  {"id": "convince", "phrase": "convince sb that", "ru": "убедить, что"},
  {"id": "down", "phrase": "feel let down", "ru": "чувствовать себя обманутым, разочарованным"},
  {"id": "continue", "phrase": "continue to wait", "ru": "продолжать ждать"},
  {"id": "gain", "phrase": "gain nothing by …", "ru": "ничего не добиться"},
  {"id": "asif", "phrase": "feel as if", "ru": "чувствовать, будто"},
  {"id": "be", "phrase": "would rather be doing", "ru": "предпочёл бы"},
  {"id": "customers", "phrase": "regular customers", "ru": "постоянные клиенты"},
  {"id": "affect", "phrase": "affect sb", "ru": "влиять на"},
  {"id": "common", "phrase": "a common sight", "ru": "обычное зрелище"}
];
const DRILLS = [
  { type: "gaps", title: "Choose A, B, C or D", short: "A B C D", instr: "Tap the option that best fits each gap.",
    items: [
      { id: "appeal", t: "Camping doesn't {{*appeal|attract|impress|affect}} to everyone." },
      { id: "allow", t: "Always {{*allow|let|keep|make}} yourself plenty of time to get to the station." },
      { id: "attention", t: "It was brought to our {{*attention|care|warning|interest}} that the hall was closed." },
      { id: "convince", t: "The staff tried to {{*convince|insist|attract|urge}} us that it wouldn't be long." },
      { id: "down", t: "After hours of waiting, you feel let {{*down|off|away|out}}." },
      { id: "continue", t: "Passengers {{*continue|persist|insist|remain}} to wait patiently." },
      { id: "gain", t: "You won't {{*gain|win|result|earn}} anything by shouting." },
      { id: "asif", t: "You feel {{*as if|if only|though|if}} you'll never get home." },
      { id: "be", t: "You would rather {{*be|to be|had been|to had been}} heading home." },
      { id: "customers", t: "Regular {{*customers|guests|clients|visitors}} of the airline know what to expect." },
      { id: "affect", t: "Delays shouldn't {{*affect|effect|influence on|appeal}} us that much." },
      { id: "common", t: "Tired travellers are a {{*common|general|wide|strong}} sight at airports." }
    ] },
  { type: "gaps", title: "Exam text: Train strikes", short: "Text", layout: "text", keepOrder: true, instr: "Read the whole text first. Then tap the best option for each gap.",
    items: [ { t: "Travelling by train used to {{*appeal|attract|impress|affect#appeal}} to many commuters, but frequent strikes have changed that. You {{*allow|let|keep|make#allow}} yourself an hour to get to work, and then it is brought to your {{*attention|care|warning|interest#attention}} that there are no trains. Station staff try to {{*convince|insist|attract|urge#convince}} you that the problem will be solved soon. Yet you feel let {{*down|off|away|out#down}} as you {{*continue|persist|insist|remain#continue}} to stand on the cold platform. You won't {{*gain|win|result|earn#gain}} anything by getting angry. You feel {{*as if|if only|though|if#asif}} you'll never get to the office. Of course, you'd rather {{*be|to be|had been|to had been#be}} at your desk. Regular {{*customers|guests|clients|visitors#customers}} say we should just accept it and not let it {{*affect|effect|influence on|appeal#affect}} us too much. Still, angry faces at the station have become a {{*common|general|wide|strong#common}} sight." } ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "No options now. Write ONE word in each gap.",
    items: [
      { id: "appeal", t: "Does the idea [[appeal]] to you?" },
      { id: "allow", t: "[[Allow]] two hours for the journey." },
      { id: "attention", t: "Thank you for bringing this to my [[attention]]." },
      { id: "convince", t: "He [[convinced]] me that he was right." },
      { id: "down", t: "I felt let [[down]] by my friend." },
      { id: "continue", t: "Please [[continue]] to hold." },
      { id: "gain", t: "What do you [[gain]] by lying?" },
      { id: "asif", t: "I feel as [[if/though]] I've known you for years." },
      { id: "be", t: "I'd rather [[be]] at the beach right now." },
      { id: "customers", t: "The shop gives discounts to regular [[customers]]." },
      { id: "affect", t: "The news [[affected]] her deeply." },
      { id: "common", t: "Snow is a [[common]] sight here in winter." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "appeal", "t": "Opera doesn't attract to me.", "ok": false, "fix": "Opera doesn't appeal to me."},
      {"id": "allow", "t": "Let yourself plenty of time.", "ok": false, "fix": "Allow yourself plenty of time."},
      {"id": "attention", "t": "It was brought to my attention yesterday.", "ok": true},
      {"id": "convince", "t": "She insisted me that she was right.", "ok": false, "fix": "She convinced me that she was right."},
      {"id": "down", "t": "Don't let me down.", "ok": true},
      {"id": "continue", "t": "They continued to work.", "ok": true},
      {"id": "gain", "t": "You won't win anything by complaining.", "ok": false, "fix": "You won't gain anything by complaining."},
      {"id": "asif", "t": "It looks as if it will rain.", "ok": true},
      {"id": "be", "t": "I'd rather to be at home.", "ok": false, "fix": "I'd rather be at home."},
      {"id": "customers", "t": "The café has many regular customers.", "ok": true},
      {"id": "affect", "t": "The delay effected everyone.", "ok": false, "fix": "The delay affected everyone."},
      {"id": "common", "t": "Long queues are a general sight here.", "ok": false, "fix": "Long queues are a common sight here."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "appeal", "ru": "Мне это не нравится.", "en": "It doesn't appeal to me.", "key": "appeal to"},
      {"id": "allow", "ru": "Заложи достаточно времени.", "en": "Allow yourself enough time.", "key": "allow"},
      {"id": "attention", "ru": "Мне сообщили об этом.", "en": "It was brought to my attention.", "key": "attention"},
      {"id": "convince", "ru": "Он убедил меня, что это безопасно.", "en": "He convinced me that it was safe.", "key": "convinced"},
      {"id": "down", "ru": "Я чувствую себя разочарованным.", "en": "I feel let down.", "key": "let down"},
      {"id": "continue", "ru": "Мы продолжали ждать.", "en": "We continued to wait.", "key": "continued"},
      {"id": "gain", "ru": "Ты ничего не добьёшься.", "en": "You won't gain anything.", "key": "gain"},
      {"id": "asif", "ru": "У меня ощущение, будто я сплю.", "en": "I feel as if I'm dreaming.", "key": "as if|as though"},
      {"id": "be", "ru": "Я бы лучше был дома.", "en": "I'd rather be at home.", "key": "rather be"},
      {"id": "customers", "ru": "Он наш постоянный клиент.", "en": "He's a regular customer.", "key": "customer"},
      {"id": "affect", "ru": "Это не повлияет на нас.", "en": "It won't affect us.", "key": "affect"},
      {"id": "common", "ru": "Это обычное зрелище.", "en": "It's a common sight.", "key": "common sight"}
    ] }
];
