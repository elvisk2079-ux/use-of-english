// TITLE: Unless, Provided, Had I Known
// EYEBROW: Use of English B2 · Unit 12 · Grammar Revision: Conditionals
// SUB: Twelve patterns: type 1 (no will after if), type 2 (If I were you), type 3, mixed past, unless (= if not), in case vs if, provided / providing (that), as long as, on condition that, should you…, were she to…, had she known…, but for, suppose / supposing. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u12-cond" };
const P = [
  {"id": "type1", "phrase": "If + present, will (no will after if)", "ru": "первый тип: реальное будущее"},
  {"id": "type2", "phrase": "If + past, would (If I were you…)", "ru": "второй тип: нереальное настоящее"},
  {"id": "type3", "phrase": "If + had done, would have done", "ru": "третий тип: нереальное прошлое"},
  {"id": "unless", "phrase": "unless = if not", "ru": "если не"},
  {"id": "incase", "phrase": "in case (just in case) vs if", "ru": "на всякий случай vs если"},
  {"id": "provided", "phrase": "provided / providing (that), as long as", "ru": "при условии что, если только"},
  {"id": "condition", "phrase": "on condition (that)", "ru": "при условии что"},
  {"id": "should", "phrase": "Should you need… (= If you should need…)", "ru": "если вдруг (инверсия)"},
  {"id": "were", "phrase": "Were she to… (= If she…)", "ru": "если бы (инверсия, тип 2)"},
  {"id": "had", "phrase": "Had I known… (= If I had known…)", "ru": "если бы (инверсия, тип 3)"},
  {"id": "butfor", "phrase": "but for + noun (= if it hadn't been for)", "ru": "если бы не"},
  {"id": "suppose", "phrase": "Suppose / Supposing + past … would?", "ru": "предположим, что…"}
];
const DRILLS = [
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "type1", t: "He'll buy a car if he {{*saves|will save|would save}} enough money." },
      { id: "type2", t: "If I {{*were|am|would be}} you, I wouldn't drive so fast." },
      { id: "type3", t: "If they hadn't hit the dog, it {{*wouldn't have attacked|wouldn't attack|didn't attack}} them." },
      { id: "unless", t: "I won't go {{*unless|if|in case}} they invite me." },
      { id: "incase", t: "I'll take water {{*in case|if|unless}} I get thirsty later. (= before I get thirsty)" },
      { id: "provided", t: "You can borrow my bike {{*as long as|unless|in case}} you take care of it." },
      { id: "condition", t: "Her parents will let her go {{*on condition that|in case|unless}} she does her homework." },
      { id: "should", t: "{{*Should|If should|Would}} you need me, call me." },
      { id: "were", t: "{{*Were|Was|If were}} she to need help, she would call." },
      { id: "had", t: "{{*Had|If had|Have}} the alarm gone off, the burglars would have run away." },
      { id: "butfor", t: "{{*But for|Unless|In case}} your help, I wouldn't have finished." },
      { id: "suppose", t: "{{*Supposing|Unless|Provided}} the lights went out, what would you do?" }
    ] },
  { type: "mcq", title: "Which sentence is correct?", short: "Correct one", instr: "Tap the correct sentence.",
    items: [
      { id: "type1", q: "Which is correct?", o: ["If it rains, we'll stay in.", "If it will rain, we'll stay in.", "If it would rain, we'll stay in.", "If it rained, we'll stay in."] },
      { id: "type2", q: "Which is correct?", o: ["If I had more time, I would learn Chinese.", "If I would have more time, I would learn Chinese.", "If I have more time, I would learn Chinese.", "If I had more time, I will learn Chinese."] },
      { id: "type3", q: "Which is correct?", o: ["If I had studied, I would have passed.", "If I would have studied, I would have passed.", "If I studied, I would have passed.", "If I had studied, I would pass yesterday."] },
      { id: "unless", q: "Which is correct?", o: ["You can't hire a car unless you have a licence.", "You can't hire a car unless you don't have a licence.", "You can't hire a car if you have a licence.", "You can't hire a car unless you will have a licence."] },
      { id: "incase", q: "“I'll buy a map in case I get lost.” means…", o: ["I'll buy it now, before I might need it", "I'll buy it only when I get lost", "I'll never buy it", "I got lost yesterday"] },
      { id: "provided", q: "Which is correct?", o: ["Provided that you pay in cash, you'll get a discount.", "Provided that you will pay in cash, you'll get a discount.", "Provided you would pay in cash, you'll get a discount.", "Providing to pay in cash, you'll get a discount."] },
      { id: "condition", q: "Which is correct?", o: ["You can come on condition that you help.", "You can come on condition you will help.", "You can come in condition that you help.", "You can come on the condition to help."] },
      { id: "should", q: "Which is correct?", o: ["Should you see Harry, give him this.", "If should you see Harry, give him this.", "Should you to see Harry, give him this.", "Should you saw Harry, give him this."] },
      { id: "were", q: "Which is correct?", o: ["Were I to win, I'd buy a house.", "Were I win, I'd buy a house.", "If were I to win, I'd buy a house.", "Was I to win, I'd buy a house."] },
      { id: "had", q: "Which is correct?", o: ["Had I known, I would have come.", "If had I known, I would have come.", "Had I knew, I would have come.", "Have I known, I would have come."] },
      { id: "butfor", q: "Which is correct?", o: ["But for the rain, we would have gone out.", "But for it rained, we would have gone out.", "But the rain, we would have gone out.", "But for raining, we would go out yesterday."] },
      { id: "suppose", q: "Which is correct?", o: ["Suppose you won the lottery, what would you buy?", "Suppose you will win the lottery, what would you buy?", "Suppose you win the lottery, what would you bought?", "Supposing you would win, what would you buy?"] }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "type1", t: "If you [[study]] hard, you'll pass." },
      { id: "type2", t: "If I [[were/was]] taller, I could play basketball." },
      { id: "type3", t: "If you had asked me, I [[would]] have helped." },
      { id: "unless", t: "[[Unless]] you hurry, you'll miss the bus." },
      { id: "incase", t: "Take a coat in [[case]] it gets cold." },
      { id: "provided", t: "You can go out as [[long/soon]] as you're back by ten." },
      { id: "condition", t: "I'll tell you on [[condition]] that you keep it secret." },
      { id: "should", t: "[[Should]] you have any questions, please ask." },
      { id: "were", t: "[[Were]] you to ask him, he would help." },
      { id: "had", t: "[[Had]] she studied, she would have passed." },
      { id: "butfor", t: "But [[for]] my parents' support, I would have given up." },
      { id: "suppose", t: "[[Suppose/Supposing]] you lost your job, what would you do?" }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "type1", "t": "I'll call you if I will have time.", "ok": false, "fix": "I'll call you if I have time."},
      {"id": "type2", "t": "If I were rich, I'd buy a boat.", "ok": true},
      {"id": "type3", "t": "If he had left earlier, he wouldn't miss the train yesterday.", "ok": false, "fix": "…he wouldn't have missed the train."},
      {"id": "unless", "t": "I won't come unless you don't call me.", "ok": false, "fix": "I won't come unless you call me."},
      {"id": "incase", "t": "Take an umbrella in case it will rain.", "ok": false, "fix": "Take an umbrella in case it rains."},
      {"id": "provided", "t": "I'll lend it to you provided you return it.", "ok": true},
      {"id": "condition", "t": "He agreed on condition that he got paid.", "ok": true},
      {"id": "should", "t": "If should you need help, call me.", "ok": false, "fix": "Should you need help, call me."},
      {"id": "were", "t": "Were he to call, I would answer.", "ok": true},
      {"id": "had", "t": "Had we left earlier, we would have caught the train.", "ok": true},
      {"id": "butfor", "t": "But for his help, I wouldn't have passed.", "ok": true},
      {"id": "suppose", "t": "Supposing it rained, would we cancel?", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "type1", "ru": "Если будет солнечно, мы пойдём на пляж.", "en": "If it's sunny, we'll go to the beach.", "key": "if it'?s sunny|if it is sunny"},
      {"id": "type2", "ru": "На твоём месте я бы не стал.", "en": "If I were you, I wouldn't.", "key": "if i were you"},
      {"id": "type3", "ru": "Если бы я знал, я бы пришёл.", "en": "If I had known, I would have come.", "key": "had known"},
      {"id": "unless", "ru": "Если ты не поторопишься, мы опоздаем.", "en": "Unless you hurry, we'll be late.", "key": "unless"},
      {"id": "incase", "ru": "Возьми деньги на всякий случай.", "en": "Take some money just in case.", "key": "in case"},
      {"id": "provided", "ru": "Можешь взять, если вернёшь.", "en": "You can take it as long as you bring it back.", "key": "as long as|provided|providing"},
      {"id": "condition", "ru": "Я помогу при условии, что ты заплатишь.", "en": "I'll help on condition that you pay.", "key": "on condition"},
      {"id": "should", "ru": "Если вдруг понадобится помощь, звони.", "en": "Should you need help, call me.", "key": "should you"},
      {"id": "were", "ru": "Если бы он попросил, я бы помог.", "en": "Were he to ask, I would help.", "key": "were he to"},
      {"id": "had", "ru": "Если бы я знал раньше, я бы помог.", "en": "Had I known earlier, I would have helped.", "key": "had i known"},
      {"id": "butfor", "ru": "Если бы не ты, я бы опоздал.", "en": "But for you, I would have been late.", "key": "but for"},
      {"id": "suppose", "ru": "Предположим, ты опоздал. Что бы ты сделал?", "en": "Suppose you were late, what would you do?", "key": "suppose|supposing"}
    ] }
];
