/**
 * اندازه‌های رایج شبکه‌های اجتماعی و قالب‌های طراحی.
 * فقط اندازه‌هایی که مستند و جاافتاده‌ان؛ پلتفرم‌ها گاهی عوضشون می‌کنن.
 */

export type Safe =
  | { kind: "bands"; top: number; bottom: number; sides?: number } // نسبت از ارتفاع/عرض
  | { kind: "rect"; w: number; h: number } // ناحیهٔ امن وسط، به پیکسل
  | { kind: "circle"; d?: number }; // دایرهٔ وسط؛ d نسبت قطر به ضلع کوچک‌تر

export type Format = {
  id: string;
  platform: PlatformId;
  name: string;
  w: number;
  h: number;
  ratio: string;
  note?: string;
  safe?: Safe;
};

export type PlatformId = "instagram" | "linkedin" | "x" | "youtube" | "telegram" | "pinterest" | "app" | "web" | "print";

export const PLATFORMS: { id: PlatformId; label: string }[] = [
  { id: "instagram", label: "اینستاگرام" },
  { id: "linkedin", label: "لینکدین" },
  { id: "x", label: "ایکس (توییتر)" },
  { id: "youtube", label: "یوتیوب" },
  { id: "telegram", label: "تلگرام" },
  { id: "pinterest", label: "پینترست" },
  { id: "app", label: "آیکون اپلیکیشن" },
  { id: "web", label: "وب" },
  { id: "print", label: "چاپ" },
];

