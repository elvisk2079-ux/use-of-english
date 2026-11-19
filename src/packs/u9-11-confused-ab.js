// TITLE: Say, Tell, Speak or Talk?
// EYEBROW: Use of English B2 · Unit 9 · Words Easily Confused A–B
// SUB: Eleven words: say, tell, speak, talk, discuss, debate; ask, demand, wonder, question, apply. Five drills.
// BOARD: Your words
const META = { ls: "uoe-b2-u9-confab" };
const P = [
  { id: "say", phrase: "say (sth to sb)", ru: "сказать (что-то)", en: "use words; you say something" },
  { id: "tell", phrase: "tell sb (sth / to do)", ru: "сказать кому-то, велеть, рассказать", en: "give information to a person; order" },
  { id: "speak", phrase: "speak (a language / to sb)", ru: "говорить (на языке), выступать", en: "use your voice; know a language" },
  { id: "talk", phrase: "talk (to sb about sth)", ru: "разговаривать", en: "have a conversation" },
  { id: "discuss", phrase: "discuss sth (no about!)", ru: "обсуждать", en: "talk about a subject in detail" },
  { id: "debate", phrase: "debate", ru: "дебатировать, обсуждать (формально)", en: "discuss formally, with different opinions" },
  { id: "ask", phrase: "ask (sb for sth / if)", ru: "спрашивать, просить", en: "put a question; request" },
  { id: "demand", phrase: "demand", ru: "требовать", en: "ask for something firmly" },
  { id: "wonder", phrase: "wonder (if / whether)", ru: "интересоваться, задаваться вопросом", en: "think about something you'd like to know" },
  { id: "question", phrase: "question", ru: "допрашивать; ставить под сомнение", en: "ask many questions; doubt" },
  { id: "apply", phrase: "apply (for)", ru: "подавать заявку", en: "formally ask for a job, visa, place" }
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word." },
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "say", t: "What did he {{*say|tell|speak}} to you?" },
      { id: "tell", t: "Can you {{*tell|say|speak}} me the time, please?" },
      { id: "speak", t: "How many languages do you {{*speak|talk|say}}?" },
      { id: "talk", t: "We {{*talked|said|told}} for hours on the phone." },
      { id: "discuss", t: "Let's {{*discuss|talk|speak}} the plan tomorrow." },
      { id: "debate", t: "Parliament will {{*debate|tell|say}} the new law next week." },
      { id: "ask", t: "Can I {{*ask|demand|question}} you something?" },
      { id: "demand", t: "The angry customer {{*demanded|wondered|applied}} to see the manager." },
      { id: "wonder", t: "I {{*wonder|ask|question}} if it will snow tonight." },
      { id: "question", t: "The police {{*questioned|asked|wondered}} the witness for two hours." },
      { id: "apply", t: "You need to {{*apply|ask|demand}} for a passport." }
    ] },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Write the correct form of one of the words: say, tell, speak, talk, discuss, debate, ask, demand, wonder, question, apply.",
    items: [
      { id: "say", t: "“Good morning,” she [[said]]." },
      { id: "tell", t: "Don't [[tell]] me what to do!" },
      { id: "speak", t: "Please [[speak]] more slowly." },
      { id: "talk", t: "Stop [[talking]] and listen!" },
      { id: "discuss", t: "We [[discussed]] the problem at the meeting." },
      { id: "debate", t: "The students [[debated]] the role of social media." },
      { id: "ask", t: "She [[asked]] the waiter for the bill." },
      { id: "demand", t: "The workers [[demanded]] higher pay." },
      { id: "wonder", t: "I [[wonder/wondered]] whether he got my message." },
      { id: "question", t: "Few people [[question]] the doctor's advice." },
      { id: "apply", t: "She [[applied]] for a scholarship." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the word used correctly?",
    items: [
      { id: "say", t: "He said me the answer.", ok: false, fix: "He told me the answer. / He said the answer to me." },
      { id: "tell", t: "Tell me a story.", ok: true },
      { id: "speak", t: "She talks three languages.", ok: false, fix: "She speaks three languages." },
      { id: "talk", t: "We need to talk.", ok: true },
      { id: "discuss", t: "Let's discuss about it.", ok: false, fix: "Let's discuss it. / Let's talk about it." },
      { id: "debate", t: "The council debated the plan for hours.", ok: true },
      { id: "ask", t: "I asked him for help.", ok: true },
      { id: "demand", t: "I wonder a refund!", ok: false, fix: "I demand a refund!" },
      { id: "wonder", t: "I wonder what she's doing now.", ok: true },
      { id: "question", t: "The suspect was questioned by the police.", ok: true },
      { id: "apply", t: "I asked for the job by filling in a form.", ok: false, fix: "I applied for the job." }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key word.",
    items: [
      { id: "say", ru: "Что ты сказал?", en: "What did you say?", key: "say" },
      { id: "tell", ru: "Скажи мне правду.", en: "Tell me the truth.", key: "tell" },
      { id: "speak", ru: "Ты говоришь по-немецки?", en: "Do you speak German?", key: "speak" },
      { id: "talk", ru: "Нам надо поговорить.", en: "We need to talk.", key: "talk" },
      { id: "discuss", ru: "Давай обсудим это.", en: "Let's discuss it.", key: "discuss" },
      { id: "debate", ru: "Учёные спорят об этом годами.", en: "Scientists have debated it for years.", key: "debated?" },
      { id: "ask", ru: "Спроси у мамы.", en: "Ask Mum.", key: "ask" },
      { id: "demand", ru: "Я требую объяснений!", en: "I demand an explanation!", key: "demand" },
      { id: "wonder", ru: "Интересно, придёт ли он.", en: "I wonder if he'll come.", key: "wonder" },
      { id: "question", ru: "Полиция допросила водителя.", en: "The police questioned the driver.", key: "questioned" },
      { id: "apply", ru: "Я подал заявку на визу.", en: "I applied for a visa.", key: "applied for" }
    ] }
];
