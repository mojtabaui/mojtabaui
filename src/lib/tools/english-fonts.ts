/**
 * فونت‌های ابزار «تست فونت انگلیسی».
 *
 * همه از Google Fonts و با مجوز آزاد (OFL)؛ استفادهٔ تجاری رایگانه.
 * اسم و وزن‌ها با فهرست next/font/google همین نسخه چک شده.
 * طراح فقط جایی نوشته شده که مطمئنیم.
 *
 * pairsWith: slug فونت‌های فارسیِ همین سایت (src/lib/tools/fonts.ts)
 * که کنار این فونت خوب می‌شینن. اولی پیشنهاد اصلیه.
 */

export type EnglishFontCategory = "ui" | "text" | "display" | "mono";

export interface EnglishFont {
  slug: string;
  /** اسم فنی، همونی که توی CSS و فیگما نوشته می‌شه */
  family: string;
  category: EnglishFontCategory;
  designer?: string;
  /** وزن‌هایی که فایل واقعی دارن */
  weights: number[];
  variable: boolean;
  /** صفحهٔ رسمی در Google Fonts */
  url: string;
  license: "OFL-1.1";
  /** یک جمله: به درد چی می‌خوره */
  summary: string;
  /** دو سه جمله: نقاط قوت، جایی که بهتره سراغش نری، و ترکیب با فارسی */
  notes: string[];
  /** فونت‌های فارسی هم‌خون؛ اولی پیشنهاد اصلیه */
  pairsWith: string[];
}

export const EN_CATEGORY_LABEL: Record<EnglishFontCategory, string> = {
  ui: "رابط کاربری",
  text: "متن بلند (سریف)",
  display: "تیتر و نمایشی",
  mono: "مونواسپیس و کد",
};

const range = (from: number, to: number, step = 100) =>
  Array.from({ length: (to - from) / step + 1 }, (_, i) => from + i * step);

const google = (family: string) => `https://fonts.google.com/specimen/${family.replace(/ /g, "+")}`;

const font = (f: Omit<EnglishFont, "url" | "license">): EnglishFont => ({
  ...f,
  url: google(f.family),
  license: "OFL-1.1",
});