export const FORMATS: Format[] = [
  { id: "ig-square", platform: "instagram", name: "پست مربع", w: 1080, h: 1080, ratio: "1:1" },
  {
    id: "ig-portrait",
    platform: "instagram",
    name: "پست عمودی",
    w: 1080,
    h: 1350,
    ratio: "4:5",
    note: "بیشترین فضای فید رو می‌گیره. پیش‌نمایش پست‌ها در صفحهٔ پروفایل بریده می‌شه، پس متن مهم رو به لبه‌ها نچسبون.",
  },
  {
    id: "ig-story",
    platform: "instagram",
    name: "استوری",
    w: 1080,
    h: 1920,
    ratio: "9:16",
    note: "حدود ۲۵۰ پیکسل بالا و پایین زیر اسم حساب و کادر پاسخ می‌ره؛ متن و لوگو رو اون‌جا نذار.",
    safe: { kind: "bands", top: 250 / 1920, bottom: 250 / 1920 },
  },
  {
    id: "ig-reels",
    platform: "instagram",
    name: "ریلز",
    w: 1080,
    h: 1920,
    ratio: "9:16",
    note: "کپشن و دکمه‌ها پایین و کنار صفحه رو می‌پوشونن. حدود ۱۴٪ بالا، ۳۵٪ پایین و ۶٪ از دو طرف رو خالی نگه دار.",
    safe: { kind: "bands", top: 0.14, bottom: 0.35, sides: 0.06 },
  },
  {
    id: "ig-profile",
    platform: "instagram",
    name: "عکس پروفایل",
    w: 320,
    h: 320,
    ratio: "1:1",
    note: "دایره‌ای نمایش داده می‌شه. بزرگ‌تر آپلود کن (مثلاً ۱۰۸۰) تا روی صفحه‌های تراکم‌بالا تیز بمونه.",
    safe: { kind: "circle" },
  },
  {
    id: "ig-highlight",
    platform: "instagram",
    name: "کاور هایلایت",
    w: 1080,
    h: 1920,
    ratio: "9:16",
    note: "به‌شکل استوری ساخته می‌شه ولی فقط یک دایرهٔ کوچک از وسطش دیده می‌شه. آیکون رو وسط و ساده بذار.",
    safe: { kind: "circle", d: 0.6 },
  },

  { id: "li-post", platform: "linkedin", name: "پست تصویری افقی", w: 1200, h: 627, ratio: "1.91:1" },
  { id: "li-square", platform: "linkedin", name: "پست مربع", w: 1200, h: 1200, ratio: "1:1" },
  {
    id: "li-banner",
    platform: "linkedin",
    name: "بنر پروفایل شخصی",
    w: 1584,
    h: 396,
    ratio: "4:1",
    note: "عکس پروفایل بخشی از پایین بنر رو می‌پوشونه و برش روی موبایل فرق داره؛ نوشته رو سمت راست و وسط بذار.",
  },
  { id: "li-company", platform: "linkedin", name: "کاور صفحهٔ شرکت", w: 1128, h: 191, ratio: "≈6:1" },
  { id: "li-profile", platform: "linkedin", name: "عکس پروفایل", w: 400, h: 400, ratio: "1:1", safe: { kind: "circle" } },

  { id: "x-post", platform: "x", name: "پست تصویری", w: 1600, h: 900, ratio: "16:9" },
  { id: "x-header", platform: "x", name: "هدر پروفایل", w: 1500, h: 500, ratio: "3:1", note: "عکس پروفایل گوشهٔ پایین هدر رو می‌پوشونه." },
  { id: "x-profile", platform: "x", name: "عکس پروفایل", w: 400, h: 400, ratio: "1:1", safe: { kind: "circle" } },

  {
    id: "yt-thumb",
    platform: "youtube",
    name: "تامبنیل ویدیو",
    w: 1280,
    h: 720,
    ratio: "16:9",
    note: "حداقل عرض ۶۴۰ پیکسل. زمان ویدیو گوشهٔ پایین سمت راست می‌افته؛ چیز مهمی اون‌جا نذار.",
  },
  {
    id: "yt-banner",
    platform: "youtube",
    name: "بنر کانال",
    w: 2560,
    h: 1440,
    ratio: "16:9",
    note: "روی موبایل و دسکتاپ فقط نوار وسط (۱۵۴۶ در ۴۲۳) همیشه دیده می‌شه؛ اسم و لوگو باید داخل همین کادر باشه.",
    safe: { kind: "rect", w: 1546, h: 423 },
  },
  { id: "yt-profile", platform: "youtube", name: "عکس پروفایل", w: 800, h: 800, ratio: "1:1", safe: { kind: "circle" } },

  {
    id: "tg-post",
    platform: "telegram",
    name: "عکس پست کانال",
    w: 1280,
    h: 1280,
    ratio: "1:1",
    note: "تلگرام عکس‌ها رو فشرده می‌کنه و ضلع بلند معمولاً حدود ۱۲۸۰ پیکسل می‌شه. برای کیفیت کامل، به‌صورت فایل بفرست.",
  },
  {
    id: "tg-sticker",
    platform: "telegram",
    name: "استیکر",
    w: 512,
    h: 512,
    ratio: "1:1",
    note: "یک ضلع دقیقاً ۵۱۲ پیکسل و ضلع دیگه حداکثر ۵۱۲. PNG یا WEBP با پس‌زمینهٔ شفاف.",
  },

  { id: "pin", platform: "pinterest", name: "پین استاندارد", w: 1000, h: 1500, ratio: "2:3", note: "نسبت پیشنهادی خود پینترست؛ پین‌های خیلی بلندتر بریده می‌شن." },

  {
    id: "ios-icon",
    platform: "app",
    name: "آیکون iOS (اپ‌استور)",
    w: 1024,
    h: 1024,
    ratio: "1:1",
    note: "مربع کامل، بدون شفافیت و بدون گوشهٔ گرد؛ سیستم خودش گوشه‌ها رو گرد می‌کنه.",
  },
  {
    id: "android-icon",
    platform: "app",
    name: "آیکون گوگل‌پلی",
    w: 512,
    h: 512,
    ratio: "1:1",
    note: "PNG سی‌ودو بیتی. گوگل‌پلی خودش ماسک گرد رو اعمال می‌کنه؛ گوشهٔ گرد و سایه اضافه نکن.",
  },
  { id: "play-feature", platform: "app", name: "تصویر شاخص گوگل‌پلی", w: 1024, h: 500, ratio: "≈2:1" },

  {
    id: "og",
    platform: "web",
    name: "تصویر Open Graph",
    w: 1200,
    h: 630,
    ratio: "1.91:1",
    note: "همون تصویری که موقع فرستادن لینک سایت در تلگرام، لینکدین و واتس‌اپ نمایش داده می‌شه.",
  },
  { id: "favicon", platform: "web", name: "فاوآیکن (favicon.ico)", w: 32, h: 32, ratio: "1:1", note: "در کنارش یک نسخهٔ SVG هم بذار تا روی همهٔ اندازه‌ها تیز باشه." },
  { id: "apple-touch", platform: "web", name: "Apple Touch Icon", w: 180, h: 180, ratio: "1:1", note: "آیکونی که آیفون موقع افزودن سایت به صفحهٔ اصلی نشون می‌ده." },
  { id: "pwa-192", platform: "web", name: "آیکون PWA (کوچک)", w: 192, h: 192, ratio: "1:1", note: "در فایل manifest؛ برای صفحهٔ اصلی اندروید." },
  { id: "pwa-512", platform: "web", name: "آیکون PWA (بزرگ)", w: 512, h: 512, ratio: "1:1", note: "در فایل manifest؛ برای صفحهٔ شروع برنامه." },

  { id: "a4", platform: "print", name: "A4 با ۳۰۰ DPI", w: 2480, h: 3508, ratio: "1:√2", note: "۲۱۰ در ۲۹۷ میلی‌متر. برای چاپ، حدود ۳ میلی‌متر بلید دور کار اضافه کن." },
  { id: "a5", platform: "print", name: "A5 با ۳۰۰ DPI", w: 1748, h: 2480, ratio: "1:√2", note: "۱۴۸ در ۲۱۰ میلی‌متر؛ اندازهٔ رایج بروشور و دفترچه." },
];
