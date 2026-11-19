// TITLE: Under the Impression
// EYEBROW: Use of English B2 · Unit 7 · Prepositional Phrases C
// SUB: Eleven phrases with in, on, at, by, under and to: to my surprise, under the circumstances, on your mind, at ease, in vain, by surprise, to a certain extent… Five drills.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u7-prepC" };
const P = [
  { id: "onpage", phrase: "on page 40", ru: "на странице 40", en: "where something is in a book" },
  { id: "tosurprise", phrase: "to my surprise", ru: "к моему удивлению", en: "which surprised me" },
  { id: "circumstances", phrase: "under the circumstances", ru: "в этих обстоятельствах", en: "because of the situation" },
  { id: "onmind", phrase: "on your mind", ru: "на уме, беспокоит", en: "what you are thinking or worrying about" },
  { id: "byside", phrase: "by your side", ru: "рядом с тобой", en: "next to you, supporting you" },
  { id: "atease", phrase: "at ease", ru: "спокойно, непринуждённо", en: "relaxed and comfortable" },
  { id: "sumup", phrase: "to sum up", ru: "подводя итог", en: "to give a short summary" },
  { id: "invain", phrase: "in vain", ru: "напрасно, тщетно", en: "without success" },
  { id: "impression", phrase: "under the impression (that)", ru: "под впечатлением, думая что", en: "believing something (often wrongly)" },
  { id: "bysurprise", phrase: "take sb by surprise", ru: "застать врасплох", en: "surprise someone because they didn't expect it" },
  { id: "extent", phrase: "to a certain extent", ru: "в некоторой степени", en: "partly, but not completely" }
];
const DRILLS = [
  { type: "gaps", title: "Which preposition?", short: "Preposition", instr: "Tap the preposition.",
    items: [
      { id: "onpage", t: "You'll find the map {{*on|in|at}} page 40." },
      { id: "onpage", t: "Look at the picture {{*on|at|in}} page 12." },
      { id: "tosurprise", t: "{{*To|In|By}} my surprise, I passed all my exams." },
      { id: "tosurprise", t: "{{*To|With|At}} everyone's surprise, she said yes." },
      { id: "circumstances", t: "{{*Under|In|On}} the circumstances, the police had no choice." },
      { id: "circumstances", t: "{{*Under|At|By}} the circumstances, I think you did the right thing." },
      { id: "onmind", t: "What's {{*on|in|at}} your mind? You look worried." },
      { id: "onmind", t: "I have a lot {{*on|in|under}} my mind at the moment." },
      { id: "byside", t: "I'll always be {{*by|at|on}} your side." },
      { id: "byside", t: "The dog stayed {{*by|in|on}} his side all night." },
      { id: "atease", t: "You look so calm and {{*at|in|on}} ease." },
      { id: "atease", t: "She made us feel {{*at|in|by}} ease straight away." },
      { id: "sumup", t: "{{*To|In|At}} sum up, it's a great book." },
      { id: "sumup", t: "So, {{*to|for|by}} sum up, we need more time." },
      { id: "invain", t: "I tried to convince her, but {{*in|on|at}} vain." },
      { id: "invain", t: "All our efforts were {{*in|on|by}} vain." },
      { id: "impression", t: "I was {{*under|in|on}} the impression you could drive." },
      { id: "impression", t: "She was {{*under|at|by}} the impression that the party was on Friday." },
      { id: "bysurprise", t: "The news took me {{*by|at|in}} surprise." },
      { id: "bysurprise", t: "The snow took everyone {{*by|on|under}} surprise." },
      { id: "extent", t: "{{*To|In|At}} a certain extent, your anger is understandable." },
      { id: "extent", t: "I agree with you {{*to|in|on}} some extent." }
    ] },
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the phrase." },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "onpage", t: "The answers are [[on]] page 120." },
      { id: "tosurprise", t: "To my [[surprise]], nobody was at home." },
      { id: "circumstances", t: "Under the [[circumstances]], we had to cancel the trip." },
      { id: "onmind", t: "Is something on your [[mind]]?" },
      { id: "byside", t: "My best friend was by my [[side]] in hospital." },
      { id: "atease", t: "I never feel at [[ease]] at parties." },
      { id: "sumup", t: "To [[sum]] up, I think the plan is good." },
      { id: "invain", t: "We looked for the keys, but [[in]] vain." },
      { id: "impression", t: "I was under the [[impression]] that you knew." },
      { id: "bysurprise", t: "His question took me [[by]] surprise." },
      { id: "extent", t: "To a certain [[extent]], I agree." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the preposition correct?",
    items: [
      { id: "onpage", t: "The exercise is in page 5.", ok: false, fix: "The exercise is on page 5." },
      { id: "tosurprise", t: "To my surprise, he was right.", ok: true },
      { id: "circumstances", t: "In the circumstances, it was the best decision.", ok: true, fix: "Both under and in the circumstances are used." },
      { id: "atease", t: "I feel in ease with you.", ok: false, fix: "I feel at ease with you." },
      { id: "invain", t: "He tried in vain to open the door.", ok: true },
      { id: "impression", t: "I was on the impression that you were busy.", ok: false, fix: "I was under the impression that you were busy." },
      { id: "bysurprise", t: "The question took me with surprise.", ok: false, fix: "The question took me by surprise." },
      { id: "sumup", t: "To sum up, the trip was a success.", ok: true },
      { id: "extent", t: "To a certain extent, you're right.", ok: true },
      { id: "byside", t: "I'll be at your side no matter what.", ok: true, fix: "Both by your side and at your side are used." },
      { id: "onmind", t: "What's in your mind?", ok: false, fix: "What's on your mind?" }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the phrase.",
    items: [
      { id: "tosurprise", ru: "К моему удивлению, он пришёл вовремя.", en: "To my surprise, he came on time.", key: "to my surprise" },
      { id: "circumstances", ru: "В этих обстоятельствах это лучшее решение.", en: "Under the circumstances, it's the best decision.", key: "(under|in) the circumstances" },
      { id: "onmind", ru: "Что тебя беспокоит?", en: "What's on your mind?", key: "on your mind" },
      { id: "atease", ru: "Мне с тобой спокойно.", en: "I feel at ease with you.", key: "at ease" },
      { id: "sumup", ru: "Подводя итог, книга отличная.", en: "To sum up, the book is great.", key: "to sum up" },
      { id: "invain", ru: "Мы ждали напрасно.", en: "We waited in vain.", key: "in vain" },
      { id: "impression", ru: "Я думала, что ты знаешь.", en: "I was under the impression that you knew.", key: "under the impression" },
      { id: "bysurprise", ru: "Новость застала меня врасплох.", en: "The news took me by surprise.", key: "by surprise" },
      { id: "extent", ru: "В некоторой степени ты прав.", en: "To a certain extent, you're right.", key: "to (a certain|some) extent" },
      { id: "byside", ru: "Я всегда буду рядом с тобой.", en: "I'll always be by your side.", key: "(by|at) your side" },
      { id: "onpage", ru: "Посмотри на странице 10.", en: "Look on page 10.", key: "on page" }
    ] }
];
