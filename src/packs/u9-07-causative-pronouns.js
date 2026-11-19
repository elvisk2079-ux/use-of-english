// TITLE: Have It Done, By Myself
// EYEBROW: Use of English B2 · Unit 9 · Grammar Revision: Pronouns and Causative Form
// SUB: Thirteen patterns: have sth done, get sth done, have sb do, get sb to do, had my bike stolen, Did you have it…?, my own, a friend of mine, enjoy yourself, relax (no -self), each other, another / ten more, the others. Five drills, ending with a new text.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u9-caus" };
const P = [
  { id: "havedone", phrase: "have sth done", ru: "I had my hair cut. – Мне подстригли волосы (в салоне)." },
  { id: "getdone", phrase: "get sth done", ru: "I need to get my car repaired. – (то же, разговорно)" },
  { id: "havesbdo", phrase: "have sb do sth", ru: "She has her kids tidy their room. – заставляет, поручает" },
  { id: "getsbto", phrase: "get sb to do sth", ru: "I got him to help me. – уговорил его" },
  { id: "misfortune", phrase: "had sth stolen / broken into", ru: "У него украли велосипед – He had his bike stolen." },
  { id: "question", phrase: "Did you have it done?", ru: "Вопрос с do / does / did" },
  { id: "own", phrase: "my own / on my own", ru: "свой собственный / сам" },
  { id: "ofmine", phrase: "a friend of mine / of ours", ru: "один из моих друзей" },
  { id: "reflexive", phrase: "enjoy / help / teach yourself", ru: "возвратное местоимение" },
  { id: "noself", phrase: "relax, wake up, wash, dress (no -self)", ru: "без myself" },
  { id: "eachother", phrase: "each other / one another", ru: "друг друга" },
  { id: "another", phrase: "another glass / ten more miles", ru: "ещё один / ещё десять" },
  { id: "others", phrase: "the others / the other students", ru: "остальные (other без -s перед сущ.)" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the right form", short: "Right form", instr: "Tap the correct option.",
    items: [
      { id: "havedone", t: "I'm going to {{*have my hair cut|cut my hair by someone|have cut my hair}} on Friday." },
      { id: "getdone", t: "We need to {{*get the roof fixed|get fixed the roof|get the roof fix}} before winter." },
      { id: "havesbdo", t: "The teacher had us {{*rewrite|to rewrite|rewritten}} the essay." },
      { id: "getsbto", t: "I finally got my brother {{*to lend|lend|lent}} me his car." },
      { id: "misfortune", t: "Poor Kate! She {{*had her phone stolen|stole her phone|had stolen her phone}} on the bus." },
      { id: "question", t: "{{*Did you have|Had you|Have you had}} your eyes tested last year?" },
      { id: "own", t: "I'd love to have my {{*own|self|alone}} room." },
      { id: "ofmine", t: "A cousin {{*of mine|of me|of my}} is a pilot." },
      { id: "reflexive", t: "Did you enjoy {{*yourselves|you|yourself's}} at the party, guys?" },
      { id: "noself", t: "I woke {{*up|myself up|up myself}} at six." },
      { id: "eachother", t: "The two friends hugged {{*each other|themselves|one other}}." },
      { id: "another", t: "Could I have {{*another|one other|other}} piece of cake?" },
      { id: "others", t: "Where are {{*the others|the other|the others students}}? They're late." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the sentence correct?",
    items: [
      { id: "havedone", t: "I had my car washed yesterday.", ok: true },
      { id: "getdone", t: "You should get your teeth check.", ok: false, fix: "You should get your teeth checked." },
      { id: "havesbdo", t: "She had the waiter to bring more water.", ok: false, fix: "She had the waiter bring more water." },
      { id: "getsbto", t: "I got her change her mind.", ok: false, fix: "I got her to change her mind." },
      { id: "misfortune", t: "They had their house broken into last night.", ok: true },
      { id: "question", t: "Had you your nails done?", ok: false, fix: "Did you have your nails done?" },
      { id: "own", t: "I went shopping with my own mother.", ok: false, fix: "I went shopping with my mother. (own is for emphasis or ownership only)" },
      { id: "ofmine", t: "She's a friend of ours.", ok: true },
      { id: "reflexive", t: "Help yourself to some tea.", ok: true },
      { id: "noself", t: "You need to relax yourself.", ok: false, fix: "You need to relax." },
      { id: "eachother", t: "They looked at one other.", ok: false, fix: "They looked at each other / one another." },
      { id: "another", t: "We drove ten more kilometres.", ok: true },
      { id: "others", t: "I'll meet the others students later.", ok: false, fix: "I'll meet the other students later." }
    ] },
  { type: "gaps", title: "Write one word", short: "Write it", instr: "Write ONE word in each gap.",
    items: [
      { id: "havedone", t: "I [[had/got]] my bike repaired last week." },
      { id: "getdone", t: "It's time to get the windows [[cleaned]]." },
      { id: "havesbdo", t: "The boss had me [[work]] late on Friday." },
      { id: "getsbto", t: "Can you get Sam [[to]] call me back?" },
      { id: "misfortune", t: "He had his wallet [[stolen]] in the crowd." },
      { id: "question", t: "[[Did]] you have the walls painted?" },
      { id: "own", t: "Not even his [[own]] dog recognised him." },
      { id: "ofmine", t: "Is he a friend of [[yours]]? (you)" },
      { id: "reflexive", t: "He taught [[himself]] to play the guitar." },
      { id: "noself", t: "Hurry up and get [[dressed]]!" },
      { id: "eachother", t: "We've known [[each]] other for years." },
      { id: "another", t: "Let's wait [[another]] ten minutes." },
      { id: "others", t: "Tom is here, but where are the [[others]]?" }
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Put the words in order.",
    items: [
      { id: "havedone", s: "We are having our kitchen painted." },
      { id: "getdone", s: "I must get my passport renewed." },
      { id: "havesbdo", s: "She has her children tidy their rooms." },
      { id: "getsbto", s: "Mum got me to wash the dishes." },
      { id: "misfortune", s: "They had their car stolen last night." },
      { id: "question", s: "Did you have your hair dyed?" },
      { id: "own", s: "I painted the flat on my own." },
      { id: "ofmine", s: "A neighbour of ours is a famous chef." },
      { id: "reflexive", s: "We enjoyed ourselves at the concert." },
      { id: "noself", s: "He shaved and got dressed." },
      { id: "eachother", s: "They send each other funny videos." },
      { id: "another", s: "Can I have one more glass of juice?" },
      { id: "others", s: "The others are waiting outside." }
    ] },
  { type: "gaps", title: "Text: Moving house", short: "Text", layout: "text", keepOrder: true,
    instr: "Read the text and write ONE word in each gap.",
    items: [
      { t: "Last year my family finally bought a house of our [[own#own]]. It was old, so we had to have the roof [[repaired/fixed#havedone]] and get the walls [[painted#getdone]]. Dad tried to do some of the work by [[himself#reflexive]], but in the end he had a builder [[do#havesbdo]] most of it. A friend of [[his#ofmine]] helped too. Mum got my brother and me [[to#getsbto]] carry the boxes. On the first night we had our car [[broken#misfortune]] into – what bad luck! The police asked: “[[Did#question]] you have an alarm fitted?” We hadn't. After all that work we just wanted to [[relax#noself]]. My brother and I helped [[each#eachother]] other unpack, and then Mum said, “Let's work for [[another#another]] hour and then stop.” We finished our rooms and then went to help the [[others#others]]." }
    ] }
];
