// TITLE: Although, So As Not To
// EYEBROW: Use of English B2 · Unit 11 · Grammar Revision: Clauses of Concession, Reason, Purpose and Result
// SUB: Twelve patterns: although / even though + clause, despite / in spite of + noun or -ing, no matter how / however, sick as I was, because vs because of / due to, as / since, to / in order to / so as to, so as not to, so that + can / could, in case (no will), so … that, such (a) … that. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u11-gram" };
const P = [
  {"id": "although", "phrase": "although / even though + clause", "ru": "хотя (+ подлежащее и сказуемое)"},
  {"id": "despite", "phrase": "despite / in spite of + noun / -ing / the fact that", "ru": "несмотря на"},
  {"id": "nomatter", "phrase": "no matter how / however + adj / adv", "ru": "как бы ни"},
  {"id": "as", "phrase": "adj + as / though + subject + verb", "ru": "Sick as I was, … (хотя я и был болен)"},
  {"id": "becauseof", "phrase": "because + clause / because of + noun", "ru": "потому что / из-за"},
  {"id": "dueto", "phrase": "due to / owing to / thanks to + noun", "ru": "из-за / благодаря"},
  {"id": "since", "phrase": "as / since (= because) at the start", "ru": "так как"},
  {"id": "purpose", "phrase": "to / in order to / so as to + verb", "ru": "чтобы"},
  {"id": "notto", "phrase": "so as not to / in order not to", "ru": "чтобы не"},
  {"id": "sothat", "phrase": "so that + can / will (present) / could / would (past)", "ru": "чтобы (с подлежащим)"},
  {"id": "incase", "phrase": "in case + present / past (no will / would)", "ru": "на случай если"},
  {"id": "sosuch", "phrase": "so + adj / such (a) + adj + noun … that", "ru": "так … что / такой … что"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "although", t: "{{*Although|Despite|In spite}} it was raining, we went out." },
      { id: "despite", t: "{{*Despite|Although|Even though}} the heavy rain, the match went on." },
      { id: "nomatter", t: "{{*No matter how|However much|Even}} hard I try, I can't do it." },
      { id: "as", t: "Tired {{*as|so|like}} she was, she finished the project." },
      { id: "becauseof", t: "The flight was cancelled {{*because of|because|so}} the storm." },
      { id: "dueto", t: "The game was delayed {{*due to|because|so that}} bad weather." },
      { id: "since", t: "{{*Since|Despite|Although}} it was late, we took a taxi." },
      { id: "purpose", t: "I went to the shop {{*to buy|for buy|for to buy}} some milk." },
      { id: "notto", t: "He walked quietly {{*so as not to|so as to not|for not to}} wake the baby." },
      { id: "sothat", t: "I bought a bike so that I {{*could|can|will}} get to work faster." },
      { id: "incase", t: "Take an umbrella in case it {{*rains|will rain|would rain}}." },
      { id: "sosuch", t: "It was {{*such a|so|such}} boring film that I fell asleep." }
    ] },
  { type: "mcq", title: "Which one is right?", short: "Which one", instr: "Tap the right answer.",
    items: [
      { id: "although", q: "Which is correct?", o: ["Even though she was tired, she kept working.", "Even though her tiredness, she kept working.", "Even she was tired, she kept working.", "Despite she was tired, she kept working."] },
      { id: "despite", q: "Which is correct?", o: ["In spite of being ill, he came to school.", "In spite of he was ill, he came to school.", "Despite of being ill, he came to school.", "In spite being ill, he came to school."] },
      { id: "nomatter", q: "Which is correct?", o: ["However fast he ran, he couldn't catch the bus.", "However he ran fast, he couldn't catch the bus.", "No matter he ran fast, he couldn't catch the bus.", "How fast however he ran, he couldn't catch the bus."] },
      { id: "as", q: "Which means “Although he was young, he was wise”?", o: ["Young as he was, he was wise.", "As young he was, he was wise.", "Young so he was, he was wise.", "He was as young as wise."] },
      { id: "becauseof", q: "Which is correct?", o: ["We stayed in because of the snow.", "We stayed in because the snow.", "We stayed in because of it was snowing.", "We stayed in due the snow."] },
      { id: "dueto", q: "Which is correct?", o: ["Thanks to your help, we finished early.", "Thanks your help, we finished early.", "Thanks to you helped, we finished early.", "Due your help, we finished early."] },
      { id: "since", q: "Which is correct?", o: ["As I had no money, I stayed at home.", "As of I had no money, I stayed at home.", "Since of no money, I stayed at home.", "As no money, I stayed at home."] },
      { id: "purpose", q: "Which is correct?", o: ["She saved money in order to buy a car.", "She saved money for to buy a car.", "She saved money in order buy a car.", "She saved money so as buying a car."] },
      { id: "notto", q: "Which is correct?", o: ["I wrote it down in order not to forget.", "I wrote it down in order to not forget.", "I wrote it down so as don't forget.", "I wrote it down for not forgetting."] },
      { id: "sothat", q: "Which is correct?", o: ["Speak louder so that everyone can hear you.", "Speak louder so that everyone could hear you now.", "Speak louder so that everyone hears you can.", "Speak louder for everyone can hear you."] },
      { id: "incase", q: "Which is correct?", o: ["I took some money in case I needed it.", "I took some money in case I would need it.", "I took some money in case I will need it.", "I took some money in case of I needed it."] },
      { id: "sosuch", q: "Which is correct?", o: ["She is such a kind person that everyone loves her.", "She is so kind person that everyone loves her.", "She is such kind person that everyone loves her.", "She is a so kind person that everyone loves her."] }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "although", t: "[[Although/Though]] he's rich, he never helps anyone." },
      { id: "despite", t: "In spite [[of]] the noise, I fell asleep." },
      { id: "nomatter", t: "No [[matter]] how busy she is, she always calls." },
      { id: "as", t: "Rich [[as/though]] they are, they live simply." },
      { id: "becauseof", t: "He was late because [[of]] the traffic." },
      { id: "dueto", t: "The train was late [[due/owing]] to a signal problem." },
      { id: "since", t: "[[As/Since]] she wasn't well, she didn't come." },
      { id: "purpose", t: "We left early so [[as]] to catch the train." },
      { id: "notto", t: "Leave now so as [[not]] to be late." },
      { id: "sothat", t: "I'll leave the light on so [[that]] you can see." },
      { id: "incase", t: "Write down my number in [[case]] you get lost." },
      { id: "sosuch", t: "The soup was [[so]] hot that I couldn't eat it." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "although", "t": "Although the cold weather, they swam.", "ok": false, "fix": "Although the weather was cold, they swam. / Despite the cold weather, they swam."},
      {"id": "despite", "t": "Despite of the traffic, we arrived on time.", "ok": false, "fix": "Despite the traffic, we arrived on time."},
      {"id": "nomatter", "t": "No matter how tired I am, I read before bed.", "ok": true},
      {"id": "as", "t": "Cold though it was, we went swimming.", "ok": true},
      {"id": "becauseof", "t": "The shop closed because of the owner was ill.", "ok": false, "fix": "The shop closed because the owner was ill."},
      {"id": "dueto", "t": "Owing to the strike, there were no buses.", "ok": true},
      {"id": "since", "t": "Since it was Sunday, the shops were closed.", "ok": true},
      {"id": "purpose", "t": "I came here for to see you.", "ok": false, "fix": "I came here to see you."},
      {"id": "notto", "t": "He left early so as to not miss the bus.", "ok": false, "fix": "He left early so as not to miss the bus."},
      {"id": "sothat", "t": "She whispered so that nobody could hear.", "ok": true},
      {"id": "incase", "t": "Take a jumper in case it will get cold.", "ok": false, "fix": "Take a jumper in case it gets cold."},
      {"id": "sosuch", "t": "It was such boring film.", "ok": false, "fix": "It was such a boring film. / The film was so boring."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "although", "ru": "Хотя было холодно, мы пошли гулять.", "en": "Although it was cold, we went for a walk.", "key": "although|even though|though"},
      {"id": "despite", "ru": "Несмотря на дождь, мы играли.", "en": "Despite the rain, we played.", "key": "despite|in spite of"},
      {"id": "nomatter", "ru": "Как бы я ни старался, ничего не выходит.", "en": "No matter how hard I try, nothing works.", "key": "no matter how|however"},
      {"id": "as", "ru": "Хоть я и устал, я закончил работу.", "en": "Tired as I was, I finished the work.", "key": "as|though"},
      {"id": "becauseof", "ru": "Мы остались дома из-за дождя.", "en": "We stayed at home because of the rain.", "key": "because of|due to"},
      {"id": "dueto", "ru": "Благодаря тебе мы выиграли.", "en": "Thanks to you, we won.", "key": "thanks to"},
      {"id": "since", "ru": "Так как было поздно, мы ушли.", "en": "As it was late, we left.", "key": "as|since"},
      {"id": "purpose", "ru": "Я учу английский, чтобы путешествовать.", "en": "I'm learning English to travel.", "key": "to travel|in order to|so as to"},
      {"id": "notto", "ru": "Я записал это, чтобы не забыть.", "en": "I wrote it down so as not to forget.", "key": "so as not to|in order not to"},
      {"id": "sothat", "ru": "Я говорю медленно, чтобы ты понял.", "en": "I'm speaking slowly so that you can understand.", "key": "so that"},
      {"id": "incase", "ru": "Возьми зонт на случай дождя.", "en": "Take an umbrella in case it rains.", "key": "in case"},
      {"id": "sosuch", "ru": "Было так жарко, что мы пошли купаться.", "en": "It was so hot that we went swimming.", "key": "so .*that|such .*that"}
    ] }
];
