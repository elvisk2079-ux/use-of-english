// TITLE: Had His Wallet Stolen
// EYEBROW: Use of English B2 · Unit 9 · Examination Practice B (Section 1) · Key word transformations
// SUB: The twelve patterns from the Unit 9 exam transformations: had sth stolen, get sth painted, get / have sth signed, have had sth rescheduled, a friend of ours, help yourself to, got sb to do, never lets anyone, behave yourself, had sb do, by themselves, enjoyed ourselves. Five drills.
// BOARD: Your patterns
const META = { ls: "uoe-b2-u9-examB" };
const P = [
  { id: "stolen", phrase: "Someone stole his bag. → He had his bag stolen.", ru: "у него украли" },
  { id: "getpainted", phrase: "The fence needs painting. → We need to get the fence painted.", ru: "нужно покрасить (кому-то)" },
  { id: "signed", phrase: "Make sure they sign it. → Get / Have it signed.", ru: "проследи, чтобы подписали" },
  { id: "rescheduled", phrase: "My assistant has moved it. → I have had it rescheduled.", ru: "мне перенесли" },
  { id: "ofours", phrase: "one of our friends → a friend of ours", ru: "один из наших друзей" },
  { id: "helpyourself", phrase: "Have some more. → Help yourself to some more.", ru: "угощайся" },
  { id: "gotto", phrase: "She finally agreed to… → They got her to…", ru: "уговорили её" },
  { id: "letsanyone", phrase: "He always does it on his own. → He never lets anyone (else) do it.", ru: "никому не позволяет" },
  { id: "behave", phrase: "be well-mannered → behave yourself", ru: "вести себя хорошо" },
  { id: "hadsbdo", phrase: "They were made to… → The teacher had them do…", ru: "учитель заставил их" },
  { id: "bythemselves", phrase: "No one helped them. → They did it by themselves.", ru: "сами" },
  { id: "enjoyed", phrase: "We had a great time. → We enjoyed ourselves.", ru: "хорошо провели время" }
];
const DRILLS = [
  { type: "mcq", title: "Which sentence means the same?", short: "Same meaning", instr: "Tap the sentence with the same meaning.",
    items: [
      { id: "stolen", q: "Someone stole Anna's phone on the train.", o: ["Anna had her phone stolen on the train.", "Anna stole her phone on the train.", "Anna had stolen her phone on the train.", "Anna's phone had her stolen on the train."] },
      { id: "getpainted", q: "Our garage needs painting.", o: ["We need to get our garage painted.", "We need to get painted our garage.", "We need to get our garage to paint.", "We need painting our garage."] },
      { id: "signed", q: "Make sure the parents sign the forms.", o: ["Get the forms signed by the parents.", "Get the parents signed the forms.", "Have the forms sign by the parents.", "Get the forms to sign the parents."] },
      { id: "rescheduled", q: "My manager has moved my interview to Friday.", o: ["I have had my interview rescheduled for Friday.", "I have rescheduled my manager for Friday.", "I had had my interview reschedule for Friday.", "My interview has had me rescheduled for Friday."] },
      { id: "ofours", q: "One of our neighbours is a singer.", o: ["A neighbour of ours is a singer.", "A neighbour of us is a singer.", "A neighbour of our is a singer.", "Our a neighbour is a singer."] },
      { id: "helpyourself", q: "Have some more pizza.", o: ["Help yourself to some more pizza.", "Help you to some more pizza.", "Help yourself with some more pizza.", "Help yourself some more pizza."] },
      { id: "gotto", q: "Max finally agreed to join the team.", o: ["They finally got Max to join the team.", "They finally got Max join the team.", "They finally got Max joining the team.", "They finally had Max to join the team."] },
      { id: "letsanyone", q: "She always cuts her hair on her own.", o: ["She never lets anyone else cut her hair.", "She never lets anyone to cut her hair.", "She always lets anyone cut her hair.", "She never has her hair cut herself."] },
      { id: "behave", q: "The kids were told to be polite at the wedding.", o: ["The kids were told to behave themselves at the wedding.", "The kids were told to behave them at the wedding.", "The kids were told behaving themselves at the wedding.", "The kids were told to behave theirselves at the wedding."] },
      { id: "hadsbdo", q: "The players were made to run ten laps.", o: ["The coach had the players run ten laps.", "The coach had the players to run ten laps.", "The coach had the players running ten laps.", "The coach had run the players ten laps."] },
      { id: "bythemselves", q: "Nobody helped the girls make the film.", o: ["The girls made the film by themselves.", "The girls made the film by them.", "The girls made themselves the film.", "The girls made the film on themselves."] },
      { id: "enjoyed", q: "We had a fantastic time at the beach.", o: ["We enjoyed ourselves a lot at the beach.", "We enjoyed a lot at the beach.", "We enjoyed us a lot at the beach.", "We were enjoyed a lot at the beach."] }
    ] },
  { type: "gaps", title: "The missing word", short: "Missing word", instr: "Tap the missing word.",
    items: [
      { id: "stolen", t: "Someone took my bike. → I had my bike {{*stolen|steal|stole}}." },
      { id: "getpainted", t: "The door needs painting. → We need to get the door {{*painted|paint|painting}}." },
      { id: "signed", t: "Make sure the boss signs it. → Get it {{*signed|sign|to sign}} by the boss." },
      { id: "rescheduled", t: "My dentist has moved my appointment. → I have {{*had|got|made}} my appointment moved." },
      { id: "ofours", t: "One of our teachers is French. → A teacher of {{*ours|our|us}} is French." },
      { id: "helpyourself", t: "Take some biscuits. → Help {{*yourself|you|your}} to some biscuits." },
      { id: "gotto", t: "Dad finally agreed to take us. → We finally got Dad {{*to take|take|taking}} us." },
      { id: "letsanyone", t: "He always drives himself. → He never {{*lets|allows|makes}} anyone else drive." },
      { id: "behave", t: "Be good at school! → {{*Behave|Behaving|Behaved}} yourself at school!" },
      { id: "hadsbdo", t: "We were made to wait. → They had us {{*wait|to wait|waited}}." },
      { id: "bythemselves", t: "No one helped them. → They did it by {{*themselves|theirselves|them}}." },
      { id: "enjoyed", t: "We had a great time. → We enjoyed {{*ourselves|us|ourself}}." }
    ] },
  { type: "gaps", title: "Write the missing words", short: "Write it", instr: "Complete the second sentence with 2–5 words, including the word in capitals.",
    items: [
      { id: "stolen", t: "Somebody stole Tom's wallet at the market. ^STOLEN^ → Tom [[had his wallet stolen]] at the market." },
      { id: "getpainted", t: "Our bedroom needs painting before the baby arrives. ^GET^ → We need [[to get our bedroom painted]] before the baby arrives." },
      { id: "signed", t: "Lucy, make sure the customers sign the forms. ^SIGNED^ → Lucy, [[get the forms signed/have the forms signed]] by the customers." },
      { id: "rescheduled", t: "My assistant has moved the call to Monday. ^HAD^ → I [[have had the call moved/have had the call rescheduled]] to Monday." },
      { id: "ofours", t: "Did you know that one of our cousins designed this dress? ^COUSIN^ → Did you know that [[a cousin of ours]] designed this dress?" },
      { id: "helpyourself", t: "Have some more salad. ^HELP^ → Please [[help yourself to]] some more salad." },
      { id: "gotto", t: "Kate finally agreed to sing at the party. ^GOT^ → They finally [[got Kate to sing]] at the party." },
      { id: "letsanyone", t: "He always repairs his bike on his own. ^ANYONE^ → He never [[lets anyone repair/lets anyone else repair]] his bike." },
      { id: "behave", t: "The children were told to be polite at the museum. ^BEHAVE^ → The children were told [[to behave themselves]] at the museum." },
      { id: "hadsbdo", t: "The pupils were made to write the essay again. ^HAD^ → The teacher [[had the pupils write]] the essay again." },
      { id: "bythemselves", t: "No one helped the boys put up the tent. ^BY^ → The boys [[put up the tent by themselves/put the tent up by themselves]]." },
      { id: "enjoyed", t: "We had a great time at the festival. ^ENJOYED^ → We [[enjoyed ourselves very much/enjoyed ourselves a lot]] at the festival." }
    ],
    note: "In the exam, contractions count as two words. Use between two and five words." },
  { type: "tf", title: "Same meaning?", short: "Same meaning", instr: "Does the second sentence mean the same and is it correct?",
    items: [
      { id: "stolen", t: "Someone stole my car. → I had stolen my car.", ok: false, fix: "I had my car stolen." },
      { id: "getpainted", t: "The house needs painting. → We need to get the house painted.", ok: true },
      { id: "signed", t: "Make sure they sign it. → Have it signed.", ok: true },
      { id: "rescheduled", t: "My boss moved the meeting. → I have had the meeting rescheduled.", ok: true },
      { id: "ofours", t: "One of our friends is a chef. → A friend of us is a chef.", ok: false, fix: "A friend of ours is a chef." },
      { id: "helpyourself", t: "Have some cake. → Help yourself with some cake.", ok: false, fix: "Help yourself to some cake." },
      { id: "gotto", t: "She agreed to come. → We got her to come.", ok: true },
      { id: "letsanyone", t: "He always cooks by himself. → He never lets anyone else cook.", ok: true },
      { id: "behave", t: "Be well-mannered! → Behave yourself!", ok: true },
      { id: "hadsbdo", t: "We were made to clean the room. → They had us to clean the room.", ok: false, fix: "They had us clean the room." },
      { id: "bythemselves", t: "No one helped them. → They did it by theirselves.", ok: false, fix: "They did it by themselves." },
      { id: "enjoyed", t: "We had fun. → We enjoyed ourselves.", ok: true }
    ] },
  { type: "order", title: "Build the sentence", short: "Build it", instr: "Build a sentence that means the same as the one in brackets.",
    items: [
      { id: "stolen", q: "(Someone stole her bag.)", s: "She had her bag stolen." },
      { id: "getpainted", q: "(The kitchen needs painting.)", s: "We need to get the kitchen painted." },
      { id: "signed", q: "(Make sure they sign the letter.)", s: "Get the letter signed." },
      { id: "rescheduled", q: "(My secretary has moved the meeting.)", s: "I have had the meeting rescheduled." },
      { id: "ofours", q: "(One of our friends is a pilot.)", s: "A friend of ours is a pilot." },
      { id: "helpyourself", q: "(Have some more tea.)", s: "Help yourself to some more tea." },
      { id: "gotto", q: "(Ben agreed to help.)", s: "We got Ben to help." },
      { id: "letsanyone", q: "(She always drives herself.)", s: "She never lets anyone else drive." },
      { id: "behave", q: "(Be good, children!)", s: "Behave yourselves, children!" },
      { id: "hadsbdo", q: "(The students were made to stay late.)", s: "The teacher had the students stay late." },
      { id: "bythemselves", q: "(No one helped them.)", s: "They did it by themselves." },
      { id: "enjoyed", q: "(We had a great time.)", s: "We enjoyed ourselves very much." }
    ] }
];