export const ENGLISH_FONTS: EnglishFont[] = [
  // ── رابط کاربری ─────────────────────────────────────────────
  font({
    slug: "inter",
    family: "Inter",
    category: "ui",
    designer: "Rasmus Andersson",
    weights: range(100, 900),
    variable: true,
    summary: "پرکاربردترین فونت رابط کاربری دنیا؛ خنثی، دقیق و برای صفحه‌نمایش طراحی شده.",
    notes: [
      "ارتفاع حروف کوچکش بلنده و در ۱۲ تا ۱۴ پیکسل خیلی خوب خونده می‌شه؛ برای داشبورد و جدول عالیه.",
      "قابلیت‌های OpenType زیادی داره، مثل ارقام هم‌عرض (tabular-nums) که ستون عددها رو مرتب نگه می‌داره.",
      "چون همه‌جا هست، به برند شخصیت نمی‌ده. کنار وزیرمتن جفت امن و آشنایی برای محصول دوزبانه می‌سازه.",
    ],
    pairsWith: ["vazirmatn", "sahel", "estedad"],
  }),
  font({
    slug: "geist",
    family: "Geist",
    category: "ui",
    designer: "Vercel",
    weights: range(100, 900),
    variable: true,
    summary: "بی‌سریفِ تمیز و فنی؛ برای محصولات برنامه‌نویسی، SaaS و سایت‌های استارتاپی.",
    notes: [
      "فرم‌هاش کمی هندسی‌تر و فشرده‌تر از Inter‌ه و حس ابزارهای توسعه رو داره.",
      "نسخهٔ مونواسپیس هم‌خانواده (Geist Mono) داره که برای تکه‌های کد کنارش یکدست درمیاد.",
      "کنار استعداد خوب می‌شینه؛ هر دو فرم هندسی و مدرن دارن.",
    ],
    pairsWith: ["estedad", "vazirmatn", "mada"],
  }),
  font({
    slug: "manrope",
    family: "Manrope",
    category: "ui",
    designer: "Mikhail Sharanda",
    weights: range(200, 800),
    variable: true,
    summary: "بی‌سریفِ مدرن با فرم‌های نیمه‌هندسی؛ برای اپ مالی، لندینگ و محصولات مینیمال.",
    notes: [
      "وزن‌های سنگینش برای تیتر قوی‌ان و وزن‌های سبکش برای متن آرام.",
      "عددهاش خوش‌فرمه و برای اپ مالی و صفحه‌های پر از عدد مناسبه.",
      "کنار وزیرمتن یا استعداد جفت خوبی می‌سازه.",
    ],
    pairsWith: ["vazirmatn", "estedad"],
  }),
  font({
    slug: "dm-sans",
    family: "DM Sans",
    category: "ui",
    designer: "Colophon Foundry",
    weights: range(100, 1000),
    variable: true,
    summary: "بی‌سریفِ هندسی و کم‌کنتراست؛ برای رابط‌های دوستانه و سایت‌های محصول.",
    notes: [
      "فرم‌های گرد و باز داره و حس صمیمی‌تری از Inter می‌ده.",
      "محور اندازهٔ اپتیکال (opsz) داره و در اندازهٔ کوچک و بزرگ خودش رو تنظیم می‌کنه.",
      "با صمیم یا وزیرمتن لحن دوستانهٔ مشابهی داره.",
    ],
    pairsWith: ["vazirmatn", "samim"],
  }),
  font({
    slug: "plus-jakarta-sans",
    family: "Plus Jakarta Sans",
    category: "ui",
    designer: "Tokotype",
    weights: range(200, 800),
    variable: true,
    summary: "بی‌سریفِ مدرن با حروف کمی پهن؛ برای لندینگ، اپ موبایل و برندهای تازه.",
    notes: [
      "حروف کوچکش بازه و در دکمه و تیتر کوتاه خوش‌فرم دیده می‌شه.",
      "از Inter شخصیت بیشتری داره ولی هنوز برای متن رابط کاربری خواناست.",
      "کنار وزیرمتن یا استعداد خوب جواب می‌ده.",
    ],
    pairsWith: ["vazirmatn", "estedad"],
  }),
  font({
    slug: "figtree",
    family: "Figtree",
    category: "ui",
    designer: "Erik Kennedy",
    weights: range(300, 900),
    variable: true,
    summary: "بی‌سریفِ ساده و تمیز؛ برای سایت محصول و رابط‌هایی که می‌خوان سبک و خوش‌برخورد باشن.",
    notes: [
      "فرم‌های ساده و خوانایی خوبی در اندازهٔ متن داره.",
      "وزن‌هاش از ۳۰۰ شروع می‌شه؛ اگه وزن خیلی نازک لازم داری، گزینهٔ دیگه‌ای انتخاب کن.",
      "با شبنم یا وزیرمتن حس سبک و بازِ مشابهی داره.",
    ],
    pairsWith: ["vazirmatn", "shabnam", "rubik"],
  }),
  font({
    slug: "outfit",
    family: "Outfit",
    category: "ui",
    weights: range(100, 900),
    variable: true,
    summary: "بی‌سریفِ کاملاً هندسی؛ برای برند، لندینگ و تیترهای تمیز.",
    notes: [
      "دایره‌های کامل در حروفش حس مدرن و مینیمال می‌ده.",
      "برای متن بدنهٔ طولانی از Inter یا DM Sans کمتر راحته؛ بیشتر برای تیتر و متن کوتاه.",
      "کنار استعداد که اونم هندسیه، یکدست دیده می‌شه.",
    ],
    pairsWith: ["estedad", "alexandria"],
  }),
  font({
    slug: "work-sans",
    family: "Work Sans",
    category: "ui",
    designer: "Wei Huang",
    weights: range(100, 900),
    variable: true,
    summary: "بی‌سریفِ گروتسکِ کمی پهن؛ برای سایت‌های محتوایی، پورتفولیو و رابط‌های ساده.",
    notes: [
      "در وزن‌های متوسط برای متن خوبه و در وزن‌های سنگین برای تیتر.",
      "حروفش کمی پهن‌تره و متن جای بیشتری می‌گیره.",
      "کنار شبنم یا وزیرمتن جفت آرامی می‌سازه.",
    ],
    pairsWith: ["shabnam", "vazirmatn", "noto-sans-arabic"],
  }),
  font({
    slug: "ibm-plex-sans",
    family: "IBM Plex Sans",
    category: "ui",
    designer: "IBM",
    weights: [100, 200, 300, 400, 500, 600, 700],
    variable: true,
    summary: "بی‌سریفِ سازمانی و منظم؛ برای محصولات B2B، داشبورد و نرم‌افزارهای جدی.",
    notes: [
      "نسخهٔ عربیِ هم‌خانواده (IBM Plex Sans Arabic) داره که حروف فارسی رو هم پوشش می‌ده؛ برای محصول دوزبانه یکدست‌ترین انتخاب این فهرسته.",
      "حس رسمی و فنی داره؛ برای برندهای گرم و دوستانه سرده.",
    ],
    pairsWith: ["ibm-plex-sans-arabic", "vazirmatn"],
  }),
  font({
    slug: "poppins",
    family: "Poppins",
    category: "ui",
    designer: "Indian Type Foundry",
    weights: range(100, 900),
    variable: false,
    summary: "بی‌سریفِ هندسیِ محبوب؛ برای لندینگ، اپ موبایل و طراحی‌های پرانرژی.",
    notes: [
      "فرم‌های دایره‌ای و پهنش در تیتر و دکمه چشمگیره.",
      "متغیر نیست و هر وزن فایل جدا داره؛ فقط وزن‌هایی رو بارگذاری کن که لازم داری.",
      "در متن بدنهٔ طولانی و اندازهٔ کوچک از Inter خسته‌کننده‌تره. کنار استعداد یا وزیرمتن خوب می‌شینه.",
    ],
    pairsWith: ["estedad", "vazirmatn"],
  }),
  font({
    slug: "space-grotesk",
    family: "Space Grotesk",
    category: "ui",
    designer: "Florian Karsten",
    weights: [300, 400, 500, 600, 700],
    variable: true,
    summary: "گروتسکِ کمی عجیب و فنی؛ برای برندهای خلاق، استودیوها و محصولات تکنولوژی.",
    notes: [
      "فرم‌های خاص چند حرفش (مثل a و G) به برند شخصیت می‌ده.",
      "برای برچسب‌های کوچک و حروف بزرگ (uppercase) با فاصلهٔ باز خیلی خوبه.",
      "کنار استعداد یا وزیرمتن جفت مدرنی می‌سازه.",
    ],
    pairsWith: ["estedad", "vazirmatn"],
  }),

  // ── متن بلند (سریف) ─────────────────────────────────────────
  font({
    slug: "source-serif-4",
    family: "Source Serif 4",
    category: "text",
    designer: "Adobe",
    weights: range(200, 900),
    variable: true,
    summary: "سریفِ خوش‌خوان برای متن بلند؛ مقاله، بلاگ و مستندات.",
    notes: [
      "محور اندازهٔ اپتیکال داره: در متن ریز محکم‌تر و در تیتر ظریف‌تر می‌شه.",
      "برای خوندن طولانی روی صفحه‌نمایش طراحی شده.",
      "کنار پرستو یا نوتو نسخ، بخش محتوایی دوزبانهٔ یکدستی می‌سازه.",
    ],
    pairsWith: ["parastoo", "noto-naskh-arabic", "scheherazade-new"],
  }),
  font({
    slug: "lora",
    family: "Lora",
    category: "text",
    designer: "Cyreal",
    weights: [400, 500, 600, 700],
    variable: true,
    summary: "سریفِ نرم با حس خوشنویسی؛ برای بلاگ، داستان و سایت‌های شخصی.",
    notes: [
      "کنتراست متوسطی داره و در اندازهٔ متن روی صفحه خوب خونده می‌شه.",
      "از ۴۰۰ شروع می‌شه؛ وزن نازک نداره.",
      "کنار پرستو حس ادبی و گرمی داره.",
    ],
    pairsWith: ["parastoo", "markazi-text"],
  }),
  font({
    slug: "newsreader",
    family: "Newsreader",
    category: "text",
    designer: "Production Type",
    weights: range(200, 800),
    variable: true,
    summary: "سریفِ مطبوعاتی برای خبر و مجلهٔ آنلاین.",
    notes: [
      "برای خوندن روی صفحه‌نمایش طراحی شده و اندازهٔ اپتیکال داره.",
      "حس روزنامه و نشریه می‌ده؛ کنار مرکزی که اونم مطبوعاتیه، جفت طبیعیه.",
    ],
    pairsWith: ["markazi-text", "parastoo"],
  }),
  font({
    slug: "libre-baskerville",
    family: "Libre Baskerville",
    category: "text",
    designer: "Impallari Type",
    weights: [400, 500, 600, 700],
    variable: true,
    summary: "باسکرویلِ کلاسیک برای صفحه‌نمایش؛ برای متن ادبی، کتاب و برندهای رسمی.",
    notes: [
      "ارتفاع حروف کوچکش برای خوندن روی صفحه بلندتر از باسکرویل‌های چاپی شده.",
      "حروفش پهنه و متن جای زیادی می‌گیره.",
      "کنار امیری یا پرستو حس کتابی و کلاسیک داره.",
    ],
    pairsWith: ["amiri", "parastoo"],
  }),

  // ── تیتر و نمایشی ───────────────────────────────────────────
  font({
    slug: "playfair-display",
    family: "Playfair Display",
    category: "display",
    designer: "Claus Eggers Sørensen",
    weights: range(400, 900),
    variable: true,
    summary: "سریفِ پرکنتراست برای تیتر؛ برای مد، لوکس، مجله و رستوران.",
    notes: [
      "خطوط نازکش در اندازهٔ کوچک محو می‌شن؛ فقط برای تیتر و متن درشت.",
      "کنار یک بی‌سریف ساده برای متن، ترکیب کلاسیک مجله‌ای می‌سازه.",
      "برای سمت فارسی، المسیری یا لاله‌زار حس تیتری مشابهی دارن.",
    ],
    pairsWith: ["el-messiri", "lalezar"],
  }),
  font({
    slug: "fraunces",
    family: "Fraunces",
    category: "display",
    designer: "Undercase Type",
    weights: range(100, 900),
    variable: true,
    summary: "سریفِ نرم و بازیگوش با حال‌وهوای دههٔ هفتاد؛ برای برند، بسته‌بندی و تیترهای گرم.",
    notes: [
      "محورهای متغیر عجیبی داره (SOFT و WONK) که گوشه‌ها رو نرم‌تر و حروف رو شیطون‌تر می‌کنه.",
      "برای تیتر و متن کوتاه عالیه؛ برای متن بدنهٔ طولانی زیادی شخصیت داره.",
      "کنار لموناد یا المسیری حس گرم و دست‌سازِ مشابهی داره.",
    ],
    pairsWith: ["el-messiri", "lemonada"],
  }),
  font({
    slug: "instrument-serif",
    family: "Instrument Serif",
    category: "display",
    designer: "Instrument",
    weights: [400],
    variable: false,
    summary: "سریفِ فشرده و شیک برای تیترهای درشت؛ پرطرفدار در لندینگ‌های امروزی.",
    notes: [
      "فقط یک وزن داره (به‌اضافهٔ ایتالیک)؛ فقط برای تیتر.",
      "معمولاً با یک بی‌سریف مثل Inter برای متن ترکیب می‌شه و تضاد قشنگی می‌سازه.",
      "برای سمت فارسی، تیتر با المسیری یا یک نسخ مثل پرستو حس مشابهی می‌ده.",
    ],
    pairsWith: ["el-messiri", "parastoo"],
  }),
  font({
    slug: "bricolage-grotesque",
    family: "Bricolage Grotesque",
    category: "display",
    designer: "Mathieu Triay",
    weights: range(200, 800),
    variable: true,
    summary: "گروتسکِ پرشخصیت با محور عرض و اندازهٔ اپتیکال؛ برای تیتر برندهای جسور.",
    notes: [
      "در اندازهٔ درشت حروفش فشرده‌تر و عجیب‌تر می‌شه و تیتر رو خاص می‌کنه.",
      "در اندازهٔ متن آروم‌تره، ولی برای متن بلند انتخاب اولت نباشه.",
      "کنار استعداد یا لاله‌زار برای تیتر جسور فارسی خوبه.",
    ],
    pairsWith: ["estedad", "lalezar"],
  }),
  font({
    slug: "syne",
    family: "Syne",
    category: "display",
    designer: "Bonjour Monde",
    weights: range(400, 800),
    variable: true,
    summary: "نمایشیِ تجربی؛ وزن‌های سنگینش خیلی پهن می‌شن. برای استودیو، هنر و پوستر.",
    notes: [
      "با بالا رفتن وزن، عرض حروف هم زیاد می‌شه؛ وزن ۸۰۰ تقریباً یک فونت دیگه‌ست.",
      "برای متن بدنه و رابط کاربری مناسب نیست.",
      "کنار ریم کوفی یا الکساندریا تیتر فارسی هم‌شخصیتی می‌سازه.",
    ],
    pairsWith: ["reem-kufi", "alexandria"],
  }),
  font({
    slug: "unbounded",
    family: "Unbounded",
    category: "display",
    weights: range(200, 900),
    variable: true,
    summary: "نمایشیِ پهن و گرد؛ برای تیتر محصولات دیجیتال، بازی و برندهای پرانرژی.",
    notes: [
      "خیلی پهنه؛ تیترهای کوتاه رو قوی نشون می‌ده ولی تیتر طولانی زود خط می‌شکنه.",
      "برای متن بدنه مناسب نیست.",
      "کنار الکساندریا یا چانگا که اونا هم پهن و پرانرژی‌ان، خوب می‌شینه.",
    ],
    pairsWith: ["alexandria", "changa"],
  }),
  font({
    slug: "montserrat",
    family: "Montserrat",
    category: "display",
    designer: "Julieta Ulanovsky",
    weights: range(100, 900),
    variable: true,
    summary: "هندسیِ پهن با الهام از تابلوهای قدیمی بوئنوس‌آیرس؛ برای تیتر، لوگو و پوستر.",
    notes: [
      "در تیتر و حروف بزرگ (uppercase) قوی و خوش‌فرمه.",
      "برای متن بدنهٔ رابط کاربری زیادی پهنه؛ برای متن یک بی‌سریف ساده‌تر کنارش بذار.",
      "کنار استعداد یا الکساندریا در تیتر هم‌وزن دیده می‌شه.",
    ],
    pairsWith: ["estedad", "alexandria", "noto-kufi-arabic"],
  }),

  // ── مونواسپیس و کد ──────────────────────────────────────────
  font({
    slug: "jetbrains-mono",
    family: "JetBrains Mono",
    category: "mono",
    designer: "JetBrains",
    weights: range(100, 800),
    variable: true,
    summary: "مونواسپیس برای کد؛ برای تکه‌کدهای سایت، مستندات و ابزارهای توسعه.",
    notes: [
      "حروف کوچکش بلندتره و کد در اندازهٔ کوچک خواناتر می‌مونه.",
      "لیگاچرهای برنامه‌نویسی داره (مثل => و !=)؛ اگه نمی‌خوای، با font-variant-ligatures خاموششون کن.",
      "کنار وزیرمتن برای توضیح فارسیِ کنار کد خوبه.",
    ],
    pairsWith: ["vazirmatn", "ibm-plex-sans-arabic"],
  }),
  font({
    slug: "ibm-plex-mono",
    family: "IBM Plex Mono",
    category: "mono",
    designer: "IBM",
    weights: [100, 200, 300, 400, 500, 600, 700],
    variable: false,
    summary: "مونواسپیسِ خانوادهٔ IBM Plex؛ برای کد، عدد، برچسب‌های فنی و حس سازمانی.",
    notes: [
      "با IBM Plex Sans و IBM Plex Sans Arabic یک خانوادهٔ کامل دوزبانه می‌سازه.",
      "برای برچسب‌های کوچک و عددهای جدول هم ظاهر فنیِ مرتبی داره.",
    ],
    pairsWith: ["ibm-plex-sans-arabic", "vazirmatn"],
  }),
  font({
    slug: "space-mono",
    family: "Space Mono",
    category: "mono",
    designer: "Colophon Foundry",
    weights: [400, 700],
    variable: false,
    summary: "مونواسپیسِ پرشخصیت با حال‌وهوای رترو؛ برای تیتر، برچسب و برندهای خلاق.",
    notes: [
      "بیشتر از اینکه برای کد باشه، برای تیتر و برچسب‌های نمایشی استفاده می‌شه.",
      "فقط دو وزن داره.",
      "کنار استعداد یا وزیرمتن حس فنی و خلاق مشترکی داره.",
    ],
    pairsWith: ["estedad", "vazirmatn"],
  }),
];

export const englishFontBySlug = (slug: string) => ENGLISH_FONTS.find((f) => f.slug === slug);
