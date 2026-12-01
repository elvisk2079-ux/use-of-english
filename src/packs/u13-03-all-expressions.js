// TITLE: All of a Sudden, After All
// EYEBROW: Use of English B2 · Unit 13 · Collocations C (expressions with all)
// SUB: Seven expressions with all: all over, all the same, all of a sudden, after all, once and for all, all in all, not at all. Flashcards and six drills.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u13-all" };
const P = [
  {"id": "over", "phrase": "all over (sth)", "ru": "повсюду, по всему", "en": "everywhere on something"},
  {"id": "same", "phrase": "it's all the same (to me)", "ru": "мне всё равно", "en": "it makes no difference"},
  {"id": "sudden", "phrase": "all of a sudden", "ru": "вдруг, внезапно", "en": "suddenly"},
  {"id": "after", "phrase": "after all", "ru": "в конце концов, ведь", "en": "remember that; because"},
  {"id": "once", "phrase": "once and for all", "ru": "раз и навсегда", "en": "finally and completely"},
  {"id": "allinall", "phrase": "all in all", "ru": "в целом", "en": "considering everything"},
  {"id": "notatall", "phrase": "not at all", "ru": "нисколько; не за что", "en": "not in any way; you're welcome"}
];
const DRILLS = [
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the meaning and tap the word or phrase." },
  { type: "gaps", title: "Choose the right option", short: "Choose", instr: "Tap the option that fits.",
    items: [
      { id: "over", t: "The child spilt juice {{*all over|all in all|after all}} the carpet." },
      { id: "same", t: "Tea or coffee? It's {{*all the same|all over|not at all}} to me." },
      { id: "sudden", t: "We were walking when, {{*all of a sudden|all in all|after all}}, it started to pour." },
      { id: "after", t: "Don't be so hard on him – {{*after all|all in all|not at all}}, he's only five." },
      { id: "once", t: "Let's settle this {{*once and for all|all over|all the same}}." },
      { id: "allinall", t: "{{*All in all|All of a sudden|After all}}, the trip was a success." },
      { id: "notatall", t: "“Is it too much to ask?” “{{*Not at all|All the same|All over}}.”" }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "over", t: "There were toys [[all]] over the floor." },
      { id: "same", t: "Call me today or tomorrow – it's all the [[same]] to me." },
      { id: "sudden", t: "All of a [[sudden]], the lights went out." },
      { id: "after", t: "She deserved to win. [[After]] all, she worked hard." },
      { id: "once", t: "I'll tell you once and [[for]] all: no!" },
      { id: "allinall", t: "All in [[all]], it was a good year." },
      { id: "notatall", t: "“Thank you!” “Not at [[all]].”" }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "over", "t": "He travelled all over the world.", "ok": true},
      {"id": "same", "t": "It's all the same for me.", "ok": false, "fix": "It's all the same to me."},
      {"id": "sudden", "t": "All of a sudden, the phone rang.", "ok": true},
      {"id": "after", "t": "Come to the party – after all, it's your birthday!", "ok": true},
      {"id": "once", "t": "I want to stop smoking once and forever.", "ok": false, "fix": "I want to stop smoking once and for all."},
      {"id": "allinall", "t": "All in all, I'm happy.", "ok": true},
      {"id": "notatall", "t": "I'm not tired at all.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "over", "ru": "Игрушки валялись повсюду.", "en": "There were toys all over the place.", "key": "all over"},
      {"id": "same", "ru": "Мне всё равно.", "en": "It's all the same to me.", "key": "all the same"},
      {"id": "sudden", "ru": "Вдруг погас свет.", "en": "All of a sudden, the lights went out.", "key": "all of a sudden"},
      {"id": "after", "ru": "В конце концов, он мой брат.", "en": "After all, he's my brother.", "key": "after all"},
      {"id": "once", "ru": "Давай решим это раз и навсегда.", "en": "Let's decide this once and for all.", "key": "once and for all"},
      {"id": "allinall", "ru": "В целом всё прошло хорошо.", "en": "All in all, it went well.", "key": "all in all"},
      {"id": "notatall", "ru": "Ничуть!", "en": "Not at all!", "key": "not at all"}
    ] },
  { type: "gaps", title: "Text: The picnic", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and tap the right expression.",
    items: [ { t: "Last Sunday we had a picnic. We didn't care where we went – the park or the beach were {{*all the same|all over|after all#same}} to us. We were eating sandwiches when, {{*all of a sudden|all in all|not at all#sudden}}, a dog ran up and knocked the lemonade {{*all over|all the same|once and for all#over}} the blanket. Its owner said sorry, and we said, “{{*Not at all|After all|All in all#notatall}}!” We weren't angry – {{*after all|all of a sudden|all over#after}}, he was just a puppy. {{*All in all|All of a sudden|Not at all#allinall}}, it was a lovely day. Next time, though, we'll decide {{*once and for all|all the same|all over#once}} to bring a picnic table!" } ] }
];
