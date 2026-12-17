/**
 * تست شخصیت «شخصیت طراحیت به کدوم کاراکتر مارول می‌خوره؟»
 * ده تیپ انسانیِ طراح، هر کدوم با یک کاراکتر مارول. هر جواب به یک تیپ
 * ۲ امتیاز و به یکی دیگه ۱ امتیاز می‌ده؛ هر تیپ ۴ بار اصلی و ۴ بار فرعیه.
 * تصویرها: public/images/quiz/cards/<id>.webp (scripts/quiz-cards-art.js)،
 * با تصویرسازی JANDDRAWN.
 */

export type HeroId = "ironman" | "cap" | "hulk" | "panther" | "thor" | "vision" | "spidey" | "widow" | "loki" | "doom";

export type HeroResult = {
  id: HeroId;
  /** اسم کاراکتر */
  name: string;
  nameEn: string;
  /** تیپ طراح به انگلیسی، همونی که روی کارت نوشته شده */
  archetype: string;
  /** تیپ طراح به فارسی */
  title: string;
  /** برچسب «دیزاینر تیپیکال» */
  typical: string;
  /** یک خط کوتاه برای استوری */
  short: string;
  traits: string[];
  /** Your Design Superpower */
  superpower: string;
  /** Your Avengers Role */
  role: string;
  /** رنگ تیرهٔ کارت، برای زمینهٔ زیر متن سفید */
  color: string;
  /** رنگ روشن، برای تأکید */
  color2: string;
  ally: HeroId;
  rival: HeroId;
};

export type QuizAnswer = { text: string; points: Partial<Record<HeroId, number>> };
export type QuizQuestion = { q: string; answers: QuizAnswer[] };

export const heroImage = (id: HeroId) => `/images/quiz/cards/${id}.webp`;

