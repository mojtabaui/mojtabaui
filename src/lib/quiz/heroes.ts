/**
 * تست شخصیت «شخصیت طراحیت به کدوم کاراکتر مارول می‌خوره؟»
 * نُه تیپ انسانیِ طراح، هر کدوم با یک کاراکتر مارول هم‌نام شده. هر جواب
 * به یک تیپ ۲ امتیاز و به یکی دیگه ۱ امتیاز می‌ده؛ بیشترین امتیاز برنده‌ست.
 * تصویرها کارت‌های اورجینال خودمون‌ان، نه خود کاراکترها:
 * public/images/quiz/cards/<id>.webp (scripts/quiz-cards-art.js)
 */

export type HeroId = "ironman" | "cap" | "hulk" | "strange" | "thor" | "vision" | "spidey" | "widow" | "loki";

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
  /** Your Kryptonite */
  kryptonite: string;
  /** Your Avengers Role */
  role: string;
  /** رنگ تیره‌ترِ کارت، برای زمینهٔ زیر متن سفید */
  color: string;
  /** رنگ روشن کارت، برای تأکید */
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
    nameEn: "TONY STARK",
    archetype: "The Visionary Inventor",
    title: "مخترعِ آینده‌نگر",
    typical: "AI Enthusiast",
    short: "قبل از اینکه بقیه بپرسن «می‌شه؟»، نسخهٔ اولش رو ساختی.",
    traits: ["خلاق، نوآور و آینده‌نگر", "عاشق تکنولوژی و ابزارهای جدید", "همیشه دنبال یه راه‌حل متفاوت"],
    superpower:
      "ایده رو قبل از اینکه بقیه باورش کنن می‌سازی. هر ابزار تازه‌ای که بیاد، تا آخر هفته راه استفاده‌ش رو پیدا کردی.",
    kryptonite:
      "خودرأیی. اون‌قدر به ایدهٔ خودت مطمئنی که گاهی نظر بقیه رو نمی‌شنوی.",
    role:
      "همونی که می‌گه «بذارید یه چیزی نشونتون بدم» و جلسه رو با یه پروتوتایپ عوض می‌کنه.",
    color: "#A3540A",
    color2: "#FFCB5E",
    ally: "spidey",
    rival: "cap",
  },
  cap: {
    id: "cap",
    name: "کاپیتان آمریکا",
    nameEn: "STEVE ROGERS",
    archetype: "The Team Player",
    title: "یارِ تیمی",
    typical: "Design System Guardian",
    short: "تا تو هستی، تیم می‌دونه کار درست و سرِ وقت تحویل می‌شه.",
    traits: ["مسئولیت‌پذیر و قابل‌اعتماد", "اصول‌گرا و متعهد", "عاشق کار تیمی"],
    superpower:
      "وقتی قول می‌دی، انجام می‌شه. تیم کنار تو آروم‌تره، چون می‌دونه یکی حواسش به همه‌چی هست.",
    kryptonite:
      "تغییر ناگهانی. وقتی وسط کار برنامه عوض می‌شه، طول می‌کشه باهاش کنار بیای.",
    role:
      "ستون تیم. کار رو تقسیم می‌کنی، هوای تازه‌واردها رو داری و آخرش هم می‌مونی تا همه‌چی تحویل بشه.",
    color: "#1E4FB8",
    color2: "#8DB4FF",
    ally: "widow",
    rival: "loki",
  },
  hulk: {
    id: "hulk",
    name: "هالک",
    nameEn: "BRUCE BANNER",
    archetype: "The Analytical Designer",
    title: "طراح تحلیل‌گر",
    typical: "UX Researcher",
    short: "بقیه حدس می‌زنن؛ تو می‌ری سراغ داده.",
    traits: ["تحلیل‌گر و دقیق", "علاقه‌مند به تحقیق و داده", "قبل از تصمیم، همه‌چیز رو بررسی می‌کنی"],
    superpower:
      "حدس نمی‌زنی، می‌سنجی. پشت هر تصمیمت دلیلی هست که می‌شه نشونش داد.",
    kryptonite:
      "Overthinking. اون‌قدر بررسی می‌کنی که گاهی وقتِ تصمیم می‌گذره.",
    role:
      "همونی که وسط بحثِ سلیقه‌ای می‌پرسه «داده چی می‌گه؟» و بحث رو تموم می‌کنه.",
    color: "#0B7568",
    color2: "#6FDCC8",
    ally: "strange",
    rival: "thor",
  },
  strange: {
    id: "strange",
    name: "دکتر استرنج",
    nameEn: "DOCTOR STRANGE",
    archetype: "The Strategic Thinker",
    title: "متفکر استراتژیک",
    typical: "Product Strategist",
    short: "قبل از اینکه کسی شروع کنه، همهٔ سناریوها رو توی ذهنت رفتی.",
    traits: ["استراتژیک و آینده‌نگر", "دیدن سناریوهای مختلف", "علاقه‌مند به مسائل پیچیده"],
    superpower:
      "چند قدم جلوتر رو می‌بینی. قبل از شروع می‌دونی هر مسیر آخرش به کجا می‌رسه.",
    kryptonite:
      "پیچیده کردن مسائل ساده. گاهی جواب همون چیز ساده‌ایه که از کنارش رد شدی.",
    role:
      "نقشه‌کش تیم. بقیه می‌پرسن «چی بسازیم؟»، تو می‌پرسی «اصلاً چرا؟»",
    color: "#4429B0",
    color2: "#B9A9FF",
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
    kryptonite:
      "شروعِ بدون برنامه. گاهی اول می‌پری توی اجرا، بعد می‌پرسی قرار بود چی بسازیم.",
    role:
      "موتور تیم. وقتی همه خسته‌ن، تویی که می‌گی «بیاید یه کار خفن‌تر بکنیم».",
    color: "#C2321F",
    color2: "#FFB09A",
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
    kryptonite:
      "ایده‌آل‌گرایی. تا کار به اون چیزی که توی ذهنته نرسه، دلت راضی نمی‌شه تحویلش بدی.",
    role:
      "صدای کاربر توی جلسه. همونی که یادِ همه میاره پشت هر عدد یه آدم نشسته.",
    color: "#B83A6A",
    color2: "#FBAFC8",
    ally: "hulk",
    rival: "ironman",
  },
  spidey: {
    id: "spidey",
    name: "اسپایدرمن",
    nameEn: "PETER PARKER",
    archetype: "The Curious Problem Solver",
    title: "کنجکاوِ مسئله‌حل‌کن",
    typical: "The Multi-tasking Junior",
    short: "سه تا کار، دو تا ددلاین، یه لپ‌تاپ؛ و باز هم می‌رسونی.",
    traits: ["کنجکاو و همیشه در حال یادگیری", "خلاق توی شرایط محدود", "سریع با مشکل‌ها کنار میای", "عاشق امتحان کردن چیزهای تازه"],
    superpower:
      "با کم‌ترین امکانات راه پیدا می‌کنی. هر چیزی رو که بلد نیستی، تا فردا یاد گرفتی.",
    kryptonite:
      "«نه» گفتن. بیشتر از ظرفیتت کار قبول می‌کنی و بعد با ددلاین‌ها کشتی می‌گیری.",
    role:
      "آچارفرانسهٔ تیم. هر جا کار گیر کنه، اول به تو پیام می‌دن.",
    color: "#0D7FA3",
    color2: "#8FE3F7",
    ally: "ironman",
    rival: "widow",
  },
  widow: {
    id: "widow",
    name: "بلک ویدو",
    nameEn: "NATASHA ROMANOFF",
    archetype: "The Tactical Designer",
    title: "طراح تاکتیکی",
    typical: "UX Detective",
    short: "وقتی همه هول کردن، تو آرومی و می‌دونی قدم بعدی چیه.",
    traits: ["باهوش و جزئیات‌نگر", "قوی توی حل مسئله", "اهل مشاهده و شناخت آدم‌ها", "توی بحران خونسرد می‌مونی"],
    superpower:
      "چیزهایی رو می‌بینی که بقیه از کنارش رد می‌شن. آدم‌ها رو خوب می‌خونی و توی بحران دقیقاً می‌دونی چی کار کنی.",
    kryptonite:
      "سخت اعتماد می‌کنی. ترجیح می‌دی کار رو خودت انجام بدی تا بسپاریش به کسی.",
    role:
      "آدمِ روزهای بحران. شبِ قبل از لانچ، همه دنبال تو می‌گردن.",
    color: "#8A1838",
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
    kryptonite:
      "ایده رو بیشتر از اجرا دوست داری. شروع کردن برات شیرینه، تموم کردن نه.",
    role:
      "همونی که وسط جلسه می‌گه «حالا اگه برعکسش کنیم چی؟» و همه‌چی رو به هم می‌ریزه؛ معمولاً به نفع کار.",
    color: "#3F7D0C",
    color2: "#B4EC68",
    ally: "thor",
    rival: "cap",
  },
};

