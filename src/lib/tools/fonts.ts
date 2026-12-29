/**
 * فونت‌های ابزار «تست فونت فارسی».
 *
 * فقط فونت‌هایی اینجان که (۱) مجوز آزاد دارن و استفادهٔ تجاری‌شون رایگانه،
 * و (۲) حروف فارسی (پ چ ژ گ، ی و ک فارسی) و ارقام فارسی رو واقعاً دارن.
 * پوشش حروف با خوندن جدول cmap خودِ فایل‌ها چک شده، نه از روی ادعای سایت‌ها.
 * خیلی از فونت‌های «عربی» گوگل (مثل Tajawal) حروف فارسی ندارن و عمداً نیستن.
 *
 * طراح فقط جایی نوشته شده که مطمئنیم؛ جای خالی بهتر از اطلاعات غلطه.
 */

export type FontCategory = "ui" | "text" | "display";

export interface PersianFont {
  slug: string;
  /** اسم فارسی، برای تیتر و جستجو */
  nameFa: string;
  /** اسم فنی، همونی که توی CSS و فیگما نوشته می‌شه */
  family: string;
  category: FontCategory;
  designer?: string;
  /** وزن‌هایی که فایل واقعی دارن؛ وزنِ دیگه رو مرورگر جعل می‌کنه و زشت می‌شه */
  weights: number[];
  variable: boolean;
  source: "google" | "github";
  /** صفحهٔ رسمی دانلود */
  url: string;
  license: "OFL-1.1";
  /** یک جمله: به درد چی می‌خوره */
  summary: string;
  /** دو سه جمله: نقاط قوت و جایی که بهتره سراغش نری */
  notes: string[];
}

export const CATEGORY_LABEL: Record<FontCategory, string> = {
  ui: "رابط کاربری",
  text: "متن بلند",
  display: "تیتر و نمایشی",
};

const range = (from: number, to: number, step = 100) =>
  Array.from({ length: (to - from) / step + 1 }, (_, i) => from + i * step);

const google = (family: string) => `https://fonts.google.com/specimen/${family.replace(/ /g, "+")}`;

