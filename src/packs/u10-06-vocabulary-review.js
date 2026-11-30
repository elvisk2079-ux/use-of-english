// TITLE: Vocabulary Check II
// EYEBROW: Use of English B2 · Unit 10 · Review · Section 2 · Vocabulary
// SUB: Ten words from Units 6–9: salary, estimate, available, deny, regardless of, lose your temper, debts, inadequate, independent, make sure. Five drills.
// BOARD: Your words
const META = { ls: "uoe-b2-u10-vocab" };
const P = [
  { id: "salary", phrase: "salary", ru: "зарплата (ежемесячная)", en: "money you get every month for your job" },
  { id: "estimate", phrase: "estimate", ru: "оценить (примерно)", en: "guess the size, cost or amount" },
  { id: "available", phrase: "available", ru: "доступный, свободный", en: "free to use or to be done" },
  { id: "deny", phrase: "deny (doing)", ru: "отрицать", en: "say something is not true" },
  { id: "regardless", phrase: "regardless of", ru: "несмотря на, независимо от", en: "without being affected by" },
  { id: "temper", phrase: "lose your temper", ru: "выйти из себя", en: "suddenly become very angry" },
  { id: "debts", phrase: "debts", ru: "долги", en: "money you owe to someone" },
  { id: "inadequate", phrase: "inadequate", ru: "неудовлетворительный, недостаточный", en: "not good enough" },
  { id: "independent", phrase: "independent", ru: "самостоятельный, независимый", en: "not needing help from others" },
  { id: "makesure", phrase: "make sure", ru: "убедиться, проследить", en: "check that something is true or done" }
];
const DRILLS = [
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Tap the word that fits.",
    items: [
      { id: "salary", t: "Her {{*salary|allowance|reward|income tax}} is paid on the last day of the month." },
      { id: "estimate", t: "Experts {{*estimate|predict|suppose|assume}} the cost of the repairs at $5,000." },
      { id: "available", t: "Is this room {{*available|spare|ready|handy}} for Friday night?" },
      { id: "deny", t: "He {{*denied|refused|rejected|resisted}} breaking the window." },
      { id: "regardless", t: "She went jogging {{*regardless|except|on behalf|thanks}} of the rain." },
      { id: "temper", t: "The coach lost his {{*temper|contact|chance|control}} and shouted at the referee." },
      { id: "debts", t: "It took them years to pay off their {{*debts|deposits|sums|budgets}}." },
      { id: "inadequate", t: "The hospital closed because of {{*inadequate|scarce|short|insufficiently}} funding." },
      { id: "independent", t: "At eighteen, he wanted to be {{*independent|engaged|incapable|relevant}} and live alone." },
      { id: "makesure", t: "{{*Make sure|Insure|Reassure|Inquire}} you switch off the oven." }
    ] },
  { type: "meaning", title: "Which word fits the definition?", short: "Definition", instr: "Read the definition and tap the word." },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Write the correct word from the cards.",
    items: [
      { id: "salary", t: "Teachers' [[salaries/salary]] have gone up this year." },
      { id: "estimate", t: "Can you [[estimate]] how long the journey will take?" },
      { id: "available", t: "Tickets are [[available]] online." },
      { id: "deny", t: "The minister [[denied]] taking the money." },
      { id: "regardless", t: "Everyone can join, [[regardless]] of age." },
      { id: "temper", t: "Try not to lose your [[temper]] with the children." },
      { id: "debts", t: "He borrowed money and now has huge [[debts]]." },
      { id: "inadequate", t: "The food was cold and the service was [[inadequate]]." },
      { id: "independent", t: "Living abroad made her more [[independent]]." },
      { id: "makesure", t: "Make [[sure]] the door is locked." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is the word used correctly?",
    items: [
      { id: "salary", t: "My pocket salary is 500 roubles a week.", ok: false, fix: "My pocket money / allowance is 500 roubles a week." },
      { id: "estimate", t: "It's hard to estimate the damage.", ok: true },
      { id: "available", t: "The manager isn't available right now.", ok: true },
      { id: "deny", t: "She denied to help me.", ok: false, fix: "She refused to help me." },
      { id: "regardless", t: "He bought it regardless the price.", ok: false, fix: "He bought it regardless of the price." },
      { id: "temper", t: "Dad lost his temper and shouted.", ok: true },
      { id: "debts", t: "They paid all their debts.", ok: true },
      { id: "inadequate", t: "The equipment was inadequate for the job.", ok: true },
      { id: "independent", t: "Teenagers want to be independent from parents.", ok: false, fix: "Teenagers want to be independent of their parents." },
      { id: "makesure", t: "Please insure that you have your passport.", ok: false, fix: "Please make sure that you have your passport." }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key word.",
    items: [
      { id: "salary", ru: "У него хорошая зарплата.", en: "He has a good salary.", key: "salary" },
      { id: "estimate", ru: "Трудно оценить расходы.", en: "It's hard to estimate the costs.", key: "estimate" },
      { id: "available", ru: "Этот товар есть в наличии?", en: "Is this item available?", key: "available" },
      { id: "deny", ru: "Он отрицает, что взял деньги.", en: "He denies taking the money.", key: "den(y|ies|ied)" },
      { id: "regardless", ru: "Независимо от погоды мы поедем.", en: "Regardless of the weather, we'll go.", key: "regardless of" },
      { id: "temper", ru: "Не выходи из себя!", en: "Don't lose your temper!", key: "temper" },
      { id: "debts", ru: "У них большие долги.", en: "They have big debts.", key: "debts?" },
      { id: "inadequate", ru: "Обслуживание было неудовлетворительным.", en: "The service was inadequate.", key: "inadequate" },
      { id: "independent", ru: "Она очень самостоятельная.", en: "She's very independent.", key: "independent" },
      { id: "makesure", ru: "Убедись, что окно закрыто.", en: "Make sure the window is closed.", key: "make sure" }
    ] }
];
