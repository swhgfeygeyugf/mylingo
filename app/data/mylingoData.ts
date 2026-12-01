export type ScreenId = "onboarding" | "language" | "home" | "stats";

export type LanguageId = "spanish" | "french" | "italian" | "chinese" | "korean";

export interface LanguageOption {
  id: LanguageId;
  name: string;
  nativeName: string;
  gradient: string;
  textColor: string;
  greeting: string;
}

export interface LessonPhrase {
  target: string;
  pronunciation: string;
  english: string;
}

export interface LessonCardData {
  id: "hello" | "sport" | "food" | "travel";
  title: string;
  subtitle: string;
  bgColor: string;
  rotation: string;
  zIndex: number;
  levelTag: string;
  duration: string;
  phrasesByLanguage: Record<LanguageId, LessonPhrase[]>;
}

export type ChartTab = "theory" | "practice" | "lexicon";

export interface ChartSeries {
  tab: ChartTab;
  label: string;
  dotColor: string;
  score: string;
  delta: string;
  summary: string;
  points: { day: string; value: number }[];
}

export const LANGUAGES: LanguageOption[] = [
  {
    id: "spanish",
    name: "Spanish",
    nativeName: "Español",
    gradient: "linear-gradient(135deg, #6E7B4F 0%, #8C9A65 100%)",
    textColor: "#FFFFFF",
    greeting: "¡Hola!",
  },
  {
    id: "french",
    name: "French",
    nativeName: "Français",
    gradient: "linear-gradient(135deg, #E24B38 0%, #F46D58 100%)",
    textColor: "#FFFFFF",
    greeting: "Bonjour !",
  },
  {
    id: "italian",
    name: "Italian",
    nativeName: "Italiano",
    gradient: "linear-gradient(135deg, #F3BE3F 0%, #FAD467 100%)",
    textColor: "#1B1B1D",
    greeting: "Ciao!",
  },
  {
    id: "chinese",
    name: "Chinese",
    nativeName: "中文",
    gradient: "linear-gradient(135deg, #9ECAE0 0%, #C6E3F1 100%)",
    textColor: "#1B1B1D",
    greeting: "你好!",
  },
  {
    id: "korean",
    name: "Korean",
    nativeName: "한국어",
    gradient: "linear-gradient(135deg, #5F5A96 0%, #817BB8 100%)",
    textColor: "#FFFFFF",
    greeting: "안녕하세요!",
  },
];

