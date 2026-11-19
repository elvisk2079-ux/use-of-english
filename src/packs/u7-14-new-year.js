// TITLE: New Year
// EYEBROW: Use of English B2 · Unit 7 · Examination Practice A (Section 2) · Multiple-choice cloze
// SUB: Twelve words and phrases from the multiple-choice text “New Year”: calculated, cut a long story short, introduced, in contrast with, no shortage of, may have, queues, turn up, the idea being, regard as, break bad habits, to sum up. Five drills, with a new exam-style text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u7-newyear" };
const P = [
  { id: "calculated", phrase: "be calculated (by)", ru: "рассчитываться" },
  { id: "cut", phrase: "to cut a long story short", ru: "короче говоря" },
  { id: "introduced", phrase: "introduce (a calendar, a law)", ru: "ввести" },
  { id: "contrast", phrase: "in contrast with", ru: "в отличие от" },
  { id: "shortage", phrase: "no shortage of", ru: "в изобилии" },
  { id: "may", phrase: "may have provided", ru: "возможно, предоставил" },
  { id: "queues", phrase: "long queues", ru: "длинные очереди" },
  { id: "turnup", phrase: "turn up", ru: "прийти, появиться" },
  { id: "idea", phrase: "the idea being that", ru: "суть в том, что" },
  { id: "regard", phrase: "regard sth as", ru: "считать чем-то" },
  { id: "breakhabits", phrase: "break bad habits", ru: "избавиться от вредных привычек" },
  { id: "sumup", phrase: "to sum up", ru: "подводя итог" }
];
const DRILLS = [
  { type: "gaps", title: "Choose A, B, C or D", short: "A B C D", instr: "Tap the option that best fits each gap.",
    items: [
      { id: "calculated", t: "The date of Easter is {{*calculated|assumed|supposed|considered}} by the movements of the Moon." },
      { id: "calculated", t: "The cost was {{*calculated|guessed|supposed|predicted}} to the last penny." },
      { id: "cut", t: "To {{*cut|break|change|turn}} a long story short, we missed the plane." },
      { id: "cut", t: "Well, to cut a long {{*story|tale|talk|word}} short, I got the job!" },
      { id: "introduced", t: "The new calendar was {{*introduced|realised|recognised|known}} in 1582." },
      { id: "introduced", t: "The school has {{*introduced|presented|recognised|realised}} a new rule about phones." },
      { id: "contrast", t: "In {{*contrast|contrary|opposite|difference}} with his brother, Tom loves sport." },
      { id: "contrast", t: "In contrast {{*with|of|for|from}} last year, this winter was mild." },
      { id: "shortage", t: "There was no {{*shortage|loss|absence|scarce}} of champagne at the party." },
      { id: "shortage", t: "There's no {{*shortage|lack|loss|absence}} of good restaurants in this city." },
      { id: "may", t: "People watch the fireworks that the city council {{*may|likely|should|possibly}} have provided." },
      { id: "may", t: "She {{*may|maybe|perhaps|possibly}} have missed the bus." },
      { id: "queues", t: "We joined the long {{*queues|aisles|rows|corridors}} of people waiting to get into the club." },
      { id: "queues", t: "There's always a {{*queue|row|aisle|corridor}} outside that bakery." },
      { id: "turnup", t: "Hundreds of people turn {{*up|on|into|out}} to watch the parade." },
      { id: "turnup", t: "Only ten people turned {{*up|in|over|off}} for the meeting." },
      { id: "idea", t: "People make resolutions, the {{*idea|view|point|matter}} being that New Year is a fresh start." },
      { id: "idea", t: "The {{*idea|view|point|aspect}} is to get everyone talking." },
      { id: "regard", t: "Most people {{*regard|think|believe|realise}} the New Year as a chance to start again." },
      { id: "regard", t: "I {{*regard|think|consider of|believe}} him as my best friend." },
      { id: "breakhabits", t: "It's a chance to {{*break|cut|change|split}} bad habits." },
      { id: "breakhabits", t: "It's hard to {{*break|cut|stop|split}} the habit of a lifetime." },
      { id: "sumup", t: "To sum {{*up|on|for|in}}, New Year is a time of celebration." },
      { id: "sumup", t: "To {{*sum|add|count|total}} up, the trip was a success." }
    ] },
  { type: "gaps", title: "Exam text: Birthdays around the world", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the whole text first. Then tap the best option for each gap.",
    items: [
      { t: "In some countries, your birthday is {{*calculated|assumed|supposed|considered#calculated}} by the old moon calendar, so the date changes every year. To {{*cut|break|change|turn#cut}} a long story short, not everyone celebrates on the same day. The custom of birthday cakes was {{*introduced|realised|recognised|known#introduced}} in Germany hundreds of years ago. In {{*contrast|contrary|opposite|difference#contrast}} with Europe, in Korea a baby is already one year old at birth! Wherever you are, there is usually no {{*shortage|loss|absence|scarce#shortage}} of food. Your parents {{*may|likely|should|possibly#may}} have organised a party, and friends often turn {{*up|on|into|out#turnup}} with presents. In big cities, there are long {{*queues|aisles|rows|corridors#queues}} at popular cafés on birthdays. Many people make a wish, the {{*idea|view|point|matter#idea}} being that it will come true. Some {{*regard|think|believe|realise#regard}} their birthday as a good moment to {{*break|cut|change|split#breakhabits}} bad habits. To sum {{*up|on|for|in#sumup}}, birthdays are special everywhere." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "No options now. Write ONE word in each gap.",
    items: [
      { id: "calculated", t: "The price is [[calculated]] by the weight of the parcel." },
      { id: "cut", t: "To [[cut]] a long story short, we got lost." },
      { id: "introduced", t: "The government [[introduced]] a new tax last year." },
      { id: "contrast", t: "In [[contrast]] with the city, the village is very quiet." },
      { id: "shortage", t: "There's no [[shortage]] of volunteers." },
      { id: "may", t: "He [[may/might/could]] have forgotten about the meeting." },
      { id: "queues", t: "I hate waiting in [[queues/lines]]." },
      { id: "turnup", t: "Thousands of fans turned [[up]] to see the band." },
      { id: "idea", t: "The [[idea]] is to save money." },
      { id: "regard", t: "Many people [[regard]] her as a hero." },
      { id: "breakhabits", t: "It's time to [[break]] your bad habits." },
      { id: "sumup", t: "To sum [[up]], I'd recommend this hotel." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is each sentence correct?",
    items: [
      { id: "cut", t: "To break a long story short, we lost.", ok: false, fix: "To cut a long story short, we lost." },
      { id: "contrast", t: "In contrary with most people, I love winter.", ok: false, fix: "In contrast with most people… / Contrary to most people…" },
      { id: "shortage", t: "There's no shortage of food.", ok: true },
      { id: "may", t: "She may have left already.", ok: true },
      { id: "queues", t: "There were long aisles of people outside the shop.", ok: false, fix: "There were long queues of people…" },
      { id: "turnup", t: "Lots of people turned up at the party.", ok: true },
      { id: "regard", t: "Many regard the New Year as a fresh start.", ok: true },
      { id: "regard", t: "Many think the New Year as a fresh start.", ok: false, fix: "Many regard / see the New Year as a fresh start." },
      { id: "breakhabits", t: "I want to break my bad habits.", ok: true },
      { id: "introduced", t: "The calendar was recognised in 1582.", ok: false, fix: "The calendar was introduced in 1582." },
      { id: "sumup", t: "To sum up, it was a great evening.", ok: true },
      { id: "calculated", t: "The date is calculated by the Moon.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key phrase.",
    items: [
      { id: "cut", ru: "Короче говоря, мы опоздали.", en: "To cut a long story short, we were late.", key: "cut a long story short" },
      { id: "contrast", ru: "В отличие от брата, она тихая.", en: "In contrast with her brother, she's quiet.", key: "in contrast (with|to)|unlike" },
      { id: "shortage", ru: "Еды было в изобилии.", en: "There was no shortage of food.", key: "no shortage of" },
      { id: "turnup", ru: "Пришло много людей.", en: "A lot of people turned up.", key: "turned up|came" },
      { id: "regard", ru: "Я считаю его другом.", en: "I regard him as a friend.", key: "regard him as|consider him" },
      { id: "breakhabits", ru: "Я хочу избавиться от вредных привычек.", en: "I want to break my bad habits.", key: "break .*habits" },
      { id: "sumup", ru: "Подводя итог, всё прошло хорошо.", en: "To sum up, everything went well.", key: "to sum up" },
      { id: "may", ru: "Возможно, он уже ушёл.", en: "He may have left already.", key: "(may|might) have left" },
      { id: "introduced", ru: "Ввели новое правило.", en: "A new rule was introduced.", key: "introduced" },
      { id: "queues", ru: "Ненавижу очереди.", en: "I hate queues.", key: "queues|lines" }
    ] }
];