export const HERO_ORDER: HeroId[] = ["ironman", "cap", "hulk", "strange", "thor", "vision", "spidey", "widow", "loki"];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: "یه پروژهٔ تازه رسیده. اولین کارت چیه؟",
    answers: [
      { text: "همون شب یه نسخهٔ اولیه می‌سازم ببینم اصلاً جواب می‌ده یا نه", points: { ironman: 2, thor: 1 } },
      { text: "تیم رو جمع می‌کنم و کار رو بین همه تقسیم می‌کنیم", points: { cap: 2, widow: 1 } },
      { text: "اول می‌رم سراغ تحقیق و داده؛ فعلاً هیچی نمی‌کشم", points: { hulk: 2, strange: 1 } },
      { text: "می‌پرسم اصلاً چرا این پروژه؛ بعد نقشهٔ راه می‌چینم", points: { strange: 2, hulk: 1 } },
    ],
  },
  {
    q: "ددلاین فرداست و کار نصفه‌ست.",
    answers: [
      { text: "قهوه، آهنگ بلند، تا صبح یه‌نفس تمومش می‌کنم", points: { thor: 2, spidey: 1 } },
      { text: "به تیم می‌گم واقع‌بین باشیم؛ کار عجله‌ای آخرش به کاربر ضربه می‌زنه", points: { vision: 2, cap: 1 } },
      { text: "یه راه میون‌بر پیدا می‌کنم؛ همیشه یه راهی هست", points: { spidey: 2, ironman: 1 } },
      { text: "خونسرد اولویت‌بندی می‌کنم؛ مهم‌ترین بخش اول", points: { widow: 2, strange: 1 } },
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
      { text: "یه قدم عقب می‌رم؛ شاید مسئله رو از اول اشتباه تعریف کردیم", points: { strange: 2, hulk: 1 } },
      { text: "اولش بهم برمی‌خوره، بعد یه نسخهٔ جسورانه‌تر می‌زنم", points: { thor: 2, loki: 1 } },
      { text: "سعی می‌کنم بفهمم از نگاه اون آدم چی درست نبوده", points: { vision: 2, cap: 1 } },
      { text: "یادداشت می‌کنم و تا شب چند تا نسخهٔ تازه می‌فرستم", points: { spidey: 2, ironman: 1 } },
    ],
  },
  {
    q: "قراره یه تیم کوچیک رو مدیریت کنی.",
    answers: [
      { text: "اول آدم‌ها رو خوب می‌شناسم؛ بعد هر کاری رو به آدمِ خودش می‌دم", points: { widow: 2, vision: 1 } },
      { text: "قانون‌های دست‌وپاگیر رو برمی‌دارم؛ هر کی هر جور راحته کار کنه", points: { loki: 2, thor: 1 } },
      { text: "ابزار و فرایند رو خودکار می‌کنم که کسی وقتش تلف نشه", points: { ironman: 2, spidey: 1 } },
      { text: "نقش‌ها رو شفاف می‌کنم و خودم هم پابه‌پای تیم کار می‌کنم", points: { cap: 2, widow: 1 } },
    ],
  },
  {
    q: "کدوم تعریف بیشتر خوشحالت می‌کنه؟",
    answers: [
      { text: "«چقدر دقیق و حساب‌شده‌ست»", points: { hulk: 2, strange: 1 } },
      { text: "«انگار از اول می‌دونستی آخرش چی می‌شه»", points: { strange: 2, widow: 1 } },
      { text: "«وای، این خیلی خفنه!»", points: { thor: 2, loki: 1 } },
      { text: "«چه حس خوبی داره کار کردن باهاش»", points: { vision: 2, cap: 1 } },
    ],
  },
  {
    q: "یه آخر هفتهٔ کاملاً آزاد داری.",
    answers: [
      { text: "یه چیز تازه یاد می‌گیرم؛ یه دوره، یه ابزار، هر چی", points: { spidey: 2, ironman: 1 } },
      { text: "می‌رم کافه و آدم‌ها رو تماشا می‌کنم؛ بهترین تحقیق همینه", points: { widow: 2, vision: 1 } },
      { text: "یه پروژهٔ عجیبِ شخصی، فقط برای دل خودم", points: { loki: 2, thor: 1 } },
      { text: "با یه ابزار هوش مصنوعی تازه ور می‌رم ببینم چی ازش درمیاد", points: { ironman: 2, loki: 1 } },
    ],
  },
  {
    q: "بدترین کابوس کاریت چیه؟",
    answers: [
      { text: "یکی بدقولی کنه و زحمت کل تیم هدر بره", points: { cap: 2, vision: 1 } },
      { text: "مجبور بشم بدون هیچ تحقیقی، حدسی تصمیم بگیرم", points: { hulk: 2, strange: 1 } },
      { text: "ماه‌ها روی چیزی کار کنیم که از اول نباید ساخته می‌شد", points: { strange: 2, hulk: 1 } },
      { text: "بگن «همین معمولی خوبه، خلاقیت لازم نیست»", points: { thor: 2, loki: 1 } },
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
];

/** در تساوی، ترتیب این فهرست تعیین می‌کنه */
const TIE_ORDER: HeroId[] = ["loki", "widow", "vision", "hulk", "strange", "thor", "spidey", "cap", "ironman"];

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
