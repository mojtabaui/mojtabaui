/**
 * تست شخصیت «تو کدوم نرم‌افزار طراحی هستی؟»
 * هر جواب به یک یا چند نتیجه امتیاز می‌ده؛ بیشترین امتیاز برنده‌ست.
 */

export type SoftwareId =
  | "figma"
  | "photoshop"
  | "illustrator"
  | "after-effects"
  | "blender"
  | "framer"
  | "canva"
  | "figjam";

export type SoftwareResult = {
  id: SoftwareId;
  name: string;
  /** لقب بامزه، زیر اسم */
  title: string;
  /** یک خط کوتاه برای استوری */
  short: string;
  description: string;
  strengths: string[];
  /** نقطه‌ضعف، به شوخی */
  weakness: string;
  /** رنگ اصلی کارت و استوری */
  color: string;
  /** رنگ دوم برای گرادیان */
  color2: string;
  /** متن روی رنگ اصلی */
  ink: string;
  bestMatch: SoftwareId;
  clash: SoftwareId;
};

export type QuizAnswer = { text: string; points: Partial<Record<SoftwareId, number>> };
export type QuizQuestion = { q: string; answers: QuizAnswer[] };

export const SOFTWARE_RESULTS: Record<SoftwareId, SoftwareResult> = {
  figma: {
    id: "figma",
    name: "Figma",
    title: "هماهنگ‌کنندهٔ تیم",
    short: "همه‌چی رو کامپوننت می‌کنی و بدون تو تیم از هم می‌پاشه.",
    description:
      "تو همونی هستی که وسط شلوغی همه‌چی رو مرتب می‌کنه. اسم لایه‌هات معنی داره، رنگ‌هات توکن دارن و وقتی کسی می‌پرسه «فایل آخر کدومه؟» فقط یه لینک می‌فرستی. کار گروهی رو دوست داری و فکر می‌کنی هر چیزی که دو بار تکرار بشه باید کامپوننت بشه.",
    strengths: ["نظم و سیستم‌سازی", "کار تیمی", "تحویل تمیز به برنامه‌نویس"],
    weakness: "اگه کسی Frame رو Group کنه، شب خوابت نمی‌بره.",
    color: "#7c5cfc",
    color2: "#22c39a",
    ink: "#ffffff",
    bestMatch: "figjam",
    clash: "photoshop",
  },
  photoshop: {
    id: "photoshop",
    name: "Photoshop",
    title: "جادوگر پیکسل",
    short: "هیچ عکسی جلوت بی‌نقص نمی‌مونه؛ حتی عکس پروفایل دوستات.",
    description:
      "قدیمی و کاربلدی. هر عکسی رو می‌تونی نجات بدی و فرق ماسک و ماسک‌لایه و کلیپینگ‌ماسک رو با چشم بسته می‌دونی. یه‌کم وسواس جزئیات داری و ممکنه سه ساعت روی یه سایه وقت بذاری، ولی نتیجه‌ش همیشه یه سر و گردن بالاتره.",
    strengths: ["دقت در جزئیات", "روتوش و ترکیب تصویر", "صبر زیاد"],
    weakness: "فایل‌هات ۲ گیگه و اسم لایه‌هات «Layer 147 copy 3»ـه.",
    color: "#0b2a4a",
    color2: "#2fa3ff",
    ink: "#ffffff",
    bestMatch: "illustrator",
    clash: "figma",
  },
  illustrator: {
    id: "illustrator",
    name: "Illustrator",
    title: "عاشق خط و منحنی",
    short: "با یه دایره و یه خط، یه دنیا می‌سازی.",
    description:
      "تو دنیا رو به شکل وکتور می‌بینی. لوگو، آیکون و تصویرسازی کار توئه و از هر دستهٔ نقطه‌ای که بد قرار گرفته باشه ناراحت می‌شی. آدم صبوری هستی، هنری فکر می‌کنی و کارهات تا ابد بدون پیکسل‌شدن بزرگ می‌شن.",
    strengths: ["فرم و ترکیب‌بندی", "ساختن هویت بصری", "دست خلاق"],
    weakness: "با Pen Tool به همه‌چی نزدیک می‌شی، حتی به آدم‌ها.",
    color: "#3a1d00",
    color2: "#ff9a1f",
    ink: "#ffffff",
    bestMatch: "photoshop",
    clash: "canva",
  },
  "after-effects": {
    id: "after-effects",
    name: "After Effects",
    title: "کارگردان حرکت",
    short: "هیچی برات تموم نیست تا وقتی تکون نخوره.",
    description:
      "یه صفحهٔ ثابت برات کمه؛ می‌خوای همه‌چی نفس بکشه. ایزینگ رو حس می‌کنی، به تایمینگ حساسی و فرق ۲۰۰ و ۳۰۰ میلی‌ثانیه رو می‌فهمی. انرژیت بالاست ولی وقتی رندر می‌گیری بهتره کسی کاری بهت نداشته باشه.",
    strengths: ["حس ریتم و زمان", "قصه‌گویی با حرکت", "خلاقیت پرانرژی"],
    weakness: "زندگیت بین «رندر» و «رندر دوباره» می‌گذره.",
    color: "#1a0b3a",
    color2: "#b48cff",
    ink: "#ffffff",
    bestMatch: "blender",
    clash: "figjam",
  },
  blender: {
    id: "blender",
    name: "Blender",
    title: "معمار سه‌بعدی",
    short: "دنیای دوبعدی برات کوچیکه؛ یه بعد اضافه می‌خوای.",
    description:
      "کنجکاوی و از یاد گرفتن چیزهای سخت نمی‌ترسی. کامپیوترت همیشه داغه و یه عالمه شورتکات تو ذهنته. وقتی بقیه یه آیکون می‌کشن، تو یه آیکون سه‌بعدی با نور و متریال می‌سازی که آدم دلش می‌خواد بهش دست بزنه.",
    strengths: ["کنجکاوی فنی", "فکر فضایی", "صبر یاد گرفتن"],
    weakness: "یه دونات ساختی و سه هفته‌ست درگیر نورشی.",
    color: "#14213d",
    color2: "#f77f00",
    ink: "#ffffff",
    bestMatch: "after-effects",
    clash: "canva",
  },
  framer: {
    id: "framer",
    name: "Framer",
    title: "طراحی که می‌سازه",
    short: "طرحت فقط روی کاغذ نمی‌مونه؛ لینکش رو می‌فرستی.",
    description:
      "تو بین طراحی و ساختن مرزی نمی‌بینی. حوصلهٔ منتظر موندن برای برنامه‌نویس رو نداری و ترجیح می‌دی خودت سایت رو بالا بیاری. انیمیشن ظریف، تایپوگرافی درشت و صفحه‌ای که واقعاً کار کنه، امضای توئه.",
    strengths: ["سرعت اجرا", "طراحی تعاملی", "استقلال"],
    weakness: "سایت شخصیت ۱۲ بار ری‌دیزاین شده و هنوز «به‌زودی»ـه.",
    color: "#0a0a0a",
    color2: "#4d7cff",
    ink: "#ffffff",
    bestMatch: "figma",
    clash: "photoshop",
  },
  canva: {
    id: "canva",
    name: "Canva",
    title: "قهرمان سرعت",
    short: "تا بقیه فایلشون باز بشه، تو پست رو منتشر کردی.",
    description:
      "تو آدم عمل‌گرایی هستی. وقت برات مهمه و می‌دونی کار خوب و به‌موقع از کار بی‌نقص و دیر بهتره. پست، استوری، ارائه، دعوت‌نامهٔ تولد مامانت؛ همه رو تو ده دقیقه آماده می‌کنی و همه هم دوستش دارن.",
    strengths: ["سرعت", "عمل‌گرایی", "حس شبکه‌های اجتماعی"],
    weakness: "یه بار یه تمپلیت رو آن‌قدر استفاده کردی که خود تمپلیت ازت خسته شد.",
    color: "#00a3a3",
    color2: "#7d2ae8",
    ink: "#ffffff",
    bestMatch: "figjam",
    clash: "illustrator",
  },
  figjam: {
    id: "figjam",
    name: "FigJam",
    title: "روح جلسهٔ ایده‌پردازی",
    short: "بدون تو هیچ برین‌استورمی شروع نمی‌شه.",
    description:
      "ایده زیاد داری و از ریختن همه‌شون روی یه بورد خالی لذت می‌بری. یادداشت زرد، فلش، استیکر و نظرسنجی؛ تو جلسه‌ها رو زنده می‌کنی و آدم‌ها رو دور یه فکر جمع می‌کنی. کار تو اینه که مطمئن شی قبل از طراحی، مسئلهٔ درست رو حل می‌کنیم.",
    strengths: ["ایده‌پردازی", "هماهنگ کردن آدم‌ها", "دیدن تصویر بزرگ"],
    weakness: "بوردت ۴۰۰ تا استیکی‌نوت داره و هیچ‌کس نمی‌دونه از کجا شروع کنه.",
    color: "#ffd43b",
    color2: "#ff6b9d",
    ink: "#1a1714",
    bestMatch: "figma",
    clash: "after-effects",
  },
};

