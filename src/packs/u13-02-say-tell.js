// TITLE: Say or Tell?
// EYEBROW: Use of English B2 · Unit 13 · Collocations B (say, tell)
// SUB: Twelve expressions with say and tell: say hello, say a prayer, tell the difference, say thank you, tell the truth, say a few words, tell a story, tell a secret, say something, tell the time, say sorry, say so. Five drills.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u13-saytell" };
const P = [
  {"id": "hello", "phrase": "say hello (to sb)", "ru": "передать привет"},
  {"id": "prayer", "phrase": "say a prayer", "ru": "помолиться"},
  {"id": "difference", "phrase": "tell the difference", "ru": "различить"},
  {"id": "thanks", "phrase": "say thank you", "ru": "сказать спасибо"},
  {"id": "truth", "phrase": "tell the truth / a lie", "ru": "говорить правду / ложь"},
  {"id": "words", "phrase": "say a few words", "ru": "сказать несколько слов"},
  {"id": "story", "phrase": "tell a story / a joke", "ru": "рассказать историю / анекдот"},
  {"id": "secret", "phrase": "tell (sb) a secret", "ru": "рассказать секрет"},
  {"id": "something", "phrase": "say something / nothing", "ru": "сказать что-нибудь / ничего"},
  {"id": "time", "phrase": "tell the time", "ru": "определять время по часам"},
  {"id": "sorry", "phrase": "say sorry", "ru": "извиниться"},
  {"id": "so", "phrase": "say so", "ru": "так говорить"}
];
const DRILLS = [
  { type: "gaps", title: "Say or tell?", short: "Choose", instr: "Tap say or tell in the right form.",
    items: [
      { id: "hello", t: "{{*Say|Tell}} hello to your mum for me!" },
      { id: "prayer", t: "Every night she {{*says|tells}} a prayer before bed." },
      { id: "difference", t: "I can't {{*tell|say}} the difference between the twins." },
      { id: "thanks", t: "Don't forget to {{*say|tell}} thank you." },
      { id: "truth", t: "Always {{*tell|say}} the truth." },
      { id: "words", t: "The director will {{*say|tell}} a few words before the film." },
      { id: "story", t: "Grandpa {{*told|said}} us a funny story." },
      { id: "secret", t: "Can I {{*tell|say}} you a secret?" },
      { id: "something", t: "You should have {{*said|told}} something!" },
      { id: "time", t: "My little brother can already {{*tell|say}} the time." },
      { id: "sorry", t: "It's hard for him to {{*say|tell}} sorry." },
      { id: "so", t: "If she {{*says|tells}} so, it must be true." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write the missing word or words.",
    items: [
      { id: "hello", t: "She [[said]] hello and left." },
      { id: "prayer", t: "Let's [[say]] a prayer for him." },
      { id: "difference", t: "Can you [[tell]] the difference between these two wines?" },
      { id: "thanks", t: "He left without [[saying]] thank you." },
      { id: "truth", t: "He [[told]] a lie about his age." },
      { id: "words", t: "Would you like to [[say]] a few words?" },
      { id: "story", t: "[[Tell]] me a joke!" },
      { id: "secret", t: "I'd never [[tell]] anyone your secret." },
      { id: "something", t: "He [[said]] nothing all evening." },
      { id: "time", t: "Can you [[tell]] the time yet?" },
      { id: "sorry", t: "Go and [[say]] sorry to your sister." },
      { id: "so", t: "Who [[says/said]] so?" }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      {"id": "hello", "t": "Tell hello to John.", "ok": false, "fix": "Say hello to John."},
      {"id": "prayer", "t": "She told a prayer.", "ok": false, "fix": "She said a prayer."},
      {"id": "difference", "t": "I can't say the difference.", "ok": false, "fix": "I can't tell the difference."},
      {"id": "thanks", "t": "Tell thank you to Grandma.", "ok": false, "fix": "Say thank you to Grandma."},
      {"id": "truth", "t": "She said the truth.", "ok": false, "fix": "She told the truth."},
      {"id": "words", "t": "He told a few words at the wedding.", "ok": false, "fix": "He said a few words at the wedding."},
      {"id": "story", "t": "Say me a story.", "ok": false, "fix": "Tell me a story."},
      {"id": "secret", "t": "Don't say anyone my secret.", "ok": false, "fix": "Don't tell anyone my secret."},
      {"id": "something", "t": "Say something!", "ok": true},
      {"id": "time", "t": "He can't say the time yet.", "ok": false, "fix": "He can't tell the time yet."},
      {"id": "sorry", "t": "Tell sorry to her.", "ok": false, "fix": "Say sorry to her."},
      {"id": "so", "t": "If you tell so, I believe you.", "ok": false, "fix": "If you say so, I believe you."}
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key words.",
    items: [
      {"id": "hello", "ru": "Передай привет Анне.", "en": "Say hello to Anna.", "key": "say hello"},
      {"id": "prayer", "ru": "Она помолилась.", "en": "She said a prayer.", "key": "said a prayer"},
      {"id": "difference", "ru": "Я не вижу разницы.", "en": "I can't tell the difference.", "key": "tell the difference"},
      {"id": "thanks", "ru": "Скажи спасибо.", "en": "Say thank you.", "key": "say thank you"},
      {"id": "truth", "ru": "Скажи правду.", "en": "Tell the truth.", "key": "tell the truth"},
      {"id": "words", "ru": "Скажи пару слов.", "en": "Say a few words.", "key": "say a few words"},
      {"id": "story", "ru": "Расскажи сказку.", "en": "Tell me a story.", "key": "tell me a story"},
      {"id": "secret", "ru": "Не говори никому.", "en": "Don't tell anyone.", "key": "tell anyone"},
      {"id": "something", "ru": "Скажи что-нибудь.", "en": "Say something.", "key": "say something"},
      {"id": "time", "ru": "Он умеет определять время.", "en": "He can tell the time.", "key": "tell the time"},
      {"id": "sorry", "ru": "Извинись перед ним.", "en": "Say sorry to him.", "key": "say sorry"},
      {"id": "so", "ru": "Если ты так говоришь…", "en": "If you say so…", "key": "say so"}
    ] },
  { type: "gaps", title: "Text: The best man's speech", short: "Text", layout: "text", keepOrder: true, instr: "Read the text and tap say or tell in the right form.",
    items: [ { t: "At my brother's wedding I had to {{*say|tell#words}} a few words. I was nervous, so I {{*said|told#prayer}} a quick prayer first. I started by {{*saying|telling#hello}} hello to everyone. Then I {{*told|said#story}} a funny story about our childhood. When we were little, people couldn't {{*tell|say#difference}} the difference between us. I promised not to {{*tell|say#secret}} any of his secrets, but I did {{*tell|say#truth}} the truth about the broken window. He went red, but he had to {{*say|tell#sorry}} sorry to Mum all those years ago! Back then he was so young he couldn't even {{*tell|say#time}} the time. At the end, I {{*said|told#thanks}} thank you to our parents. Everyone said it was the best speech ever – well, my mum {{*said|told#so}} so! And my grandma, who never {{*says|tells#something}} anything, smiled." } ] }
];
