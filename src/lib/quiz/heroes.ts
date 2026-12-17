/**
 * تست شخصیت «شخصیت طراحیت به کدوم کاراکتر مارول می‌خوره؟»
 * هشت تیپ طراح با الهام از کاراکترهای مارول. هر جواب به یک یا دو تیپ
 * امتیاز می‌ده؛ بیشترین امتیاز برنده‌ست.
 * تصویرها: public/images/quiz/heroes/<id>.webp (scripts/quiz-heroes-art.js)
 */

export type HeroId = "ironman" | "cap" | "spidey" | "strange" | "thor" | "loki" | "wanda" | "doom";

export type HeroResult = {
  id: HeroId;
  name: string;
  nameEn: string;
  /** تیپ طراح، زیر اسم */
  title: string;
  /** یک خط کوتاه برای استوری */
  short: string;
  description: string;
  strengths: string[];
  /** نقطه‌ضعف، به شوخی */
  weakness: string;
  /** رنگ اصلی کاراکتر */
  color: string;
  /** رنگ دوم، برای هاله و تأکید */
  color2: string;
  ally: HeroId;
  rival: HeroId;
};

export type QuizAnswer = { text: string; points: Partial<Record<HeroId, number>> };
export type QuizQuestion = { q: string; answers: QuizAnswer[] };

export const heroImage = (id: HeroId) => `/images/quiz/heroes/${id}.webp`;

