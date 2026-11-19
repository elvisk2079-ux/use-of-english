// TITLE: Was Seen to Leave
// EYEBROW: Use of English B2 · Unit 8 · Grammar Revision: Passive Voice
// SUB: Ten passive patterns: is thought / believed to be, is alleged to have done, was given / was bought for, was heard to say, was made to, was helped to, by vs with, Who was it written by?, was accused of, Nothing has been touched, was not allowed to. Flashcards and six drills.
// BOARD: Your passive patterns
const META = { ls: "uoe-b2-u8-passive" };
const P = [
  { id: "thought", phrase: "is thought / believed to be / to have done", ru: "считается, что / считается, что сделал" },
  { id: "given", phrase: "He was given a puppy. / A puppy was given to him.", ru: "два объекта: was given / given to" },
  { id: "boughtfor", phrase: "A camera was bought for Susan.", ru: "for – для кого-то" },
  { id: "heardto", phrase: "He was heard to say / seen to leave", ru: "в пассиве после see / hear – to" },
  { id: "madeto", phrase: "They were made to wash their hands.", ru: "make sb do → be made TO do" },
  { id: "helpedto", phrase: "Sue was helped to carry the bag.", ru: "help sb (to) do → be helped TO do" },
  { id: "bywith", phrase: "by (agent) / with (instrument)", ru: "by – кем, with – чем" },
  { id: "whoby", phrase: "Who was it written by? / What was it caused by?", ru: "вопрос к деятелю – by в конце" },
  { id: "prep", phrase: "Harry was accused of stealing.", ru: "предлог остаётся после глагола" },
  { id: "nothing", phrase: "Nothing has been touched.", ru: "anything → nothing в пассиве" },
  { id: "allowed", phrase: "let sb → sb was allowed to", ru: "let нет в пассиве → was allowed to" },
  { id: "having", phrase: "Having been terrified…, / Terrified by…,", ru: "причастия в пассиве" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Choose", instr: "Tap the correct option.",
    items: [
      { id: "thought", t: "The Loch Ness Monster is believed {{*to be|being|be}} living in a Scottish lake." },
      { id: "thought", t: "Arthur Grant is alleged {{*to have encountered|to encounter|encountering}} Nessie in 1934." },
      { id: "given", t: "He {{*was given|gave|was giving}} a puppy for his birthday." },
      { id: "given", t: "A puppy was given {{*to|for|by}} him for his birthday." },
      { id: "boughtfor", t: "A new camera was bought {{*for|to|by}} Susan." },
      { id: "heardto", t: "He was heard {{*to say|say|saying to}} that he was guilty." },
      { id: "heardto", t: "Two students were seen {{*to leave|leave|left}} the school." },
      { id: "madeto", t: "The children were made {{*to wash|wash|washing}} their hands." },
      { id: "madeto", t: "We were made {{*to wait|wait|waiting}} for an hour." },
      { id: "helpedto", t: "Sue was helped {{*to carry|carry|carrying}} her suitcase." },
      { id: "bywith", t: "The forest was destroyed {{*by|with|from}} fire." },
      { id: "bywith", t: "The photo was taken {{*with|by|from}} an expensive camera." },
      { id: "whoby", t: "Who was this essay written {{*by|from|with}}?" },
      { id: "whoby", t: "What was the power cut caused {{*by|with|of}}?" },
      { id: "prep", t: "Harry was accused {{*of|for|with}} stealing the money." },
      { id: "prep", t: "The baby is being looked {{*after|for|at}} by her grandmother." },
      { id: "nothing", t: "{{*Nothing|Anything|Something}} has been touched since the police arrived." },
      { id: "allowed", t: "I was not {{*allowed|let|permitted of}} to buy a dog." },
      { id: "having", t: "{{*Terrified|Terrifying|Having terrified}} by the film, she couldn't sleep." },
      { id: "having", t: "{{*Having been told|Having told|Being told}} the news, he called his mother." }
    ],
    note: "Active: make / see / hear sb DO. Passive: be made / seen / heard TO DO. let → be allowed to. Question about the doer: Who was it written BY?" },
  { type: "mcq", title: "Which sentence is correct?", short: "Correct one", instr: "Only one sentence is correct. Tap it.",
    items: [
      { id: "madeto", q: "Washing hands", o: ["The children were made to wash their hands.", "The children were made wash their hands.", "The children were made washing their hands.", "The children made to wash their hands."] },
      { id: "heardto", q: "He said he was guilty", o: ["He was heard to say that he was guilty.", "He was heard say that he was guilty.", "We heard him to say that he was guilty.", "He heard to say that he was guilty."] },
      { id: "whoby", q: "The essay", o: ["Who was this essay written by?", "Who was this essay written?", "By who this essay was written?", "Who this essay was written by?"] },
      { id: "nothing", q: "We haven't touched anything.", o: ["Nothing has been touched.", "Anything hasn't been touched.", "Nothing hasn't been touched.", "Anything has been touched."] },
      { id: "allowed", q: "They didn't let me buy a dog.", o: ["I was not allowed to buy a dog.", "I was not let to buy a dog.", "I was not let buy a dog.", "I didn't allow to buy a dog."] },
      { id: "given", q: "They gave him a puppy.", o: ["He was given a puppy.", "He was given to a puppy.", "A puppy was given him to.", "He gave a puppy."] },
      { id: "thought", q: "People believe he lives in Spain.", o: ["He is believed to live in Spain.", "He is believed living in Spain.", "He believes to live in Spain.", "It is believed him to live in Spain."] },
      { id: "having", q: "She had been frightened by the film.", o: ["Having been frightened by the film, she couldn't sleep.", "Been frightened by the film, she couldn't sleep.", "Having frightened by the film, she couldn't sleep.", "Being frighten by the film, she couldn't sleep."] },
      { id: "prep", q: "They accused Harry of stealing.", o: ["Harry was accused of stealing.", "Harry was accused stealing.", "Harry accused of stealing.", "Harry was of stealing accused."] },
      { id: "helpedto", q: "Joe helped Sue carry the bag.", o: ["Sue was helped to carry the bag.", "Sue was helped carry the bag.", "Sue was helped carrying the bag.", "Sue helped to carry the bag by Joe."] }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "thought", t: "Nessie [[is]] thought to be one of the world's most famous mysteries." },
      { id: "thought", t: "Arthur Grant is alleged to [[have]] seen Nessie in 1934." },
      { id: "given", t: "The plesiosaur had [[been]] considered extinct for 60 million years." },
      { id: "bywith", t: "Many recordings have been obtained [[by]] scientific teams." },
      { id: "prep", t: "None of them could [[be]] used as evidence." },
      { id: "heardto", t: "Monsters are [[being]] seen every now and then in other lochs." },
      { id: "madeto", t: "Scotland [[is]] visited by millions of tourists every year." },
      { id: "whoby", t: "Who was the bridge designed [[by]]?" },
      { id: "allowed", t: "We weren't [[allowed]] to use our phones." },
      { id: "nothing", t: "[[Nothing]] has been decided yet." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      { id: "madeto", t: "They were made to stay late.", ok: true },
      { id: "madeto", t: "They were made stay late.", ok: false, fix: "They were made to stay late." },
      { id: "allowed", t: "I was let to go out.", ok: false, fix: "I was allowed to go out." },
      { id: "bywith", t: "The letter was written with a pencil.", ok: true },
      { id: "bywith", t: "The film was directed with Spielberg.", ok: false, fix: "The film was directed by Spielberg." },
      { id: "whoby", t: "Who was the Mona Lisa painted by?", ok: true },
      { id: "nothing", t: "Anything has not been done.", ok: false, fix: "Nothing has been done." },
      { id: "heardto", t: "She was seen to enter the building.", ok: true },
      { id: "given", t: "Susan was bought a camera.", ok: true },
      { id: "thought", t: "He is said to have been very rich.", ok: true },
      { id: "prep", t: "The children were taken care by their aunt.", ok: false, fix: "The children were taken care of by their aunt." },
      { id: "having", t: "Been told off, he left.", ok: false, fix: "Having been told off, he left." }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the passive.",
    items: [
      { id: "thought", ru: "Считается, что замок очень старый.", en: "The castle is thought to be very old.", key: "is (thought|believed|said) to be" },
      { id: "given", ru: "Мне подарили щенка.", en: "I was given a puppy.", key: "was given" },
      { id: "madeto", ru: "Нас заставили ждать.", en: "We were made to wait.", key: "were made to wait" },
      { id: "allowed", ru: "Мне не разрешили выйти.", en: "I wasn't allowed to go out.", key: "(wasn'?t|was not) allowed to" },
      { id: "whoby", ru: "Кем была написана эта книга?", en: "Who was this book written by?", key: "written by" },
      { id: "heardto", ru: "Видели, как он ушёл.", en: "He was seen to leave.", key: "was seen to leave|was seen leaving" },
      { id: "prep", ru: "Его обвинили в краже.", en: "He was accused of stealing.", key: "accused of" },
      { id: "nothing", ru: "Ничего не было сделано.", en: "Nothing has been done.", key: "nothing (has|was) been done|nothing was done" },
      { id: "bywith", ru: "Фото сделано на телефон.", en: "The photo was taken with a phone.", key: "taken with" },
      { id: "boughtfor", ru: "Для неё купили платье.", en: "A dress was bought for her.", key: "bought for her|was bought a dress" }
    ] }
  ,{ type: "gaps", title: "One more round", short: "One more", instr: "Tap or write the right word.",
    items: [
      { id: "boughtfor", t: "A new bike was bought {{*for|to|by}} my brother." },
      { id: "boughtfor", t: "Flowers were bought {{*for|to|at}} the teacher." },
      { id: "helpedto", t: "The old man was helped {{*to cross|cross|crossing}} the road." },
      { id: "helpedto", t: "She was helped {{*to find|find|finding}} a job." }
    ] }
];
