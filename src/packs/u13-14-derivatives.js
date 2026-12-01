// TITLE: Employer or Employee?
// EYEBROW: Use of English B2 · Unit 13 · Derivatives: nouns from verbs
// SUB: Nouns from verbs: -ment (development, argument), -ure (departure, failure, pleasure), irregular -ure (mixture, procedure, signature), creature, people in -er (trainer, owner) and -or (actor, inventor), things in -er / -or (recorder, calculator), and people in -ee (employee, trainee). Five drills, ending with an exam-style text.
// BOARD: Your word patterns
const META = { ls: "uoe-b2-u13-deriv" };
const P = [
  {"id": "ment", "phrase": "verb + -ment: development, achievement, agreement, argument, requirement", "ru": "процесс или результат"},
  {"id": "ure", "phrase": "verb + -ure: departure, failure, exposure, pleasure, pressure", "ru": "сущ. на -ure"},
  {"id": "ureirr", "phrase": "mix → mixture, proceed → procedure, sign → signature, create → creature", "ru": "особые формы"},
  {"id": "er", "phrase": "person in -er: trainer, employer, owner, singer, worker, producer", "ru": "человек на -er"},
  {"id": "or", "phrase": "person in -or: actor, director, inventor, collector, inspector, governor", "ru": "человек на -or"},
  {"id": "thing", "phrase": "thing in -er / -or: recorder, calculator, computer, printer, refrigerator", "ru": "предмет на -er / -or"},
  {"id": "ee", "phrase": "person in -ee (who receives the action): employee, trainee, interviewee, examinee", "ru": "тот, на кого направлено действие"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct form of the word.",
    items: [
      { id: "ment", t: "The {{*development|developing|developer}} of the city took years. ^DEVELOP^" },
      { id: "ure", t: "{{*Failure|Failment|Failing}} to follow the rules can be dangerous. ^FAIL^" },
      { id: "ureirr", t: "The panda is a rare {{*creature|creation|creator}}. ^CREATE^" },
      { id: "er", t: "We asked the gym {{*instructor|instructer|instruction}} for advice. ^INSTRUCT^" },
      { id: "or", t: "Many {{*actors|acters|actings}} were at the party. ^ACT^" },
      { id: "thing", t: "I can't do this sum without a {{*calculator|calculater|calculation}}. ^CALCULATE^" },
      { id: "ee", t: "The company has 200 {{*employees|employers|employments}}. ^EMPLOY^" }
    ] },
  { type: "mcq", title: "Which form?", short: "Which one", instr: "Tap the word that matches the description.",
    items: [
      { id: "ment", q: "Which is spelt correctly?", o: ["argument", "arguement", "arguemant", "argumant"] },
      { id: "ure", q: "Which is the NOUN from DEPART?", o: ["departure", "departament", "departion", "departing"] },
      { id: "ureirr", q: "Which is the NOUN from SIGN?", o: ["signature", "signment", "signation", "signure"] },
      { id: "er", q: "Which is a PERSON?", o: ["advertiser", "advertisement", "advertising", "advertise"] },
      { id: "or", q: "Which is spelt correctly?", o: ["inventor", "inventer", "inventar", "inventour"] },
      { id: "thing", q: "Which is a THING?", o: ["printer", "print", "printing", "printed"] },
      { id: "ee", q: "Who is interviewed?", o: ["the interviewee", "the interviewer", "the interview", "the interviewing"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals.",
    items: [
      { id: "ment", t: "We had a [[disagreement]] ^AGREE^ about money." },
      { id: "ment", t: "What are the [[requirements]] ^REQUIRE^ for this job?" },
      { id: "ure", t: "It's always a [[pleasure]] ^PLEASE^ to see you." },
      { id: "ure", t: "Too much [[exposure]] ^EXPOSE^ to the sun is harmful." },
      { id: "ureirr", t: "Follow the safety [[procedure]] ^PROCEED^." },
      { id: "ureirr", t: "Stir the [[mixture]] ^MIX^ well." },
      { id: "er", t: "Many [[singers]] ^SING^ came to the party." },
      { id: "er", t: "The car's [[owner]] ^OWN^ was angry." },
      { id: "or", t: "The [[director]] ^DIRECT^ shouted “Action!”" },
      { id: "or", t: "He's a keen stamp [[collector]] ^COLLECT^." },
      { id: "thing", t: "Use a [[blender]] ^BLEND^ to make the soup smooth." },
      { id: "thing", t: "Put the milk in the [[refrigerator]] ^REFRIGERATE^." },
      { id: "ee", t: "The [[trainees]] ^TRAIN^ started work on Monday." },
      { id: "ee", t: "The [[examinees]] ^EXAMINE^ waited nervously." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      {"id": "ment", "t": "We had an arguement.", "ok": false, "fix": "We had an argument. (no e)"},
      {"id": "ure", "t": "Our departion is at 7 am.", "ok": false, "fix": "Our departure is at 7 am."},
      {"id": "ureirr", "t": "Put your signature here.", "ok": true},
      {"id": "er", "t": "The film producer was there.", "ok": true},
      {"id": "or", "t": "The film directer won an award.", "ok": false, "fix": "The film director won an award."},
      {"id": "thing", "t": "I need a new printer.", "ok": true},
      {"id": "ee", "t": "The employer gets a salary from the company.", "ok": false, "fix": "The employee gets a salary from the company."}
    ] },
  { type: "gaps", title: "Exam text: My first job", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the correct form of the word in capitals.",
    items: [ { t: "Last summer I worked as a [[trainee#ee]] ^TRAIN^ at a film studio. My [[employer#er]] ^EMPLOY^ was a famous [[director#or]] ^DIRECT^. On my first day I had to sign an [[agreement#ment]] ^AGREE^ and learn the safety [[procedure#ureirr]] ^PROCEED^. My job was to carry the sound [[recorder#thing]] ^RECORD^! Working with real [[actors#or]] ^ACT^ was a [[pleasure#ure]] ^PLEASE^. It was a great [[achievement#ment]] ^ACHIEVE^ for me, and after my [[departure#ure]] ^DEPART^ they asked me to come back as a full-time [[employee#ee]] ^EMPLOY^." } ] }
];
