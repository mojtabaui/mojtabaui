import type { ToolArtKey } from "@/components/tools/ToolArt";

/**
 * فهرست ابزارها و بخش‌های رایگان. هاب /tools و بخش ابزارهای صفحهٔ اصلی
 * هر دو از همین‌جا می‌خونن، پس ابزار جدید فقط این‌جا اضافه می‌شه.
 */
export type ToolEntry = {
  href: string;
  art: ToolArtKey;
  title: string;
  titleEn: string;
  body: string;
  bodyEn: string;
  /** برچسب کوچیک پایین کارت */
  tag: string;
  tagEn: string;
  /** روی صفحهٔ اصلی نشون داده بشه */
  featured?: boolean;
};

export const TOOLS: ToolEntry[] = [
  {
    href: "/components",
    art: "components",
    title: "دانشنامهٔ کامپوننت‌ها",
    titleEn: "UI components encyclopedia",
    body: "هر کامپوننت رابط کاربری با کاربرد، آناتومی، حالت‌ها، دسترس‌پذیری و نکته‌های راست‌به‌چپ؛ با الگوی Material و Fluent.",
    bodyEn: "Every UI component with its purpose, anatomy, states, accessibility and RTL notes, modelled on Material and Fluent.",
    tag: "۴۳ کامپوننت",
    tagEn: "43 components",
    featured: true,
  },
  {
    href: "/tools/brief-generator",
    art: "brief",
    title: "بریف‌ساز طراحی",
    titleEn: "Design brief generator",
    body: "بریف پروژهٔ تمرینی با مشتری، مخاطب، تحویلی‌ها و محدودیت‌های واقعی؛ برای ساختن نمونه‌کار وقتی هنوز مشتری نداری.",
    bodyEn: "Practice briefs with a client, audience, deliverables and real constraints, for building a portfolio before you have clients.",
    tag: "۹ حوزهٔ طراحی",
    tagEn: "9 design fields",
    featured: true,
  },
  {
    href: "/tools/color-wheel",
    art: "color",
    title: "چرخهٔ رنگ",
    titleEn: "Color wheel",
    body: "از یک رنگ پالت کامل بساز: هارمونی رنگ، طیف ده‌پله‌ای برای رابط کاربری، تست کنتراست و پالت‌های آماده بر اساس مود.",
    bodyEn: "Turn one color into a full palette: harmonies, a ten-step UI scale, contrast checks and mood palettes.",
    tag: "۱۶ پالت آماده",
    tagEn: "16 mood palettes",
    featured: true,
  },
  {
    href: "/tools/ux-laws",
    art: "ux-laws",
    title: "قوانین تجربه کاربری",
    titleEn: "Laws of UX",
    body: "قانون‌های روان‌شناسی که هر طراح باید بشناسه، به زبان ساده، با مثال از اپ‌های ایرانی و کارهایی که باید و نباید کرد.",
    bodyEn: "The psychology principles every designer should know, in plain Persian, with examples and do's and don'ts.",
    tag: "۲۱ قانون",
    tagEn: "21 laws",
    featured: true,
  },
  {
    href: "/tools/persian-fonts",
    art: "fonts-fa",
    title: "تست فونت فارسی",
    titleEn: "Persian font tester",
    body: "متن خودت رو با ۲۲ فونت رایگان فارسی ببین؛ در رابط کاربری، تیتر و متن. با راهنمای انتخاب فونت.",
    bodyEn: "Preview your own text in 22 free Persian fonts, in UI, headings and body copy.",
    tag: "۲۲ فونت",
    tagEn: "22 fonts",
    featured: true,
  },
  {
    href: "/tools/english-fonts",
    art: "fonts-en",
    title: "تست فونت انگلیسی",
    titleEn: "English font tester",
    body: "متن انگلیسی‌ات رو با ۲۵ فونت رایگان لاتین ببین؛ برای رابط کاربری، متن و تیتر، با پیشنهاد ترکیب با فونت فارسی.",
    bodyEn: "The best free Latin fonts for UI, text and display, with Persian pairing suggestions.",
    tag: "۲۵ فونت",
    tagEn: "25 fonts",
  },
  {
    href: "/tools/prompts",
    art: "prompts",
    title: "پرامپت برای طراح‌ها",
    titleEn: "Prompts for designers",
    body: "پرامپت‌های آماده برای تحقیق کاربر، متن رابط، نقد طرح، دیزاین سیستم، Claude Code و کیس‌استادی.",
    bodyEn: "Ready prompts for user research, UI copy, design critique, design systems, Claude Code and case studies.",
    tag: "۲۷ پرامپت",
    tagEn: "27 prompts",
    featured: true,
  },
  {
    href: "/tools/contrast-checker",
    art: "contrast",
    title: "تست کنتراست رنگ",
    titleEn: "Contrast checker",
    body: "نسبت کنتراست متن و پس‌زمینه بر اساس WCAG، با پیشنهاد نزدیک‌ترین رنگی که قبول می‌شه.",
    bodyEn: "WCAG contrast ratio for text and background, with the closest passing color suggested.",
    tag: "WCAG",
    tagEn: "WCAG",
  },
  {
    href: "/tools/type-scale",
    art: "type-scale",
    title: "مقیاس تایپوگرافی",
    titleEn: "Type scale",
    body: "اندازهٔ تیترها و متن‌ها رو با یک نسبت ثابت بساز و خروجی CSS بگیر؛ با ارتفاع خط مناسب فارسی.",
    bodyEn: "Build heading and text sizes from one ratio and export CSS, with line heights suited to Persian.",
    tag: "CSS آماده",
    tagEn: "CSS export",
  },
  {
    href: "/tools/persian-lorem",
    art: "lorem",
    title: "لورم ایپسوم فارسی",
    titleEn: "Persian lorem ipsum",
    body: "متن ساختگی فارسی برای پاراگراف، دکمه و منو، فرم و کارت محصول؛ طبیعی‌تر از «لورم ایپسوم» لاتین.",
    bodyEn: "Persian placeholder text for paragraphs, UI labels, forms and product cards.",
    tag: "متن ساختگی",
    tagEn: "Placeholder",
  },
  {
    href: "/tools/social-sizes",
    art: "social-sizes",
    title: "سایز شبکه‌های اجتماعی",
    titleEn: "Social media sizes",
    body: "ابعاد پست، استوری، کاور و آیکون برای اینستاگرام، لینکدین، یوتیوب، تلگرام و بقیه، یک‌جا.",
    bodyEn: "Post, story, cover and icon sizes for Instagram, LinkedIn, YouTube, Telegram and more.",
    tag: "۳۰ قالب",
    tagEn: "30 formats",
  },
  {
    href: "/tools/px-rem",
    art: "px-rem",
    title: "تبدیل px به rem",
    titleEn: "px to rem",
    body: "پیکسل رو به rem و em تبدیل کن، با جدول آماده و توضیح اینکه کی از rem استفاده کنیم.",
    bodyEn: "Convert pixels to rem and em, with a ready table and when to use rem.",
    tag: "مبدل",
    tagEn: "Converter",
  },
  {
    href: "/resources",
    art: "resources",
    title: "منابع طراحی",
    titleEn: "Design resources",
    body: "سایت‌های معتبر فونت فارسی و انگلیسی، پک آیکون، دیزاین سیستم، تصویرسازی، رفرنس و ابزار رنگ؛ با توضیح فارسی.",
    bodyEn: "Curated sites for fonts, icons, design systems, illustration, inspiration and color.",
    tag: "فهرست دست‌چین",
    tagEn: "Curated list",
    featured: true,
  },
];