export const HEROES: Record<HeroId, HeroResult> = {
  ironman: {
    id: "ironman",
    name: "آیرون‌من",
    nameEn: "IRON MAN",
    title: "مهندسِ دیزاین",
    short: "قبل از اینکه بقیه بپرسن «می‌شه؟»، پروتوتایپش رو ساختی.",
    description:
      "کارگاهت از خود کارت معروف‌تره. پلاگین، اتومیشن، هوش مصنوعی؛ اگه ابزاری وجود نداشته باشه خودت می‌سازیش. ایده رو سریع به چیزی می‌رسونی که واقعاً کار می‌کنه و از نسخهٔ اول خجالت نمی‌کشی، چون می‌دونی نسخهٔ ۴۲ توی راهه.",
    strengths: ["پروتوتایپ سریع", "ابزارسازی و اتومیشن", "کار با هوش مصنوعی"],
    weakness: "ده تا پروژهٔ شخصی نیمه‌کاره داری و امشب یازدهمی رو شروع می‌کنی.",
    color: "#C4161C",
    color2: "#F7B718",
    ally: "spidey",
    rival: "cap",
  },
  cap: {
    id: "cap",
    name: "کاپیتان آمریکا",
    nameEn: "CAPTAIN AMERICA",
    title: "نگهبان دیزاین‌سیستم",
    short: "تا تو هستی، هیچ دکمه‌ای سرخود رنگ عوض نمی‌کنه.",
    description:
      "ستون تیمی. اصول رو بلدی، بهشون پایبندی و بقیه هم به‌خاطر تو رعایتشون می‌کنن. دیزاین‌سیستم برات مثل سپره: هم از محصول محافظت می‌کنه، هم از تیم. وقتی همه سردرگمن، تو همونی هستی که می‌گه از کجا شروع کنیم.",
    strengths: ["نظم و سیستم‌سازی", "رهبری تیم", "قابل‌اعتماد بودن"],
    weakness: "هنوز سر اون یه باری که یکی کامپوننت رو Detach کرد ناراحتی.",
    color: "#1F4FA8",
    color2: "#E23636",
    ally: "strange",
    rival: "loki",
  },
  spidey: {
    id: "spidey",
    name: "مرد عنکبوتی",
    nameEn: "SPIDER-MAN",
    title: "طراح همه‌فن‌حریف محله",
    short: "سه تا پروژه، دو تا ددلاین، یه لپ‌تاپ؛ و باز هم می‌رسونی.",
    description:
      "سریعی، خوش‌اخلاقی و به هیچ کاری نه نمی‌گی. از لوگو تا لندینگ و پست اینستاگرام رو با هم جلو می‌بری و وسطش به دوستت هم کمک می‌کنی. شاید هنوز اول راه باشی، ولی همه می‌دونن قراره به کجا برسی. فقط یادت باشه: قدرت زیاد، ریوایز زیاد میاره.",
    strengths: ["سرعت و انعطاف", "یادگیری سریع", "خوش‌برخوردی با مشتری"],
    weakness: "به همه گفتی «تا فردا می‌فرستم». فردا شده.",
    color: "#E0222B",
    color2: "#2F6BDE",
    ally: "ironman",
    rival: "doom",
  },
  strange: {
    id: "strange",
    name: "دکتر استرنج",
    nameEn: "DOCTOR STRANGE",
    title: "استراتژیست UX",
    short: "۱۴ میلیون فلو رو دیدی؛ فقط توی یکیش کاربر گم نمی‌شه.",
    description:
      "قبل از اینکه یه پیکسل بکشی، همهٔ مسیرها رو توی ذهنت رفتی. تحقیق، فلو، ساختار اطلاعات؛ چیزی رو می‌بینی که بقیه تازه بعد از لانچ می‌فهمن. کارت شاید پرزرق‌وبرق نباشه، ولی وقتی محصول بی‌دردسر کار می‌کنه، دلیلش تویی.",
    strengths: ["تفکر سیستمی", "تحقیق و فلو", "دیدن مشکل قبل از وقوع"],
    weakness: "جلسهٔ نیم‌ساعته رو با «بذارید از اول بگم» دو ساعته می‌کنی.",
    color: "#3B2A7A",
    color2: "#FF9F1C",
    ally: "cap",
    rival: "thor",
  },
  thor: {
    id: "thor",
    name: "ثور",
    nameEn: "THOR",
    title: "خدای ویژوال",
    short: "تیتر ۲۰۰ پیکسلی و کنتراست بالا؛ کارت از اون سر اتاق دیده می‌شه.",
    description:
      "برای کارهای آروم ساخته نشدی. تایپ بزرگ، رنگ جسور و هیرو سکشنی که مثل رعد وسط صفحه فرود میاد. جایی که بقیه محتاطن، تو پتک رو می‌کوبی و معمولاً هم جواب می‌ده. کارهات انرژی دارن و توی ذهن آدم‌ها می‌مونن.",
    strengths: ["ویژوال پرقدرت", "تایپوگرافی جسور", "اعتمادبه‌نفس"],
    weakness: "وقتی می‌گن «یه‌کم مینیمال‌تر»، فکر می‌کنی دارن شوخی می‌کنن.",
    color: "#2B3A67",
    color2: "#FFD93B",
    ally: "loki",
    rival: "strange",
  },
  loki: {
    id: "loki",
    name: "لوکی",
    nameEn: "LOKI",
    title: "قانون‌شکن خلاق",
    short: "گرید رو خوب می‌شناسی؛ برای اینکه بدونی کجاش رو بشکنی.",
    description:
      "هر پروژه یه چهرهٔ تازه از تو می‌بینه. از تکرار حوصله‌ت سر می‌ره، ترندها رو قبل از ترند شدن امتحان کردی و عاشق اون لحظه‌ای هستی که یکی می‌گه «این دیگه چیه؟» و بعد نمی‌تونه چشم ازش برداره. هر تیمی به یه طراح بازیگوش مثل تو نیاز داره.",
    strengths: ["ایده‌های غیرمنتظره", "تجربه‌گرایی", "جا افتادن توی هر سبکی"],
    weakness: "دیزاین‌سیستم تیم رو «پیشنهاد» حساب می‌کنی.",
    color: "#1F6B45",
    color2: "#F7B718",
    ally: "thor",
    rival: "cap",
  },
  wanda: {
    id: "wanda",
    name: "اسکارلت ویچ",
    nameEn: "SCARLET WITCH",
    title: "جادوگر حس‌وحال",
    short: "با یه رنگ و یه گرادیان، حال یه صفحه رو عوض می‌کنی.",
    description:
      "طراحی رو حس می‌کنی. رنگ، نور، بافت، تصویرسازی؛ کارهات قبل از اینکه خونده بشن حس می‌شن. توضیح دادنش برات سخته که چرا این صورتی درسته و اون یکی نه، ولی تقریباً همیشه حق با توئه. دنیایی که می‌سازی آدم‌ها رو توی خودش نگه می‌داره.",
    strengths: ["رنگ و اتمسفر", "تصویرسازی", "شهود قوی"],
    weakness: "وقتی حسش نیست، هیچ ددلاینی حریفت نمی‌شه.",
    color: "#C2183F",
    color2: "#FF7B9C",
    ally: "strange",
    rival: "ironman",
  },
  doom: {
    id: "doom",
    name: "دکتر دووم",
    nameEn: "DOCTOR DOOM",
    title: "آرت‌دایرکتور کمال‌گرا",
    short: "فیدبک نمی‌گیری، فیدبک می‌دی؛ و متأسفانه معمولاً درست می‌گی.",
    description:
      "استانداردت از همه بالاتره و خودت هم می‌دونی. یه پیکسل جابه‌جا رو از اون سر اتاق می‌بینی و تا کار دقیقاً همونی نشه که توی ذهنته، تحویلش نمی‌دی. کار کردن باهات آسون نیست، ولی خروجی‌ت همونیه که بقیه چند سال بعد بهش می‌رسن.",
    strengths: ["دقت بی‌رحمانه", "دید آرت‌دایرکشن", "استاندارد بالا"],
    weakness: "«خوبه» توی دایره‌لغاتت نیست؛ یا بی‌نقصه یا از اول.",
    color: "#1E5B3A",
    color2: "#C9CED8",
    ally: "wanda",
    rival: "spidey",
  },
};

