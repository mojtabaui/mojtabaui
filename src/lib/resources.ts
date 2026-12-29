/**
 * منابع طراحی: فهرست دست‌چین سایت‌ها برای طراح‌های فارسی‌زبان.
 * هر آدرس با curl چک شده (وضعیت و عنوان صفحه). سایت‌هایی که فونت تجاری رو بی‌مجوز پخش می‌کنن عمداً نیستن.
 */

export type Pricing = "free" | "freemium" | "paid";

export const PRICING_LABEL: Record<Pricing, string> = {
  free: "رایگان",
  freemium: "بخشی رایگان",
  paid: "پولی",
};

export type Resource = {
  name: string;
  url: string;
  pricing: Pricing;
  desc: string;
  /** لینک داخلی سایت خودمون */
  internal?: boolean;
};

export type ResourceCategory = {
  slug: string;
  title: string;
  /** عنوان صفحه برای سئو */
  seoTitle: string;
  short: string;
  intro: string;
  tips: string[];
  items: Resource[];
};

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  {
    slug: "persian-fonts",
    title: "سایت‌های فونت فارسی",
    seoTitle: "سایت‌های معتبر دانلود و خرید فونت فارسی",
    short: "جاهایی که فونت فارسی رو قانونی و با مجوز درست می‌گیری.",
    intro:
      "فونت فارسی رو از جایی بگیر که مجوزش روشنه. فونت تجاری‌ای که در سایت‌های دانلود رایگان پخش می‌شه، در پروژهٔ مشتری می‌تونه دردسر حقوقی درست کنه. این‌ها منابعی‌ان که یا فونت آزاد (OFL) دارن یا فونت رو با لایسنس می‌فروشن.",
    tips: [
      "برای رابط کاربری دنبال فونتی برو که وزن‌های زیاد و اعداد فارسی درست داره؛ وزیرمتن و استعداد شروع خوبی‌ان.",
      "مجوز OFL یعنی استفادهٔ تجاری آزاده، ولی فروختن خودِ فایل فونت نه.",
      "قبل از خرید، فونت رو با متن واقعی پروژه تست کن، نه با «لورم ایپسوم».",
    ],
    items: [
      { name: "تست فونت فارسی", url: "/tools/persian-fonts", pricing: "free", internal: true, desc: "متن خودت رو با ۲۲ فونت رایگان فارسی ببین و مقایسه کن؛ در رابط کاربری، تیتر و متن." },
      { name: "فونت‌ایران", url: "https://fontiran.com", pricing: "paid", desc: "فروشگاه فونت فارسی با لایسنس قانونی؛ خیلی از فونت‌های رایج اپ‌ها و برندهای ایرانی از این‌جا می‌آن." },
      { name: "خانه فونت فارسی", url: "https://www.fontstore.ir", pricing: "freemium", desc: "فونت‌های تجاری و یک بخش جدا برای فونت‌های آزاد و اوپن‌سورس فارسی." },
      { name: "صابر راستی‌کردار", url: "https://github.com/rastikerdar", pricing: "free", desc: "گیت‌هاب سازندهٔ وزیرمتن، ساحل، صمیم، شبنم و چند فونت آزاد دیگه؛ همه با مجوز OFL." },
      { name: "استعداد", url: "https://github.com/aminabedi68/Estedad", pricing: "free", desc: "فونت آزاد فارسی‌لاتین با وزن‌های زیاد و نسخهٔ متغیر؛ برای رابط کاربری و متن بلند." },
      { name: "Google Fonts فارسی", url: "https://fonts.google.com/?lang=fa_Arab", pricing: "free", desc: "فونت‌های گوگل که حروف فارسی دارن، مثل وزیرمتن، لاله‌زار و نوتو نسخ عربی." },
    ],
  },
  {
    slug: "english-fonts",
    title: "سایت‌های فونت انگلیسی",
    seoTitle: "بهترین سایت‌های فونت انگلیسی رایگان و پولی برای طراح‌ها",
    short: "فونت لاتین رایگان و حرفه‌ای، به‌اضافهٔ جاهایی برای ایده گرفتن از ترکیب فونت.",
    intro:
      "برای فونت لاتین منبع رایگانِ خوب کم نیست. مهم اینه که بدونی هر سایت چی داره: کتابخونهٔ بزرگ و امن، فونت‌های تجربی و آزاد، یا فونت تجاری با کیفیت بالا.",
    tips: [
      "برای محصول و رابط کاربری از Google Fonts یا Fontshare شروع کن؛ مجوز ساده و استفادهٔ تجاری آزاد دارن.",
      "فونت‌های تجربی (Velvetyne و Collletttivo) برای پوستر و هویت بصری عالی‌ان، نه برای متن بلند.",
      "Typewolf و Fonts In Use رو برای دیدن ترکیب فونت در کار واقعی ببین.",
    ],
    items: [
      { name: "تست فونت انگلیسی", url: "/tools/english-fonts", pricing: "free", internal: true, desc: "متن انگلیسی خودت رو با ۲۵ فونت رایگان ببین و مقایسه کن؛ هر فونت لینک دانلود و یک جفت فارسی داره." },
      { name: "بهترین فونت‌های انگلیسی رایگان", url: "/articles/best-english-fonts", pricing: "free", internal: true, desc: "راهنمای ما: کدوم فونت برای سایت، تیتر، لوگو، متن بلند و کد خوبه." },
      { name: "Google Fonts", url: "https://fonts.google.com", pricing: "free", desc: "بزرگ‌ترین کتابخونهٔ فونت آزاد؛ همه با مجوز آزاد و قابل استفادهٔ تجاری." },
      { name: "Fontshare", url: "https://www.fontshare.com", pricing: "free", desc: "فونت‌های باکیفیت از Indian Type Foundry، رایگان برای استفادهٔ شخصی و تجاری." },
      { name: "Font Squirrel", url: "https://www.fontsquirrel.com", pricing: "free", desc: "فونت‌هایی که برای استفادهٔ تجاری آزادن، به‌اضافهٔ ابزار ساخت وب‌فونت." },
      { name: "The League of Moveable Type", url: "https://www.theleagueofmoveabletype.com", pricing: "free", desc: "مجموعهٔ کوچک ولی معروفِ فونت‌های اوپن‌سورس، مثل League Spartan." },
      { name: "uncut.wtf", url: "https://uncut.wtf", pricing: "free", desc: "فهرست دست‌چین فونت‌های رایگان معاصر؛ برای وقتی دنبال چیزی غیر از فونت‌های تکراری هستی." },
      { name: "Velvetyne", url: "https://velvetyne.fr", pricing: "free", desc: "تایپ‌فاوندری فرانسوی با فونت‌های آزاد و تجربی؛ مناسب پوستر و هویت بصری." },
      { name: "Collletttivo", url: "https://www.collletttivo.it", pricing: "free", desc: "جمع طراح‌های ایتالیایی که فونت‌های اوپن‌سورس و خاص منتشر می‌کنن." },
      { name: "Pangram Pangram", url: "https://pangrampangram.com", pricing: "freemium", desc: "فونت‌های تجاری محبوب؛ برای تست رایگان، برای پروژهٔ واقعی لایسنس لازم دارن." },
      { name: "Adobe Fonts", url: "https://fonts.adobe.com", pricing: "paid", desc: "هزاران فونت تجاری که همراه اشتراک Creative Cloud در دسترسن." },
      { name: "Typewolf", url: "https://www.typewolf.com", pricing: "free", desc: "فونت‌های پرطرفدار سایت‌ها، پیشنهاد ترکیب فونت و جایگزین رایگان برای فونت‌های پولی." },
      { name: "Fonts In Use", url: "https://fontsinuse.com", pricing: "free", desc: "آرشیو کارهای واقعی که نشون می‌ده هر فونت کجا و چطور استفاده شده." },
    ],
  },
  {
    slug: "icons",
    title: "پک آیکون",
    seoTitle: "بهترین پک‌های آیکون رایگان برای طراحی رابط کاربری",
    short: "آیکون‌ست‌های یکدست و آماده برای فیگما و کد.",
    intro:
      "آیکون خوب یکدسته: ضخامت خط، گوشه‌ها و اندازه‌ها همه یکی‌ان. در یک محصول از یک پک آیکون استفاده کن و اگه چیزی کم داشت، آیکون جدید رو با همون قواعد بکش. همهٔ پک‌های این‌جا پلاگین فیگما یا فایل SVG دارن.",
    tips: [
      "برای محصول، پکی رو انتخاب کن که هم در فیگما هست هم پکیج کد داره (مثل Lucide یا Phosphor) تا طراحی و پیاده‌سازی یکی بمونه.",
      "آیکون‌های خطی و توپر رو در یک صفحه قاطی نکن، مگر برای حالت انتخاب‌شده.",
      "در رابط راست‌به‌چپ، آیکون‌های جهت‌دار مثل فلش و «بعدی» باید برعکس بشن.",
    ],
    items: [
      { name: "Lucide", url: "https://lucide.dev", pricing: "free", desc: "آیکون‌های خطی تمیز و یکدست؛ از محبوب‌ترین پک‌ها در کد و فیگما." },
      { name: "Phosphor", url: "https://phosphoricons.com", pricing: "free", desc: "شش وزن مختلف برای هر آیکون، از خیلی نازک تا توپر و دوتُنه." },
      { name: "Tabler Icons", url: "https://tabler.io/icons", pricing: "free", desc: "هزاران آیکون خطی و توپر با مجوز MIT؛ برای داشبورد و پنل‌های مدیریت عالیه." },
      { name: "Heroicons", url: "https://heroicons.com", pricing: "free", desc: "پک کوچک و دقیق سازنده‌های Tailwind CSS، در حالت خطی، توپر و کوچک." },
      { name: "Iconoir", url: "https://iconoir.com", pricing: "free", desc: "آیکون‌های خطی اوپن‌سورس با ظاهری نرم و ساده." },
      { name: "Remix Icon", url: "https://remixicon.com", pricing: "free", desc: "آیکون‌های خطی و توپر جفت‌جفت، با دسته‌بندی کامل." },
      { name: "Material Symbols", url: "https://fonts.google.com/icons", pricing: "free", desc: "آیکون‌های گوگل به‌شکل فونت متغیر؛ ضخامت، پُری و اندازه قابل تنظیمه." },
      { name: "Iconsax", url: "https://iconsax.io", pricing: "free", desc: "آیکون‌ست محبوب با چند سبک برای هر آیکون: خطی، توپر، دوتُنه و بیشتر." },
      { name: "Hugeicons", url: "https://hugeicons.com", pricing: "freemium", desc: "مجموعهٔ خیلی بزرگ؛ بخش رایگانش برای اغلب پروژه‌ها کافیه." },
      { name: "Streamline", url: "https://www.streamlinehq.com", pricing: "freemium", desc: "ده‌ها سبک آیکون و تصویرسازی؛ بخشی رایگان و بقیه با اشتراک." },
      { name: "Font Awesome", url: "https://fontawesome.com", pricing: "freemium", desc: "قدیمی‌ترین پک آیکون وب؛ لوگوی برندها و شبکه‌های اجتماعی رو هم داره." },
      { name: "Iconify", url: "https://iconify.design", pricing: "free", desc: "موتور جست‌وجو بین ده‌ها پک آیکون آزاد، با پلاگین فیگما." },
      { name: "SVG Repo", url: "https://www.svgrepo.com", pricing: "free", desc: "آرشیو بزرگ SVG و آیکون آزاد؛ مجوز هر فایل جدا نوشته شده." },
    ],
  },
  {
    slug: "design-systems",
    title: "دیزاین سیستم‌ها",
    seoTitle: "معروف‌ترین دیزاین سیستم‌های دنیا برای یادگیری و الگو گرفتن",
    short: "دیزاین سیستم‌های عمومی شرکت‌های بزرگ؛ بهترین کلاس درس رایگان.",
    intro:
      "مستندات دیزاین سیستم شرکت‌های بزرگ بهترین منبع رایگان برای یادگرفتن طراحی کامپوننته: هر کامپوننت کی استفاده بشه، کی نه، چه حالت‌هایی داره و چطور دسترس‌پذیر باشه. لازم نیست کپی‌شون کنی؛ ببین چرا این تصمیم‌ها رو گرفتن.",
    tips: [
      "برای هر کامپوننتی که می‌سازی، صفحه‌اش رو در دو سه دیزاین سیستم مقایسه کن.",
      "بخش‌های «Do / Don't» و دسترس‌پذیری رو بخون؛ ارزشمندترین قسمت مستندات همین‌جاست.",
      "component.gallery یک کامپوننت رو در ده‌ها دیزاین سیستم کنار هم نشون می‌ده.",
    ],
    items: [
      { name: "دانشنامهٔ کامپوننت‌ها", url: "/components", pricing: "free", internal: true, desc: "مرجع فارسی خودمون: هر کامپوننت با کاربرد، آناتومی، حالت‌ها و نکته‌های راست‌به‌چپ، در کنار Material و Fluent." },
      { name: "Material Design 3", url: "https://m3.material.io", pricing: "free", desc: "دیزاین سیستم گوگل؛ کامل‌ترین مستندات برای اندروید و وب، با سیستم رنگ پویا." },
      { name: "Apple HIG", url: "https://developer.apple.com/design/human-interface-guidelines", pricing: "free", desc: "راهنمای طراحی اپل برای iOS، macOS و بقیهٔ پلتفرم‌ها؛ واجبِ طراح‌های موبایل." },
      { name: "Fluent 2", url: "https://fluent2.microsoft.design", pricing: "free", desc: "دیزاین سیستم مایکروسافت برای ویندوز، وب و اپ‌های آفیس." },
      { name: "Carbon", url: "https://carbondesignsystem.com", pricing: "free", desc: "دیزاین سیستم IBM؛ الگوی عالی برای محصولات سازمانی و داده‌محور." },
      { name: "Atlassian Design", url: "https://atlassian.design", pricing: "free", desc: "دیزاین سیستم Jira و Confluence؛ مستندات قوی دربارهٔ لحن متن و توکن‌ها." },
      { name: "Polaris", url: "https://shopify.dev/docs/api/polaris", pricing: "free", desc: "دیزاین سیستم شاپیفای برای پنل فروشنده‌ها و اپ‌های فروشگاهی." },
      { name: "Primer", url: "https://primer.style", pricing: "free", desc: "دیزاین سیستم گیت‌هاب؛ محصولی پرجزئیات با تمرکز روی متن و داده." },
      { name: "Spectrum", url: "https://spectrum.adobe.com", pricing: "free", desc: "دیزاین سیستم Adobe برای ابزارهای خلاقانه و حرفه‌ای." },
      { name: "Lightning", url: "https://www.lightningdesignsystem.com", pricing: "free", desc: "دیزاین سیستم Salesforce؛ از اولین دیزاین سیستم‌های عمومی بزرگ." },
      { name: "Ant Design", url: "https://ant.design", pricing: "free", desc: "دیزاین سیستم و کتابخونهٔ React که در پنل‌های مدیریت و محصولات سازمانی خیلی استفاده می‌شه." },
      { name: "GOV.UK Design System", url: "https://design-system.service.gov.uk", pricing: "free", desc: "دیزاین سیستم دولت بریتانیا؛ الگوی سادگی و دسترس‌پذیری در فرم‌ها." },
      { name: "shadcn/ui", url: "https://ui.shadcn.com", pricing: "free", desc: "کامپوننت‌های آماده برای React که کدشون مستقیم وارد پروژه می‌شه؛ پایهٔ خیلی از محصولات جدید." },
      { name: "Radix UI", url: "https://www.radix-ui.com", pricing: "free", desc: "کامپوننت‌های بی‌ظاهر و دسترس‌پذیر، به‌اضافهٔ سیستم رنگ دوازده‌پله‌ای." },
      { name: "The Component Gallery", url: "https://component.gallery", pricing: "free", desc: "هر کامپوننت رو در ده‌ها دیزاین سیستم کنار هم ببین و مقایسه کن." },
    ],
  },
  {
    slug: "ai-tools",
    title: "ابزارهای هوش مصنوعی",
    seoTitle: "بهترین ابزارهای هوش مصنوعی برای طراح‌ها",
    short: "هوش مصنوعی برای ایده، تصویر، رابط کاربری و ساختن محصول.",
    intro:
      "هوش مصنوعی جای فکر طراح رو نمی‌گیره، ولی کارهای تکراری و قدم‌های اول رو خیلی سریع‌تر می‌کنه. این ابزارها رو بر اساس کاری که برای طراح انجام می‌دن دسته‌بندی کردیم: فکر کردن و نوشتن، ساختن تصویر، و رسیدن از ایده به رابط و محصول.",
    tips: [
      "خروجی هوش مصنوعی پیش‌نویسه، نه طرح نهایی. همیشه با اصول طراحی و نیاز کاربر بسنجش.",
      "برای ساختن رابط، اول با یک مدل زبانی بریف و فلو رو روشن کن، بعد سراغ ابزارهای ساخت رابط برو.",
      "بعضی از این سرویس‌ها از ایران محدودیت دسترسی یا پرداخت دارن؛ قبل از اینکه کارت رو بهشون گره بزنی امتحانشون کن.",
    ],
    items: [
      { name: "پرامپت برای طراح‌ها", url: "/tools/prompts", pricing: "free", internal: true, desc: "پرامپت‌های آماده برای تحقیق کاربر، متن رابط، نقد طرح و کیس‌استادی." },
      { name: "Claude", url: "https://claude.ai", pricing: "freemium", desc: "دستیار هوش مصنوعی Anthropic؛ برای نوشتن، تحلیل تحقیق کاربر، نقد طرح و با Claude Code برای ساختن محصول." },
      { name: "ChatGPT", url: "https://chatgpt.com", pricing: "freemium", desc: "دستیار OpenAI؛ برای ایده‌پردازی، متن رابط کاربری و ساختن تصویر." },
      { name: "Gemini", url: "https://gemini.google.com", pricing: "freemium", desc: "دستیار گوگل؛ برای تحقیق، خلاصه کردن و کار با تصویر." },
      { name: "Figma AI", url: "https://www.figma.com/ai", pricing: "freemium", desc: "قابلیت‌های هوش مصنوعی داخل فیگما، برای ساختن، بازنویسی و مرتب کردن طرح." },
      { name: "Stitch", url: "https://stitch.google.com", pricing: "free", desc: "ابزار آزمایشی گوگل که از متن یا تصویر، رابط کاربری و کد می‌سازه." },
      { name: "v0", url: "https://v0.app", pricing: "freemium", desc: "ابزار Vercel برای ساختن رابط و اپ وب با React از روی توضیح متنی." },
      { name: "Lovable", url: "https://lovable.dev", pricing: "freemium", desc: "از توضیح متنی، اپ وب کامل و قابل انتشار می‌سازه؛ برای پروتوتایپ‌های واقعی." },
      { name: "Framer", url: "https://www.framer.com", pricing: "freemium", desc: "سایت‌ساز طراح‌محور با قابلیت ساختن صفحه با هوش مصنوعی و انتشار مستقیم." },
      { name: "Relume", url: "https://www.relume.ai", pricing: "freemium", desc: "از توضیح کسب‌وکار، نقشهٔ سایت و وایرفریم می‌سازه و به فیگما می‌فرسته." },
      { name: "Midjourney", url: "https://www.midjourney.com", pricing: "paid", desc: "از معروف‌ترین ابزارهای ساختن تصویر؛ برای مودبورد، تصویرسازی و کانسپت." },
      { name: "Krea", url: "https://www.krea.ai", pricing: "freemium", desc: "استودیوی تصویر و ویدیو با هوش مصنوعی، با چند مدل مختلف در یک جا." },
      { name: "Runway", url: "https://runway.com", pricing: "freemium", desc: "ساختن و ویرایش ویدیو با هوش مصنوعی؛ برای موشن و محتوای شبکه‌های اجتماعی." },
    ],
  },
  {
    slug: "mockups",
    title: "موکاپ و یوآی کیت",
    seoTitle: "سایت‌های موکاپ رایگان و یوآی کیت برای ارائهٔ نمونه‌کار",
    short: "قاب گوشی و لپ‌تاپ برای ارائه، و کیت‌های آماده برای شروع سریع.",
    intro:
      "ارائه نصف کاره: طرح خوب در یک موکاپ تمیز خیلی بهتر دیده می‌شه. یوآی کیت هم برای یادگرفتن ساختار کامپوننت‌ها و شروع سریع پروژه به کار می‌آد، به شرطی که چشم‌بسته کپی‌اش نکنی.",
    tips: [
      "در نمونه‌کار، موکاپ رو ساده نگه دار؛ پس‌زمینهٔ شلوغ حواس رو از خودِ طرح پرت می‌کنه.",
      "یوآی کیت رو برای فهمیدن ساختار و نام‌گذاری کامپوننت‌ها باز کن، نه برای تحویل دادنش به‌عنوان کار خودت.",
    ],
    items: [
      { name: "Shots", url: "https://shots.so", pricing: "freemium", desc: "موکاپ سریع و زیبا در مرورگر؛ اسکرین‌شات رو بنداز و با قاب و پس‌زمینه تحویل بگیر." },
      { name: "Previewed", url: "https://previewed.app", pricing: "freemium", desc: "موکاپ ساز آنلاین برای اپ موبایل، با صحنه‌های آماده و انیمیشن." },
      { name: "Rotato", url: "https://rotato.app", pricing: "paid", desc: "موکاپ و انیمیشن سه‌بعدی دستگاه‌ها برای ویدیوی معرفی محصول." },
      { name: "ls.graphics", url: "https://www.ls.graphics", pricing: "freemium", desc: "موکاپ‌های باکیفیت برای طراح‌های گرافیک و رابط کاربری، بخشی رایگان." },
      { name: "Mockup World", url: "https://www.mockupworld.co", pricing: "free", desc: "آرشیو بزرگ موکاپ رایگان فتوشاپ و آنلاین، از بسته‌بندی تا لوگو." },
      { name: "Untitled UI", url: "https://www.untitledui.com", pricing: "freemium", desc: "از کامل‌ترین یوآی کیت‌های فیگما؛ نسخهٔ رایگانش برای یادگیری ساختار کامپوننت عالیه." },
      { name: "یوآی کیت‌های Figma Community", url: "https://www.figma.com/community/ui-kits", pricing: "free", desc: "هزاران یوآی کیت رایگان، از جمله کیت رسمی دیزاین سیستم‌های معروف." },
    ],
  },
  {
    slug: "illustrations",
    title: "تصویرسازی و عکس",
    seoTitle: "سایت‌های تصویرسازی و عکس رایگان برای طراحی سایت و اپ",
    short: "تصویرسازی آماده، آیکون سه‌بعدی و عکس رایگان برای پروژه.",
    intro:
      "برای صفحه‌های خالی، آنبوردینگ و لندینگ، تصویرسازی آماده وقت زیادی صرفه‌جویی می‌کنه. فقط حواست باشه یک سبک رو در کل محصول نگه داری و رنگ‌ها رو با برند هماهنگ کنی.",
    tips: [
      "تصویرسازی‌هایی رو انتخاب کن که رنگشون قابل تغییره (مثل unDraw) تا با رنگ برند یکی بشن.",
      "در یک محصول سبک تصویرسازی رو عوض نکن؛ کاربر تفاوت رو حس می‌کنه، حتی اگه نتونه بگه چرا.",
      "عکس استوک رو با دقت انتخاب کن؛ عکس‌های خیلی تکراری اعتماد رو کم می‌کنن.",
    ],
    items: [
      { name: "unDraw", url: "https://undraw.co", pricing: "free", desc: "تصویرسازی‌های تخت که رنگشون رو قبل از دانلود عوض می‌کنی." },
      { name: "Open Peeps", url: "https://www.openpeeps.com", pricing: "free", desc: "کتابخونهٔ آدمک‌های دست‌کشیده که از اجزای جدا ترکیب می‌شن." },
      { name: "Humaaans", url: "https://www.humaaans.com", pricing: "free", desc: "آدمک‌های قابل ترکیب با لباس، مو و حالت‌های مختلف." },
      { name: "Blush", url: "https://blush.design", pricing: "freemium", desc: "مجموعه‌ای از سبک‌های تصویرسازی از هنرمندهای مختلف، قابل شخصی‌سازی در فیگما." },
      { name: "DrawKit", url: "https://www.drawkit.com", pricing: "freemium", desc: "تصویرسازی و آیکون دوبعدی و سه‌بعدی؛ بخشی رایگان." },
      { name: "3dicons", url: "https://3dicons.co", pricing: "free", desc: "آیکون‌های سه‌بعدی اوپن‌سورس در چند زاویه و رنگ." },
      { name: "Unsplash", url: "https://unsplash.com", pricing: "free", desc: "عکس‌های باکیفیت رایگان با مجوز استفادهٔ تجاری." },
      { name: "Pexels", url: "https://www.pexels.com", pricing: "free", desc: "عکس و ویدیوی رایگان؛ برای ویدیوهای پس‌زمینه هم منبع خوبیه." },
    ],
  },
  {
    slug: "inspiration",
    title: "الهام و رفرنس",
    seoTitle: "بهترین سایت‌های رفرنس و الهام برای طراحی رابط کاربری",
    short: "اسکرین‌شات اپ‌های واقعی، سایت‌های برنده و کار طراح‌های دیگه.",
    intro:
      "رفرنس خوب یعنی دیدن راه‌حل‌هایی که در محصول واقعی کار کردن، نه فقط تصویرهای قشنگ. برای فلو و الگوی رابط از آرشیو اپ‌های واقعی استفاده کن و برای حس و سبک بصری از گالری‌ها.",
    tips: [
      "برای حل یک مسئلهٔ مشخص (مثلاً صفحهٔ پرداخت) در Mobbin یا Refero دنبال همون صفحه در ده اپ مختلف بگرد.",
      "کارهای Dribbble خیلی وقت‌ها مفهومی‌ان؛ برای الگوی رابط، اپ‌های واقعی قابل‌اعتمادترن.",
      "رفرنس‌ها رو در یک فایل فیگما جمع کن و کنار هر کدوم بنویس چرا انتخابش کردی.",
    ],
    items: [
      { name: "Mobbin", url: "https://mobbin.com", pricing: "freemium", desc: "آرشیو بزرگ اسکرین‌شات و فلوی اپ‌های واقعی موبایل و وب." },
      { name: "Refero", url: "https://refero.design", pricing: "freemium", desc: "رفرنس رابط کاربری از محصولات واقعی، با جست‌وجو بر اساس صفحه و الگو." },
      { name: "Page Flows", url: "https://pageflows.com", pricing: "paid", desc: "ویدیو و اسکرین‌شات فلوهای کامل، مثل ثبت‌نام و آنبوردینگ." },
      { name: "Land-book", url: "https://land-book.com", pricing: "free", desc: "گالری لندینگ‌پیج‌ها و سایت‌ها، دسته‌بندی‌شده بر اساس نوع و سبک." },
      { name: "Awwwards", url: "https://www.awwwards.com", pricing: "free", desc: "سایت‌های برندهٔ جایزه؛ برای دیدن مرز طراحی وب و انیمیشن." },
      { name: "Dribbble", url: "https://dribbble.com", pricing: "free", desc: "شات‌های طراح‌ها از سراسر دنیا؛ برای سبک بصری و ایدهٔ اولیه." },
      { name: "Behance", url: "https://www.behance.net", pricing: "free", desc: "کیس‌استادی و پروژه‌های کامل؛ برای دیدن نحوهٔ ارائهٔ نمونه‌کار." },
      { name: "Collect UI", url: "https://collectui.com", pricing: "free", desc: "رفرنس روزانه برای کامپوننت‌ها و صفحه‌های مشخص." },
      { name: "Figma Community", url: "https://www.figma.com/community", pricing: "free", desc: "فایل، کیت رابط کاربری و پلاگین رایگان که مستقیم در فیگما باز می‌شه." },
    ],
  },
  {
    slug: "color",
    title: "ابزارهای رنگ",
    seoTitle: "بهترین ابزارهای ساخت پالت رنگ و تست کنتراست",
    short: "ساخت پالت، تست کنتراست و دیدن رنگ‌ها روی رابط واقعی.",
    intro:
      "پالت رنگ خوب فقط چند رنگ قشنگ کنار هم نیست؛ باید روی رابط کاربری واقعی کار کنه و متن روش خوانا باشه. این ابزارها برای پیدا کردن ایده، ساختن طیف رنگ و چک کردن کنتراست‌ان.",
    tips: [
      "پالت رو همیشه روی یک رابط واقعی امتحان کن؛ Realtime Colors برای همین ساخته شده.",
      "کنتراست متن معمولی باید حداقل ۴٫۵ به ۱ باشه (معیار WCAG AA).",
      "برای محصول، از هر رنگ اصلی یک طیف ده‌پله‌ای بساز؛ یک رنگ تنها کافی نیست.",
    ],
    items: [
      { name: "چرخهٔ رنگ", url: "/tools/color-wheel", pricing: "free", internal: true, desc: "ابزار خودمون: هارمونی رنگ، طیف ده‌پله‌ای، تست کنتراست و پالت‌های آماده بر اساس مود." },
      { name: "Coolors", url: "https://coolors.co", pricing: "freemium", desc: "ساخت سریع پالت با فشار دادن یک کلید؛ کلی پالت آماده هم داره." },
      { name: "Adobe Color", url: "https://color.adobe.com", pricing: "free", desc: "چرخهٔ رنگ و قواعد هارمونی، به‌اضافهٔ استخراج پالت از عکس." },
      { name: "Realtime Colors", url: "https://www.realtimecolors.com", pricing: "free", desc: "پالتت رو همون لحظه روی یک سایت نمونه ببین و خروجی CSS بگیر." },
      { name: "Huemint", url: "https://huemint.com", pricing: "free", desc: "ساخت پالت با یادگیری ماشین، با پیش‌نمایش روی برند و سایت." },
      { name: "uicolors.app", url: "https://uicolors.app/generate", pricing: "freemium", desc: "از یک رنگ، طیف کامل ۵۰ تا ۹۵۰ به سبک Tailwind بساز." },
      { name: "Happy Hues", url: "https://www.happyhues.co", pricing: "free", desc: "پالت‌های آماده که روی خودِ سایت اعمال می‌شن تا نقش هر رنگ رو ببینی." },
      { name: "WebAIM Contrast Checker", url: "https://webaim.org/resources/contrastchecker", pricing: "free", desc: "تست سریع نسبت کنتراست متن و پس‌زمینه بر اساس WCAG." },
    ],
  },
  {
    slug: "blogs-podcasts",
    title: "وبلاگ، خبرنامه و پادکست",
    seoTitle: "بهترین وبلاگ‌ها، خبرنامه‌ها و پادکست‌های طراحی",
    short: "برای اینکه هر هفته چیز تازه یاد بگیری و از دنیای طراحی عقب نمونی.",
    intro:
      "طراحی سریع عوض می‌شه و بهترین راه به‌روز موندن، دنبال کردن چند منبع خوب و ثابته. این‌ها منابع انگلیسی‌ان؛ اگه زبانت قوی نیست، از ترجمهٔ مرورگر یا یک دستیار هوش مصنوعی برای خلاصه کردنشون کمک بگیر.",
    tips: [
      "به جای دنبال کردن ده منبع، دو سه تا رو انتخاب کن و هر هفته واقعاً بخونشون.",
      "از هر مقالهٔ خوب یک نکته رو همون هفته در یک طرح واقعی امتحان کن.",
    ],
    items: [
      { name: "مقاله‌های ملینا", url: "/articles", pricing: "free", internal: true, desc: "مقاله‌های فارسی خودمون دربارهٔ رابط و تجربه کاربری، هوش مصنوعی و بازار کار." },
      { name: "Smashing Magazine", url: "https://www.smashingmagazine.com", pricing: "free", desc: "مقاله‌های عمیق و قدیمی‌ترین مجلهٔ طراحی و توسعهٔ وب." },
      { name: "UX Collective", url: "https://uxdesign.cc", pricing: "free", desc: "بزرگ‌ترین مجموعهٔ مقاله‌های تجربه کاربری از طراح‌های سراسر دنیا." },
      { name: "Growth.Design", url: "https://growth.design/case-studies", pricing: "free", desc: "کیس‌استادی‌های کمیک‌مانند که روان‌شناسی پشت محصولات معروف رو باز می‌کنه." },
      { name: "Figma Resource Library", url: "https://www.figma.com/resource-library", pricing: "free", desc: "مقاله‌های آموزشی فیگما دربارهٔ فرایند طراحی، دیزاین سیستم و همکاری." },
      { name: "Figma در یوتیوب", url: "https://www.youtube.com/@Figma", pricing: "free", desc: "آموزش‌ها و سخنرانی‌های رسمی فیگما، از جمله کنفرانس Config." },
      { name: "Dive Club", url: "https://www.dive.club", pricing: "free", desc: "گفت‌وگو با طراح‌های محصول شرکت‌های معروف دربارهٔ فرایند و ابزارهاشون." },
      { name: "Design Better", url: "https://designbetter.com", pricing: "free", desc: "پادکست و خبرنامه دربارهٔ طراحی محصول، رهبری و خلاقیت." },
      { name: "Sidebar", url: "https://sidebar.io", pricing: "free", desc: "هر روز پنج لینک منتخب طراحی؛ خبرنامه‌ای که وقتت رو نمی‌گیره." },
      { name: "Checklist Design", url: "https://www.checklist.design", pricing: "free", desc: "چک‌لیست بهترین روش‌ها برای صفحه‌ها و کامپوننت‌های رایج." },
      { name: "The A11Y Project", url: "https://www.a11yproject.com", pricing: "free", desc: "منبع جامعه‌محور دسترس‌پذیری، با چک‌لیست و راهنمای عملی." },
    ],
  },
  {
    slug: "ux-learning",
    title: "یادگیری UX",
    seoTitle: "منابع معتبر یادگیری تجربه کاربری",
    short: "اصول، مقاله‌ها و پژوهش‌های معتبر تجربه کاربری.",
    intro:
      "برای اینکه تصمیم طراحی‌ات رو با دلیل دفاع کنی، باید اصول پایه رو بشناسی. این منابع سال‌هاست مرجع طراح‌های تجربه کاربری‌ان.",
    tips: [
      "وقتی سر یک تصمیم طراحی بحث داری، یک مقالهٔ معتبر از NN/g بیشتر از سلیقه قانع‌کننده‌ست.",
      "قانون‌های UX رو حفظ نکن؛ برای هر کدوم یک مثال از اپ‌هایی که هر روز استفاده می‌کنی پیدا کن.",
    ],
    items: [
      { name: "چک‌لیست طراحی", url: "/checklist", pricing: "free", internal: true, desc: "چک‌لیست خودمون برای مرور طرح قبل از تحویل." },
      { name: "Laws of UX", url: "https://lawsofux.com", pricing: "free", desc: "قانون‌های روان‌شناسی که در طراحی رابط به کار می‌آن، هر کدوم با توضیح کوتاه." },
      { name: "Nielsen Norman Group", url: "https://www.nngroup.com", pricing: "freemium", desc: "معتبرترین مرجع پژوهش UX؛ مقاله‌ها رایگان، دوره‌ها پولی." },
    ],
  },
];

export const resourceCategory = (slug: string) => RESOURCE_CATEGORIES.find((c) => c.slug === slug);

export const RESOURCE_COUNT = RESOURCE_CATEGORIES.reduce((n, c) => n + c.items.length, 0);

/** دامنهٔ خوانا برای نمایش زیر اسم */
export function hostOf(url: string) {
  if (url.startsWith("/")) return "mojtabaui.ir" + url;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