export const HEROES: Record<HeroId, HeroResult> = {
  ironman: {
    id: "ironman",
    name: "آیرون‌من",
    nameEn: "IRON MAN",
    archetype: "The Visionary Inventor",
    title: "مخترعِ آینده‌نگر",
    typical: "AI Enthusiast",
    short: "قبل از اینکه بقیه بپرسن «می‌شه؟»، نسخهٔ اولش رو ساختی.",
    traits: ["خلاق، نوآور و آینده‌نگر", "عاشق تکنولوژی و ابزارهای جدید", "همیشه دنبال یه راه‌حل متفاوت"],
    superpower:
      "ایده رو قبل از اینکه بقیه باورش کنن می‌سازی. هر ابزار تازه‌ای که بیاد، تا آخر هفته راه استفاده‌ش رو پیدا کردی.",
    role:
      "همونی که می‌گه «بذارید یه چیزی نشونتون بدم» و جلسه رو با یه پروتوتایپ عوض می‌کنه.",
    color: "#7A1414",
    color2: "#FFB347",
    ally: "spidey",
    rival: "cap",
  },
  cap: {
    id: "cap",
    name: "کاپیتان آمریکا",
    nameEn: "CAPTAIN AMERICA",
    archetype: "The Team Player",
    title: "یارِ تیمی",
    typical: "Design System Guardian",
    short: "تا تو هستی، تیم می‌دونه کار درست و سرِ وقت تحویل می‌شه.",
    traits: ["مسئولیت‌پذیر و قابل‌اعتماد", "اصول‌گرا و متعهد", "عاشق کار تیمی"],
    superpower:
      "وقتی قول می‌دی، انجام می‌شه. تیم کنار تو آروم‌تره، چون می‌دونه یکی حواسش به همه‌چی هست.",
    role:
      "ستون تیم. کار رو تقسیم می‌کنی، هوای تازه‌واردها رو داری و آخرش هم می‌مونی تا همه‌چی تحویل بشه.",
    color: "#163A6E",
    color2: "#8DB4FF",
    ally: "widow",
    rival: "loki",
  },
  hulk: {
    id: "hulk",
    name: "هالک",
    nameEn: "HULK",
    archetype: "The Analytical Designer",
    title: "طراح تحلیل‌گر",
    typical: "UX Researcher",
    short: "بقیه حدس می‌زنن؛ تو می‌ری سراغ داده.",
    traits: ["تحلیل‌گر و دقیق", "علاقه‌مند به تحقیق و داده", "قبل از تصمیم، همه‌چیز رو بررسی می‌کنی"],
    superpower:
      "حدس نمی‌زنی، می‌سنجی. پشت هر تصمیمت دلیلی هست که می‌شه نشونش داد.",
    role:
      "همونی که وسط بحثِ سلیقه‌ای می‌پرسه «داده چی می‌گه؟» و بحث رو تموم می‌کنه.",
    color: "#2E5A1E",
    color2: "#A8E07A",
    ally: "panther",
    rival: "thor",
  },
  panther: {
    id: "panther",
    name: "بلک پنتر",
    nameEn: "BLACK PANTHER",
    archetype: "The Strategic Thinker",
    title: "متفکر استراتژیک",
    typical: "Product Strategist",
    short: "قبل از اینکه کسی شروع کنه، همهٔ سناریوها رو توی ذهنت رفتی.",
    traits: ["استراتژیک و آینده‌نگر", "دیدن سناریوهای مختلف", "علاقه‌مند به مسائل پیچیده"],
    superpower:
      "چند قدم جلوتر رو می‌بینی. قبل از شروع می‌دونی هر مسیر آخرش به کجا می‌رسه.",
    role:
      "نقشه‌کش تیم. بقیه می‌پرسن «چی بسازیم؟»، تو می‌پرسی «اصلاً چرا؟»",
    color: "#2A1B3D",
    color2: "#C9A8F0",
    ally: "hulk",
    rival: "thor",
  },
  thor: {
    id: "thor",
    name: "ثور",
    nameEn: "THOR",
    archetype: "The Bold Creator",
    title: "خالقِ جسور",
    typical: "Creative Designer",
    short: "ایدهٔ کوچیک حوصله‌ت رو سر می‌بره؛ یا بزرگ، یا هیچی.",
    traits: ["جسور و پرانرژی", "عاشق ایده‌های بزرگ", "اهل تجربه کردن و ریسک"],
    superpower:
      "جرئت. جایی که بقیه محتاطن، ایدهٔ بزرگ رو می‌ذاری وسط و انرژیت به کل تیم سرایت می‌کنه.",
    role:
      "موتور تیم. وقتی همه خسته‌ن، تویی که می‌گی «بیاید یه کار خفن‌تر بکنیم».",
    color: "#1B4F86",
    color2: "#8FD3FF",
    ally: "loki",
    rival: "hulk",
  },
  vision: {
    id: "vision",
    name: "ویژن",
    nameEn: "VISION",
    archetype: "The Empathetic Designer",
    title: "طراح همدل",
    typical: "Human-Centered Designer",
    short: "قبل از هر پیکسل می‌پرسی: این برای آدمِ اون‌ور صفحه چه حسی داره؟",
    traits: ["منطقی و در عین حال همدل", "علاقه‌مند به تجربه‌های معنادار", "مینیمال و متعادل"],
    superpower:
      "خودت رو جای آدم‌ها می‌ذاری. چیزی که می‌سازی فقط کار نمی‌کنه، حالِ کاربر رو هم خوب می‌کنه.",
    role:
      "صدای کاربر توی جلسه. همونی که یادِ همه میاره پشت هر عدد یه آدم نشسته.",
    color: "#5C1E3E",
    color2: "#FF9EC4",
    ally: "hulk",
    rival: "ironman",
  },
  spidey: {
    id: "spidey",
    name: "اسپایدرمن",
    nameEn: "SPIDER-MAN",
    archetype: "The Curious Problem Solver",
    title: "کنجکاوِ مسئله‌حل‌کن",
    typical: "The Multi-tasking Junior",
    short: "سه تا کار، دو تا ددلاین، یه لپ‌تاپ؛ و باز هم می‌رسونی.",
    traits: ["کنجکاو و همیشه در حال یادگیری", "خلاق توی شرایط محدود", "سریع با مشکل‌ها کنار میای", "عاشق امتحان کردن چیزهای تازه"],
    superpower:
      "با کم‌ترین امکانات راه پیدا می‌کنی. هر چیزی رو که بلد نیستی، تا فردا یاد گرفتی.",
    role:
      "آچارفرانسهٔ تیم. هر جا کار گیر کنه، اول به تو پیام می‌دن.",
    color: "#8A1A1A",
    color2: "#FF8A80",
    ally: "ironman",
    rival: "doom",
  },
  widow: {
    id: "widow",
    name: "بلک ویدو",
    nameEn: "BLACK WIDOW",
    archetype: "The Tactical Designer",
    title: "طراح تاکتیکی",
    typical: "UX Detective",
    short: "وقتی همه هول کردن، تو آرومی و می‌دونی قدم بعدی چیه.",
    traits: ["باهوش و جزئیات‌نگر", "قوی توی حل مسئله", "اهل مشاهده و شناخت آدم‌ها", "توی بحران خونسرد می‌مونی"],
    superpower:
      "چیزهایی رو می‌بینی که بقیه از کنارش رد می‌شن. آدم‌ها رو خوب می‌خونی و توی بحران دقیقاً می‌دونی چی کار کنی.",
    role:
      "آدمِ روزهای بحران. شبِ قبل از لانچ، همه دنبال تو می‌گردن.",
    color: "#262229",
    color2: "#F2C14E",
    ally: "cap",
    rival: "loki",
  },
  loki: {
    id: "loki",
    name: "لوکی",
    nameEn: "LOKI",
    archetype: "The Creative Rebel",
    title: "شورشیِ خلاق",
    typical: "Experimental Designer",
    short: "قواعد رو خوب بلدی؛ برای اینکه بدونی کدوم رو بشکنی.",
    traits: ["خلاق و غیرقابل‌پیش‌بینی", "عاشق شکستن قواعد", "دیدن مسئله از زاویهٔ متفاوت", "استاد ایده‌های غیرمنتظره"],
    superpower:
      "از زاویه‌ای نگاه می‌کنی که به ذهن هیچ‌کس نرسیده. ایده‌ت اول عجیبه، بعد همه همون رو می‌خوان.",
    role:
      "همونی که وسط جلسه می‌گه «حالا اگه برعکسش کنیم چی؟» و همه‌چی رو به هم می‌ریزه؛ معمولاً به نفع کار.",
    color: "#1F4A2C",
    color2: "#F5C542",
    ally: "thor",
    rival: "cap",
  },
  doom: {
    id: "doom",
    name: "دکتر دووم",
    nameEn: "DOCTOR DOOM",
    archetype: "The Perfectionist",
    title: "طراح کمال‌گرا",
    typical: "Art Director",
    short: "تا کار دقیقاً همونی نشه که باید، دستت ازش نمی‌کشه.",
    traits: ["کمال‌گرا و دقیق", "جزئیات‌بین و سخت‌گیر روی کیفیت", "اهل برنامه و نظم"],
    superpower:
      "کیفیت رو از اولین اسکچ تا تحویل نگه می‌داری. کاری که با اسم تو بیرون می‌ره، می‌شه چشم‌بسته بهش اعتماد کرد.",
    role:
      "کنترل کیفیت تیم. همونی که قبل از تحویل یه بار دیگه همه‌چی رو با دقت چک می‌کنه.",
    color: "#283428",
    color2: "#B8D8A0",
    ally: "widow",
    rival: "spidey",
  },
};