export const HERO_ORDER: HeroId[] = ["ironman", "cap", "spidey", "strange", "thor", "loki", "wanda", "doom"];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: "یه پروژهٔ جدید رسیده. اولین کارت چیه؟",
    answers: [
      { text: "یه پروتوتایپ سریع می‌سازم ببینم اصلاً کار می‌کنه یا نه", points: { ironman: 2, spidey: 1 } },
      { text: "اول گرید و استایل‌ها و قواعد رو می‌چینم", points: { cap: 2, doom: 1 } },
      { text: "می‌رم سراغ کاربر و مسئله؛ فعلاً هیچی نمی‌کشم", points: { strange: 2, cap: 1 } },
      { text: "مودبورد می‌سازم تا حس‌وحالش دستم بیاد", points: { wanda: 2, loki: 1 } },
    ],
  },
  {
    q: "مشتری می‌گه «یه‌کم بیشتر پاپ کن». چی کار می‌کنی؟",
    answers: [
      { text: "تیتر رو سه برابر می‌کنم و یه رنگ جیغ می‌زنم", points: { thor: 2, loki: 1 } },
      { text: "می‌گم نسخهٔ فعلی درسته و دلیلش رو هم می‌فرستم", points: { doom: 2, cap: 1 } },
      { text: "تا شب سه تا نسخه می‌فرستم که خودش انتخاب کنه", points: { spidey: 2, ironman: 1 } },
      { text: "می‌پرسم دقیقاً کجاش به چشمش نمیاد", points: { strange: 2, wanda: 1 } },
    ],
  },
  {
    q: "فایل فیگمات چه شکلیه؟",
    answers: [
      { text: "همه‌چی کامپوننت و توکن؛ اسم لایه‌ها هم مرتبه", points: { cap: 2, ironman: 1 } },
      { text: "پر از پلاگین و اتومیشن و چیزهایی که خودم ساختم", points: { ironman: 2, loki: 1 } },
      { text: "صد تا فریم آزمایشی که فقط خودم ازشون سر درمیارم", points: { loki: 2, wanda: 1 } },
      { text: "یه فریم؛ ولی اون یه فریم بی‌نقصه", points: { doom: 2, thor: 1 } },
    ],
  },
  {
    q: "ددلاین فرداست و کار نصفه‌ست.",
    answers: [
      { text: "قهوه، آهنگ، تا صبح تمومه", points: { spidey: 2, thor: 1 } },
      { text: "نصف کار رو با هوش مصنوعی و ابزار خودکار می‌کنم", points: { ironman: 2, strange: 1 } },
      { text: "اولویت‌بندی می‌کنم؛ مهم‌ترین مسیر کاربر اول", points: { strange: 2, cap: 1 } },
      { text: "ددلاین رو جابه‌جا می‌کنم؛ کار نصفه تحویل نمی‌دم", points: { doom: 2, wanda: 1 } },
    ],
  },
  {
    q: "کدوم تعریف بیشتر خوشحالت می‌کنه؟",
    answers: [
      { text: "«وای، چقدر چشم‌گیره!»", points: { thor: 2, wanda: 1 } },
      { text: "«چقدر راحت بود کار کردن باهاش»", points: { strange: 2, spidey: 1 } },
      { text: "«این رو تا حالا هیچ جا ندیده بودم»", points: { loki: 2, ironman: 1 } },
      { text: "«چه حس خوبی داره»", points: { wanda: 2, thor: 1 } },
    ],
  },
  {
    q: "توی تیم چه نقشی داری؟",
    answers: [
      { text: "همونی که همه رو هماهنگ نگه می‌داره", points: { cap: 2, strange: 1 } },
      { text: "همونی که هر کاری بدی انجام می‌ده و نه نمی‌گه", points: { spidey: 2, cap: 1 } },
      { text: "همونی که وسط جلسه یه ایدهٔ عجیب می‌ندازه", points: { loki: 2, spidey: 1 } },
      { text: "تیم؟ ترجیح می‌دم خودم تنها تصمیم بگیرم", points: { doom: 2, ironman: 1 } },
    ],
  },
  {
    q: "اگه یه ابرقدرت طراحی داشتی، چی بود؟",
    answers: [
      { text: "دیدن همهٔ مسیرهای ممکن کاربر، قبل از طراحی", points: { strange: 2, doom: 1 } },
      { text: "ساختن هر ابزاری که لازم دارم، همون لحظه", points: { ironman: 2, thor: 1 } },
      { text: "عوض کردن حال آدم‌ها فقط با رنگ", points: { wanda: 2, strange: 1 } },
      { text: "شکل عوض کردن؛ هر روز یه سبک تازه", points: { loki: 2, spidey: 1 } },
    ],
  },
  {
    q: "بدترین کابوس کاریت چیه؟",
    answers: [
      { text: "یکی دیزاین‌سیستم رو دور بزنه", points: { cap: 2, doom: 1 } },
      { text: "کارم معمولی و بی‌سروصدا از آب دربیاد", points: { thor: 2, loki: 1 } },
      { text: "بگن «همین رو عین فلان سایت بزن»", points: { wanda: 2, loki: 1 } },
      { text: "سه تا پروژهٔ هم‌زمان با سه تا مشتری عجول", points: { spidey: 2, ironman: 1 } },
    ],
  },
  {
    q: "آخر هفته چی کار می‌کنی؟",
    answers: [
      { text: "یه پروژهٔ شخصی جدید شروع می‌کنم؛ قبلی‌ها هم نیمه‌کاره‌ان", points: { ironman: 2, loki: 1 } },
      { text: "به یه دوست تازه‌کار کمک می‌کنم پورتفولیوش رو مرتب کنه", points: { cap: 2, spidey: 1 } },
      { text: "نقاشی، عکاسی، هر چیزی جز کار", points: { wanda: 2, thor: 1 } },
      { text: "یه پوستر تایپوگرافی، فقط برای دل خودم", points: { thor: 2, doom: 1 } },
    ],
  },
  {
    q: "دوست داری از کارت چی به یادگار بمونه؟",
    answers: [
      { text: "محصولی که آدم‌های معمولی هر روز دوستش داشته باشن", points: { spidey: 2, strange: 1 } },
      { text: "کاری که از دور داد بزنه «این کار فلانیه»", points: { thor: 2, wanda: 1 } },
      { text: "سبکی که بقیه ازش تقلید کنن", points: { loki: 2, ironman: 1 } },
      { text: "استانداردی که کسی جرئت نکنه ازش پایین‌تر بیاد", points: { doom: 2, cap: 1 } },
    ],
  },
];

/** در تساوی، ترتیب این فهرست تعیین می‌کنه */
const TIE_ORDER: HeroId[] = ["doom", "loki", "wanda", "thor", "strange", "spidey", "cap", "ironman"];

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
