// TITLE: Ensure, Insure or Reassure?
// EYEBROW: Use of English B2 · Unit 8 · Words Easily Confused H–I
// SUB: Nine verbs: ensure, insure, reassure, make sure, confirm; agree, accept, admit, approve. Five drills.
// BOARD: Your words
const META = { ls: "uoe-b2-u8-confHI" };
const P = [
  { id: "ensure", phrase: "ensure", ru: "обеспечить, гарантировать", en: "make certain that something happens (formal)" },
  { id: "insure", phrase: "insure (against)", ru: "застраховать", en: "buy insurance for something" },
  { id: "reassure", phrase: "reassure", ru: "успокоить, заверить", en: "make someone feel less worried" },
  { id: "makesure", phrase: "make sure", ru: "убедиться, проследить", en: "check that something is done" },
  { id: "confirm", phrase: "confirm", ru: "подтвердить", en: "say that something is definitely true or arranged" },
  { id: "agree", phrase: "agree (with)", ru: "соглашаться (с)", en: "have the same opinion" },
  { id: "accept", phrase: "accept", ru: "принимать (подарок, приглашение)", en: "take something that is offered" },
  { id: "admit", phrase: "admit", ru: "признать", en: "say that something bad is true" },
  { id: "approve", phrase: "approve (of)", ru: "одобрять", en: "think that something is good or right" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "ensure", t: "The role of the judge is to {{*ensure|insure|reassure}} proper legal proceedings." },
      { id: "ensure", t: "Please {{*ensure|insure|confirm}} that all doors are locked at night." },
      { id: "insure", t: "You should {{*insure|ensure|reassure}} your car against fire and theft." },
      { id: "insure", t: "Is your house {{*insured|ensured|reassured}}?" },
      { id: "reassure", t: "She {{*reassured|insured|confirmed}} me that everything would go according to plan." },
      { id: "reassure", t: "The doctor {{*reassured|ensured|insured}} the worried parents." },
      { id: "makesure", t: "{{*Make sure|Ensure that|Insure}} you close the windows before you go." },
      { id: "makesure", t: "{{*Make sure|Reassure|Confirm}} you have your passport!" },
      { id: "confirm", t: "I had to ring the airline to {{*confirm|ensure|reassure}} my flight." },
      { id: "confirm", t: "Can you {{*confirm|insure|accept}} your booking by email?" },
      { id: "agree", t: "I don't always {{*agree|accept|admit}} with Jessica." },
      { id: "agree", t: "We {{*agreed|accepted|approved}} to meet at six." },
      { id: "accept", t: "Children are warned not to {{*accept|agree|admit}} sweets from strangers." },
      { id: "accept", t: "She {{*accepted|agreed|approved}} the job offer." },
      { id: "admit", t: "The student {{*admitted|accepted|agreed}} that he had cheated in the test." },
      { id: "admit", t: "I {{*admit|accept|approve}} I was wrong." },
      { id: "approve", t: "I don't {{*approve|agree|accept}} of people smoking in a doctor's waiting room." },
      { id: "approve", t: "My parents don't {{*approve|admit|accept}} of my boyfriend." }
    ],
    note: "ensure = обеспечить. insure = застраховать. reassure = успокоить. agree WITH sb; approve OF sth; accept an offer (NOT agree an offer); admit + -ing / that." },
  { type: "meaning", title: "What does it mean?", short: "Meaning", instr: "Read the definition and tap the word." },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Write the missing word in the right form.",
    bank: ["ensure", "insure", "reassure", "make", "confirm", "agree", "accept", "admit", "approve"],
    items: [
      { id: "ensure", t: "Good food [[ensures]] good health." },
      { id: "insure", t: "We [[insured]] our luggage before the trip." },
      { id: "reassure", t: "The pilot [[reassured]] the passengers that there was no danger." },
      { id: "makesure", t: "[[Make]] sure you drink enough water." },
      { id: "confirm", t: "The hotel [[confirmed]] our reservation." },
      { id: "agree", t: "Do you [[agree]] with me?" },
      { id: "accept", t: "Please [[accept]] this small gift." },
      { id: "admit", t: "He [[admitted]] breaking the window." },
      { id: "approve", t: "My mum doesn't [[approve]] of tattoos." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the word correct?",
    items: [
      { id: "insure", t: "You should ensure your car against theft.", ok: false, fix: "You should insure your car against theft." },
      { id: "reassure", t: "She reassured me that it was fine.", ok: true },
      { id: "accept", t: "He agreed the invitation.", ok: false, fix: "He accepted the invitation." },
      { id: "admit", t: "He admitted stealing the money.", ok: true },
      { id: "approve", t: "I don't approve of lying.", ok: true },
      { id: "agree", t: "I agree with you.", ok: true },
      { id: "confirm", t: "Please reassure your flight 48 hours before.", ok: false, fix: "Please confirm your flight 48 hours before." },
      { id: "makesure", t: "Make sure you lock the door.", ok: true },
      { id: "approve", t: "My parents don't approve my friends.", ok: false, fix: "My parents don't approve of my friends." },
      { id: "ensure", t: "The coach must ensure the players' safety.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the right word.",
    items: [
      { id: "insure", ru: "Мы застраховали машину.", en: "We insured the car.", key: "insured" },
      { id: "reassure", ru: "Она меня успокоила.", en: "She reassured me.", key: "reassured" },
      { id: "makesure", ru: "Убедись, что выключил свет.", en: "Make sure you've turned off the light.", key: "make sure" },
      { id: "confirm", ru: "Подтвердите бронирование.", en: "Confirm the booking.", key: "confirm" },
      { id: "agree", ru: "Я с тобой не согласна.", en: "I don't agree with you.", key: "agree with" },
      { id: "accept", ru: "Она приняла приглашение.", en: "She accepted the invitation.", key: "accepted" },
      { id: "admit", ru: "Он признал свою ошибку.", en: "He admitted his mistake.", key: "admitted" },
      { id: "approve", ru: "Я не одобряю курение.", en: "I don't approve of smoking.", key: "approve of" },
      { id: "ensure", ru: "Мы гарантируем качество.", en: "We ensure quality.", key: "ensure|guarantee" }
    ] }
];
