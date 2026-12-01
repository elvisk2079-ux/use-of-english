// TITLE: But for the Heavy Rain
// EYEBROW: Use of English B2 · Unit 12 · Examination Practice B (Section 1) · Key word transformations
// SUB: The eight patterns from the Unit 12 exam transformations: provided (that) you pay, but for the rain, in case your flight is, should he notice, if he didn't consider, as long as you encourage, would not have missed, if he didn't give up. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u12-examB" };
const P = [
  {"id": "provided", "phrase": "Paying in cash entitles you to… → … provided (that) you pay in cash", "ru": "при условии, что"},
  {"id": "butfor", "phrase": "They didn't go because it rained heavily. → But for the heavy rain, they would have gone.", "ru": "если бы не"},
  {"id": "incase", "phrase": "It's possible your flight will be delayed, so… → … in case your flight is delayed", "ru": "на случай если"},
  {"id": "should", "phrase": "if he notices… → should he notice / if he should notice…", "ru": "если вдруг"},
  {"id": "ifnot", "phrase": "It would be foolish not to consider… → … if he didn't consider…", "ru": "было бы глупо, если бы не"},
  {"id": "aslong", "phrase": "With your encouragement, they will improve. → … as long as you encourage them.", "ru": "если только / пока"},
  {"id": "wouldnt", "phrase": "They missed it because they didn't see the sign. → They would not have missed it if they had seen…", "ru": "не пропустили бы, если бы"},
  {"id": "giveup", "phrase": "told him to quit smoking so that… → … would deteriorate if he didn't give up smoking", "ru": "если он не бросит"}
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "provided", q: "Booking online gives you a 10% discount.", o: ["You get a 10% discount provided you book online.", "You get a 10% discount provided you will book online.", "You get a 10% discount unless you book online.", "You get a 10% discount providing to book online."] },
      { id: "butfor", q: "We didn't play because it was so windy.", o: ["But for the strong wind, we would have played.", "But for it was windy, we would have played.", "But the wind, we would have played.", "But for the strong wind, we would play yesterday."] },
      { id: "incase", q: "The train might be late, so bring a book.", o: ["Bring a book in case the train is late.", "Bring a book in case the train will be late.", "Bring a book unless the train is late.", "Bring a book in case of the train is late."] },
      { id: "should", q: "Call me if you hear anything strange.", o: ["Call me should you hear anything strange.", "Call me should you heard anything strange.", "Call me if should you hear anything strange.", "Call me would you hear anything strange."] },
      { id: "ifnot", q: "It would be silly of you not to accept the offer.", o: ["It would be silly of you if you didn't accept the offer.", "It would be silly of you if you don't accept the offer.", "It would be silly of you unless you accepted the offer.", "It would be silly if you won't accept the offer."] },
      { id: "aslong", q: "With your support, she will succeed.", o: ["She will succeed as long as you support her.", "She will succeed as long you support her.", "She will succeed as soon as support her.", "She will succeed unless you support her."] },
      { id: "wouldnt", q: "I got lost because I didn't have a map.", o: ["I wouldn't have got lost if I had had a map.", "I wouldn't get lost if I had a map yesterday.", "I wouldn't have got lost if I would have a map.", "I won't have got lost if I had had a map."] },
      { id: "giveup", q: "The doctor told her to stop eating sugar so that her teeth wouldn't get worse.", o: ["The doctor warned that her teeth would get worse if she didn't give up sugar.", "The doctor warned that her teeth would get worse if she gave up sugar.", "The doctor warned that her teeth would get worse unless she didn't give up sugar.", "The doctor warned that her teeth would get worse if she won't give up sugar."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "provided", t: "Showing your card gets you in free. → You get in free provided {{*that|which|what}} you show your card." },
      { id: "butfor", t: "I passed only because you helped me. → But {{*for|of|with}} your help, I wouldn't have passed." },
      { id: "incase", t: "It might get cold, so take a scarf. → Take a scarf in case it {{*gets|will get|would get}} cold." },
      { id: "should", t: "Tell her if she asks. → Tell her {{*should|would|had}} she ask." },
      { id: "ifnot", t: "It would be a mistake not to go. → It would be a mistake if you {{*didn't|don't|wouldn't}} go." },
      { id: "aslong", t: "With practice, you'll get better. → You'll get better as long {{*as|that|so}} you practise." },
      { id: "wouldnt", t: "She failed because she didn't study. → She {{*wouldn't|won't|didn't}} have failed if she had studied." },
      { id: "giveup", t: "Stop drinking cola or your teeth will suffer. → Your teeth will suffer if you don't give {{*up|in|away}} cola." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.", note: "In the exam, contractions count as two words.",
    items: [
      { id: "provided", t: "Buying two tickets gets you a free drink. ^PROVIDED^ → You get a free drink [[provided you buy two]] tickets." },
      { id: "butfor", t: "They cancelled the match because it snowed heavily. ^SNOW^ → But for [[the heavy snow]], they wouldn't have cancelled the match." },
      { id: "incase", t: "It's possible the shop will be closed, so phone first. ^CASE^ → Phone first [[in case the shop is]] closed." },
      { id: "should", t: "You'd better leave if you feel ill. ^SHOULD^ → You'd better leave [[should you feel/if you should feel]] ill." },
      { id: "ifnot", t: "It would be foolish of her not to apply. ^IF^ → It would be foolish of her [[if she didn't apply]]." },
      { id: "aslong", t: "With your help, we'll finish on time. ^LONG^ → We'll finish on time [[as long as you help]] us." },
      { id: "wouldnt", t: "We missed the bus because we didn't hurry. ^WOULD^ → We [[would not have missed]] the bus if we had hurried." },
      { id: "giveup", t: "The coach told him to stop eating junk food so that he wouldn't gain weight. ^UP^ → The coach said he would gain weight [[if he didn't give up]] junk food." }
    ] },
  { type: "tf", title: "Same meaning?", short: "Right or wrong", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      {"id": "provided", "t": "Joining the club gets you a discount. → You get a discount provided you join the club.", "ok": true},
      {"id": "butfor", "t": "We were late because of the traffic. → But for the traffic, we wouldn't have been late.", "ok": true},
      {"id": "incase", "t": "It may rain, so take a coat. → Take a coat in case it rains.", "ok": true},
      {"id": "should", "t": "Phone the police if you see him. → Phone the police should you see him.", "ok": true},
      {"id": "ifnot", "t": "It would be crazy not to try. → It would be crazy if you didn't try.", "ok": true},
      {"id": "aslong", "t": "With good food, the dog will recover. → The dog will recover as long as it eats well.", "ok": true},
      {"id": "wouldnt", "t": "He was late because he overslept. → He wouldn't have been late if he hadn't overslept.", "ok": true},
      {"id": "giveup", "t": "Quit smoking or you'll get ill. → You'll get ill if you don't give up smoking.", "ok": true}
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      {"id": "provided", "q": "(Paying in cash gets you a discount.)", "s": "You get a discount provided you pay in cash."},
      {"id": "butfor", "q": "(We didn't go out because it was raining heavily.)", "s": "But for the heavy rain we would have gone out."},
      {"id": "incase", "q": "(Your flight might be delayed, so take a book.)", "s": "Take a book in case your flight is delayed."},
      {"id": "should", "q": "(If he notices anything, he will call the police.)", "s": "Should he notice anything he will call the police."},
      {"id": "ifnot", "q": "(It would be foolish of him not to consider it.)", "s": "It would be foolish of him if he didn't consider it."},
      {"id": "aslong", "q": "(With your encouragement, the players will improve.)", "s": "The players will improve as long as you encourage them."},
      {"id": "wouldnt", "q": "(They missed the turn because they didn't see the sign.)", "s": "They would not have missed the turn if they had seen the sign."},
      {"id": "giveup", "q": "(He had to quit smoking so that his health wouldn't get worse.)", "s": "His health would get worse if he didn't give up smoking."}
    ] }
];
