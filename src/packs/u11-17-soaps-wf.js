// TITLE: Antibacterial Soaps
// EYEBROW: Use of English B2 · Unit 11 · Examination Practice B (Section 2) · Word formation
// SUB: Ten word families from the word formation text “Antibacterial Soaps”: considerable, sensible, ignorance, preferable, difference, containing, undesirable, bodies, resistant, discovery. Five drills, ending with a new exam-style text.
// BOARD: Your word families
const META = { ls: "uoe-b2-u11-soapwf" };
const P = [
  {"id": "consider", "phrase": "CONSIDER → considerable, considerate, consideration", "ru": "значительный; внимательный; внимание"},
  {"id": "sense", "phrase": "SENSE → sensible, sensitive, senseless", "ru": "разумный; чувствительный"},
  {"id": "ignore", "phrase": "IGNORE → ignorance, ignorant", "ru": "невежество; невежественный"},
  {"id": "prefer", "phrase": "PREFER → preferable, preference, preferably", "ru": "предпочтительный"},
  {"id": "differ", "phrase": "DIFFER → difference, different, differently", "ru": "разница"},
  {"id": "contain", "phrase": "CONTAIN → containing, container", "ru": "содержащий; контейнер"},
  {"id": "desire", "phrase": "DESIRE → desirable, undesirable", "ru": "желательный, нежелательный"},
  {"id": "body", "phrase": "BODY → bodies, bodily", "ru": "тела; телесный"},
  {"id": "resist", "phrase": "RESIST → resistant, resistance, irresistible", "ru": "устойчивый; сопротивление"},
  {"id": "discover", "phrase": "DISCOVER → discovery, discoverer", "ru": "открытие"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct form of the word.",
    items: [
      { id: "consider", t: "A {{*considerable|considerate|considering}} number of people came. ^CONSIDER^" },
      { id: "sense", t: "Wearing a helmet is the {{*sensible|sensitive|senseful}} thing to do. ^SENSE^" },
      { id: "ignore", t: "Their {{*ignorance|ignorant|ignoring}} of the facts surprised me. ^IGNORE^" },
      { id: "prefer", t: "Fresh food is {{*preferable|preferring|prefered}} to frozen. ^PREFER^" },
      { id: "differ", t: "There's no real {{*difference|different|differing}} between the two. ^DIFFER^" },
      { id: "contain", t: "Avoid drinks {{*containing|contained|container}} too much sugar. ^CONTAIN^" },
      { id: "desire", t: "The medicine has some {{*undesirable|undesired|undesiring}} side effects. ^DESIRE^" },
      { id: "body", t: "Our {{*bodies|bodys|bodied}} need vitamins. ^BODY^" },
      { id: "resist", t: "Some germs are {{*resistant|resistance|resisting}} to antibiotics. ^RESIST^" },
      { id: "discover", t: "This {{*discovery|discovering|discoverer}} surprised scientists. ^DISCOVER^" }
    ] },
  { type: "mcq", title: "Which form?", short: "Which one", instr: "Tap the word that matches the description.",
    items: [
      { id: "consider", q: "Which word means “large in amount”?", o: ["considerable", "considerate", "consideration", "considered"] },
      { id: "sense", q: "Which word means “reasonable, wise”?", o: ["sensible", "sensitive", "sensory", "sensual"] },
      { id: "ignore", q: "Which is the NOUN?", o: ["ignorance", "ignorant", "ignored", "ignorence"] },
      { id: "prefer", q: "Which word goes with “___ to”?", o: ["preferable", "preference", "preferably", "preferred"] },
      { id: "differ", q: "Which is the NOUN?", o: ["difference", "different", "differently", "differance"] },
      { id: "contain", q: "Which word means “a box or pot for storing things”?", o: ["container", "containing", "contents", "containment"] },
      { id: "desire", q: "Which word means “not wanted”?", o: ["undesirable", "desirable", "desirous", "undesiring"] },
      { id: "body", q: "Which is the plural of “body”?", o: ["bodies", "bodys", "bodyes", "bodis"] },
      { id: "resist", q: "Which is the ADJECTIVE?", o: ["resistant", "resistance", "resistent", "resistible"] },
      { id: "discover", q: "Which word is a PERSON?", o: ["discoverer", "discovery", "discovering", "discovered"] }
    ] },
  { type: "gaps", title: "Word formation sentences", short: "Sentences", instr: "Write the correct form of the word in capitals. Each family appears twice.",
    items: [
      { id: "consider", t: "It took a [[considerable]] ^CONSIDER^ amount of time." },
      { id: "consider", t: "It was very [[considerate]] ^CONSIDER^ of you to call." },
      { id: "sense", t: "That's a [[sensible]] ^SENSE^ idea." },
      { id: "sense", t: "My skin is very [[sensitive]] ^SENSE^ to the sun." },
      { id: "ignore", t: "[[Ignorance]] ^IGNORE^ of the law is no excuse." },
      { id: "ignore", t: "He's [[ignorant]] ^IGNORE^ about computers." },
      { id: "prefer", t: "Walking is [[preferable]] ^PREFER^ to driving in town." },
      { id: "prefer", t: "Do you have a [[preference]] ^PREFER^ for tea or coffee?" },
      { id: "differ", t: "Can you tell the [[difference]] ^DIFFER^?" },
      { id: "differ", t: "Twins can think very [[differently]] ^DIFFER^." },
      { id: "contain", t: "Products [[containing]] ^CONTAIN^ nuts are labelled." },
      { id: "contain", t: "Put the soup in a plastic [[container]] ^CONTAIN^." },
      { id: "desire", t: "The flat is in a very [[desirable]] ^DESIRE^ area." },
      { id: "desire", t: "Too much sun can have [[undesirable]] ^DESIRE^ effects." },
      { id: "body", t: "Exercise keeps our [[bodies]] ^BODY^ strong." },
      { id: "body", t: "The insurance covers [[bodily]] ^BODY^ injury." },
      { id: "resist", t: "This watch is water-[[resistant]] ^RESIST^." },
      { id: "resist", t: "The plan met strong [[resistance]] ^RESIST^." },
      { id: "discover", t: "The [[discovery]] ^DISCOVER^ of gold changed the town." },
      { id: "discover", t: "Many [[discoveries]] ^DISCOVER^ happen by accident." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the form correct?",
    items: [
      {"id": "consider", "t": "A considerate number of fans waited outside.", "ok": false, "fix": "A considerable number of fans waited outside."},
      {"id": "sense", "t": "She's very sensible to criticism.", "ok": false, "fix": "She's very sensitive to criticism."},
      {"id": "ignore", "t": "His ignorence was shocking.", "ok": false, "fix": "His ignorance was shocking."},
      {"id": "prefer", "t": "Tea is preferable than coffee.", "ok": false, "fix": "Tea is preferable to coffee."},
      {"id": "differ", "t": "What's the different between them?", "ok": false, "fix": "What's the difference between them?"},
      {"id": "contain", "t": "Snacks containing salt are popular.", "ok": true},
      {"id": "desire", "t": "The drug has some undesirable effects.", "ok": true},
      {"id": "body", "t": "Our bodys need water.", "ok": false, "fix": "Our bodies need water."},
      {"id": "resist", "t": "The coat is water-resistance.", "ok": false, "fix": "The coat is water-resistant."},
      {"id": "discover", "t": "It was a great discovery.", "ok": true}
    ] },
  { type: "gaps", title: "Exam text: Hand gels", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and write the correct form of the word in capitals.",
    items: [ { t: "A [[considerable#consider]] ^CONSIDER^ number of people now carry hand gel everywhere. They believe it is the [[sensible#sense]] ^SENSE^ thing to do. However, their [[ignorance#ignore]] ^IGNORE^ of the science may surprise you. Many think gels are [[preferable#prefer]] ^PREFER^ to soap and water, but research shows little [[difference#differ]] ^DIFFER^ in most situations. Gels [[containing#contain]] ^CONTAIN^ a lot of alcohol can dry the skin, which is an [[undesirable#desire]] ^DESIRE^ effect. Our [[bodies#body]] ^BODY^ need some contact with germs to stay healthy and [[resistant#resist]] ^RESIST^ to illness. This [[discovery#discover]] ^DISCOVER^ has changed how many doctors give advice." } ] }
];
