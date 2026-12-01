// TITLE: No Matter How Hard
// EYEBROW: Use of English B2 · Unit 11 · Key Transformations
// SUB: Eight transformation patterns: although → despite the fact that, but → however hard / no matter how, so → because / since / not feeling well, because → thanks to / owing to, whatever → no matter what, because we didn't want to → so as not to / for fear of, so much → such a lot of, so weak → too weak / not strong enough. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u11-kwt" };
const P = [
  {"id": "despite", "phrase": "Although it rained, … → Despite the (heavy) rain / the fact that it rained, …", "ru": "хотя → несмотря на"},
  {"id": "however", "phrase": "They worked hard but failed. → However hard / No matter how hard they worked, they failed.", "ru": "как бы ни"},
  {"id": "since", "phrase": "Jane wasn't well, so she stayed in. → As / Since Jane wasn't well, … / Not feeling well, …", "ru": "так как"},
  {"id": "thanks", "phrase": "… because they acted fast → thanks to / owing to their fast action", "ru": "благодаря / из-за"},
  {"id": "whatever", "phrase": "Whatever he says, … → No matter what he says, …", "ru": "что бы ни"},
  {"id": "fear", "phrase": "… because we didn't want to miss it → so as not to miss / for fear of missing", "ru": "чтобы не / из страха"},
  {"id": "such", "phrase": "so much smoke that → such a lot of smoke that", "ru": "так много … что"},
  {"id": "toenough", "phrase": "so weak that he didn't survive → too weak to / not strong enough to", "ru": "слишком … чтобы / недостаточно … чтобы"}
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "despite", q: "Although it was snowing, the planes took off.", o: ["Despite the snow, the planes took off.", "Despite it was snowing, the planes took off.", "Although the snow, the planes took off.", "In spite snowing, the planes took off."] },
      { id: "however", q: "He trained hard but he lost.", o: ["However hard he trained, he lost.", "However he trained hard, he lost.", "No matter hard he trained, he lost.", "How hard however he trained, he lost."] },
      { id: "since", q: "Tom was hungry, so he made a sandwich.", o: ["As Tom was hungry, he made a sandwich.", "As of Tom was hungry, he made a sandwich.", "Because of Tom was hungry, he made a sandwich.", "Since hungry Tom, he made a sandwich."] },
      { id: "thanks", q: "We won because the coach gave good advice.", o: ["We won thanks to the coach's good advice.", "We won thanks the coach's good advice.", "We won thanks to the coach gave good advice.", "We won due the coach's advice."] },
      { id: "whatever", q: "Whatever you do, don't press that button.", o: ["No matter what you do, don't press that button.", "No matter you do, don't press that button.", "What no matter you do, don't press that button.", "However you do, don't press that button."] },
      { id: "fear", q: "I left early because I didn't want to miss the bus.", o: ["I left early so as not to miss the bus.", "I left early so as to not miss the bus.", "I left early for not missing the bus.", "I left early in order to don't miss the bus."] },
      { id: "such", q: "There was so much noise that I couldn't think.", o: ["There was such a lot of noise that I couldn't think.", "There was such noise a lot that I couldn't think.", "There was so a lot of noise that I couldn't think.", "There was such lot of noise that I couldn't think."] },
      { id: "toenough", q: "The box was so heavy that I couldn't lift it.", o: ["The box was too heavy for me to lift.", "The box was too heavy for me to lift it.", "The box was so heavy for me to lift.", "The box was enough heavy to lift."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "despite", t: "Even though he was tired, he went out. → In spite of {{*being|be|he was}} tired, he went out." },
      { id: "however", t: "She studied a lot, but she failed. → No matter how {{*much|many|hard much}} she studied, she failed." },
      { id: "since", t: "I didn't feel well, so I stayed home. → {{*Not|No|Don't}} feeling well, I stayed home." },
      { id: "thanks", t: "The flight was late because there was fog. → The flight was late {{*owing|thanks|because}} to fog." },
      { id: "whatever", t: "Whatever happens, I'll help you. → No matter {{*what|how|which}} happens, I'll help you." },
      { id: "fear", t: "She whispered because she didn't want to wake him. → She whispered for fear {{*of waking|to wake|of wake}} him." },
      { id: "such", t: "The film was so funny that we cried. → It was {{*such a|so a|such}} funny film that we cried." },
      { id: "toenough", t: "She is so young that she can't drive. → She isn't old {{*enough|too|so}} to drive." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.",
    items: [
      { id: "despite", t: "Although she was ill, she came. ^FACT^ → Despite [[the fact that]] she was ill, she came." },
      { id: "however", t: "I try hard but I can't sleep. ^MATTER^ → No [[matter how hard]] I try, I can't sleep." },
      { id: "since", t: "It was late, so we took a taxi. ^SINCE^ → [[Since it was late]], we took a taxi." },
      { id: "thanks", t: "She passed because she worked hard. ^THANKS^ → She passed [[thanks to her hard]] work." },
      { id: "whatever", t: "Whatever she cooks, it tastes great. ^MATTER^ → [[No matter what]] she cooks, it tastes great." },
      { id: "fear", t: "I took a map because I didn't want to get lost. ^AS^ → I took a map [[so as not to get]] lost." },
      { id: "such", t: "There were so many people that we left. ^LOT^ → There were [[such a lot of]] people that we left." },
      { id: "toenough", t: "The water was so cold that we didn't swim. ^TOO^ → The water was [[too cold for us]] to swim in." }
    ] },
  { type: "tf", title: "Same meaning?", short: "Right or wrong", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      {"id": "despite", "t": "Although it was cold, we swam. → Despite the cold, we swam.", "ok": true},
      {"id": "however", "t": "I ran fast but I missed it. → However fast I ran, I missed it.", "ok": true},
      {"id": "since", "t": "She was tired, so she went to bed. → Because of she was tired, she went to bed.", "ok": false, "fix": "Because / As she was tired, she went to bed."},
      {"id": "thanks", "t": "He survived because the doctors acted quickly. → He survived thanks to the doctors' quick action.", "ok": true},
      {"id": "whatever", "t": "Whatever he says, I won't believe him. → No matter what he says, I won't believe him.", "ok": true},
      {"id": "fear", "t": "He wore a coat for fear of catching a cold.", "ok": true},
      {"id": "such", "t": "It was such a hot day that we stayed in.", "ok": true},
      {"id": "toenough", "t": "He's too short to reach the shelf.", "ok": true}
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      {"id": "despite", "q": "(Although it rained heavily, they went out.)", "s": "Despite the heavy rain they went out."},
      {"id": "however", "q": "(He tried hard but he failed.)", "s": "No matter how hard he tried he failed."},
      {"id": "since", "q": "(It was raining, so we stayed inside.)", "s": "Since it was raining we stayed inside."},
      {"id": "thanks", "q": "(We arrived late because the traffic was heavy.)", "s": "We arrived late due to the heavy traffic."},
      {"id": "whatever", "q": "(Whatever happens, I will love you.)", "s": "I will love you no matter what happens."},
      {"id": "fear", "q": "(We left early because we didn't want to miss the start.)", "s": "We left early so as not to miss the start."},
      {"id": "such", "q": "(The book was so good that I read it twice.)", "s": "It was such a good book that I read it twice."},
      {"id": "toenough", "q": "(The coffee was so hot that I couldn't drink it.)", "s": "The coffee was too hot to drink."}
    ] }
];