export const HERO_ORDER: HeroId[] = ["ironman", "cap", "hulk", "panther", "thor", "vision", "spidey", "widow", "loki", "doom"];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: "یه پروژهٔ تازه رسیده. اولین کارت چیه؟",
    answers: [
      { text: "همون شب یه نسخهٔ اولیه می‌سازم ببینم اصلاً جواب می‌ده یا نه", points: { ironman: 2, thor: 1 } },
      { text: "تیم رو جمع می‌کنم و کار رو بین همه تقسیم می‌کنیم", points: { cap: 2, widow: 1 } },
      { text: "اول می‌رم سراغ تحقیق و داده؛ فعلاً هیچی نمی‌کشم", points: { hulk: 2, panther: 1 } },
      { text: "می‌پرسم اصلاً چرا این پروژه؛ بعد نقشهٔ راه می‌چینم", points: { panther: 2, doom: 1 } },
    ],
  },
  {
    q: "ددلاین فرداست و کار نصفه‌ست.",
    answers: [
      { text: "قهوه، آهنگ بلند، تا صبح یه‌نفس تمومش می‌کنم", points: { thor: 2, spidey: 1 } },
      { text: "ددلاین رو عقب می‌ندازم؛ کار نصفه‌ونیمه با اسم من بیرون نمی‌ره", points: { doom: 2, vision: 1 } },
      { text: "یه راه میون‌بر پیدا می‌کنم؛ همیشه یه راهی هست", points: { spidey: 2, ironman: 1 } },
      { text: "خونسرد اولویت‌بندی می‌کنم؛ مهم‌ترین بخش اول", points: { widow: 2, panther: 1 } },
    ],
  },
  {
    q: "توی جلسه سرِ یه طرح اختلاف‌نظر پیش اومده.",
    answers: [
      { text: "یه ایدهٔ سوم می‌ندازم وسط که هیچ‌کس بهش فکر نکرده بود", points: { loki: 2, thor: 1 } },
      { text: "سریع هر دو نسخه رو می‌سازم؛ خودشون ببینن کدوم بهتره", points: { ironman: 2, spidey: 1 } },
      { text: "می‌ذارم همه حرفشون رو بزنن و یه جمع‌بندی مشترک درمیارم", points: { cap: 2, vision: 1 } },
      { text: "پیشنهاد می‌دم تستش کنیم؛ عدد تصمیم بگیره، نه سلیقه", points: { hulk: 2, widow: 1 } },
    ],
  },
  {
    q: "روی کارت یه فیدبک تند گرفتی.",
    answers: [
      { text: "یه قدم عقب می‌رم؛ شاید مسئله رو از اول اشتباه تعریف کردیم", points: { panther: 2, hulk: 1 } },
      { text: "اولش بهم برمی‌خوره، بعد یه نسخهٔ جسورانه‌تر می‌زنم", points: { thor: 2, loki: 1 } },
      { text: "سعی می‌کنم بفهمم از نگاه اون آدم چی درست نبوده", points: { vision: 2, cap: 1 } },
      { text: "دلیل‌به‌دلیل توضیح می‌دم چرا هر پیکسلش سر جاشه", points: { doom: 2, widow: 1 } },
    ],
  },
  {
    q: "قراره یه تیم کوچیک رو مدیریت کنی.",
    answers: [
      { text: "اول آدم‌ها رو خوب می‌شناسم؛ بعد هر کاری رو به آدمِ خودش می‌دم", points: { widow: 2, vision: 1 } },
      { text: "قانون‌های دست‌وپاگیر رو برمی‌دارم؛ هر کی هر جور راحته کار کنه", points: { loki: 2, thor: 1 } },
      { text: "ابزار و فرایند رو خودکار می‌کنم که وقت کسی تلف نشه", points: { ironman: 2, spidey: 1 } },
      { text: "نقش‌ها رو شفاف می‌کنم و خودم هم پابه‌پای تیم کار می‌کنم", points: { cap: 2, panther: 1 } },
    ],
  },
  {
    q: "کدوم تعریف بیشتر خوشحالت می‌کنه؟",
    answers: [
      { text: "«بی‌نقصه؛ یه پیکسلش هم جابه‌جا نیست»", points: { doom: 2, ironman: 1 } },
      { text: "«انگار از اول می‌دونستی آخرش چی می‌شه»", points: { panther: 2, doom: 1 } },
      { text: "«وای، این خیلی خفنه!»", points: { thor: 2, loki: 1 } },
      { text: "«چه حس خوبی داره کار کردن باهاش»", points: { vision: 2, cap: 1 } },
    ],
  },
  {
    q: "یه آخر هفتهٔ کاملاً آزاد داری.",
    answers: [
      { text: "یه چیز تازه یاد می‌گیرم؛ یه دوره، یه ابزار، هر چی", points: { spidey: 2, ironman: 1 } },
      { text: "می‌رم کافه و آدم‌ها رو تماشا می‌کنم؛ بهترین تحقیق همینه", points: { widow: 2, loki: 1 } },
      { text: "یه پروژهٔ عجیبِ شخصی، فقط برای دل خودم", points: { loki: 2, thor: 1 } },
      { text: "با یه ابزار هوش مصنوعی تازه ور می‌رم ببینم چی ازش درمیاد", points: { ironman: 2, loki: 1 } },
    ],
  },
  {
    q: "بدترین کابوس کاریت چیه؟",
    answers: [
      { text: "یکی بدقولی کنه و زحمت کل تیم هدر بره", points: { cap: 2, vision: 1 } },
      { text: "مجبور بشم بدون هیچ تحقیقی، حدسی تصمیم بگیرم", points: { hulk: 2, panther: 1 } },
      { text: "ماه‌ها روی چیزی کار کنیم که از اول نباید ساخته می‌شد", points: { panther: 2, hulk: 1 } },
      { text: "بگن «همین معمولی خوبه، لازم نیست این‌قدر وسواس داشته باشی»", points: { thor: 2, doom: 1 } },
    ],
  },
  {
    q: "یه همکار تازه‌کار ازت کمک می‌خواد.",
    answers: [
      { text: "اول خوب گوش می‌دم ببینم واقعاً کجا گیر کرده", points: { vision: 2, cap: 1 } },
      { text: "با هم می‌شینیم امتحانش می‌کنیم؛ خودم هم یه چیزی یاد می‌گیرم", points: { spidey: 2, ironman: 1 } },
      { text: "مشکل رو قدم‌به‌قدم باهاش باز می‌کنم تا خودش جواب رو پیدا کنه", points: { widow: 2, hulk: 1 } },
      { text: "می‌گم فعلاً قانون‌ها رو فراموش کن؛ اول یه چیز عجیب بساز", points: { loki: 2, spidey: 1 } },
    ],
  },
  {
    q: "کار تموم شده و فردا تحویله. امشب چی کار می‌کنی؟",
    answers: [
      { text: "یه بار دیگه همه‌چی رو پیکسل‌به‌پیکسل چک می‌کنم", points: { doom: 2, widow: 1 } },
      { text: "عددها و نتیجهٔ تست‌ها رو مرتب می‌کنم که پشت هر تصمیم دلیل باشه", points: { hulk: 2, doom: 1 } },
      { text: "خودم رو جای کاربر می‌ذارم و یه بار کامل باهاش کار می‌کنم", points: { vision: 2, hulk: 1 } },
      { text: "به چند تا دوست نشونش می‌دم و تا آخر شب ریزه‌کاری‌ها رو درست می‌کنم", points: { spidey: 2, cap: 1 } },
    ],
  },
];

/** در تساوی، ترتیب این فهرست تعیین می‌کنه */
const TIE_ORDER: HeroId[] = ["doom", "loki", "widow", "vision", "hulk", "panther", "thor", "spidey", "cap", "ironman"];

/** بیشترین امتیاز؛ در تساوی، ترتیب TIE_ORDER */
export function scoreQuiz(answerIdx: number[]): HeroId {
  const totals = Object.fromEntries(HERO_ORDER.map((id) => [id, 0])) as Record<HeroId, number>;
  answerIdx.forEach((a, qi) => {
    const ans = QUIZ_QUESTIONS[qi]?.answers[a];
    if (!ans) return;
    for (const [id, p] of Object.entries(ans.points)) totals[id as HeroId] += p ?? 0;
  });
  return TIE_ORDER.reduce((best, id) => (totals[id] > totals[best] ? id : best), TIE_ORDER[0]);
}