export const PERSIAN_FONTS: PersianFont[] = [
  // ── رابط کاربری ─────────────────────────────────────────────
  {
    slug: "vazirmatn",
    nameFa: "وزیرمتن",
    family: "Vazirmatn",
    category: "ui",
    designer: "صابر راستی‌کردار",
    weights: range(100, 900),
    variable: true,
    source: "google",
    url: google("Vazirmatn"),
    license: "OFL-1.1",
    summary: "پیش‌فرضِ امن برای هر رابط کاربری فارسی؛ نُه وزن، متغیر، و روی گوگل فونت.",
    notes: [
      "خوانایی‌اش در اندازه‌های کوچک (۱۲ تا ۱۴ پیکسل) خیلی خوبه و برای متن دکمه، فرم و جدول مناسبه.",
      "بخش لاتینش هماهنگ طراحی شده، پس متن ترکیبی فارسی و انگلیسی یکدست درمیاد.",
      "چون همه‌جا استفاده می‌شه، شخصیتِ خاصی به برند نمی‌ده؛ برای تیتر برند می‌شه یه فونت نمایشی کنارش گذاشت.",
    ],
  },
  {
    slug: "sahel",
    nameFa: "ساحل",
    family: "Sahel",
    category: "ui",
    designer: "صابر راستی‌کردار",
    weights: [300, 400, 600, 700, 900],
    variable: true,
    source: "github",
    url: "https://github.com/rastikerdar/sahel-font",
    license: "OFL-1.1",
    summary: "فونت بی‌سریفِ جمع‌وجور با فرم‌های گرد؛ برای اپلیکیشن و داشبورد.",
    notes: [
      "تقریباً هم‌عرض وزیرمتنه؛ اگه جا کم داری (جدول پرستون، تب‌بار)، Mada یا آی‌بی‌ام پلکس عربی متن بیشتری جا می‌دن.",
      "نسخهٔ متغیر داره و حجم فایلش کمه.",
      "روی گوگل فونت نیست؛ باید فایلش رو از گیت‌هاب بگیری و خودت میزبانی کنی.",
    ],
  },
  {
    slug: "samim",
    nameFa: "صمیم",
    family: "Samim",
    category: "ui",
    designer: "صابر راستی‌کردار",
    weights: [400, 500, 700],
    variable: false,
    source: "github",
    url: "https://github.com/rastikerdar/samim-font",
    license: "OFL-1.1",
    summary: "بی‌سریفِ ساده و صمیمی؛ برای متن بدنه و رابط‌هایی که لحن دوستانه دارن.",
    notes: [
      "فقط سه وزن داره، پس برای سلسله‌مراتبِ پیچیدهٔ تیتر کافی نیست.",
      "برای متن بدنه و پاراگراف‌های کوتاه راحت خونده می‌شه.",
    ],
  },
  {
    slug: "shabnam",
    nameFa: "شبنم",
    family: "Shabnam",
    category: "ui",
    designer: "صابر راستی‌کردار",
    weights: [300, 400, 500, 700],
    variable: false,
    source: "github",
    url: "https://github.com/rastikerdar/shabnam-font",
    license: "OFL-1.1",
    summary: "بی‌سریفِ سبک و باز؛ برای سایت‌های محتوایی و رابط‌های خلوت.",
    notes: [
      "فاصلهٔ داخلی حروفش بازه و در اندازهٔ متوسط حس آرامی داره.",
      "در وزن‌های نازک و اندازه‌های خیلی کوچک کمی کم‌رنگ دیده می‌شه؛ برای متن ریز از وزن ۴۰۰ پایین‌تر نرو.",
    ],
  },
  {
    slug: "estedad",
    nameFa: "استعداد",
    family: "Estedad",
    category: "ui",
    designer: "امین عابدی",
    weights: range(100, 900),
    variable: true,
    source: "github",
    url: "https://github.com/aminabedi68/Estedad",
    license: "OFL-1.1",
    summary: "بی‌سریفِ هندسی و مدرن با نُه وزن؛ هم برای تیتر خوبه هم برای متن.",
    notes: [
      "فرم‌های هندسی‌اش به برندهای فناوری و استارتاپی می‌خوره.",
      "وزن‌های سنگینش برای تیترِ درشت قوی‌ان و نیازی به فونت نمایشیِ جدا نمی‌مونه.",
      "فایل متغیرش از بقیه سنگین‌تره (حدود ۱۲۵ کیلوبایت)؛ اگه فقط دو سه وزن لازم داری، فایل‌های ثابت رو جدا بگیر.",
    ],
  },
  {
    slug: "ibm-plex-sans-arabic",
    nameFa: "آی‌بی‌ام پلکس عربی",
    family: "IBM Plex Sans Arabic",
    category: "ui",
    designer: "IBM",
    weights: [100, 200, 300, 400, 500, 600, 700],
    variable: false,
    source: "google",
    url: google("IBM Plex Sans Arabic"),
    license: "OFL-1.1",
    summary: "فونت سازمانی و منظم؛ برای محصولات B2B، داشبورد و نرم‌افزارهای جدی.",
    notes: [
      "بخش لاتینش همون IBM Plex معروفه، پس برای محصولات دوزبانه یکدستیِ خوبی داره.",
      "حس رسمی و فنی داره؛ برای برندهای گرم و دوستانه سرده.",
    ],
  },
  {
    slug: "noto-sans-arabic",
    nameFa: "نوتو سنس عربی",
    family: "Noto Sans Arabic",
    category: "ui",
    designer: "Google",
    weights: range(100, 900),
    variable: true,
    source: "google",
    url: google("Noto Sans Arabic"),
    license: "OFL-1.1",
    summary: "بی‌سریفِ خنثی از خانوادهٔ Noto؛ برای محصولاتی که چند زبان و خط رو پشتیبانی می‌کنن.",
    notes: [
      "خانوادهٔ Noto تقریباً همهٔ خط‌های دنیا رو داره، پس اگه محصولت چندزبانه‌ست، همه‌جا یکدست می‌مونه.",
      "فرم حروفش کمی به سمت سبک عربی می‌ره؛ برای مخاطب فارسی به اندازهٔ وزیرمتن آشنا نیست.",
    ],
  },
  {
    slug: "rubik",
    nameFa: "روبیک",
    family: "Rubik",
    category: "ui",
    weights: range(300, 900),
    variable: true,
    source: "google",
    url: google("Rubik"),
    license: "OFL-1.1",
    summary: "بی‌سریفِ گوشه‌گرد و بازیگوش؛ برای اپ‌های مصرفی، آموزشی و سرگرمی.",
    notes: [
      "گوشه‌های کمی گردش حس نرم و دوستانه می‌ده؛ برای دکمه، کارت و تیترِ اپ خوب جواب می‌ده.",
      "روبیک رو استودیوی Hubert & Fischer برای پروژهٔ Chrome Cube Lab گوگل طراحی کرد؛ اسمش هم از مکعب روبیک میاد.",
      "حروف لاتین رو هم خودش داره، پس اسم برند و عبارت انگلیسی وسط متن فارسی با همون گوشه‌های گرد دیده می‌شه.",
      "وزن‌هاش از ۳۰۰ تا ۹۰۰ـه؛ اگه تیترِ خیلی نازک می‌خوای سراغ وزیرمتن یا استعداد برو.",
      "برای متن‌های طولانی و رسمی مناسب نیست.",
    ],
  },
  {
    slug: "mada",
    nameFa: "مدا",
    family: "Mada",
    category: "ui",
    designer: "خالد حسنی",
    weights: range(200, 900),
    variable: true,
    source: "google",
    url: google("Mada"),
    license: "OFL-1.1",
    summary: "بی‌سریفِ باریک و فشرده؛ برای جاهایی که فضا کمه، مثل جدول و داشبورد پرداده.",
    notes: [
      "عرض کمش باعث می‌شه متن بیشتری در یک خط جا بشه.",
      "در اندازه‌های کوچک خوانایی‌اش از فونت‌های پهن‌تر کمتره؛ زیر ۱۳ پیکسل تست کن.",
    ],
  },
  {
    slug: "alexandria",
    nameFa: "الکساندریا",
    family: "Alexandria",
    category: "ui",
    weights: range(100, 900),
    variable: true,
    source: "google",
    url: google("Alexandria"),
    license: "OFL-1.1",
    summary: "بی‌سریفِ پهن و هندسی؛ برای لندینگ و تیترهای مدرن.",
    notes: [
      "پهنای زیادش در تیتر و عددهای درشت چشمگیره.",
      "برای متن بدنهٔ طولانی جای زیادی می‌گیره.",
    ],
  },
  {
    slug: "changa",
    nameFa: "چانگا",
    family: "Changa",
    category: "ui",
    weights: range(200, 800),
    variable: true,
    source: "google",
    url: google("Changa"),
    license: "OFL-1.1",
    summary: "بی‌سریفِ زاویه‌دار با حس فنی؛ برای بازی، گجت و برندهای پرانرژی.",
    notes: [
      "فرم‌های چهارگوشش شخصیت قوی‌ای داره؛ برای متن بدنه زیادی پررنگه.",
    ],
  },

  // ── متن بلند ────────────────────────────────────────────────
  {
    slug: "noto-naskh-arabic",
    nameFa: "نوتو نسخ عربی",
    family: "Noto Naskh Arabic",
    category: "text",
    designer: "Google",
    weights: [400, 500, 600, 700],
    variable: true,
    source: "google",
    url: google("Noto Naskh Arabic"),
    license: "OFL-1.1",
    summary: "نسخِ کلاسیک برای متن‌های طولانی؛ مقاله، کتاب و محتوای آموزشی.",
    notes: [
      "سبک نسخ برای خوندنِ طولانی چشم رو کمتر خسته می‌کنه.",
      "برای دکمه و برچسب‌های رابط کاربری زیادی رسمیه.",
    ],
  },
  {
    slug: "parastoo",
    nameFa: "پرستو",
    family: "Parastoo",
    category: "text",
    designer: "صابر راستی‌کردار",
    weights: [400, 500, 600, 700],
    variable: true,
    source: "google",
    url: google("Parastoo"),
    license: "OFL-1.1",
    summary: "نسخِ فارسی و خوش‌خوان؛ برای مقاله و متن‌های ادبی.",
    notes: [
      "برای فارسی طراحی شده و فرم حروفش برای خوانندهٔ ایرانی آشناست.",
      "کنار یک بی‌سریف برای رابط کاربری، جفت خوبی برای بخش محتوایی سایت می‌سازه.",
    ],
  },
  {
    slug: "markazi-text",
    nameFa: "مرکزی",
    family: "Markazi Text",
    category: "text",
    designer: "برنا ایزدپناه",
    weights: [400, 500, 600, 700],
    variable: true,
    source: "google",
    url: google("Markazi Text"),
    license: "OFL-1.1",
    summary: "نسخِ مطبوعاتی با کنتراست ملایم؛ برای مجله، روزنامه و متن‌های بلند.",
    notes: [
      "حس روزنامه و نشریه داره و برای برندهای محتوایی شخصیت می‌سازه.",
      "اندازهٔ ظاهری‌اش کوچیکه؛ معمولاً باید یکی دو پیکسل بزرگ‌تر از بقیه تنظیمش کنی.",
    ],
  },
  {
    slug: "scheherazade-new",
    nameFa: "شهرزاد نو",
    family: "Scheherazade New",
    category: "text",
    designer: "SIL International",
    weights: [400, 500, 600, 700],
    variable: false,
    source: "google",
    url: google("Scheherazade New"),
    license: "OFL-1.1",
    summary: "نسخِ سنتی با پشتیبانی گسترده از اعراب؛ برای متون دینی، ادبی و آموزشی.",
    notes: [
      "اعراب‌گذاری (فتحه، کسره، تشدید) رو خیلی تمیز نشون می‌ده.",
      "ارتفاع خطش زیاده؛ برای رابط کاربری مناسب نیست.",
    ],
  },
  {
    slug: "amiri",
    nameFa: "امیری",
    family: "Amiri",
    category: "text",
    designer: "خالد حسنی",
    weights: [400, 700],
    variable: false,
    source: "google",
    url: google("Amiri"),
    license: "OFL-1.1",
    summary: "نسخِ کتابیِ کلاسیک؛ برای کتاب، شعر و طراحی‌های سنتی.",
    notes: [
      "حس چاپ قدیمی و کتاب داره.",
      "فقط دو وزن داره و برای رابط کاربری مدرن مناسب نیست.",
    ],
  },

  // ── تیتر و نمایشی ───────────────────────────────────────────
  {
    slug: "lalezar",
    nameFa: "لاله‌زار",
    family: "Lalezar",
    category: "display",
    designer: "برنا ایزدپناه",
    weights: [400],
    variable: false,
    source: "google",
    url: google("Lalezar"),
    license: "OFL-1.1",
    summary: "تیترِ ضخیم با حال‌وهوای پوسترهای قدیمی تهران؛ برای پوستر، بنر و تیتر برند.",
    notes: [
      "فقط یک وزن داره و فقط برای تیتر و متن‌های کوتاهه.",
      "شخصیت ایرانیِ پررنگی داره و توی بنرهای شبکه‌های اجتماعی خوب دیده می‌شه.",
    ],
  },
  {
    slug: "reem-kufi",
    nameFa: "ریم کوفی",
    family: "Reem Kufi",
    category: "display",
    designer: "خالد حسنی",
    weights: [400, 500, 600, 700],
    variable: true,
    source: "google",
    url: google("Reem Kufi"),
    license: "OFL-1.1",
    summary: "کوفیِ هندسی؛ برای لوگوتایپ، تیتر و برندهای مدرن با ریشهٔ سنتی.",
    notes: [
      "فرم‌های هندسی و زاویه‌دارش برای لوگوتایپ نقطهٔ شروع خوبیه.",
      "برای متن بدنه خوانا نیست.",
    ],
  },
  {
    slug: "el-messiri",
    nameFa: "المسیری",
    family: "El Messiri",
    category: "display",
    weights: [400, 500, 600, 700],
    variable: true,
    source: "google",
    url: google("El Messiri"),
    license: "OFL-1.1",
    summary: "تیترِ خوشنویسانه و مدرن؛ برای رستوران، کافه، فرهنگ و مناسبت‌ها.",
    notes: [
      "حرکت قلم در حروفش حس گرم و دست‌ساز می‌ده.",
      "برای متن بلند و رابط کاربری مناسب نیست.",
    ],
  },
  {
    slug: "lemonada",
    nameFa: "لموناد",
    family: "Lemonada",
    category: "display",
    weights: [300, 400, 500, 600, 700],
    variable: true,
    source: "google",
    url: google("Lemonada"),
    license: "OFL-1.1",
    summary: "تیترِ گرد و شاد؛ برای برندهای کودک، خوراکی و سرگرمی.",
    notes: [
      "فرم‌های گرد و بازیگوشش برای کمپین و بسته‌بندی مناسبه.",
      "پهنای زیادی داره؛ برای تیترهای طولانی جا کم میاری.",
    ],
  },
  {
    slug: "noto-kufi-arabic",
    nameFa: "نوتو کوفی عربی",
    family: "Noto Kufi Arabic",
    category: "display",
    designer: "Google",
    weights: range(100, 900),
    variable: true,
    source: "google",
    url: google("Noto Kufi Arabic"),
    license: "OFL-1.1",
    summary: "کوفیِ ساده و منظم با نُه وزن؛ برای تیترهای مدرن و رسمی.",
    notes: [
      "برخلاف بیشتر کوفی‌ها وزن‌های زیادی داره و برای سلسله‌مراتب تیتر انعطاف داره.",
      "در اندازهٔ کوچک خوانایی‌اش از بی‌سریف‌های رابط کاربری کمتره.",
    ],
  },
  {
    slug: "noto-nastaliq-urdu",
    nameFa: "نوتو نستعلیق",
    family: "Noto Nastaliq Urdu",
    category: "display",
    designer: "Google",
    weights: [400, 500, 600, 700],
    variable: true,
    source: "google",
    url: google("Noto Nastaliq Urdu"),
    license: "OFL-1.1",
    summary: "نستعلیقِ دیجیتال؛ برای شعر، تیترهای فرهنگی و مناسبت‌هایی مثل یلدا و نوروز.",
    notes: [
      "برای زبان اردو طراحی شده، ولی حروف و ارقام فارسی رو داره و برای متن فارسی کار می‌کنه.",
      "ارتفاع خط نستعلیق خیلی زیاده؛ فاصلهٔ خطوط رو حداقل دو برابر اندازهٔ فونت بذار.",
      "فقط برای متن کوتاه و تزئینی؛ هیچ‌وقت برای رابط کاربری.",
    ],
  },
];

export const fontBySlug = (slug: string) => PERSIAN_FONTS.find((f) => f.slug === slug);
