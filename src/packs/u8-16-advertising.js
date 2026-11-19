// TITLE: Advertising
// EYEBROW: Use of English B2 · Unit 8 · Examination Practice A (Section 2) · Multiple-choice cloze
// SUB: Twelve words and phrases from the multiple-choice text “Advertising”: put effort into, inform, a variety of, choose from, have been put up, suggest, comments, what is more, recommend, ensure, furthermore, approve of. Five drills, with a new exam-style text.
// BOARD: Your phrases
const META = { ls: "uoe-b2-u8-advert" };
const P = [
  { id: "puts", phrase: "put a lot of effort into", ru: "вкладывать много сил в" },
  { id: "inform", phrase: "inform the public about", ru: "информировать публику о" },
  { id: "variety", phrase: "a variety of", ru: "разнообразные" },
  { id: "from", phrase: "choose from", ru: "выбирать из" },
  { id: "havebeen", phrase: "have been put up", ru: "были установлены" },
  { id: "suggest", phrase: "suggest that we buy", ru: "предлагать купить" },
  { id: "comments", phrase: "clever comments", ru: "остроумные замечания" },
  { id: "whatismore", phrase: "what is more", ru: "более того" },
  { id: "recommend", phrase: "recommend products", ru: "рекомендовать товары" },
  { id: "ensure", phrase: "ensure that", ru: "гарантировать, что" },
  { id: "furthermore", phrase: "furthermore", ru: "кроме того" },
  { id: "approve", phrase: "approve of", ru: "одобрять" }
];
const DRILLS = [
  { type: "gaps", title: "Choose A, B, C or D", short: "A B C D", instr: "Tap the option that best fits each gap.",
    items: [
      { id: "puts", t: "The company {{*puts|sets|lays|does}} a lot of effort into its adverts." },
      { id: "puts", t: "She {{*put|set|laid|made}} all her energy into the project." },
      { id: "inform", t: "Adverts are meant to {{*inform|introduce|explain|mention}} the public about new products." },
      { id: "inform", t: "Please {{*inform|announce|explain|mention}} us of any changes." },
      { id: "variety", t: "Adverts reach us through a {{*variety|choice|collection|selection}} of means." },
      { id: "variety", t: "The menu offers a wide {{*variety|collection|election|option}} of dishes." },
      { id: "from", t: "Companies can choose {{*from|between|through|throughout}} TV, radio or the internet." },
      { id: "from", t: "There are fifty colours to choose {{*from|between|of|for}}." },
      { id: "havebeen", t: "Huge billboards {{*have been|have|had been|had}} put up around our cities in recent years." },
      { id: "havebeen", t: "New signs {{*have been|have|has been|are being been}} put up this week." },
      { id: "suggest", t: "Billboards {{*suggest|mean|approve|consult}} that we buy this or that trainer." },
      { id: "suggest", t: "I {{*suggest|advise|recommend to|propose to}} that we leave now." },
      { id: "comments", t: "Advertisers use jingles or clever {{*comments|descriptions|reports|announcements}}." },
      { id: "comments", t: "Her funny {{*comments|reports|announcements|mentions}} made everyone laugh." },
      { id: "whatismore", t: "The ad is funny. {{*What is more|Yet|Not only|To be more specific}}, it's memorable." },
      { id: "whatismore", t: "The phone is cheap. {{*What's more|Yet|Otherwise|Nevertheless}}, it's very fast." },
      { id: "recommend", t: "Companies may pay film stars to {{*recommend|suggest|advise|propose}} their products." },
      { id: "recommend", t: "Which hotel would you {{*recommend|suggest me|advise|propose me}}?" },
      { id: "ensure", t: "These rules {{*ensure|reassure|insure|confirm}} that advertisers don't make false claims." },
      { id: "ensure", t: "Please {{*ensure|insure|reassure|assure}} that your seat belt is fastened." },
      { id: "furthermore", t: "Ads can only be shown in some areas. {{*Furthermore|Nevertheless|Otherwise|Likewise}}, some products can't be advertised at all." },
      { id: "furthermore", t: "The flat is large. {{*Furthermore|Yet|Otherwise|Nevertheless}}, it has a garden." },
      { id: "approve", t: "Some countries don't {{*approve|accept|admit|agree}} of tobacco advertising." },
      { id: "approve", t: "My parents don't {{*approve|agree|accept|admit}} of my new friends." }
    ] },
  { type: "gaps", title: "Exam text: Social media influencers", short: "Exam text", layout: "text", keepOrder: true,
    instr: "Read the whole text first. Then tap the best option for each gap.",
    items: [
      { t: "Today, influencers {{*put|set|lay|do#puts}} a lot of effort into making videos. Their job is to {{*inform|introduce|explain|mention#inform}} their followers about new products. They work on a {{*variety|choice|collection|selection#variety}} of platforms, and companies can choose {{*from|between|through|throughout#from}} thousands of them. Many new apps {{*have been|have|had been|had#havebeen}} created for this in the last few years. Influencers {{*suggest|mean|approve|consult#suggest}} that we try a new cream or a new game, and their followers leave {{*comments|descriptions|reports|announcements#comments}} under every post. {{*What is more|Yet|Not only|To be more specific#whatismore}}, some influencers are paid to {{*recommend|suggest|advise|propose#recommend}} products they have never used. New laws now {{*ensure|reassure|insure|confirm#ensure}} that paid posts are clearly marked. {{*Furthermore|Nevertheless|Otherwise|Likewise#furthermore}}, many parents do not {{*approve|accept|admit|agree#approve}} of children watching too many adverts." }
    ] },
  { type: "gaps", title: "Write the missing word", short: "Write it", instr: "No options now. Write ONE word in each gap.",
    items: [
      { id: "puts", t: "He [[puts]] a lot of effort into his work." },
      { id: "inform", t: "We will [[inform]] you about the results." },
      { id: "variety", t: "There's a wide [[variety]] of courses." },
      { id: "from", t: "Choose one [[from]] the list." },
      { id: "havebeen", t: "New traffic lights have [[been]] put up." },
      { id: "suggest", t: "I [[suggest]] we take a taxi." },
      { id: "comments", t: "Thank you for your helpful [[comments]]." },
      { id: "whatismore", t: "What is [[more]], it's free." },
      { id: "recommend", t: "I can [[recommend]] this book." },
      { id: "ensure", t: "We [[ensure]] the quality of our products." },
      { id: "furthermore", t: "[[Furthermore/Moreover/Besides]], the hotel has a pool." },
      { id: "approve", t: "I don't [[approve]] of this decision." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Is each sentence correct?",
    items: [
      { id: "from", t: "You can choose from many colours.", ok: true },
      { id: "suggest", t: "He suggested me to buy it.", ok: false, fix: "He suggested that I buy it. / He suggested buying it." },
      { id: "approve", t: "I don't approve of this advert.", ok: true },
      { id: "ensure", t: "Please insure that the door is locked.", ok: false, fix: "Please ensure that the door is locked." },
      { id: "inform", t: "Please inform us about any changes.", ok: true },
      { id: "variety", t: "There's a variety of options.", ok: true },
      { id: "puts", t: "She sets a lot of effort into her work.", ok: false, fix: "She puts a lot of effort into her work." },
      { id: "recommend", t: "Can you recommend me a good restaurant?", ok: false, fix: "Can you recommend a good restaurant (to me)?" },
      { id: "havebeen", t: "New posters have been put up.", ok: true },
      { id: "furthermore", t: "Furthermore, it's very cheap.", ok: true }
    ] },
  { type: "translate", title: "Say it in English", short: "Translate", instr: "Say it aloud, then type it. The check looks for the key word.",
    items: [
      { id: "suggest", ru: "Я предлагаю пойти домой.", en: "I suggest going home.", key: "suggest" },
      { id: "recommend", ru: "Я рекомендую этот фильм.", en: "I recommend this film.", key: "recommend" },
      { id: "approve", ru: "Мама не одобряет рекламу для детей.", en: "Mum doesn't approve of adverts for children.", key: "approve of" },
      { id: "ensure", ru: "Закон гарантирует это.", en: "The law ensures it.", key: "ensures|guarantees" },
      { id: "variety", ru: "Здесь большой выбор товаров.", en: "There's a wide variety of goods here.", key: "variety" },
      { id: "from", ru: "Выбери из списка.", en: "Choose from the list.", key: "choose from" },
      { id: "inform", ru: "Сообщите нам о результатах.", en: "Inform us about the results.", key: "inform" },
      { id: "whatismore", ru: "Более того, это полезно.", en: "What's more, it's useful.", key: "what'?s more|what is more|moreover" },
      { id: "puts", ru: "Он вкладывает много сил в работу.", en: "He puts a lot of effort into his work.", key: "puts .*into" },
      { id: "comments", ru: "Оставьте комментарий.", en: "Leave a comment.", key: "comment" }
    ] }
];