export const LESSONS: LessonCardData[] = [
  {
    id: "hello",
    title: "Say Hello",
    subtitle: "Greetings and introductions",
    bgColor: "#EE5B47",
    rotation: "-rotate-[2.2deg]",
    zIndex: 10,
    levelTag: "Unit 1 • Basics",
    duration: "5 min",
    phrasesByLanguage: {
      italian: [
        { target: "Ciao, piacere!", pronunciation: "chao, pya-CHE-re", english: "Hi, nice to meet you!" },
        { target: "Come stai oggi?", pronunciation: "KO-me stai OD-jee", english: "How are you today?" },
        { target: "Mi chiamo Hanna.", pronunciation: "mee KYA-mo HAN-na", english: "My name is Hanna." },
      ],
      french: [
        { target: "Bonjour, enchanté !", pronunciation: "bon-ZHOOR, ahn-shahn-TAY", english: "Hello, nice to meet you!" },
        { target: "Comment allez-vous ?", pronunciation: "ko-mahn ta-lay-VOO", english: "How are you?" },
        { target: "Je m'appelle Hanna.", pronunciation: "zhuh ma-PEL HAN-na", english: "My name is Hanna." },
      ],
      spanish: [
        { target: "¡Hola, mucho gusto!", pronunciation: "O-la, MOO-cho GOOS-to", english: "Hi, nice to meet you!" },
        { target: "¿Cómo estás hoy?", pronunciation: "KO-mo es-TAS oy", english: "How are you today?" },
        { target: "Me llamo Hanna.", pronunciation: "me YA-mo HAN-na", english: "My name is Hanna." },
      ],
      chinese: [
        { target: "你好，很高兴认识你！", pronunciation: "Nǐ hǎo, hěn gāoxìng rènshi nǐ", english: "Hi, nice to meet you!" },
        { target: "你今天怎么样？", pronunciation: "Nǐ jīntiān zěnmeyàng?", english: "How are you today?" },
        { target: "我叫 Hanna。", pronunciation: "Wǒ jiào Hanna.", english: "My name is Hanna." },
      ],
      korean: [
        { target: "안녕하세요, 반가워요!", pronunciation: "An-nyeong-ha-se-yo, ban-ga-wo-yo", english: "Hi, nice to meet you!" },
        { target: "오늘 기분이 어때요?", pronunciation: "O-neul gi-bun-i eo-ttae-yo?", english: "How are you today?" },
        { target: "제 이름은 한나예요.", pronunciation: "Je i-reum-eun Han-na-ye-yo.", english: "My name is Hanna." },
      ],
    },
  },
  {
    id: "sport",
    title: "Sport & Activities",
    subtitle: "Master Sports Vocabulary in Multiple Languages",
    bgColor: "#F5C74F",
    rotation: "rotate-[1.6deg]",
    zIndex: 20,
    levelTag: "Unit 2 • Active",
    duration: "7 min",
    phrasesByLanguage: {
      italian: [
        { target: "Giochiamo a tennis?", pronunciation: "jo-KYA-mo a TEN-nees", english: "Shall we play tennis?" },
        { target: "Vado a correre.", pronunciation: "VA-do a kor-RE-re", english: "I am going for a run." },
        { target: "Che bella partita!", pronunciation: "ke BEL-la par-TEE-ta", english: "What a great match!" },
      ],
      french: [
        { target: "On joue au tennis ?", pronunciation: "ohn zhoo oh te-NEES", english: "Shall we play tennis?" },
        { target: "Je vais courir.", pronunciation: "zhuh vay koo-REER", english: "I am going for a run." },
        { target: "Quel beau match !", pronunciation: "kel bo match", english: "What a great match!" },
      ],
      spanish: [
        { target: "¿Jugamos al tenis?", pronunciation: "hoo-GA-mos al TE-nees", english: "Shall we play tennis?" },
        { target: "Voy a correr.", pronunciation: "boy a ko-RER", english: "I am going for a run." },
        { target: "¡Qué gran partido!", pronunciation: "ke gran par-TEE-do", english: "What a great match!" },
      ],
      chinese: [
        { target: "我们去打网球吧？", pronunciation: "Wǒmen qù dǎ wǎngqiú ba?", english: "Shall we play tennis?" },
        { target: "我去跑步。", pronunciation: "Wǒ qù pǎobù.", english: "I am going for a run." },
        { target: "真是精彩的比赛！", pronunciation: "Zhēn shì jīngcǎi de bǐsài!", english: "What a great match!" },
      ],
      korean: [
        { target: "테니스 칠까요?", pronunciation: "Te-ni-seu chil-kka-yo?", english: "Shall we play tennis?" },
        { target: "달리기 하러 가요.", pronunciation: "Dal-li-gi ha-reo ga-yo.", english: "I am going for a run." },
        { target: "정말 멋진 경기였어요!", pronunciation: "Jeong-mal meot-jin gyeong-gi-yeoss-eo-yo!", english: "What a great match!" },
      ],
    },
  },
  {
    id: "food",
    title: "Food & Cooking",
    subtitle: "Learn Recipes & Culinary Expressions",
    bgColor: "#9BB0A1",
    rotation: "-rotate-[1.2deg]",
    zIndex: 30,
    levelTag: "Unit 3 • Taste",
    duration: "6 min",
    phrasesByLanguage: {
      italian: [
        { target: "Vorrei un caffè, per favore.", pronunciation: "vor-REI oon kaf-FE", english: "I would like a coffee, please." },
        { target: "È davvero delizioso!", pronunciation: "e dav-VE-ro de-lee-TSYO-zo", english: "It is really delicious!" },
        { target: "Il conto, per favore.", pronunciation: "eel KON-to per fa-VO-re", english: "The bill, please." },
      ],
      french: [
        { target: "Un café, s'il vous plaît.", pronunciation: "uhn ka-FAY seel voo ple", english: "A coffee, please." },
        { target: "C'est vraiment délicieux !", pronunciation: "se vre-mahn day-lee-SYUH", english: "It is really delicious!" },
        { target: "L'addition, s'il vous plaît.", pronunciation: "la-dee-SYOHN seel voo ple", english: "The bill, please." },
      ],
      spanish: [
        { target: "Un café, por favor.", pronunciation: "oon ka-FE por fa-BOR", english: "A coffee, please." },
        { target: "¡Está delicioso!", pronunciation: "es-TA de-lee-SYO-so", english: "It is delicious!" },
        { target: "La cuenta, por favor.", pronunciation: "la KWEN-ta por fa-BOR", english: "The bill, please." },
      ],
      chinese: [
        { target: "请给我一杯咖啡。", pronunciation: "Qǐng gěi wǒ yì bēi kāfēi.", english: "A coffee, please." },
        { target: "真的很好吃！", pronunciation: "Zhēn de hěn hǎochī!", english: "It is really delicious!" },
        { target: "请买单。", pronunciation: "Qǐng mǎidān.", english: "The bill, please." },
      ],
      korean: [
        { target: "커피 한 잔 주세요.", pronunciation: "Keo-pi han jan ju-se-yo.", english: "A coffee, please." },
        { target: "정말 맛있어요!", pronunciation: "Jeong-mal mas-iss-eo-yo!", english: "It is really delicious!" },
        { target: "계산서 주세요.", pronunciation: "Gye-san-seo ju-se-yo.", english: "The bill, please." },
      ],
    },
  },
  {
    id: "travel",
    title: "Traveling",
    subtitle: "Expand your vocabulary for every trip",
    bgColor: "#D5EE8C",
    rotation: "rotate-[0.8deg]",
    zIndex: 40,
    levelTag: "Unit 4 • Explore",
    duration: "8 min",
    phrasesByLanguage: {
      italian: [
        { target: "Dov'è la stazione?", pronunciation: "do-VE la sta-TSYO-ne", english: "Where is the train station?" },
        { target: "Un biglietto per Roma.", pronunciation: "oon bee-LYET-to per RO-ma", english: "One ticket to Rome." },
        { target: "Posso avere una mappa?", pronunciation: "POS-so a-VE-re OO-na MAP-pa", english: "Can I have a map?" },
      ],
      french: [
        { target: "Où est la gare ?", pronunciation: "oo e la GAR", english: "Where is the train station?" },
        { target: "Un billet pour Paris.", pronunciation: "uhn bee-YE poor pa-REE", english: "One ticket to Paris." },
        { target: "Avez-vous une carte ?", pronunciation: "a-vay voo oon KART", english: "Do you have a map?" },
      ],
      spanish: [
        { target: "¿Dónde está la estación?", pronunciation: "DON-de es-TA la es-ta-SYON", english: "Where is the station?" },
        { target: "Un boleto para Madrid.", pronunciation: "oon bo-LE-to PA-ra ma-DREED", english: "One ticket to Madrid." },
        { target: "¿Tiene un mapa?", pronunciation: "TYE-ne oon MA-pa", english: "Do you have a map?" },
      ],
      chinese: [
        { target: "火车站在哪里？", pronunciation: "Huǒchēzhàn zài nǎlǐ?", english: "Where is the train station?" },
        { target: "一张去北京的票。", pronunciation: "Yì zhāng qù Běijīng de piào.", english: "One ticket to Beijing." },
        { target: "请问有地图吗？", pronunciation: "Qǐngwèn yǒu dìtú ma?", english: "Do you have a map?" },
      ],
      korean: [
        { target: "기차역이 어디예요?", pronunciation: "Gi-cha-yeog-i eo-di-ye-yo?", english: "Where is the train station?" },
        { target: "서울행 표 한 장 주세요.", pronunciation: "Seo-ul-haeng pyo han jang ju-se-yo.", english: "One ticket to Seoul, please." },
        { target: "지도 하나 주실 수 있나요?", pronunciation: "Ji-do ha-na ju-sil su iss-na-yo?", english: "Can you give me a map?" },
      ],
    },
  },
];

