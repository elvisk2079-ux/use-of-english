// TITLE: A Big Decision
// EYEBROW: Use of English B2 · Unit 14 · Examination Practice A (Section 2) · Multiple-choice cloze
// SUB: The twelve answers from the multiple-choice text “A Big Decision”: announce, bored with, offer, suit, call off, something similar, ideal, warn, feel like, an outsider, unlike, apologise. Five drills, with a new exam-style text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u14-decision" };
const P = [
  {"id": "announced", "phrase": "announce that", "ru": "объявить, что"},
  {"id": "with", "phrase": "bored with", "ru": "устал от, надоело"},
  {"id": "offer", "phrase": "offer (sun, opportunities)", "ru": "предлагать"},
  {"id": "suit", "phrase": "suit sb fine", "ru": "подойти, устроить"},
  {"id": "off", "phrase": "call off", "ru": "отменить"},
  {"id": "similar", "phrase": "something similar", "ru": "что-то похожее"},
  {"id": "ideal", "phrase": "ideal for", "ru": "идеально подходит для"},
  {"id": "warned", "phrase": "warn sb that", "ru": "предупредить, что"},
  {"id": "like", "phrase": "feel like (an outsider)", "ru": "чувствовать себя как"},
  {"id": "outsider", "phrase": "an outsider", "ru": "чужак"},
  {"id": "unlike", "phrase": "unlike", "ru": "в отличие от"},
  {"id": "apologised", "phrase": "apologise for -ing", "ru": "извиниться за"}
];
const DRILLS = [
  { type: "gaps", title: "Choose A, B, C or D", short: "A B C D", instr: "Tap the option that best fits each gap.",
    items: [
      { id: "announced", t: "Tom {{*announced|told|agreed|claimed}} that he was leaving the band." },
      { id: "with", t: "She was bored {{*with|for|about|at}} her job." },
      { id: "offer", t: "A country that could {{*offer|supply|reveal|cater}} sun and sea." },
      { id: "suit", t: "A small town would {{*suit|fit|combine|match}} her just fine." },
      { id: "off", t: "She called {{*off|out|up|for}} the interview." },
      { id: "similar", t: "I had done something {{*similar|common|same|likely}} when I was her age." },
      { id: "ideal", t: "The town was {{*ideal|special|particular|fine}} for someone who loves history." },
      { id: "warned", t: "I {{*warned|insisted|explained|said}} her that she would feel lonely at first." },
      { id: "like", t: "At first she would feel {{*like|as|alike|unlike}} an outsider." },
      { id: "outsider", t: "She felt like an {{*outsider|outdoor|outcome|outfit}} in the new class." },
      { id: "unlike", t: "She wasn't sad, {{*unlike|not alike|unlikely|not as}} her parents." },
      { id: "apologised", t: "In the end, I {{*apologised|admitted|denied|accused}} for encouraging her." }
    ] },
  { type: "gaps", title: "Exam text: A year abroad", short: "Text", layout: "text", keepOrder: true, instr: "Read the whole text first. Then tap the best option for each gap.",
    items: [ { t: "When my brother Alex {{*announced|told|agreed|claimed#announced}} that he was taking a gap year abroad, nobody was surprised. He had been bored {{*with|for|about|at#with}} school for months and wanted a place that would {{*offer|supply|reveal|cater#offer}} adventure. A job on a farm in New Zealand would {{*suit|fit|combine|match#suit}} him perfectly. We knew he was serious when he called {{*off|out|up|for#off}} his university interview. Mum was worried, but Dad had done something {{*similar|common|same|likely#similar}} at his age. The farm was {{*ideal|special|particular|fine#ideal}} for someone who loves animals. Dad {{*warned|insisted|explained|said#warned}} him that he might feel {{*like|as|alike|unlike#like}} an {{*outsider|outdoor|outcome|outfit#outsider}} at first. On the day he left, Alex was calm, {{*unlike|not alike|unlikely|not as#unlike}} Mum, who cried. Later, Dad {{*apologised|admitted|denied|accused#apologised}} for encouraging him, but secretly he was proud." } ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "No options now. Write ONE word in each gap.",
    items: [
      { id: "announced", t: "She [[announced]] that she was getting married." },
      { id: "with", t: "I'm bored [[with/of]] this game." },
      { id: "offer", t: "The city [[offers]] lots of things to do." },
      { id: "suit", t: "Living by the sea would [[suit]] me." },
      { id: "off", t: "They called [[off]] the meeting." },
      { id: "similar", t: "I've seen something [[similar]] before." },
      { id: "ideal", t: "This flat is [[ideal/perfect]] for students." },
      { id: "warned", t: "I [[warned]] him that the road was icy." },
      { id: "like", t: "I feel [[like]] a new person." },
      { id: "outsider", t: "He was always an [[outsider]] at school." },
      { id: "unlike", t: "[[Unlike]] his sister, he hates sport." },
      { id: "apologised", t: "He [[apologised]] for being late." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "announced", "t": "He told that he was moving.", "ok": false, "fix": "He announced / said that he was moving."},
      {"id": "with", "t": "He's bored with his life.", "ok": true},
      {"id": "offer", "t": "The town supplies great views.", "ok": false, "fix": "The town offers great views."},
      {"id": "suit", "t": "This plan fits me fine.", "ok": false, "fix": "This plan suits me fine."},
      {"id": "off", "t": "The trip was called off.", "ok": true},
      {"id": "similar", "t": "I did something same last year.", "ok": false, "fix": "I did something similar last year."},
      {"id": "ideal", "t": "It's ideal for families.", "ok": true},
      {"id": "warned", "t": "I said her that it was dangerous.", "ok": false, "fix": "I warned her that it was dangerous."},
      {"id": "like", "t": "I felt as a stranger.", "ok": false, "fix": "I felt like a stranger."},
      {"id": "outsider", "t": "I felt like an outsider.", "ok": true},
      {"id": "unlike", "t": "Unlikely her brother, she's calm.", "ok": false, "fix": "Unlike her brother, she's calm."},
      {"id": "apologised", "t": "She apologised for shouting.", "ok": true}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "announced", "ru": "Он объявил, что уезжает.", "en": "He announced that he was leaving.", "key": "announced"},
      {"id": "with", "ru": "Мне надоела моя работа.", "en": "I'm bored with my job.", "key": "bored with"},
      {"id": "offer", "ru": "Город предлагает много развлечений.", "en": "The city offers lots of fun.", "key": "offers"},
      {"id": "suit", "ru": "Это мне подходит.", "en": "It suits me.", "key": "suits"},
      {"id": "off", "ru": "Встречу отменили.", "en": "The meeting was called off.", "key": "called off"},
      {"id": "similar", "ru": "Я делал нечто похожее.", "en": "I did something similar.", "key": "similar"},
      {"id": "ideal", "ru": "Это идеально для детей.", "en": "It's ideal for children.", "key": "ideal"},
      {"id": "warned", "ru": "Я предупредил его.", "en": "I warned him.", "key": "warned"},
      {"id": "like", "ru": "Я чувствовал себя чужим.", "en": "I felt like a stranger.", "key": "felt like"},
      {"id": "outsider", "ru": "Он здесь чужой.", "en": "He's an outsider here.", "key": "outsider"},
      {"id": "unlike", "ru": "В отличие от меня, он спокоен.", "en": "Unlike me, he's calm.", "key": "unlike"},
      {"id": "apologised", "ru": "Я извинился за ошибку.", "en": "I apologised for the mistake.", "key": "apologised"}
    ] }
];