export const SOFTWARE_ORDER: SoftwareId[] = [
  "figma",
  "photoshop",
  "illustrator",
  "after-effects",
  "blender",
  "framer",
  "canva",
  "figjam",
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: "صبح شنبه‌ست و یه پروژهٔ جدید رسیده. اولین کارت چیه؟",
    answers: [
      { text: "یه فایل تمیز می‌سازم و صفحه‌ها و رنگ‌ها رو مرتب می‌کنم", points: { figma: 2, framer: 1 } },
      { text: "یه بورد خالی باز می‌کنم و هر ایده‌ای دارم می‌ریزم روش", points: { figjam: 2, blender: 1 } },
      { text: "دنبال عکس و رفرنس می‌گردم تا حسش دستم بیاد", points: { photoshop: 2, illustrator: 1 } },
      { text: "قبل از همه فکر می‌کنم این چطوری قراره تکون بخوره", points: { "after-effects": 2, blender: 1 } },
    ],
  },
  {
    q: "میزت معمولاً چه شکلیه؟",
    answers: [
      { text: "همه‌چی سر جاشه، حتی سیم‌ها برچسب دارن", points: { figma: 1, illustrator: 1, photoshop: 1 } },
      { text: "پر از کاغذ یادداشت رنگی", points: { figjam: 2, canva: 1 } },
      { text: "یه سیستم داغ با دو تا مانیتور و یه فن که داد می‌زنه", points: { blender: 2, "after-effects": 1 } },
      { text: "میز؟ من با لپ‌تاپ روی کاناپه کار می‌کنم", points: { canva: 2, framer: 1 } },
    ],
  },
  {
    q: "مشتری می‌گه «یه‌کم بیشتر پاپ کن». چی کار می‌کنی؟",
    answers: [
      { text: "رنگ‌ها رو اشباع‌تر و کنتراست رو بیشتر می‌کنم", points: { photoshop: 2, canva: 1 } },
      { text: "یه انیمیشن ورود کوچیک اضافه می‌کنم", points: { "after-effects": 2, framer: 1 } },
      { text: "یه عنصر سه‌بعدی براق می‌ذارم وسط صفحه", points: { blender: 2, illustrator: 1 } },
      { text: "می‌پرسم دقیقاً منظورش چیه و با هم یه جلسه می‌ذاریم", points: { figjam: 2, figma: 1 } },
    ],
  },
  {
    q: "کدوم جمله بیشتر شبیه توئه؟",
    answers: [
      { text: "«این دو تا دکمه دو پیکسل با هم فرق دارن»", points: { figma: 1, illustrator: 2 } },
      { text: "«ددلاین فرداست؟ اوکی، امشب تمومه»", points: { canva: 2, framer: 1 } },
      { text: "«صبر کن، یه رندر دیگه بگیرم»", points: { blender: 2, "after-effects": 2 } },
      { text: "«بیاید اول مسئله رو روشن کنیم»", points: { figjam: 2, figma: 1 } },
    ],
  },
  {
    q: "اگه یه ابرقدرت داشتی، چی بود؟",
    answers: [
      { text: "متوقف کردن زمان، برای اینکه هر لحظه رو فریم‌به‌فریم ببینم", points: { "after-effects": 2, blender: 1 } },
      { text: "پاک کردن هر چیزی که اضافه‌ست، با یه حرکت", points: { photoshop: 2, figma: 1 } },
      { text: "ساختن هر چیزی که تصور می‌کنم، همون لحظه", points: { framer: 2, blender: 1 } },
      { text: "خوندن ذهن آدم‌ها", points: { figjam: 2, canva: 1 } },
    ],
  },
  {
    q: "توی گروه دوستات چه نقشی داری؟",
    answers: [
      { text: "برنامه‌ریز سفر؛ اکسلش هم آماده‌ست", points: { figma: 2, figjam: 1 } },
      { text: "عکاس و ادیتور رسمی گروه", points: { photoshop: 2, canva: 1 } },
      { text: "همونی که همیشه یه ایدهٔ عجیب داره", points: { illustrator: 1, blender: 1, figjam: 1 } },
      { text: "همونی که ویدیوی خاطره‌های سفر رو می‌سازه", points: { "after-effects": 2, canva: 1 } },
    ],
  },
  {
    q: "یه آموزش جدید پیدا کردی. چطوری یاد می‌گیری؟",
    answers: [
      { text: "قدم‌به‌قدم، همراه ویدیو، با کلی یادداشت", points: { figma: 1, illustrator: 2 } },
      { text: "دو دقیقه می‌بینم، بقیه‌ش رو خودم امتحان می‌کنم", points: { framer: 2, canva: 1 } },
      { text: "یه آموزش ۴ ساعته رو تا آخر می‌بینم و بعد سه تا دیگه", points: { blender: 2, "after-effects": 1 } },
      { text: "با دوستام یاد می‌گیرم و بحث می‌کنیم", points: { figjam: 2, figma: 1 } },
    ],
  },
  {
    q: "کدوم فایل خراب بشه بیشتر ناراحت می‌شی؟",
    answers: [
      { text: "دیزاین سیستمی که شش ماه روش کار کردم", points: { figma: 3 } },
      { text: "عکسی که سه ساعت روتوشش کردم", points: { photoshop: 3 } },
      { text: "لوگویی که صد بار منحنی‌هاش رو صاف کردم", points: { illustrator: 3 } },
      { text: "سایتی که دیشب لایوش کردم", points: { framer: 3 } },
    ],
  },
  {
    q: "دوست داری اسمت پای چه کاری باشه؟",
    answers: [
      { text: "اپی که میلیون‌ها نفر هر روز راحت ازش استفاده می‌کنن", points: { figma: 2, framer: 1 } },
      { text: "تیتراژ یه فیلم یا یه تبلیغ تلویزیونی", points: { "after-effects": 2, blender: 1 } },
      { text: "هویت بصری یه برند که همه می‌شناسن", points: { illustrator: 2, photoshop: 1 } },
      { text: "یه کمپین که تو یه هفته همه جا پخش شد", points: { canva: 2, figjam: 1 } },
    ],
  },
  {
    q: "آخر روز، چی خوشحالت می‌کنه؟",
    answers: [
      { text: "یه فایل مرتب که هر کسی بازش کنه می‌فهمه", points: { figma: 1, figjam: 1, framer: 1 } },
      { text: "یه کار قشنگ که فقط می‌خوام نگاهش کنم", points: { illustrator: 2, photoshop: 1 } },
      { text: "یه چیزی که بالاخره درست حرکت کرد", points: { "after-effects": 2, blender: 1 } },
      { text: "تیک خوردن همهٔ کارهای لیست", points: { canva: 2, framer: 1 } },
    ],
  },
];

/** در تساوی، نتیجه‌های کم‌یاب‌تر جلوترن تا فیگما همه رو نبره */
const TIE_ORDER: SoftwareId[] = ["blender", "framer", "canva", "figjam", "illustrator", "photoshop", "after-effects", "figma"];

/** بیشترین امتیاز؛ در تساوی، ترتیب TIE_ORDER تعیین می‌کنه */
export function scoreQuiz(answerIdx: number[]): SoftwareId {
  const totals = Object.fromEntries(SOFTWARE_ORDER.map((id) => [id, 0])) as Record<SoftwareId, number>;
  answerIdx.forEach((a, qi) => {
    const ans = QUIZ_QUESTIONS[qi]?.answers[a];
    if (!ans) return;
    for (const [id, p] of Object.entries(ans.points)) totals[id as SoftwareId] += p ?? 0;
  });
  return TIE_ORDER.reduce((best, id) => (totals[id] > totals[best] ? id : best), TIE_ORDER[0]);
}