export const CHART_SERIES: Record<ChartTab, ChartSeries> = {
  theory: {
    tab: "theory",
    label: "Theory",
    dotColor: "#18181A",
    score: "92%",
    delta: "+14% this week",
    summary: "Grammar rules & sentence structures mastered",
    points: [
      { day: "Mon", value: 42 },
      { day: "Tue", value: 58 },
      { day: "Wed", value: 51 },
      { day: "Thu", value: 74 },
      { day: "Fri", value: 69 },
      { day: "Sat", value: 86 },
      { day: "Sun", value: 92 },
    ],
  },
  practice: {
    tab: "practice",
    label: "Practice",
    dotColor: "#EE5B47",
    score: "48 min",
    delta: "+12 min daily avg",
    summary: "Speaking drills & AI conversation sessions",
    points: [
      { day: "Mon", value: 35 },
      { day: "Tue", value: 44 },
      { day: "Wed", value: 68 },
      { day: "Thu", value: 60 },
      { day: "Fri", value: 84 },
      { day: "Sat", value: 79 },
      { day: "Sun", value: 95 },
    ],
  },
  lexicon: {
    tab: "lexicon",
    label: "Lexicon",
    dotColor: "#F5C74F",
    score: "340 words",
    delta: "+38 new words",
    summary: "Active vocabulary retained with spaced recall",
    points: [
      { day: "Mon", value: 30 },
      { day: "Tue", value: 40 },
      { day: "Wed", value: 55 },
      { day: "Thu", value: 62 },
      { day: "Fri", value: 72 },
      { day: "Sat", value: 81 },
      { day: "Sun", value: 89 },
    ],
  },
};
