// TITLE: Would You Mind…?
// EYEBROW: Use of English B2 · Unit 7 · Key Transformations
// SUB: The key transformation patterns from Unit 7: Do you mind if…? / Would you mind my…?, needs tidying / needs to be tidied, there's no need for you to, needn't have gone, used to / would, were unable to, had better / the best thing to do. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u7-kwtpat" };
const P = [
  { id: "mind", phrase: "Could I…? → Do you mind if I…? / Would you mind my …ing?", ru: "Вы не против, если я…?" },
  { id: "wonder", phrase: "Could I…? → I wonder if I could…", ru: "Интересно, можно ли мне…" },
  { id: "needsing", phrase: "needs tidying = needs to be tidied", ru: "нуждается в уборке" },
  { id: "necessary", phrase: "You have to… → It is necessary for you to…", ru: "тебе необходимо…" },
  { id: "noneed", phrase: "You don't need to… → There is no need for you to… / You needn't…", ru: "нет необходимости" },
  { id: "needn'thave", phrase: "It wasn't necessary (but you did) → You needn't have …", ru: "зря сделал" },
  { id: "usedwould", phrase: "went every morning → used to go / would go", ru: "раньше (регулярно)" },
  { id: "unable", phrase: "didn't manage to → were unable to / didn't succeed in …ing", ru: "не смогли" },
  { id: "advice", phrase: "you should → you had better / the best thing you could do is…", ru: "лучше бы тебе…" }
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Read the first sentence. Tap the sentence with the same meaning.",
    items: [
      { id: "mind", q: "Could I open the window?", o: ["Do you mind if I open the window?", "Do you mind if I opening the window?", "Would you mind me to open the window?", "Do you mind to open the window?"] },
      { id: "mind", q: "Could I leave a bit early?", o: ["Would you mind my leaving a bit early?", "Would you mind me leave a bit early?", "Would you mind if I leaving a bit early?", "Would you mind me to leave a bit early?"] },
      { id: "wonder", q: "Could I borrow your pen?", o: ["I wonder if I could borrow your pen.", "I wonder could I borrow your pen?", "I wonder if could I borrow your pen.", "I wonder that I could borrow your pen."] },
      { id: "needsing", q: "Your room needs tidying.", o: ["Your room needs to be tidied.", "Your room needs to tidy.", "Your room needs being tidy.", "Your room needs tidied."] },
      { id: "necessary", q: "You have to tidy your room.", o: ["It is necessary for you to tidy your room.", "It is necessary that you to tidy your room.", "It is necessary you tidying your room.", "It is necessary for you tidy your room."] },
      { id: "noneed", q: "It isn't necessary for you to go shopping.", o: ["There is no need for you to go shopping.", "There is no need you to go shopping.", "There is no need for you going shopping.", "There isn't need for you to go shopping."] },
      { id: "needn'thave", q: "It was not necessary for you to go to the doctor, but you went.", o: ["You needn't have gone to the doctor.", "You didn't need go to the doctor.", "You needn't go to the doctor.", "You mustn't have gone to the doctor."] },
      { id: "usedwould", q: "My grandfather went fishing every morning.", o: ["My grandfather would go fishing every morning.", "My grandfather would went fishing every morning.", "My grandfather was used to go fishing every morning.", "My grandfather used going fishing every morning."] },
      { id: "unable", q: "The students did not manage to finish the project.", o: ["The students were unable to finish the project.", "The students were unable finishing the project.", "The students didn't succeed to finish the project.", "The students weren't able finish the project."] },
      { id: "advice", q: "I think you should take some time off work.", o: ["You had better take some time off work.", "You had better to take some time off work.", "You had better taking some time off work.", "You would better take some time off work."] },
      { id: "advice", q: "You should rest.", o: ["The best thing you could do is rest.", "The best thing you could do is resting it.", "The better thing you could do is rest.", "The best thing for you is to resting."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "The second sentence means the same as the first. Tap the missing word.",
    items: [
      { id: "mind", t: "Can I turn the music down? → Do you mind {{*if|that|whether}} I turn the music down?" },
      { id: "mind", t: "Can I turn the music down? → Would you mind {{*my|me to|I}} turning the music down?" },
      { id: "wonder", t: "Can I sit here? → I {{*wonder|ask|think}} if I could sit here." },
      { id: "needsing", t: "The car needs to be washed. → The car needs {{*washing|to wash|wash}}." },
      { id: "noneed", t: "You don't have to pay. → There's no {{*need|use|point}} for you to pay." },
      { id: "noneed", t: "You don't have to pay. → You {{*needn't|mustn't|can't}} pay." },
      { id: "needn'thave", t: "It wasn't necessary to bring food, but we did. → We needn't {{*have|had|to}} brought food." },
      { id: "usedwould", t: "She walked to school every day. → She {{*used|would|was}} to walk to school every day." },
      { id: "unable", t: "We didn't manage to fix it. → We were {{*unable|disable|not able}} to fix it." },
      { id: "advice", t: "You should leave now. → You {{*had|would|have}} better leave now." }
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      { id: "mind", q: "(Could I turn the TV off?)", s: "Do you mind if I turn the TV off?" },
      { id: "needsing", q: "(Somebody needs to paint the fence.)", s: "The fence needs painting." },
      { id: "noneed", q: "(You don't have to wait.)", s: "There is no need for you to wait." },
      { id: "needn'thave", q: "(It wasn't necessary to call a taxi, but we did.)", s: "We needn't have called a taxi." },
      { id: "usedwould", q: "(He played chess every evening as a boy.)", s: "He would play chess every evening." },
      { id: "unable", q: "(They didn't manage to win.)", s: "They didn't succeed in winning." },
      { id: "advice", q: "(I think you should see a doctor.)", s: "You had better see a doctor." },
      { id: "wonder", q: "(Could I use your phone?)", s: "I wonder if I could use your phone." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.",
    items: [
      { id: "mind", t: "Can I close the door? ^MIND^ → Do [[you mind if I close/you mind if i close]] the door?" },
      { id: "mind", t: "Can I leave early? ^MY^ → Would you [[mind my leaving]] early?" },
      { id: "needsing", t: "Somebody should cut the grass. ^NEEDS^ → The grass [[needs cutting/needs to be cut]]." },
      { id: "necessary", t: "You have to sign the form. ^NECESSARY^ → It [[is necessary for you to/is necessary that you]] sign the form." },
      { id: "noneed", t: "You don't have to bring anything. ^NEED^ → There is [[no need for you to]] bring anything." },
      { id: "needn'thave", t: "It wasn't necessary for you to buy flowers. ^HAVE^ → You [[needn't have bought/need not have bought]] flowers." },
      { id: "usedwould", t: "As a child, I went swimming every Saturday. ^WOULD^ → As a child, I [[would go swimming]] every Saturday." },
      { id: "unable", t: "We didn't manage to find a hotel. ^UNABLE^ → We [[were unable to find]] a hotel." },
      { id: "advice", t: "I think you should go to bed early. ^BETTER^ → You [[had better go/'d better go]] to bed early." },
      { id: "advice", t: "You should apologise. ^THING^ → The best [[thing you could do is/thing to do is/thing for you to do is]] apologise." }
    ],
    note: "Contractions count as two words in the exam: needn't = need not. Check that you have used between two and five words." },
  { type: "tf", title: "Same meaning?", short: "Same meaning", instr: "Does the second sentence mean the same as the first, and is it correct?",
    items: [
      { id: "mind", t: "Can I smoke here? → Do you mind if I smoke here?", ok: true },
      { id: "mind", t: "Can I smoke here? → Would you mind me to smoke here?", ok: false, fix: "Would you mind my smoking / if I smoked here?" },
      { id: "needsing", t: "The house needs painting. → The house needs to be painted.", ok: true },
      { id: "noneed", t: "You don't have to come. → There's no need you to come.", ok: false, fix: "There's no need for you to come." },
      { id: "needn'thave", t: "It wasn't necessary, but she cooked. → She didn't need to cook.", ok: false, fix: "She needn't have cooked. (didn't need to – мы не знаем, готовила ли)" },
      { id: "usedwould", t: "He went fishing every Sunday. → He used to go fishing every Sunday.", ok: true },
      { id: "unable", t: "They didn't manage to finish. → They were unable to finish.", ok: true },
      { id: "advice", t: "You should rest. → You'd better to rest.", ok: false, fix: "You'd better rest." },
      { id: "wonder", t: "Could I ask a question? → I wonder if I could ask a question.", ok: true }
    ] },
  { type: "gaps", title: "One more round", short: "More practice", instr: "Tap the missing word.",
    items: [
      { id: "necessary", t: "You must fill in the form. → It is necessary {{*for|that|to}} you to fill in the form." },
      { id: "necessary", t: "You must wear a helmet. → It is necessary {{*that|for|to}} you wear a helmet." },
      { id: "wonder", t: "Can I ask you something? → I {{*wonder|wander|want}} if I could ask you something." }
    ] }
];
