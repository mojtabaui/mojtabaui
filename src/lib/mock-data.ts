/** برچسب سطح دوره. نسخهٔ انگلیسی از i18n/content/courses روی داده سوار می‌شه. */
export type Level =
  | "مقدماتی"
  | "متوسط"
  | "پیشرفته"
  | "Beginner"
  | "Intermediate"
  | "Advanced";
export type CourseType = "infinity" | "offline" | "workshop";

export interface CourseTestimonial {
  name: string;
  avatar: string;
  text: string;
  outcome?: string;
}

export interface CourseTopic {
  title: string;
  description: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Course {
  id: string;
  slug: string;
  type: CourseType;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  price: number;
  originalPrice?: number;
  thumbnail: string;
  videoHours: number;
  mentoringHours: number;
  supportMonths: number;
  projects: number;
  // ── فیلدهای دورهٔ زمان‌دار (تاریخ شروع، طول، قالب) ──
  durationHours?: number;
  sessionDate?: string;
  capacity?: number;
  format?: string;
  level: Level;
  students: number;
  tags: string[];
  topics: CourseTopic[];
  features: string[];
  faqs: FAQ[];
  learningOutcomes: string[];
  targetAudience: string[];
  afterCompletion: string[];
  instructor: string;
  isNew?: boolean;
  isBestseller?: boolean;
  comingSoon?: boolean;
  externalUrl?: string;
  spotplayerId?: string;
  /** موقتاً از کل سایت مخفی می‌شه: صفحه‌ی اصلی، لیست دوره‌ها و صفحه‌ی خودش (۴۰۴) */
  hidden?: boolean;
  testimonials: CourseTestimonial[];
}

const uiTopics: CourseTopic[] = [
  { title: "Chapter 1: Introduction to UX Design", description: "چرا یه طراح UI باید UX رو بشناسه؟ تفاوت و رابطه‌ی این دو در پروژه‌های واقعی." },
  { title: "Chapter 2: A Brief History of Web Development", description: "از HTML اولیه تا مدرن‌ترین رویکردهای طراحی — چرا این تاریخ به کارت میاد." },
  { title: "Chapter 3: Figma Basics", description: "محیط فیگما، Auto Layout، فریم‌ها و ابزارهایی که از روز اول ازشون استفاده می‌کنی." },
  { title: "Chapter 4: Visual Design Trends", description: "ترندهای UI روز دنیا و اینکه چطور از ترند استفاده کنی بدون اینکه طراحیت قدیمی بشه." },
  { title: "Chapter 5: Visual Design Principles", description: "اصول اثبات‌شده‌ی بصری: تضاد، تکرار، تراز و مجاورت — پایه‌ی هر طراحی خوب." },
  { title: "Chapter 6: UI Fundamentals — Layout", description: "گریدها، ستون‌ها، بریک‌پوینت‌ها و اینکه چطور ساختار بصری یه صفحه رو بسازی." },
  { title: "Chapter 7: UI Fundamentals — Spacing", description: "سیستم فاصله‌گذاری ۸px و اینکه چطور نظم بصری ایجاد کنی بدون تلاش زیاد." },
  { title: "Chapter 8: UI Fundamentals — Color Theory", description: "مدل‌های رنگی، پالت semantic، کنتراست و دسترس‌پذیری در طراحی رابط." },
  { title: "Chapter 9: UI Fundamentals — Typography", description: "انتخاب فونت، سلسله‌مراتب متن، فاصله‌گذاری خط و چطور خوانایی رو بالا ببری." },
  { title: "Chapter 10: UI Fundamentals — Images", description: "استفاده صحیح از عکس در UI، نسبت تصویر و اصول ترکیب‌بندی بصری." },
  { title: "Chapter 11: UI Fundamentals — Elevation", description: "سایه، عمق بصری و کاربرد درست elevation در کارت، مدال و نوار ناوبری." },
  { title: "Chapter 12: UI Fundamentals — Iconography", description: "انتخاب آیکون مناسب، اندازه‌بندی، یکپارچگی استایل و چطور کیت آیکون بسازی." },
  { title: "Chapter 13: Podcast Concept (Project)", description: "پروژه اول: طراحی کامل UI یه اپ پادکست — از صفحه اصلی تا پلیر با تمام المان‌های پایه." },
  { title: "Chapter 14: Basic Styleguide Design", description: "ساختن یه Styleguide اولیه که رنگ، تایپوگرافی و فاصله‌بندی پروژه رو مستند کنه." },
  { title: "Chapter 15: Introduction to Design Systems", description: "Design System چیه، چرا تیم‌های بزرگ بهش نیاز دارن و چه مزایایی داره." },
  { title: "Chapter 16: Atomic Design", description: "متدولوژی Atomic Design — از اتم و مولکول تا ارگانیسم و اینکه چطور باهاش فکر کنی." },
  { title: "Chapter 17: Advanced Figma", description: "Variables، Auto Layout پیشرفته، Smart Animate و ترفندهای حرفه‌ای که سرعتت رو چند برابر می‌کنن." },
  { title: "Chapter 18: Component Encyclopedia", description: "ساخت کتابخانه کامپوننت با تمام state‌ها، variant‌ها و property‌های ضروری." },
  { title: "Chapter 19: Responsive Design", description: "طراحی واکنش‌گرا برای موبایل، تبلت و دسکتاپ — بدون اینکه کیفیت رو فدا کنی." },
  { title: "Chapter 20: Interaction Design", description: "اصول انیمیشن در UI، micro-interaction و پیاده‌سازی با Figma Prototype." },
  { title: "Chapter 21: Instagram Dashboard (Project)", description: "پروژه دوم: طراحی داشبورد تحلیل اینستاگرام — پیچیده، واقعی و اضافه‌شدنی به پرتفولیو." },
  { title: "Chapter 22: How to Start a Project", description: "متدولوژی شروع پروژه حرفه‌ای: briefing، moodboard و ساختار فایل فیگما." },
  { title: "Chapter 23: Design Hand-offs & Design System", description: "تحویل طراحی به توسعه‌دهنده، کار با Inspect و ساختن توکن‌های طراحی." },
  { title: "Chapter 24: HaloNews (Project)", description: "پروژه سوم: طراحی اپ خبری با تمرکز روی typography، readability و سلسله‌مراتب محتوا." },
  { title: "Chapter 25: Smart Home Landing (Project)", description: "پروژه چهارم: Landing Page یه محصول هوشمند — conversion-focused با اصول persuasive design." },
  { title: "Chapter 26: Creating a Design System", description: "پروژه پنجم: ساخت Design System کامل از صفر — foundation، tokens، components و مستندات." },
];

const uxTopics: CourseTopic[] = [
  { title: "Chapter 1: UX Fundamentals", description: "UX چیه، چرا مهمه و جایگاهش در تیم محصول — پایه‌ای که همه چیز روش بنا میشه." },
  { title: "Chapter 2: Software Engineering Short History", description: "تاریخچه مختصر مهندسی نرم‌افزار و اینکه چرا یه UX‌ار باید این رو بدونه." },
  { title: "Chapter 3: Design Thinking", description: "فرآیند Design Thinking — پنج مرحله که نحوه‌ی حل مسئله رو کاملاً عوض می‌کنه." },
  { title: "Chapter 4: Design Mindsets", description: "ذهنیت‌هایی که یه UX‌ار حرفه‌ای رو از تازه‌کار جدا می‌کنن — چیزایی که دوره‌ها یاد نمیدن." },
  { title: "Chapter 5: Miro", description: "کار با Miro برای workshop، برین‌استورمینگ و همکاری تیمی روی پروژه‌های UX." },
  { title: "Chapter 6: FigJam", description: "FigJam به عنوان ابزار کار گروهی در مراحل اولیه — سریع و بصری." },
  { title: "Chapter 7: Empathize — Planning", description: "برنامه‌ریزی تحقیق کاربری: چه سوالاتی بپرسم، از چه کسایی، با چه روشی؟" },
  { title: "Chapter 8: Empathize — Qualitative Data Gathering", description: "مصاحبه کاربری، مشاهده و روش‌های کیفی جمع‌آوری داده که عمق می‌ده." },
  { title: "Chapter 9: Empathize — Quantitative Data Gathering", description: "نظرسنجی، تحلیل آمار و روش‌های کمی که وسعت تصویر رو نشون می‌ده." },
  { title: "Chapter 9.5: Projects Overview", description: "معرفی پروژه‌های دوره، مسیر پیش‌رو و اینکه چطور ازشون بیشترین بهره رو ببری." },
  { title: "Chapter 10: Empathize — Data Gathering Tools", description: "ابزارهای عملی تحقیق: Hotjar، Google Forms، Maze و چطور ازشون استفاده کنی." },
  { title: "Chapter 11: Define — Fundamentals", description: "مرحله تعریف مسئله: چطور از انبوه داده به یه Insight قابل اجرا برسیم." },
  { title: "Chapter 12: Ideate", description: "روش‌های ایده‌پردازی: How Might We، Crazy 8s، مپ ذهنی و انتخاب بهترین ایده." },
  { title: "Chapter 13: Define — Persona", description: "ساخت پرسونای واقعی بر اساس داده — نه شخصیت فرضی، بلکه نماینده‌ی کاربران واقعی." },
  { title: "Chapter 14: Define — Customer Journey Map", description: "نقشه سفر مشتری: لمس‌پوینت‌ها، احساسات کاربر و فرصت‌های بهبود تجربه." },
  { title: "Chapter 15: Define — Problem Definition", description: "تعریف دقیق مشکل با چارچوب «چطور می‌تونیم...» — پایه‌ی هر طراحی درست." },
  { title: "Chapter 16: Information Architecture — Fundamentals", description: "معماری اطلاعات چیه، چرا اینقدر مهمه و چه تاثیری روی تجربه کاربر داره." },
  { title: "Chapter 17: Information Architecture — User Flow", description: "رسم جریان کاربری برای همه سناریوها — قبل از اینکه یه خط بکشی." },
  { title: "Chapter 18: Information Architecture — Sitemap", description: "نقشه سایت و ساختار محتوا در سطح بالا — ستون فقرات هر پروداکت دیجیتال." },
  { title: "Chapter 19: Information Architecture — Card Sorting", description: "روش Card Sorting برای فهمیدن مدل ذهنی کاربر از دسته‌بندی اطلاعات." },
  { title: "Chapter 20: Information Architecture — Tree Testing", description: "اعتبارسنجی ساختار اطلاعات با Tree Testing — مطمئن شو قبل از اینکه طراحی کنی." },
  { title: "Chapter 21: Wireframe", description: "وایرفریم سریع با Figma — از ایده‌ی اولیه تا اسکچ قابل ارائه برای تیم." },
  { title: "Chapter 22: Test", description: "روش‌های تست UX: Usability Test، A/B Test و چطور از نتایج برای بهبود استفاده کنی." },
  { title: "Chapter 23: Case Study", description: "ساختار یه Case Study حرفه‌ای برای پرتفولیو که استخدام‌کننده رو متقاعد کنه." },
  { title: "Chapter 24: Instagram Redesign (Project)", description: "پروژه نهایی: ریدیزاین کامل تجربه‌ی اینستاگرام — از تحقیق تا Case Study آماده‌ی پرتفولیو." },
];

const infinityFeatures = (projects: number, mentoringHours: number) => [
  "آموزش از صفر و بدون پیش‌نیاز",
  `${projects} پروژه عملی در ویدیوها`,
  "انجام پروژه توسط دانشجو — گروهی یا فردی",
  "برنامه هفتگی برای ویدیو و تسک",
  "پشتیبانی مدرس",
  `${mentoringHours} ساعت منتورینگ — بهبود پروژه و رفع اشکال`,
  "لایسنس اسپات پلیر بعد از خرید",
];

const uiLearningOutcomes = [
  "اصول بصری پایه: رنگ، تایپوگرافی، فاصله‌بندی، elevation و آیکون",
  "طراحی با فیگما — از ابزارهای پایه تا Variables، Auto Layout پیشرفته و Prototype",
  "ساخت کامپوننت‌های حرفه‌ای با تمام state‌ها، variant‌ها و property‌ها",
  "متدولوژی Atomic Design و ساخت Design System کامل از صفر",
  "طراحی واکنش‌گرا برای موبایل، تبلت و دسکتاپ",
  "Interaction Design و اصول micro-animation در UI",
  "تحویل طراحی به توسعه‌دهنده — Inspect، توکن و مستندات",
];

const uiTargetAudience = [
  "کسی که می‌خواد از صفر وارد دیزاین بشه — بدون هیچ پیش‌نیازی",
  "کسی که طراحی می‌کنه ولی پایه‌هاش قوی نیست و می‌خواد سیستماتیک یاد بگیره",
  "توسعه‌دهنده‌ای که می‌خواد طراحی رو هم بلد باشه",
  "کسی که می‌خواد پرتفولیو واقعی بسازه و وارد بازار کار بشه",
];

const uiAfterCompletion = [
  "۵ پروژه واقعی آماده برای پرتفولیو — از اپ پادکست تا Design System",
  "توانایی طراحی UI حرفه‌ای از ایده تا تحویل به توسعه‌دهنده",
  "یه Design System کامل ساخته‌شده توسط خودت",
  "آمادگی برای مصاحبه شغلی به عنوان طراح UI",
];

const uxLearningOutcomes = [
  "فرایند کامل UX از تحقیق کاربری تا تست — مرحله به مرحله",
  "روش‌های تحقیق کیفی و کمی: مصاحبه، نظرسنجی، Hotjar، Maze",
  "ابزارهای کار: Figma، Miro و FigJam",
  "ساخت پرسونا، Customer Journey Map و تعریف دقیق مسئله",
  "معماری اطلاعات: User Flow، Sitemap، Card Sorting و Tree Testing",
  "وایرفریم سریع و روش‌های تست UX: Usability Test و A/B Test",
  "نوشتن Case Study حرفه‌ای برای پرتفولیو",
];

const uxTargetAudience = [
  "کسی که می‌خواد فرایند طراحی رو از منظر کاربر بفهمه",
  "طراح UI که می‌خواد UX رو هم یاد بگیره و دیدش عمیق‌تر بشه",
  "کسی که می‌خواد وارد حوزه UX Research بشه",
  "کسی که پرتفولیو UX ضعیف داره یا اصلاً نداره",
];

const uxAfterCompletion = [
  "یه Case Study کامل از پروژه واقعی — آماده برای پرتفولیو",
  "توانایی انجام مستقل فرایند UX از اول تا آخر",
  "تجربه کار تیمی روی پروژه واقعی",
  "آمادگی برای موقعیت‌های UX Designer یا UX Researcher",
];

const uiInfinityFAQs: FAQ[] = [
  { q: "آیا نیاز به تجربه قبلی در طراحی دارم؟", a: "نه. دوره از صفر مطلق شروع می‌شه. تنها چیزی که لازمه آشنایی پایه با کامپیوتره." },
  { q: "چه نرم‌افزاری نیاز دارم؟", a: "فقط Figma — نسخه رایگانش کاملاً کافیه. نیازی به هیچ نرم‌افزار دیگه‌ای نیست." },
  { q: "جلسات منتورینگ چطوره؟", a: "جلسات گروهی آنلاین هستن — هر هفته یه جلسه. پروژه‌ها بررسی میشن، سوال می‌پرسی و فیدبک مستقیم می‌گیری. از فیدبک بقیه هم یاد می‌گیری." },
  { q: "پروژه‌ها رو فردی انجام بدم یا گروهی؟", a: "هر دو ممکنه. می‌تونی فردی کار کنی یا با یه هم‌دوره‌ای گروه تشکیل بدی. انتخاب با خودته — هر دو مسیر در جلسه بررسی میشن." },
  { q: "اگه یه جلسه منتورینگ رو از دست بدم چی میشه؟", a: "همه جلسات ضبط میشن و بعد از جلسه در دسترسته. هیچ جلسه‌ای از دست نمیره." },
  { q: "بعد از دوره چی می‌تونم انجام بدم؟", a: "پرتفولیو داری با ۵ پروژه واقعی. آماده‌ای برای ورود به بازار کار به عنوان طراح UI یا ادامه با دوره UX." },
];

const uxInfinityFAQs: FAQ[] = [
  { q: "آیا نیاز به تجربه قبلی در طراحی دارم؟", a: "نه. دوره از صفر مطلق شروع می‌شه. تنها چیزی که لازمه آشنایی پایه با کامپیوتره." },
  { q: "چه نرم‌افزاری نیاز دارم؟", a: "Figma، Miro و FigJam — هر سه نسخه رایگان دارن و همه‌چیز لازمه کافیه." },
  { q: "جلسات منتورینگ چطوره؟", a: "جلسات گروهی آنلاین هستن — هر هفته یه جلسه. پروژه‌ها بررسی میشن، سوال می‌پرسی و فیدبک مستقیم می‌گیری. از فیدبک بقیه هم یاد می‌گیری." },
  { q: "پروژه‌ها رو فردی انجام بدم یا گروهی؟", a: "هر دو ممکنه. می‌تونی فردی کار کنی یا با یه هم‌دوره‌ای گروه تشکیل بدی. کار گروهی تجربه team work واقعی میده که تو پرتفولیوت نشون می‌ده." },
  { q: "اگه یه جلسه منتورینگ رو از دست بدم چی میشه؟", a: "همه جلسات ضبط میشن و بعد از جلسه در دسترسته. هیچ جلسه‌ای از دست نمیره." },
  { q: "بعد از دوره چی می‌تونم انجام بدم؟", a: "یه Case Study کامل و پرتفولیو UX داری. می‌تونی موقعیت UX Researcher یا UX Designer رو دنبال کنی." },
];

const uiOfflineFAQs: FAQ[] = [
  { q: "آیا نیاز به تجربه قبلی در طراحی دارم؟", a: "نه. دوره از صفر مطلق شروع می‌شه. تنها چیزی که لازمه آشنایی پایه با کامپیوتره." },
  { q: "چه نرم‌افزاری نیاز دارم؟", a: "فقط Figma — نسخه رایگانش کاملاً کافیه." },
  { q: "پشتیبانی ۱ ساله یعنی چی دقیقاً؟", a: "می‌تونی از طریق پشتیبانی تلگرام سوالاتت رو بپرسی و در طول ۱ سال پاسخ می‌گیری. سرعت پاسخ معمولاً ۲۴ تا ۴۸ ساعته." },
  { q: "آیا محتوا آپدیت می‌شه؟", a: "آره. هر بار که دوره آپدیت بشه، دسترسی به محتوای جدید برای همیشه رایگانه." },
  { q: "فرق این دوره با نسخه بی‌نهایت چیه؟", a: "محتوای ویدیویی کاملاً یکسانه. تفاوت اینه که نسخه آفلاین جلسات منتورینگ گروهی نداره — مناسب کسایی که می‌خوان به تمپو خودشون پیش برن." },
  { q: "بعد از دوره چی می‌تونم انجام بدم؟", a: "پرتفولیو داری با ۵ پروژه واقعی. آماده‌ای برای ورود به بازار کار به عنوان طراح UI." },
];

const uxOfflineFAQs: FAQ[] = [
  { q: "آیا نیاز به تجربه قبلی در طراحی دارم؟", a: "نه. دوره از صفر مطلق شروع می‌شه. تنها چیزی که لازمه آشنایی پایه با کامپیوتره." },
  { q: "چه نرم‌افزاری نیاز دارم؟", a: "Figma، Miro و FigJam — هر سه نسخه رایگان دارن." },
  { q: "پشتیبانی ۱ ساله یعنی چی دقیقاً؟", a: "می‌تونی از طریق پشتیبانی تلگرام سوالاتت رو بپرسی و در طول ۱ سال پاسخ می‌گیری. سرعت پاسخ معمولاً ۲۴ تا ۴۸ ساعته." },
  { q: "آیا محتوا آپدیت می‌شه؟", a: "آره. هر بار که دوره آپدیت بشه، دسترسی به محتوای جدید برای همیشه رایگانه." },
  { q: "فرق این دوره با نسخه بی‌نهایت چیه؟", a: "محتوای ویدیویی کاملاً یکسانه. تفاوت اینه که نسخه آفلاین جلسات منتورینگ گروهی نداره — مناسب کسایی که می‌خوان به تمپو خودشون پیش برن." },
  { q: "بعد از دوره چی می‌تونم انجام بدم؟", a: "یه Case Study کامل و پرتفولیو UX داری. می‌تونی موقعیت UX Researcher یا UX Designer رو دنبال کنی." },
];

const uiInfinityTestimonials: CourseTestimonial[] = [
  { name: "نگار", avatar: "ن", text: "از صفر شروع کردم. برنامه هفتگی باعث شد ویدیوها تلنبار نشن. منتورینگ با حوصله، و جلسات رفع اشکال خودش یه دوره جدا بود." },
  { name: "امیرحسین", avatar: "ا", text: "رفتم مصاحبه — اعتماد به نفسم فوق‌العاده بود و همه سوالات فنی رو جواب دادم. هنوز دوره تموم نشده بود.", outcome: "مصاحبه موفق" },
  { name: "ساناز", avatar: "س", text: "بعد از اتمام دوره استخدام شدم. وقتی آگهی‌های استخدام رو بررسی می‌کردم، تقریباً تمام مهارت‌هایی که درخواست شده بود توی دوره بود.", outcome: "استخدام شد" },
  { name: "آرزو", avatar: "آ", text: "یه نظم تو زندگیم اومد. با هم‌گروهی‌های بااستعداد آشنا شدم — علاوه بر کار شرکت تونستم روی پروژه‌ای دیگه هم کار کنم." },
];

const uxInfinityTestimonials: CourseTestimonial[] = [
  { name: "پریدخت", avatar: "پ", text: "تو مصاحبه، تنها نمونه‌کارم که بررسی شد کیس استادی گروهی‌مون بود. خیلی خوششون اومد و بیشتر سوالات حول همون بود.", outcome: "استخدام شد" },
  { name: "نازنین", avatar: "ن", text: "UX برام همیشه پر از ابهام بود. اینجا یاد گرفتم فرایند رو مرحله به مرحله پیش ببرم. همه علامت سوال‌هام رفع شد." },
  { name: "مهشید", avatar: "م", text: "با کار در گروه با طرز فکر هم‌گروهی‌هام آشنا شدم و نقاط ضعفم رو اصلاح کردم. دانش و اعتماد به نفسم خیلی بالا رفت." },
  { name: "نسرین", avatar: "ن", text: "رفتم مصاحبه شرکت — گفتم دوره‌های مجتبی یزدانپناه رو گذروندم. گفتن خیلی مسلطی.", outcome: "مصاحبه موفق" },
];

const uiOfflineTestimonials: CourseTestimonial[] = [
  { name: "رها", avatar: "ر", text: "وقتی آگهی‌های استخدام رو بررسی می‌کردم، تقریباً تمام مهارت‌هایی که درخواست شده بود توی دوره آموزش داده شده بود." },
  { name: "حامد", avatar: "ح", text: "روند تسک و فیلم‌ها هماهنگ بود. این باعث شد مباحث رو کامل یاد بگیرم — بدون شکاف." },
  { name: "کارن", avatar: "ک", text: "از بیرون که به این حوزه نگاه می‌کردم خیلی نگران بودم. خوشحالم که این دوره رو انتخاب کردم." },
];

const uxOfflineTestimonials: CourseTestimonial[] = [
  { name: "ندا", avatar: "ن", text: "تنها دانش یه معلم باعث یادگیری نمیشه. اون حس امنیت که اگه اشتباه کنی اشکالی نداره — این فرق می‌کنه." },
  { name: "سمیرا", avatar: "س", text: "من تجربه خوبی از دوره‌های آنلاین نداشتم. این دوره باعث شد نظرم عوض بشه." },
  { name: "رزا", avatar: "ر", text: "مطالب با توجه به گستردگیشون به شکل ساده و قابل فهم ارائه شد — این جای قدردانی داره." },
];

const offlineFeatures = (projects: number) => [
  "آموزش از صفر و بدون پیش‌نیاز",
  `${projects} پروژه عملی در ویدیوها`,
  "پشتیبانی ۱ ساله از طریق تلگرام",
  "لایسنس اسپات پلیر بعد از خرید",
  "بروزرسانی رایگان دوره",
  "بدون جلسات منتورینگ گروهی",
];

const emptyTopics: CourseTopic[] = [];

// ── سرفصل دوره پروتوتایپ ─────────────────────────────────
const prototypeTopics: CourseTopic[] = [
  { title: "تعامل در فیگما", description: "مقدمه‌ی تعامل، پروتوتایپ، تریگر و ریسپانس، اسکرول عمودی و افقی، کامپوننت تعاملی و پروتوتایپ یک پروژه‌ی کامل. سیزده درس." },
  { title: "پروژه‌ی نهایی فیگما", description: "دکمه، هاور دسته‌ها، منو، ورودی و کارت، بنر و کارت متحرک، اسپلش، صفحه‌ی محصول، کاروسل، فیلتر تعاملی و احراز هویت. سیزده درس." },
  { title: "شروع کار با پروتوپای", description: "معرفی ابزار و کانال تلگرام دوره." },
  { title: "فصل ۱: مبانی تعامل", description: "کنش و واکنش، تفاوت تعامل با انیمیشن، تریگر، ریسپانس، آبجکت و مثلث تعامل. هفت درس." },
  { title: "فصل ۲: تور پروتوپای", description: "معرفی محیط، مدیریت فایل و پلاگین فیگما." },
  { title: "فصل ۳: پروتوپای", description: "داشبورد، ابزارهای پایه و شکل، متن، کانتینر، فریم دستگاه، صحنه، پنل لایه، تایم‌لاین، تریگرها، ریسپانس‌ها، پنل پراپرتی، ناحیه‌ی لمسی و سه مینی‌پروژه. هفده درس." },
  { title: "فصل ۴: شرط‌ها", description: "توهم داشتن انتخاب، و شرط‌ها در عمل." },
  { title: "فصل ۵: زنجیره", description: "مقدمه، Start، Chain، Range و Detect. پنج درس." },
  { title: "فصل ۶: متغیر", description: "مقدمه، ساخت متغیر و سه تمرین متغیر در عمل. پنج درس." },
  { title: "فصل ۷: اسکرول", description: "اسکرول و پیجینگ." },
  { title: "فصل ۸: پروژه‌ی نهایی", description: "ساخت کامل اپ Fitsho: هیرو، درباره، و چهار مرحله‌ی محاسبه‌گر BMI. هفت درس." },
  { title: "فصل ۹: اشتراک‌گذاری و تمرین", description: "ضبط با سیستم و با گوشی، تمرینات بخش اول و Scroll to. شش درس." },
];

// ── سرفصل دوره پرتفولیو ──────────────────────────────────
const portfolioTopics: CourseTopic[] = [
  { title: "انواع پرتفولیو و Portfoliobox", description: "انواع پرتفولیو، چرایی انتخاب Portfoliobox و ساخت گام‌به‌گام آن. یازده درس." },
  { title: "پرتفولیو با وردپرس", description: "از مفهوم دامنه و هاست تا نصب وردپرس و کار با المنتور. طراحی هیرو، خدمات، مهارت‌ها، نمونه‌کار، بنر، بلاگ، نویگیشن و فوتر، به‌علاوه‌ی نسخه‌ی واکنش‌گرای همه‌شان و بهینه‌سازی تصاویر. چهل درس." },
  { title: "پرتفولیو PDF", description: "سایز و طراحی کاور، صفحه‌ی درباره من، نمونه‌کار و تماس، کاور پشت، خروجی بهینه و تکنیک‌های تکمیلی. نه درس." },
  { title: "پرتفولیو اینستاگرام", description: "پرسونال برندینگ، چیدمان پرتفولیو، ارتباط مستقیم، شبکه‌سازی، اتوماسیون و تیم‌سازی. هفت درس." },
  { title: "رزومه‌ی طراح", description: "ساخت یک رزومه‌ی حرفه‌ای در شش درس." },
];
const emptyFAQs: FAQ[] = [];

// ─── Workshop: پرامپت تا پروداکت ─────────────────────────────
// سه جلسه‌ی ۳ ساعته. تمرکز روی نیازِ طراحِ شاغل در عصر AI، نه روی یک ابزارِ خاص.
// مسیر: از پرامپت و ایده، با Figma AI به رابط، با Claude Code به کدِ زنده،
// و در نهایت دیپلوی روی Vercel.
const promptToProductTopics: CourseTopic[] = [
  { title: "جلسه ۱ · طراح در عصرِ AI", description: "ترسِ عقب‌موندن رو تبدیل کن به مزیت: چی عوض شد، چه مهارتی حالا طلاست و کجا AI جایگزینِ طراح نمی‌شه." },
  { title: "جلسه ۱ · زبانِ گفتگو با AI", description: "ساختنِ بریف، دادنِ context، تعریفِ persona و محدودیت‌ها، و ساختِ کتابخانه‌ی پرامپتِ شخصی که مالِ خودت می‌مونه." },
  { title: "جلسه ۱ · از ایده تا کانسپت", description: "ایده‌پردازی، ساختِ user flow و نوشتنِ متن‌های UI و microcopy — سریع، ولی با قضاوتِ طراح." },
  { title: "جلسه ۱ · ساختنِ رابط با Figma AI", description: "تولید و ویرایشِ سریعِ رابط با Figma AI، و مهم‌تر: نقد و پالایشِ خروجی با چشمِ یه طراحِ بلد." },
  { title: "جلسه ۲ · دیزاین‌سیستمِ سریع", description: "تعریفِ توکن، نام‌گذاری و مستندسازیِ کامپوننت‌ها با کمکِ AI، تا طرح آماده‌ی تبدیل به کد بشه." },
  { title: "جلسه ۲ · پل به کد با Claude Code", description: "تبدیلِ طرحِ فیگما به یه فرانت‌اندِ واقعی و کارآمد با Claude Code، بدونِ اینکه برنامه‌نویس باشی." },
  { title: "جلسه ۲ · تعامل و حالت‌ها", description: "افزودنِ تعامل، حالت‌های خالی و خطا و لودینگ، و ریسپانسیو کردن — همه با هدایتِ تو." },
  { title: "جلسه ۳ · دیپلوی روی Vercel", description: "از کدِ لوکال تا محصولِ آنلاین: یه لینکِ واقعی و قابل‌ارائه که با موبایل هم باز می‌شه." },
  { title: "جلسه ۳ · خودکارسازیِ کارهای تکراری", description: "ممیزیِ accessibility، ریسرچِ رقبا و تولیدِ حالت‌ها با ایجنت‌ها و workflowها، نه فقط چت." },
  { title: "جلسه ۳ · پرتفولیوی AI-first", description: "ساختِ کیس‌استادی که فرایندِ AI-first رو نشون بده — همون چیزی که الان یه تمایزِ استخدامیه." },
];

const promptToProductFAQs: FAQ[] = [
  { q: "این دوره برای منه؟", a: "اگه طراحی که می‌ترسه از موجِ AI عقب بمونه، آره. برای مبتدیِ صفر نیست؛ فرض بر اینه که با طراحی آشنایی داری و می‌خوای AI رو وارد کارِت کنی." },
  { q: "چطور برگزار می‌شه؟", a: "ویدیویی و ماژول‌به‌ماژول، روی یه پروژه‌ی واقعی که تا دیپلوی جلو می‌ره. هر ماژول یه خروجیِ مشخص داره که ماژول بعد ازش شروع می‌کنه." },
  { q: "باید کد بلد باشم؟", a: "نه. پل به کد با Claude Code انجام می‌شه و تو هدایتش می‌کنی؛ خودت خط‌به‌خط نمی‌نویسی، ولی می‌فهمی چی داره می‌سازه." },
  { q: "چه ابزارهایی لازمه؟", a: "Figma برای طراحی (با Figma AI)، Claude Code برای کد، و یه اکانتِ رایگان Vercel برای دیپلوی. توی دوره راه‌اندازی‌شون رو نشون می‌دم." },
  { q: "تا کِی به ویدیوها دسترسی دارم؟", a: "همیشه. ویدیوها بعد از خرید مالِ خودتن و محدودیت زمانی ندارن." },
];

const allCourses: Course[] = [
  // ── UI Infinity ──────────────────────────────────────────
  {
    id: "ui-infinity",
    slug: "ui-infinity",
    spotplayerId: "618a71979252d004ce2d2423", // اسپات‌پلیر
    type: "infinity",
    title: "طراحی رابط کاربری بی‌نهایت",
    subtitle: "UI DESIGN INFINITY",
    description:
      "از فیگما تا دیزاین سیستم. ۵ پروژه‌ی واقعی و ۲۰ ساعت منتورینگ گروهی.",
    longDescription:
      "۵۵ ساعت ویدیو + ۲۰ ساعت منتورینگ آنلاین — یاد می‌گیری چطور با مخاطبیت ارتباط برقرار کنی، برند واقعی بسازی و به عنوان طراح UI حرفه‌ای وارد بازار کار بشی.",
    price: 12000000,
    thumbnail: "/assets/courses/ui-infinity.jpg",
    videoHours: 55,
    mentoringHours: 20,
    supportMonths: 0,
    projects: 5,
    level: "مقدماتی",
    students: 1918,
    tags: ["Figma", "UI Design", "Design System", "Typography", "Components", "Atomic Design"],
    topics: uiTopics,
    features: infinityFeatures(5, 20),
    faqs: uiInfinityFAQs,
    learningOutcomes: uiLearningOutcomes,
    targetAudience: uiTargetAudience,
    afterCompletion: uiAfterCompletion,
    instructor: "مجتبا یزدانپناه",
    isBestseller: true,
    testimonials: uiInfinityTestimonials,
  },

  // ── UX Infinity ──────────────────────────────────────────
  {
    id: "ux-infinity",
    slug: "ux-infinity",
    spotplayerId: "621642f271e6010501a6331b", // اسپات‌پلیر
    type: "infinity",
    title: "طراحی تجربه کاربری بی‌نهایت",
    subtitle: "UX DESIGN INFINITY",
    description:
      "از تحقیق کاربر تا معماری اطلاعات. ۲ پروژه‌ی واقعی و ۲۰ ساعت منتورینگ.",
    longDescription:
      "۳۵ ساعت ویدیو + ۲۰ ساعت منتورینگ آنلاین — از Design Thinking تا Case Study واقعی. یاد می‌گیری چطور مسئله کاربر رو پیدا کنی، تحلیل کنی و بهش راه‌حل بدی.",
    price: 12000000,
    thumbnail: "/assets/courses/ux-infinity.jpg",
    videoHours: 35,
    mentoringHours: 20,
    supportMonths: 0,
    projects: 2,
    level: "مقدماتی",
    students: 1546,
    tags: ["UX Research", "Figma", "Miro", "FigJam", "Case Study", "Wireframe"],
    topics: uxTopics,
    features: infinityFeatures(2, 20),
    faqs: uxInfinityFAQs,
    learningOutcomes: uxLearningOutcomes,
    targetAudience: uxTargetAudience,
    afterCompletion: uxAfterCompletion,
    instructor: "مجتبا یزدانپناه",
    isNew: false,
    testimonials: uxInfinityTestimonials,
  },

  // ── UI Offline ───────────────────────────────────────────
  {
    id: "ui-offline",
    slug: "ui-offline",
    spotplayerId: "68fe3145d8852c4a4b5e9928", // اسپات‌پلیر
    type: "offline",
    title: "طراحی رابط کاربری",
    subtitle: "UI DESIGN",
    description:
      "همون محتوای دوره‌ی بی‌نهایت: ۵۵ ساعت ویدیو، ۵ پروژه‌ی واقعی و یک سال پشتیبانی. فقط جلسات منتورینگ رو نداره.",
    longDescription:
      "همون ویدیوها و پروژه‌های دوره‌ی بی‌نهایت، با یک سال پشتیبانی تلگرامی. برای کسی که می‌خواد با تمپوی خودش جلو بره.",
    price: 7000000,
    thumbnail: "/assets/courses/ui-offline.jpg",
    videoHours: 55,
    mentoringHours: 0,
    supportMonths: 12,
    projects: 5,
    level: "مقدماتی",
    students: 337,
    tags: ["Figma", "UI Design", "Design System", "Typography", "Components"],
    topics: uiTopics,
    features: offlineFeatures(5),
    faqs: uiOfflineFAQs,
    learningOutcomes: uiLearningOutcomes,
    targetAudience: uiTargetAudience,
    afterCompletion: uiAfterCompletion,
    instructor: "مجتبا یزدانپناه",
    isNew: true,
    testimonials: uiOfflineTestimonials,
  },

  // ── UX Offline ───────────────────────────────────────────
  {
    id: "ux-offline",
    slug: "ux-offline",
    spotplayerId: "68ff836f8017a1db77232d83", // اسپات‌پلیر
    type: "offline",
    title: "طراحی تجربه کاربری",
    subtitle: "UX DESIGN",
    description:
      "همان محتوای دوره بی‌نهایت — ۳۵ ساعت ویدیو، ۲ پروژه واقعی، پشتیبانی ۱ ساله. بدون جلسات منتورینگ.",
    longDescription:
      "همون ویدیوها و پروژه‌های دوره‌ی بی‌نهایت، با یک سال پشتیبانی تلگرامی. برای کسی که می‌خواد با تمپوی خودش جلو بره.",
    price: 7000000,
    thumbnail: "/assets/courses/ux-offline.jpg",
    videoHours: 35,
    mentoringHours: 0,
    supportMonths: 12,
    projects: 2,
    level: "مقدماتی",
    students: 294,
    tags: ["UX Research", "Figma", "Miro", "FigJam", "Case Study"],
    topics: uxTopics,
    features: offlineFeatures(2),
    faqs: uxOfflineFAQs,
    learningOutcomes: uxLearningOutcomes,
    targetAudience: uxTargetAudience,
    afterCompletion: uxAfterCompletion,
    instructor: "مجتبا یزدانپناه",
    isNew: true,
    testimonials: uxOfflineTestimonials,
  },

  // ── Portfolio Design ─────────────────────────────────────
  {
    id: "portfolio",
    slug: "portfolio",
    spotplayerId: "63aae70c68b2746feee711f0", // اسپات‌پلیر
    type: "offline",
    title: "طراحی پرتفولیو",
    subtitle: "PORTFOLIO DESIGN",
    description: "چطور یه پرتفولیو UI/UX بسازی که استخدام‌کننده رو متقاعد کنه — از Case Study تا نمایش پروژه.",
    longDescription: "",
    price: 5000000,
    thumbnail: "",
    videoHours: 13,
    mentoringHours: 0,
    supportMonths: 12,
    projects: 4,
    level: "مقدماتی",
    students: 431,
    tags: ["Portfolio", "Case Study", "Career", "UI/UX"],
    topics: portfolioTopics,
    features: [],
    faqs: emptyFAQs,
    learningOutcomes: [],
    targetAudience: [],
    afterCompletion: [],
    instructor: "مجتبا یزدانپناه",
    testimonials: [],
    externalUrl: "https://spotplayer.ir",
  },

  // ── Prototype Design ─────────────────────────────────────
  {
    id: "prototype",
    slug: "prototype",
    spotplayerId: "61e06f1991ef9f762b29a93c", // اسپات‌پلیر
    type: "offline",
    title: "طراحی پروتوتایپ",
    subtitle: "PROTOTYPE DESIGN",
    description: "ساخت پروتوتایپ تعاملی حرفه‌ای در فیگما — از انیمیشن‌های پایه تا فلوهای پیچیده.",
    longDescription: "",
    price: 3000000,
    thumbnail: "",
    videoHours: 11,
    mentoringHours: 0,
    supportMonths: 12,
    projects: 2,
    level: "متوسط",
    students: 631,
    tags: ["Figma", "Prototype", "Interaction", "Animation"],
    topics: prototypeTopics,
    features: [],
    faqs: emptyFAQs,
    learningOutcomes: [],
    targetAudience: [],
    afterCompletion: [],
    instructor: "مجتبا یزدانپناه",
    testimonials: [],
    externalUrl: "https://spotplayer.ir",
  },

  // ── دوره: پرامپت تا پروداکت ──────────────────────────
  {
    id: "prompt-to-product",
    slug: "prompt-to-product",
    type: "offline",
    title: "دورهٔ پرامپت تا پروداکت",
    subtitle: "PROMPT TO PRODUCT",
    description:
      "یه دوره برای طراحی که نمی‌خواد از موجِ AI عقب بمونه — از پرامپت و ایده، با Figma AI و Claude Code، تا یه محصولِ دیپلوی‌شده روی Vercel.",
    longDescription:
      "این دوره برای طراحیه که کارش رو بلده ولی می‌ترسه از AI عقب بمونه. یه فیچرِ واقعی رو کامل جلو می‌بریم: از بریف و ایده، به رابط با Figma AI، به کدِ زنده با Claude Code، و در نهایت دیپلوی روی Vercel با یه لینکِ قابل‌ارائه. تمرکز روی یک ابزار نیست؛ روی طرزِ فکرِ AI-first و قضاوتِ طراحه — چیزی که هیچ ابزاری جاش رو نمی‌گیره.",
    price: 8000000,
    thumbnail: "",
    videoHours: 0,
    mentoringHours: 0,
    supportMonths: 0,
    projects: 0,
    durationHours: 9,
    sessionDate: "شهریور ۱۴۰۵",
    format: "آنلاین · ۳ جلسه‌ی ۳ ساعته",
    level: "متوسط",
    students: 0,
    tags: ["AI", "Figma AI", "Claude Code", "Vercel", "Product Design"],
    topics: promptToProductTopics,
    features: [
      "۹ ساعت ویدیوی آموزشی",
      "یه فیچرِ واقعی از پرامپت تا دیپلوی روی Vercel",
      "کارِ عملی با Figma AI و Claude Code",
      "کتابخانه‌ی پرامپت + فایل‌های آموزشی",
      "دسترسی دائمی به ویدیوها",
    ],
    faqs: promptToProductFAQs,
    learningOutcomes: [
      "طرزِ فکرِ AI-first: هدایتِ AI به‌جای ترس از جایگزین‌شدن",
      "زبانِ گفتگو با AI برای کارهای طراحی + کتابخانه‌ی پرامپت شخصی",
      "ساختنِ سریعِ رابط با Figma AI و نقدِ خروجی با چشمِ طراح",
      "تبدیلِ طرح به فرانت‌اندِ واقعی با Claude Code بدون برنامه‌نویسی",
      "دیپلویِ محصول روی Vercel و گرفتنِ یه لینکِ قابل‌ارائه",
      "ساختِ کیس‌استادیِ AI-first برای پرتفولیو",
    ],
    targetAudience: [
      "طراحِ شاغلی که می‌ترسه از موجِ AI عقب بمونه",
      "طراحی که می‌خواد از ایده سریع به یه محصولِ زنده برسه",
      "کسی که می‌خواد بدون برنامه‌نویس، طرحش رو به کدِ دیپلوی‌شده برسونه",
      "برای مبتدیِ صفر نیست؛ آشنایی پایه با طراحی لازمه",
    ],
    afterCompletion: [
      "یه محصولِ واقعیِ دیپلوی‌شده روی Vercel، از پرامپت تا لینک",
      "کتابخانه‌ی پرامپتِ آماده برای کارهای طراحی",
      "کیس‌استادیِ AI-first برای پرتفولیو",
      "فایل‌های آموزشی و ضبطِ کامل سه جلسه",
    ],
    instructor: "مجتبا یزدانپناه",
    isNew: true,
    comingSoon: true,
    // موقتاً مخفی — تا وقتی روی دوره کار کنیم. برای برگردوندن، این خط رو بردار.
    hidden: true,
    testimonials: [],
  },
];

/** دوره‌های قابل نمایش — موارد hidden از کل سایت حذف می‌شن */
export const courses = allCourses.filter((c) => !c.hidden);

export const infinityCourses = courses.filter((c) => c.type === "infinity");
export const offlineCourses  = courses.filter((c) => c.type === "offline" && !c.externalUrl);
export const videoCourses    = courses.filter((c) => c.type === "offline");
export const workshopCourses = courses.filter((c) => c.type === "workshop");

export function typeLabel(type: CourseType, lang: "fa" | "en" = "fa"): string {
  if (lang === "en") {
    return type === "infinity" ? "Infinity" : type === "workshop" ? "Workshop" : "Offline";
  }
  return type === "infinity" ? "بی‌نهایت" : type === "workshop" ? "کارگاه" : "آفلاین";
}

export const stats = [
  { value: "۶٬۵۰۰+", label: "دانشجو" },
  { value: "۴۰۰+",   label: "پروژه گروهی" },
  { value: "۴۰+",    label: "کد کلاس" },
  { value: "۹۰+",    label: "ساعت محتوا" },
];

/**
 * تعداد دانشجو با جداکننده‌ی هزارگان.
 *
 * ارقام فارسی وسط متن انگلیسی خونده نمی‌شن، پس شکل عدد هم با زبان عوض می‌شه.
 */
export function formatStudents(n: number, lang: "fa" | "en" = "fa"): string {
  return n.toLocaleString(lang === "fa" ? "fa-IR" : "en-US");
}

/** قیمت با واحدش. واحد همون تومنه، فقط شکلش عوض می‌شه. */
export function formatPrice(price: number, lang: "fa" | "en" = "fa"): string {
  return lang === "fa"
    ? price.toLocaleString("fa-IR") + " تومان"
    : price.toLocaleString("en-US") + " Toman";
}

// ─── Articles ────────────────────────────────────────────────

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  date: string;
  readTime: number;
  tags: string[];
  category: string;
  color: string;
  accent: string;
  /** کاور مقاله در public/images/articles — نداشتنش مشکلی ایجاد نمی‌کنه */
  cover?: string;
  downloadFile?: { name: string; size: string; url: string };
}

export const articles: Article[] = [
  {
    "id": "11",
    "slug": "ui-vs-ux",
    "cover": "/images/articles/ui-vs-ux.jpg",
    "title": "تفاوت UI و UX به زبان ساده، با مثال‌هایی که هر روز می‌بینی",
    "excerpt": "UI چیزیه که می‌بینی و لمس می‌کنی، UX حسیه که از کل مسیر برات می‌مونه. ولی این تعریف کوتاه برای انتخاب مسیر شغلی کافی نیست. بیا دقیق‌ترش کنیم.",
    "body": [
      "تقریباً هر کسی که می‌خواد وارد طراحی محصول بشه، اول با این سؤال گیر می‌کنه: UI یاد بگیرم یا UX؟ آگهی‌های استخدام هم کمکی نمی‌کنن، چون یکی می‌نویسه «طراح UI/UX» و یکی «Product Designer» و سومی شرح وظایفی می‌ده که نصفش گرافیکه. این مقاله سعی می‌کنه مرز این دو تا رو با مثال‌های ملموس روشن کنه و آخرش بگه از کجا شروع کنی.",
      "## تعریف کوتاه",
      "UI مخفف User Interface یعنی رابط کاربری. هر چیزی که روی صفحه می‌بینی و باهاش کار می‌کنی: دکمه، فرم، منو، رنگ، فونت، آیکون، فاصله‌ها و حالت‌هایی که یک کامپوننت می‌گیره. سؤال اصلی طراح UI اینه: «این صفحه چطور به نظر برسه و چطور رفتار کنه که کاربر بفهمه چی‌کار باید بکنه؟»",
      "UX مخفف User Experience یعنی تجربه کاربری. کل مسیری که کاربر برای رسیدن به هدفش طی می‌کنه، از لحظه‌ای که نیازش شکل می‌گیره تا وقتی کارش تموم می‌شه، و حتی بعدش. سؤال اصلی طراح UX اینه: «کاربر دقیقاً چه مشکلی داره، و این محصول باید چه کاری انجام بده و به چه ترتیبی؟»",
      "## یک مثال: خرید بلیت قطار",
      "فرض کن داری اپ خرید بلیت طراحی می‌کنی. طراح UX اول می‌ره سراغ آدم‌ها. می‌فهمه بیشتر کاربرها مسیر ثابتی دارن، مثلاً هر هفته تهران به مشهد. می‌فهمه بزرگ‌ترین دردشون اینه که صندلی کنار پنجره تموم می‌شه، یا موقع پرداخت درگاه قطع می‌شه و نمی‌دونن پولشون کم شده یا نه. نتیجه‌ی کارش یک جریان کاربری می‌شه: مسیرهای پرتکرار بالای صفحه بیاد، انتخاب صندلی قبل از پرداخت باشه، و اگر پرداخت ناموفق بود یک صفحه‌ی وضعیت شفاف نشون داده بشه.",
      "طراح UI همین جریان رو تبدیل به صفحه می‌کنه. کارت مسیر پرتکرار چه شکلی باشه؟ نقشه‌ی صندلی‌ها روی گوشی کوچیک چطور خوانا بمونه؟ صندلی پر، خالی و انتخاب‌شده با چه رنگ و شکلی از هم جدا بشن که کاربر کوررنگ هم اشتباه نکنه؟ دکمه‌ی پرداخت کجای صفحه باشه که با شست راحت زده بشه؟",
      "می‌بینی که هیچ‌کدوم بدون اون یکی کامل نیست. یک جریان عالی با رابط شلوغ و ناخوانا خراب می‌شه. یک رابط خوشگل هم وقتی ترتیب مراحلش غلطه، فقط اشتباه رو قشنگ‌تر نشون می‌ده.",
      "## کار روزانه‌ی هر کدوم چه شکلیه",
      "یک طراح UX بیشتر وقتش رو صرف این کارها می‌کنه: مصاحبه با کاربر، تحلیل داده‌ی رفتاری، ساختن پرسونا و نقشه‌ی سفر کاربر، معماری اطلاعات و کارت‌سورتینگ، رسم یوزرفلو، وایرفریم، و تست کاربردپذیری. خروجی‌هاش اغلب سیاه و سفیده و بیشتر از اینکه قشنگ باشه، باید درست باشه.",
      "یک طراح UI بیشتر وقتش رو صرف این کارها می‌کنه: گرید و لی‌اوت، سیستم رنگ و تایپوگرافی، طراحی کامپوننت با همه‌ی حالت‌هاش، دیزاین سیستم، طراحی واکنش‌گرا برای اندازه‌های مختلف، میکرواینترکشن، و تحویل فایل تمیز به برنامه‌نویس. خروجیش همون چیزیه که در نهایت ساخته می‌شه.",
      "اگر می‌خوای ببینی هر کدوم از این مفاهیم دقیقاً چیه، [قوانین تجربه کاربری](/tools/ux-laws) و [دانشنامه‌ی کامپوننت‌ها](/components) دو تا نقطه‌ی شروع خوبن که رایگان روی سایت هست.",
      "## پس «طراح UI/UX» یعنی چی؟",
      "توی بازار ایران، بیشتر شرکت‌ها، مخصوصاً استارتاپ‌ها و تیم‌های کوچیک، یک نفر رو می‌خوان که هر دو کار رو انجام بده. برای همین عنوان «UI/UX» این‌قدر رایجه. توی شرکت‌های بزرگ‌تر مثل فروشگاه‌های آنلاین و بانک‌ها، نقش‌ها جداتره: محقق UX، طراح محصول، طراح UI و طراح سیستم.",
      "عنوان Product Designer یا طراح محصول هم معمولاً یعنی کسی که هر دو طرف رو بلده و علاوه بر اون، با عددها و اهداف کسب‌وکار هم درگیره. یعنی فقط نمی‌پرسه «کاربر چی می‌خواد»، می‌پرسه «این تغییر قراره نرخ تبدیل رو چقدر جابه‌جا کنه؟»",
      "## چند سوء‌تفاهم رایج",
      "سوء‌تفاهم اول: UX یعنی وایرفریم. وایرفریم فقط یکی از ابزارهای UX‌ه، و اتفاقاً یکی از آخرهاش. اگر قبل از وایرفریم مسئله رو نفهمیده باشی، داری حدس می‌زنی.",
      "سوء‌تفاهم دوم: UI یعنی قشنگ کردن. رابط کاربری خوب قبل از هر چیز قابل فهمه. کنتراست کافی، سلسله‌مراتب روشن، حالت خطا و حالت خالی، و اندازه‌ی لمس مناسب، هیچ‌کدوم سلیقه‌ای نیستن.",
      "سوء‌تفاهم سوم: UX کار فکریه و UI کار دستی. این حرف قدیمی شده. با ابزارهای امروز، تولید صفحه سریع شده و ارزش طراح UI توی تصمیم‌هاییه که می‌گیره، نه سرعت دستش. توی مقاله‌ی [هوش مصنوعی جای طراح‌ها رو می‌گیره؟](/articles/ai-and-designer-job) بیشتر درباره‌ش نوشتیم.",
      "## از کدوم شروع کنم؟",
      "پیشنهاد عملی ما اینه: با UI شروع کن، ولی با ذهن UX. دلیلش ساده‌ست. UI خروجی قابل دیدن داره، پس زودتر نمونه‌کار می‌سازی و زودتر بازخورد می‌گیری، و بازار کار ورودی هم بیشتر دنبال کسیه که بتونه صفحه تحویل بده. ولی از همون پروژه‌ی اول عادت کن قبل از باز کردن فیگما بنویسی کاربر کیه و مشکلش چیه.",
      "اگر آدم کنجکاوی هستی که از حرف زدن با آدم‌ها و پیدا کردن الگو لذت می‌بری، بعد از اینکه پایه‌ی UI رو گرفتی، سمت UX عمیق‌تر شو. اگر عاشق جزئیات بصری و سیستم‌سازی هستی، سمت دیزاین سیستم و UI پیشرفته برو. هیچ‌کدوم از این مسیرها بن‌بست نیست.",
      "برای اینکه ببینی کدوم سمت بیشتر بهت می‌خوره، یک راه بامزه هم هست: [تست شخصیت «تو کدوم نرم‌افزار طراحی هستی؟»](/quiz). جدی نگیرش، ولی جوابش معمولاً یه چیزی درباره‌ی سبک کارت می‌گه.",
      "## سؤال‌های پرتکرار",
      "**یادگیری UI سخت‌تره یا UX؟** هیچ‌کدوم ذاتاً سخت‌تر نیست، ولی سختی‌شون فرق داره. UI به تمرین زیاد و چشم دقیق نیاز داره و پیشرفتش رو زود می‌بینی. UX به صبر، تحلیل و مهارت ارتباطی نیاز داره و نتیجه‌ش دیرتر معلوم می‌شه. اگر از کار بصری انرژی می‌گیری، UI برات راحت‌تر شروع می‌شه.",
      "**برای UX باید روان‌شناسی خونده باشم؟** نه. پیش‌زمینه‌ی روان‌شناسی، جامعه‌شناسی یا حتی مهندسی کمک می‌کنه، ولی شرط نیست. چیزی که لازمه کنجکاوی درباره‌ی رفتار آدم‌ها و آشنایی با چند اصل پایه‌ست، مثل قانون هیک، قانون فیتس و اصول گشتالت، که توی [قوانین تجربه کاربری](/tools/ux-laws) با مثال توضیح دادیم.",
      "**طراح UI باید کدنویسی بلد باشه؟** الزامی نیست، ولی دونستن مبانی HTML و CSS خیلی کمک می‌کنه. وقتی بدونی یک لی‌اوت توی مرورگر چطور ساخته می‌شه، طرح‌هایی می‌دی که پیاده‌سازیشون راحت‌تره و با برنامه‌نویس زبان مشترک داری. با ابزارهای هوش مصنوعی امروز، این مرز داره کم‌رنگ‌تر هم می‌شه.",
      "**درآمد کدوم بیشتره؟** توی بازار ایران، در سطح ورودی تفاوت جدی نیست و بیشتر آگهی‌ها هر دو مهارت رو با هم می‌خوان. در سطح ارشد، درآمد بیشتر به توانایی حل مسئله‌ی کسب‌وکار و اثر کارت روی عددها بستگی داره تا به عنوان شغلی. طراح محصولی که هر دو طرف رو بلده، معمولاً دست بالاتر رو داره.",
      "**چقدر طول می‌کشه تا آماده‌ی کار بشم؟** با تمرین منظم، معمولاً شش ماه تا یک سال طول می‌کشه تا به سطحی برسی که بتونی با نمونه‌کار قابل دفاع برای اولین کار اقدام کنی. سرعتش بیشتر به تعداد پروژه‌هایی که واقعاً تموم می‌کنی بستگی داره تا تعداد ساعت‌هایی که ویدیو می‌بینی.",
      "## قدم بعدی",
      "اگر تازه شروع کردی، [آموزش‌های متنی رایگان](/learn) رو فصل به فصل جلو برو و برای هر فصل یک تمرین کوچیک بساز. با [بریف‌ساز تمرینی](/tools/brief-generator) می‌تونی پروژه‌ی تمرینی واقعی‌نما بگیری و نمونه‌کار بسازی. و اگر دنبال مسیر منظم با بازخورد منتور هستی، [دوره‌های ملینا](/courses) برای UI و UX جدا طراحی شدن تا هر کدوم رو با عمق کافی یاد بگیری."
    ],
    "date": "۱۴۰۵/۰۹/۲۶",
    "readTime": 9,
    "tags": [
      "UI Design",
      "UX",
      "Career"
    ],
    "category": "تجربه کاربری",
    "color": "#EEF6FF",
    "accent": "#2563eb"
  },
  {
    "id": "12",
    "slug": "figma-learning-roadmap",
    "cover": "/images/articles/figma-learning-roadmap.jpg",
    "title": "آموزش فیگما از صفر؛ نقشه‌ی راه ۸ هفته‌ای برای تازه‌کارها",
    "excerpt": "فیگما رو با دیدن صدتا ویدیو یاد نمی‌گیری، با ساختن ده‌تا صفحه یاد می‌گیری. این نقشه‌ی راه هفته‌به‌هفته می‌گه چی رو، به چه ترتیبی و با چه تمرینی جلو ببری.",
    "body": [
      "بیشتر کسایی که فیگما رو نیمه‌کاره رها می‌کنن، مشکلشون کمبود آموزش نیست، زیادی آموزشه. یک دوره‌ی صد ویدیویی رو شروع می‌کنن، هر ابزار رو یک بار می‌بینن و هیچ‌کدوم رو استفاده نمی‌کنن. سه هفته بعد، جلوی یک فریم خالی نمی‌دونن از کجا شروع کنن. این نقشه‌ی راه برعکس جلو می‌ره: هر هفته چند مفهوم کم، و یک خروجی مشخص.",
      "فرضمون اینه که هفته‌ای حدود ده ساعت وقت داری. اگر کمتره، هر هفته رو دو هفته کن. ترتیب مهم‌تر از سرعته.",
      "## قبل از شروع",
      "یک حساب رایگان فیگما بساز. نسخه‌ی رایگان برای یادگیری کاملاً کافیه. نسخه‌ی دسکتاپ رو هم نصب کن، چون با فونت‌های فارسی روی سیستمت راحت‌تر کار می‌کنه. اگر دنبال فونت فارسی خوب برای تمرین هستی، توی [فهرست فونت‌های فارسی](/resources/persian-fonts) گزینه‌های رایگان و پولی رو با توضیح گذاشتیم.",
      "## هفته‌ی ۱: محیط، فریم و شکل",
      "یاد بگیر: فریم با شکل چه فرقی داره، پنل لایه‌ها، ابزار متن، Fill و Stroke، گروه در مقابل فریم، و میان‌برهای اصلی مثل F برای فریم، R برای مستطیل، T برای متن و Shift+A برای Auto Layout.",
      "تمرین: یک کارت ساده‌ی پروفایل با عکس، اسم، یک خط توضیح و یک دکمه. فقط با فریم و شکل، بدون Auto Layout. می‌خوایم دردِ چیدن دستی رو حس کنی تا هفته‌ی بعد قدر Auto Layout رو بدونی.",
      "## هفته‌ی ۲: Auto Layout",
      "این مهم‌ترین مفهوم فیگماست و اگر فقط یک چیز رو عمیق یاد بگیری، باید همین باشه. جهت، فاصله‌ی بین آیتم‌ها، پدینگ، Hug و Fill و Fixed، تراز، و Auto Layout تودرتو.",
      "تمرین: همون کارت هفته‌ی قبل رو با Auto Layout از نو بساز. بعد متن توضیح رو سه خط کن و ببین کارت خودش بزرگ می‌شه. بعد یک لیست از پنج کارت بساز که با تغییر عرض فریم والد، درست کش بیاد.",
      "## هفته‌ی ۳: رنگ، تایپوگرافی و استایل",
      "یاد بگیر: Color Style و Text Style، یا نسخه‌ی جدیدترش یعنی Variables برای رنگ. یک مقیاس تایپوگرافی ساده بساز: عنوان بزرگ، عنوان کوچیک، متن بدنه و متن ریز. برای ساختن مقیاس می‌تونی از [ابزار مقیاس تایپوگرافی](/tools/type-scale) کمک بگیری و برای رنگ از [چرخه‌ی رنگ](/tools/color-wheel).",
      "تمرین: یک صفحه‌ی مقاله برای موبایل، فقط با استایل‌هایی که تعریف کردی. هیچ رنگ یا فونتی دستی وارد نکن. اگر جایی لازم شد، اول استایلش رو بساز.",
      "## هفته‌ی ۴: کامپوننت و Variant",
      "یاد بگیر: Main Component و Instance، Override، Variant، Component Property از نوع Boolean و Text و Instance Swap. اینجا جاییه که فیگما از یک ابزار طراحی به یک ابزار سیستم‌سازی تبدیل می‌شه.",
      "تمرین: یک دکمه با سه اندازه، سه نوع (اصلی، فرعی، متنی) و چهار حالت (عادی، هاور، غیرفعال، در حال بارگذاری). بعد یک فیلد ورودی با برچسب، متن راهنما و حالت خطا. اگر نمی‌دونی یک کامپوننت چه حالت‌هایی باید داشته باشه، صفحه‌ی [دکمه در دانشنامه‌ی کامپوننت‌ها](/components/button) رو ببین.",
      "## هفته‌ی ۵: گرید و طراحی واکنش‌گرا",
      "یاد بگیر: Layout Grid با ستون و ردیف، Constraints، و اینکه یک صفحه چطور از موبایل به دسکتاپ تبدیل می‌شه. Min و Max Width توی Auto Layout رو هم اینجا یاد بگیر.",
      "تمرین: یک لندینگ ساده با هیرو، سه کارت ویژگی و فوتر. یک نسخه برای ۳۹۰ پیکسل و یک نسخه برای ۱۴۴۰ پیکسل. هدف اینه که حداکثر چیزها با تغییر عرض فریم خودشون جا بیفتن.",
      "## هفته‌ی ۶: پروتوتایپ",
      "یاد بگیر: اتصال فریم‌ها، تریگر و انیمیشن، Smart Animate، Overlay برای مدال و منو، و اسکرول داخل فریم. پروتوتایپ رو برای نمایش ایده بساز، نه برای جایگزین کد. قرار نیست همه‌چیز متحرک باشه.",
      "تمرین: یک جریان سه‌صفحه‌ای ورود به اپ: صفحه‌ی شماره موبایل، صفحه‌ی کد تأیید، صفحه‌ی خوش‌آمد. یک حالت خطا برای کد اشتباه هم اضافه کن.",
      "## هفته‌ی ۷ و ۸: یک پروژه‌ی کامل",
      "حالا وقتشه همه‌چیز رو کنار هم بذاری. یک پروژه‌ی کوچیک ولی کامل انتخاب کن، مثلاً اپ رزرو نوبت آرایشگاه یا اپ پیگیری عادت. بریفش رو با [بریف‌ساز تمرینی](/tools/brief-generator) بگیر تا محدودیت و مخاطب مشخص داشته باشی. پنج تا هشت صفحه طراحی کن، با کتابخانه‌ی کامپوننت کوچیک خودت.",
      "آخر کار، فایل رو مرتب کن: صفحه‌ی جدا برای کامپوننت‌ها، اسم‌گذاری درست لایه‌ها، و یک کاور برای فایل. یک فایل تمیز خودش نشونه‌ی حرفه‌ای بودنه و کارفرما بهش نگاه می‌کنه.",
      "## اشتباه‌هایی که وقتت رو هدر می‌دن",
      "اشتباه اول: پلاگین‌بازی قبل از یادگیری اصل ابزار. پلاگین وقتی به کارت میاد که بدونی داره چه کاری رو جای تو انجام می‌ده.",
      "اشتباه دوم: کپی کردن شات‌های دریبل. برای تمرین چشم خوبه، ولی اونجا مسئله‌ای حل نشده. از نمونه‌های واقعی الهام بگیر؛ توی [منابع الهام](/resources/inspiration) سایت‌هایی گذاشتیم که صفحه‌های اپ‌های واقعی رو نشون می‌دن.",
      "اشتباه سوم: یاد گرفتن فیگما بدون اصول طراحی. فیگما ابزاره. اگر فاصله‌گذاری و سلسله‌مراتب و رنگ رو بلد نباشی، کار تمیزی بیرون نمیاد. کنار این نقشه‌ی راه، [آموزش متنی UI](/learn/ui) رو هم جلو ببر.",
      "## سؤال‌های پرتکرار",
      "**فیگما رایگانه؟** فیگما پلن رایگان داره که برای یادگیری و پروژه‌های شخصی کافیه. محدودیت‌هاش بیشتر به تعداد فایل‌ها در تیم و بعضی امکانات همکاری و دیزاین سیستم مربوط می‌شه. وقتی وارد کار تیمی و حرفه‌ای شدی، معمولاً شرکت هزینه‌ی پلن پولی رو می‌ده.",
      "**فیگما رو با گوشی یا تبلت می‌شه یاد گرفت؟** برای دیدن و ارائه‌ی طرح‌ها اپ موبایل فیگما خوبه، ولی برای یادگیری و طراحی جدی به لپ‌تاپ یا کامپیوتر نیاز داری. خیلی از میان‌برها و پنل‌ها روی صفحه‌ی لمسی کار نمی‌کنن.",
      "**فونت فارسی توی فیگما درست نمایش داده نمی‌شه، چی‌کار کنم؟** مطمئن شو فونت روی سیستمت نصبه و از نسخه‌ی دسکتاپ یا فونت‌ هلپر فیگما استفاده می‌کنی. جهت متن رو هم برای پاراگراف‌های فارسی بررسی کن. فونت‌هایی که پشتیبانی کامل از حروف فارسی و اعداد فارسی دارن رو از [فهرست فونت‌های فارسی](/resources/persian-fonts) انتخاب کن.",
      "**قبل از فیگما باید فتوشاپ یا ایلاستریتور یاد بگیرم؟** نه. برای طراحی رابط کاربری، فیگما نقطه‌ی شروع مستقیمه. ابزارهای گرافیکی رو بعداً، اگر لازم شد، برای ویرایش عکس یا تصویرسازی یاد بگیر.",
      "**بعد از فیگما چه ابزاری یاد بگیرم؟** بستگی به مسیرت داره. برای پروتوتایپ پیشرفته، ProtoPie. برای ساخت سایت بدون کد، Framer. و برای رسیدن از طرح به محصول واقعی، ابزارهای هوش مصنوعی که توی صفحه‌ی [هوش مصنوعی برای طراح‌ها](/ai-for-designers) معرفی کردیم.",
      "## بعد از ۸ هفته",
      "اگر این مسیر رو با تمرین‌هاش رفته باشی، دیگه از فیگما نمی‌ترسی و می‌تونی هر صفحه‌ای رو که توی ذهنته بسازی. قدم بعدی یادگیری Variables و Modes برای تم تیره و روشن، و کار با دیزاین سیستم‌های واقعیه. اگر می‌خوای این مسیر رو با پروژه‌ی واقعی و بازخورد هفتگی منتور جلو ببری، [دوره‌ی UI ملینا](/courses) دقیقاً برای همینه."
    ],
    "date": "۱۴۰۵/۰۹/۲۴",
    "readTime": 10,
    "tags": [
      "Figma",
      "Learning",
      "UI Design"
    ],
    "category": "فیگما",
    "color": "#F0FBF4",
    "accent": "#16a34a"
  },
  {
    "id": "13",
    "slug": "ai-tools-for-designers",
    "cover": "/images/articles/ai-tools-for-designers.jpg",
    "title": "بهترین ابزارهای هوش مصنوعی برای طراح UI و UX، مرحله به مرحله",
    "excerpt": "به‌جای فهرست صدتایی، این مقاله ابزارها رو بر اساس مرحله‌ی کار طراحی می‌چینه: تحقیق، رابط، پروتوتایپ، تصویر و موشن. برای هر مرحله، کدوم ابزار و کجا به دردت نمی‌خوره.",
    "body": [
      "هر هفته یک ابزار هوش مصنوعی جدید برای طراح‌ها معرفی می‌شه و هر کدوم ادعا می‌کنه کار رو ده برابر سریع‌تر می‌کنه. نتیجه اینه که خیلی‌ها یا هیچ‌کدوم رو امتحان نمی‌کنن، یا ده‌تا رو نصف‌ونیمه امتحان می‌کنن و هیچ‌کدوم وارد کار روزانه‌شون نمی‌شه. راه درستش اینه که ابزار رو از روی مرحله‌ی کارت انتخاب کنی، نه از روی ترند.",
      "فهرست کامل و به‌روز همه‌ی این ابزارها، با پرامپت‌های آماده برای هر مرحله، توی صفحه‌ی [هوش مصنوعی برای طراح‌ها](/ai-for-designers) هست. اینجا توضیح می‌دیم چرا هر کدوم و کجا.",
      "## مرحله‌ی ۱: تحقیق و فهم مسئله",
      "سخت‌ترین و وقت‌گیرترین بخش تحقیق، خوندن و مرتب کردنه. ده مصاحبه‌ی یک‌ساعته یعنی صدها صفحه متن. مدل‌های زبانی مثل Claude، ChatGPT و Gemini اینجا واقعاً کمک می‌کنن: خلاصه کردن، پیدا کردن موضوع‌های تکراری، و دسته‌بندی نقل‌قول‌ها.",
      "NotebookLM از گوگل برای این کار یک مزیت خاص داره: فقط از روی فایل‌هایی که خودت بهش می‌دی جواب می‌ده و به منبع ارجاع می‌ده. پس کمتر از خودش چیز می‌سازه. Perplexity هم برای تحقیق رقبا و بازار مفیده، چون کنار هر جواب لینک منبع رو می‌ذاره.",
      "جایی که نباید بهشون تکیه کنی: هیچ‌وقت از مدل نخواه «کاربرهای این محصول چه نیازی دارن» و جوابش رو به‌عنوان تحقیق ارائه بدی. این حدسه، نه داده. هوش مصنوعی برای پردازش داده‌ی واقعیه، نه برای ساختن داده.",
      "## مرحله‌ی ۲: از ایده تا رابط کاربری",
      "اینجا شلوغ‌ترین بخش بازاره. Figma Make از روی پرامپت یا فریم‌های فیگما، پروتوتایپ کارکردی می‌سازه. Stitch از گوگل از روی متن یا اسکرین‌شات، رابط موبایل و وب می‌سازه و خروجی فیگما و کد می‌ده. UX Pilot و Uizard و Visily هم وایرفریم و صفحه‌ی کامل تولید می‌کنن. Relume برای سایت‌های مارکتینگ، از روی یک توضیح، نقشه‌ی سایت و وایرفریم می‌سازه.",
      "بهترین استفاده‌شون: دیدن سریع چند مسیر مختلف قبل از اینکه وقت بذاری. مثلاً بگی «سه چیدمان متفاوت برای صفحه‌ی پرداخت اپ بلیت» و از بینشون ایده بگیری. بدترین استفاده‌شون: تحویل مستقیم خروجی به کارفرما. خروجی این ابزارها معمولاً شبیه هزار صفحه‌ی دیگه‌ست، با سیستم طراحی شما هم‌خوان نیست، و تقریباً همیشه توی راست‌به‌چپ و فونت فارسی مشکل داره.",
      "یک نکته‌ی مهم برای طراح فارسی‌زبان: تقریباً همه‌ی این ابزارها پیش‌فرض چپ‌به‌راست کار می‌کنن. خروجی رو همیشه توی فیگما خودت با فونت فارسی و جهت درست بازسازی کن. اگر می‌خوای ببینی کامپوننت‌ها توی راست‌به‌چپ چه تغییری می‌کنن، [دانشنامه‌ی کامپوننت‌ها](/components) برای هر کامپوننت نکته‌ی RTL داره.",
      "## مرحله‌ی ۳: پروتوتایپ و ساختن محصول",
      "این مرحله بیشترین تغییر رو داشته. الان طراح می‌تونه بدون برنامه‌نویس، یک پروتوتایپ واقعی با داده و تعامل بسازه. ابزارهایی مثل v0، Lovable، Bolt و Replit از روی توضیح متنی، اپ وب قابل اجرا می‌سازن. Cursor و Claude Code برای کسایی که کمی با کد راحت‌ترن، کنترل خیلی بیشتری می‌دن.",
      "چرا این برای طراح مهمه؟ چون تست کاربردپذیری روی یک پروتوتایپ واقعی، با فرم‌هایی که واقعاً کار می‌کنن و داده‌ای که واقعاً عوض می‌شه، خیلی دقیق‌تر از پروتوتایپ فیگماست. و چون گفت‌وگوت با تیم فنی رو عوض می‌کنه: دیگه فقط تصویر تحویل نمی‌دی، رفتار رو هم نشون می‌دی.",
      "اگر می‌خوای این مسیر رو جدی یاد بگیری، یعنی از پرامپت تا محصول واقعی، [دوره‌ی ROBOTYPE](/courses/robotype) دقیقاً برای همین ساخته شده.",
      "## مرحله‌ی ۴: تصویر، آیکون و مودبورد",
      "Midjourney هنوز برای مودبورد و فضاسازی بصری قوی‌ترین گزینه‌ست. Ideogram توی نوشتن متن داخل تصویر خیلی بهتره، پس برای پوستر و بنر مناسب‌تره. Adobe Firefly از نظر مجوز تجاری خیال راحت‌تری می‌ده، چون روی محتوای دارای مجوز آموزش دیده. Recraft برای آیکون و تصویرسازی برداری با استایل یکدست ساخته شده.",
      "یک هشدار: استفاده از تصویر تولیدشده در محصول نهایی رو با کارفرما شفاف کن و توی [قرارداد پروژه](/tools/design-contract) بندش رو بنویس. قوانین مالکیت و مجوز این تصاویر هنوز در خیلی از کشورها روشن نیست.",
      "## مرحله‌ی ۵: ویدیو، موشن و صدا",
      "برای معرفی محصول، ویدیوی کوتاه لندینگ یا پست شبکه‌های اجتماعی، ابزارهایی مثل Runway، Kling و Luma از روی تصویر یا متن ویدیو می‌سازن. ElevenLabs برای صداگذاری و نریشن استفاده می‌شه. اینها برای طراح UI ابزار اصلی نیستن، ولی وقتی کیس‌استادی یا معرفی نمونه‌کار می‌سازی، خیلی به کار میان.",
      "## چطور انتخاب کنم؟",
      "قانون ساده‌ی ما: برای هر مرحله فقط یک ابزار انتخاب کن و دو هفته فقط با همون کار کن. بعد تصمیم بگیر نگهش داری یا نه. کسی که پنج ابزار رو عمیق بلده، از کسی که پنجاه‌تا رو یک بار امتحان کرده خیلی جلوتره.",
      "و یادت باشه کیفیت خروجی هر کدوم از این ابزارها مستقیم به کیفیت درخواست تو بستگی داره. اگر هنوز پرامپت‌هات شبیه «یه صفحه‌ی لاگین بساز»ه، اول مقاله‌ی [پرامپت‌نویسی برای طراح‌ها](/articles/prompting-for-designers) رو بخون و از [کتابخانه‌ی پرامپت](/tools/prompts) پرامپت‌های آماده رو امتحان کن.",
      "## سؤال‌های پرتکرار",
      "**بهترین ابزار هوش مصنوعی برای طراحی UI کدومه؟** یک جواب برای همه وجود نداره. اگر توی فیگما کار می‌کنی، Figma Make و قابلیت‌های داخلی فیگما کمترین اصطکاک رو دارن. اگر می‌خوای سریع چند مسیر مختلف ببینی، Stitch و UX Pilot گزینه‌های خوبی‌ان. اگر هدفت پروتوتایپ قابل اجراست، v0 یا Lovable.",
      "**این ابزارها رایگانن؟** بیشترشون پلن رایگان یا اعتبار اولیه‌ی محدود دارن که برای امتحان کافیه. برای استفاده‌ی جدی و روزانه، معمولاً باید اشتراک بگیری. قبل از خرید، دو هفته با نسخه‌ی رایگان کار کن تا مطمئن بشی وارد روال کارت می‌شه.",
      "**هوش مصنوعی فارسی و راست‌به‌چپ رو درست طراحی می‌کنه؟** هنوز نه به‌طور قابل اعتماد. ممکنه متن فارسی رو درست بنویسه ولی چیدمان، جهت آیکون‌ها و ترتیب عناصر رو چپ‌به‌راست نگه داره. خروجی رو همیشه به‌عنوان پیش‌نویس ببین و توی فیگما اصلاحش کن.",
      "**با یاد گرفتن این ابزارها دیگه لازم نیست اصول طراحی یاد بگیرم؟** برعکس. هر چی ابزار قوی‌تر می‌شه، فرق کسی که اصول رو می‌فهمه با کسی که نمی‌فهمه بیشتر دیده می‌شه، چون اولی می‌دونه کدوم خروجی رو نگه داره و کدوم رو دور بریزه. ابزار سرعت می‌ده، قضاوت نمی‌ده.",
      "## یک نکته درباره‌ی دسترسی از ایران",
      "خیلی از این سرویس‌ها از ایران محدودیت دسترسی یا پرداخت دارن و شرایطشون هم مدام عوض می‌شه. قبل از اینکه پروژه‌ی کارفرما رو به یک ابزار گره بزنی، مطمئن شو دسترسی پایدار داری و یک جایگزین هم در نظر داشته باش. داده‌ی محرمانه‌ی کارفرما رو هم بدون اجازه‌ش توی هیچ‌کدوم از این ابزارها نذار."
    ],
    "date": "۱۴۰۵/۰۹/۲۲",
    "readTime": 9,
    "tags": [
      "AI",
      "Tools",
      "Workflow"
    ],
    "category": "هوش مصنوعی",
    "color": "#F3F0FF",
    "accent": "#7c3aed"
  },
  {
    "id": "14",
    "slug": "design-project-pricing",
    "cover": "/images/articles/design-project-pricing.jpg",
    "title": "قیمت‌گذاری پروژه‌ی طراحی UI؛ چقدر بگیرم که نه ضرر کنم نه مشتری فرار کنه؟",
    "excerpt": "عدد جادویی وجود نداره، ولی روش درست وجود داره. سه مدل قیمت‌گذاری، یک فرمول برای حداقل قیمت، و چند اشتباه که درآمد فریلنسرها رو نصف می‌کنه.",
    "body": [
      "«طراحی یک اپ چقدر می‌شه؟» احتمالاً پرتکرارترین سؤالیه که یک فریلنسر تازه‌کار می‌شنوه، و سخت‌ترین. بیشتر آدم‌ها جوابش رو از روی حس یا قیمت یک دوست می‌دن، بعد وسط پروژه می‌فهمن کار سه برابر چیزی بود که فکر می‌کردن. این مقاله عدد بهت نمی‌ده، چون عدد با تورم و سطح تو و نوع مشتری مدام عوض می‌شه. روشی بهت می‌ده که هر بار خودت عدد درست رو دربیاری.",
      "## اول حداقل قیمتت رو بدون",
      "قبل از اینکه به مشتری فکر کنی، باید بدونی زیر چه عددی داری ضرر می‌کنی. این فرمول ساده رو حساب کن.",
      "هزینه‌ی ماهانه‌ی زندگی و کار: اجاره، خورد و خوراک، اینترنت، اشتراک نرم‌افزارها، پس‌انداز برای روز مبادا و بیمه. فرض کن این عدد X تومنه.",
      "ساعت‌های قابل فروش در ماه: هیچ فریلنسری هشت ساعت در روز ساعت قابل فروش نداره. جلسه، پیدا کردن مشتری، ایمیل، اصلاحات بی‌پول و آموزش، بخش بزرگی از وقت رو می‌گیره. یک عدد واقع‌بینانه برای شروع، حدود ۸۰ تا ۱۰۰ ساعت در ماهه.",
      "حداقل نرخ ساعتی تو تقریباً می‌شه X تقسیم بر تعداد ساعت قابل فروش. مثلاً اگر X رو ۴۰ میلیون فرض کنیم و ۸۰ ساعت قابل فروش داشته باشی، حداقل نرخ ساعتی‌ت ۵۰۰ هزار تومنه. این فقط یک مثاله برای نشون دادن روش؛ عدد خودت رو با هزینه‌های واقعی خودت حساب کن.",
      "این عدد سقف نیست، کفه. اگر پروژه‌ای زیر این عدد درمیاد، یا قبولش نکن یا آگاهانه قبولش کن، مثلاً چون نمونه‌کار خیلی خوبی برات می‌شه.",
      "## سه مدل قیمت‌گذاری",
      "مدل اول، ساعتی. برای کارهایی که محدوده‌شون روشن نیست خوبه، مثل همکاری‌های ادامه‌دار یا اصلاح یک محصول موجود. مشکلش اینه که هر چی سریع‌تر و بهتر بشی، کمتر درآمد داری. و مشتری‌ها معمولاً از فاکتور ساعتی نگران می‌شن چون نمی‌دونن آخرش چقدر می‌شه.",
      "مدل دوم، پروژه‌ای. یک قیمت ثابت برای یک محدوده‌ی مشخص. برای مشتری خیال‌راحت‌تره و برای تو، اگر درست تخمین بزنی، سودآورتر. ریسکش اینه که اگر محدوده رو دقیق ننویسی، پروژه کش میاد و تو ضرر می‌کنی. برای همین این مدل بدون [بریف دقیق](/tools/client-brief) و [قرارداد](/tools/design-contract) خطرناکه.",
      "مدل سوم، بر اساس ارزش. قیمت رو بر اساس ارزشی که کار برای مشتری می‌سازه تعیین می‌کنی، نه ساعتی که می‌ذاری. صفحه‌ی پرداختی که نرخ تبدیل یک فروشگاه بزرگ رو یک درصد بالا ببره، ممکنه ماهی صدها میلیون براش ارزش داشته باشه. این مدل برای طراحان باتجربه با سابقه‌ی قابل اثبات مناسبه و برای شروع کار سخته.",
      "پیشنهاد ما برای اکثر فریلنسرها: قیمت پروژه‌ای بده، ولی پشت صحنه با نرخ ساعتی حسابش کن.",
      "## چطور یک پروژه رو تخمین بزنم",
      "پروژه رو به تکه‌های کوچیک بشکن. برای یک اپ موبایل، تکه‌ها معمولاً این‌ها هستن: جلسه‌ی شروع و بریف، تحقیق و تحلیل رقبا، معماری اطلاعات و یوزرفلو، وایرفریم، سیستم بصری و کامپوننت‌ها، طراحی صفحه‌ها، پروتوتایپ، دورهای اصلاح، و آماده‌سازی تحویل به برنامه‌نویس.",
      "برای هر تکه ساعت تخمین بزن. بعد جمعش رو حداقل ۲۰ تا ۳۰ درصد بیشتر کن. این عدد اضافه برای جلسه‌های پیش‌بینی‌نشده، تغییر نظر مشتری و کارهای کوچیکیه که همیشه یادت می‌ره. تقریباً هیچ طراحی نیست که تخمین اولش زیادی بالا بوده باشه.",
      "یک خطای رایج دیگه، حساب کردن بر اساس تعداد صفحه‌ست. ده صفحه‌ی ساده مثل «درباره‌ی ما» با ده صفحه‌ی پیچیده مثل داشبورد یا فرم چندمرحله‌ای زمین تا آسمون فرق دارن. اگر مجبوری بر اساس صفحه قیمت بدی، صفحه‌ها رو به ساده، متوسط و پیچیده تقسیم کن.",
      "## برای مقایسه، بازار جهانی چه خبره",
      "پلتفرم‌هایی مثل Upwork و Fiverr گزارش‌هایی از قیمت‌های بازار منتشر می‌کنن. مثلاً Fiverr برای طراحی UI اپ موبایل با حدود ۸ تا ۱۵ صفحه، بازه‌ای چند صد تا حدود هزار و دویست دلار رو گزارش کرده، و Upwork نرخ ساعتی رایج طراحان UI رو در بازه‌ی ده‌ها دلار در ساعت نشون می‌ده. این‌ها برای پروژه‌های خارجی معیار مفیدیه، ولی با بازار داخلی مستقیم قابل مقایسه نیست.",
      "برای بازار داخل، بهترین معیار گفت‌وگو با هم‌سطح‌های خودته. توی جامعه‌های طراحی بپرس، آگهی‌های پروژه رو دنبال کن و قیمت‌هایی که پیشنهاد می‌دی و قبول یا رد می‌شن رو یادداشت کن. بعد از ده پروژه، حس خیلی دقیقی از بازار پیدا می‌کنی.",
      "## چیزهایی که باید توی قیمت باشه و معمولاً نیست",
      "تعداد دورهای اصلاح. همیشه بنویس قیمت شامل چند دور اصلاحه، مثلاً دو دور. اصلاحات بیشتر هزینه‌ی جدا داره.",
      "پشتیبانی بعد از تحویل. برنامه‌نویس وسط پیاده‌سازی سؤال داره، یک حالت جا افتاده، یک صفحه باید عوض بشه. مشخص کن چند هفته پشتیبانی رایگان شامل قیمته.",
      "حقوق استفاده. فایل‌های منبع و حق استفاده‌ی تجاری بعد از تسویه‌ی کامل منتقل می‌شه. اگر کارفرما فقط خروجی تصویری می‌خواد و نه فایل فیگما، این رو می‌شه جدا قیمت داد.",
      "## اشتباه‌هایی که درآمدت رو نصف می‌کنن",
      "شروع کار بدون پیش‌پرداخت. یک پیش‌پرداخت، مثلاً ۳۰ تا ۵۰ درصد، هم تعهد مشتری رو نشون می‌ده و هم از تو محافظت می‌کنه.",
      "تخفیف دادن قبل از اینکه کسی بخواد. اگر قیمتت رو با ترس اعلام کنی، مشتری حس می‌کنه جای چونه‌زنی هست.",
      "جواب دادن به «حدوداً چقدر می‌شه؟» قبل از بریف. هر عددی که اینجا بگی، لنگر ذهنی مشتری می‌شه. بگو بعد از یک جلسه‌ی کوتاه و گرفتن بریف، قیمت دقیق می‌دی. فرم [بریف مشتری](/tools/client-brief) دقیقاً برای همین ساخته شده.",
      "## سؤال‌های پرتکرار",
      "**برای اولین پروژه چقدر بگیرم؟** اولین پروژه رو با حداقل نرخی که حساب کردی قیمت بده، نه کمتر. ممکنه وسوسه بشی رایگان یا خیلی ارزون کار کنی، ولی این هم انتظار مشتری رو بد تنظیم می‌کنه و هم برای خودت عادت بد می‌سازه. اگر می‌خوای برای نمونه‌کار تخفیف بدی، تخفیف رو صریح و جدا روی فاکتور بنویس تا قیمت واقعی‌ت دیده بشه.",
      "**قیمت رو به تومن بدم یا دلار؟** برای پروژه‌های داخلی، تومن. ولی برای پروژه‌های طولانی که چند ماه طول می‌کشن، یک بند تعدیل بذار یا پرداخت رو مرحله‌ای کن تا تورم کل سودت رو نخوره. برای مشتری خارجی، طبیعتاً به ارز مقصد.",
      "**مشتری می‌گه فلانی نصف قیمت تو کار می‌کنه، چی بگم؟** مقایسه رو به محدوده‌ی کار ببر، نه به عدد. بپرس پیشنهاد دیگه شامل چه چیزهایی بوده: چند دور اصلاح، کامپوننت و فایل مرتب، پشتیبانی بعد از تحویل؟ اغلب تفاوت قیمت از تفاوت محدوده میاد. اگر نبود، شاید این مشتری برای تو نباشه، و این اشکالی نداره.",
      "**هر چند وقت یک بار قیمتم رو بالا ببرم؟** حداقل سالی یک بار برای جبران تورم، و هر بار که یک پروژه‌ی قوی به نمونه‌کارت اضافه شد یا دیدی تقریباً همه‌ی پیشنهادهات بدون چونه قبول می‌شن. پذیرش صددرصدی معمولاً یعنی قیمتت پایینه.",
      "**پیش‌پرداخت چند درصد باشه؟** رایج‌ترین بازه بین ۳۰ تا ۵۰ درصده. برای مشتری جدید یا پروژه‌ی کوتاه، سمت بالاتر برو. برای مشتری قدیمی که سابقه‌ی پرداخت خوب داره، می‌تونی انعطاف بیشتری داشته باشی.",
      "## جمع‌بندی",
      "قیمت درست از سه چیز میاد: دونستن کف هزینه‌ت، شکستن پروژه به تکه‌های قابل تخمین، و نوشتن دقیق محدوده. وقتی این سه تا رو داشته باشی، دیگه با ترس قیمت نمی‌دی. اگر داری تازه بازار کار رو شروع می‌کنی، مقاله‌ی [اولین کار طراحی](/articles/first-design-job) رو هم بخون، و اگر می‌خوای با نمونه‌کار قوی‌تر قیمت بالاتری بدی، [دوره‌های ملینا](/courses) رو ببین."
    ],
    "date": "۱۴۰۵/۰۹/۲۰",
    "readTime": 10,
    "tags": [
      "Freelance",
      "Pricing",
      "Career"
    ],
    "category": "بازار کار",
    "color": "#FFF7E8",
    "accent": "#d97706"
  },
  {
    "id": "15",
    "slug": "design-brief-guide",
    "cover": "/images/articles/design-brief-guide.jpg",
    "title": "بریف طراحی چیست؟ چطور از کارفرما بریف کامل بگیریم (با فرم آماده)",
    "excerpt": "نصف دعواهای پروژه‌ی طراحی از جلسه‌ی اول شروع می‌شه، وقتی کسی سؤال درستی نپرسیده. بریف خوب یعنی هر دو طرف قبل از شروع، یک تصویر رو ببینن.",
    "body": [
      "تقریباً هر طراحی یک پروژه‌ی کابوس‌وار داره. کارفرمایی که بعد از سه هفته می‌گه «نه، اصلاً منظورم این نبود»، یا وسط کار یادش میاد اپ باید انگلیسی هم داشته باشه. وقتی برمی‌گردی و ریشه‌ش رو پیدا می‌کنی، تقریباً همیشه به یک جا می‌رسی: هیچ‌کس اول کار، چیزی رو مکتوب نکرده بود. بریف همون سند مکتوبه.",
      "## بریف طراحی چیه؟",
      "بریف یک سند کوتاهه که قبل از شروع طراحی، مسئله، هدف، مخاطب، محدودیت‌ها، تحویلی‌ها و زمان‌بندی پروژه رو مشخص می‌کنه. لازم نیست طولانی باشه؛ یک بریف خوب معمولاً دو تا چهار صفحه‌ست. مهم اینه که هر دو طرف خونده باشنش و قبولش داشته باشن.",
      "بریف دو نوع داره. یکی بریفی که کارفرما می‌نویسه و به طراح می‌ده. دومی، که توی بازار ایران خیلی رایج‌تره، بریفیه که طراح با سؤال پرسیدن از کارفرما می‌سازه، چون بیشتر کارفرماها خودشون نمی‌دونن چی باید بنویسن. این مقاله درباره‌ی نوع دومه.",
      "## بخش‌های یک بریف کامل",
      "۱. درباره‌ی کسب‌وکار. چی می‌فروشه، به کی، و چه چیزی متمایزش می‌کنه؟ رقبای اصلیش کیان؟ اگر این رو نفهمی، طراحی‌ت شبیه بقیه‌ی بازار درمیاد.",
      "۲. مسئله. چرا الان این پروژه رو می‌خوان؟ «سایتمون قدیمیه» مسئله نیست، علامته. سؤال بعدی رو بپرس: قدیمی بودنش چه ضرری زده؟ فروش کم شده؟ کاربرها شکایت دارن؟ تیم فروش خجالت می‌کشه لینکش رو بفرسته؟ مسئله‌ی واقعی معمولاً پشت سؤال دوم یا سوم پیدا می‌شه.",
      "۳. هدف قابل سنجش. بعد از این پروژه، چه عددی باید عوض بشه؟ تعداد ثبت‌نام، نرخ تکمیل خرید، تعداد تماس با پشتیبانی. اگر کارفرما عدد نداره، حداقل بپرس «از کجا می‌فهمیم این پروژه موفق بوده؟»",
      "۴. مخاطب. کاربر اصلی کیه؟ سن، شغل، دستگاهی که باهاش کار می‌کنه، و مهم‌تر از همه، کی و چرا سراغ این محصول میاد. اگر داده یا تحقیقی دارن، بگیرش.",
      "۵. محدوده و تحویلی‌ها. دقیقاً چه چیزی تحویل داده می‌شه؟ چند صفحه یا چه جریان‌هایی؟ برای موبایل، وب یا هر دو؟ فایل فیگما با کامپوننت؟ پروتوتایپ؟ راهنمای سبک؟ هر چیزی که اینجا نوشته نشه، بعداً محل اختلاف می‌شه.",
      "۶. محدودیت‌ها. هویت بصری موجود، رنگ و فونت برند، تکنولوژی که برنامه‌نویس‌ها باهاش کار می‌کنن، الزامات دسترس‌پذیری، زبان‌ها و جهت متن، و هر چیزی که نباید عوض بشه.",
      "۷. سلیقه و رفرنس. ازشون بخواه سه نمونه‌ای که دوست دارن و سه نمونه‌ای که دوست ندارن رو بفرستن، و برای هر کدوم بگن چرا. «چرا» از خود نمونه مهم‌تره. یکی یک سایت رو برای رنگش دوست داره و یکی برای سادگی‌ش.",
      "۸. زمان‌بندی و بودجه. مهلت نهایی، تاریخ‌های مهم در میانه‌ی کار، و بازه‌ی بودجه. خیلی‌ها از پرسیدن بودجه خجالت می‌کشن، ولی بدون این سؤال ممکنه یک پیشنهاد کامل بنویسی برای کسی که یک‌دهم اون رو بودجه داره.",
      "۹. تصمیم‌گیرنده. کی طرح رو تأیید می‌کنه؟ اگر تأییدکننده‌ی نهایی کسیه که توی جلسه‌ها نیست، زنگ خطره. ازشون بخواه حداقل توی جلسه‌ی ارائه‌ی اول باشه.",
      "## سؤال‌هایی که معمولاً جا می‌افتن",
      "محتوا رو کی تهیه می‌کنه؟ متن‌ها، عکس‌ها و داده‌ها. اگر طراح منتظر محتوا بمونه، پروژه هفته‌ها عقب می‌افته.",
      "حالت‌های غیرعادی چی؟ صفحه‌ی خالی، خطا، بارگذاری، کاربر بدون اینترنت. کارفرما معمولاً فقط به حالت ایده‌آل فکر می‌کنه.",
      "بعد از تحویل چی می‌شه؟ کی پیاده‌سازی می‌کنه و آیا طراح باید توی اون مرحله در دسترس باشه؟",
      "## از سؤال تا سند",
      "نوشتن همه‌ی این سؤال‌ها و مرتب کردن جواب‌ها هر بار وقت می‌گیره. برای همین یک [فرم بریف مشتری](/tools/client-brief) ساختیم که همه‌ی این بخش‌ها رو مرحله به مرحله می‌پرسه و آخرش یک سند تمیز و قابل چاپ تحویل می‌ده. می‌تونی خودت توی جلسه پرش کنی، یا لینکش رو برای کارفرما بفرستی.",
      "بعد از اینکه بریف تأیید شد، قدم بعدی تبدیلش به [قرارداد](/tools/design-contract) و [قیمت](/articles/design-project-pricing)ه. بریف خوب این دو تا رو خیلی ساده می‌کنه، چون محدوده‌ی کار از قبل روشنه.",
      "## بریف برای پروژه‌ی تمرینی",
      "اگر هنوز کارفرما نداری، بریف رو جدی‌تر بگیر، نه کمتر. نمونه‌کاری که با بریف مشخص ساخته شده، توی کیس‌استادی خیلی قوی‌تر از «یه اپ قشنگ طراحی کردم» درمیاد. [بریف‌ساز تمرینی](/tools/brief-generator) برای همین ساخته شده: بریف‌های واقع‌نما با مسئله، پرسونا، محدودیت و معیار موفقیت، در سه سطح سختی.",
      "## سؤال‌های پرتکرار",
      "**بریف رو کی باید بنویسه، طراح یا کارفرما؟** در حالت ایده‌آل کارفرما، ولی در عمل بیشتر وقت‌ها طراح با سؤال پرسیدن می‌سازدش و کارفرما تأییدش می‌کنه. مهم نیست کی تایپ می‌کنه؛ مهم اینه که هر دو طرف قبولش داشته باشن و مکتوب باشه.",
      "**جلسه‌ی بریف چقدر طول بکشه؟** برای پروژه‌های کوچیک و متوسط، یک جلسه‌ی چهل‌وپنج دقیقه تا یک‌ساعته معمولاً کافیه، به شرط اینکه سؤال‌ها رو از قبل آماده کرده باشی. اگر کارفرما وقت جلسه نداره، فرم بریف رو براش بفرست و بعد یک تماس کوتاه برای رفع ابهام بذار.",
      "**اگر کارفرما جواب خیلی از سؤال‌ها رو نمی‌دونست چی؟** این خودش اطلاعات مهمیه. یعنی پروژه به یک مرحله‌ی کشف یا تحقیق نیاز داره که باید جدا قیمت‌گذاری و زمان‌بندی بشه. بهتره این رو اول کار بگی تا اینکه وسط طراحی معلوم بشه.",
      "**بریف بعد از شروع کار قابل تغییره؟** بله، ولی هر تغییری باید مکتوب بشه و اثرش روی زمان و هزینه مشخص بشه. بدون این کار، تغییرهای کوچیک روی هم جمع می‌شن و پروژه بی‌صدا دو برابر می‌شه.",
      "## یک قانون ساده",
      "هیچ‌وقت قبل از اینکه بریف رو مکتوب کنی و کارفرما تأییدش کنه، فیگما رو باز نکن. ممکنه حس کنی داری وقت تلف می‌کنی، ولی هر ساعتی که اینجا بذاری، چند روز اصلاح بعدی رو صرفه‌جویی می‌کنه. این یکی از مهارت‌هاییه که توی [دوره‌های ملینا](/courses) از پروژه‌ی اول تمرینش می‌کنیم."
    ],
    "date": "۱۴۰۵/۰۹/۱۸",
    "readTime": 9,
    "tags": [
      "Brief",
      "Freelance",
      "Process"
    ],
    "category": "بازار کار",
    "color": "#EEFBF8",
    "accent": "#0d9488"
  },
  {
    "id": "16",
    "slug": "design-contract-guide",
    "cover": "/images/articles/design-contract-guide.jpg",
    "title": "قرارداد پروژه‌ی طراحی؛ ۱۲ بندی که فریلنسرها جا می‌ندازن",
    "excerpt": "قرارداد برای روز دعوا نیست، برای اینه که دعوا پیش نیاد. بندهایی که هر قرارداد طراحی UI باید داشته باشه، با نمونه‌ی آماده برای دانلود.",
    "body": [
      "خیلی از طراح‌ها با کارفرما قرارداد نمی‌بندن چون حس می‌کنن رسمیه، بی‌اعتمادی نشون می‌ده، یا مشتری فرار می‌کنه. تجربه‌ی ما برعکسه. کارفرمای جدی از قرارداد استقبال می‌کنه، چون اون هم می‌خواد بدونه دقیقاً چی تحویل می‌گیره. اونی که از قرارداد فرار می‌کنه، معمولاً همون کسیه که بعداً سر پرداخت مشکل درست می‌کنه.",
      "یک نکته‌ی مهم قبل از شروع: این مقاله مشاوره‌ی حقوقی نیست. برای پروژه‌های بزرگ یا قراردادهای خاص، حتماً با یک وکیل مشورت کن. چیزی که اینجا می‌خونی، چارچوبیه که بیشتر پروژه‌های فریلنسری طراحی رو پوشش می‌ده.",
      "## اصلاً قرارداد غیررسمی اعتبار داره؟",
      "طبق ماده‌ی ۱۰ قانون مدنی، قراردادهای خصوصی بین کسانی که اونها رو منعقد کردن، اگر مخالف صریح قانون نباشن، نافذن. یعنی لازم نیست حتماً توی دفترخانه ثبت بشن. یک قرارداد مکتوب که هر دو طرف امضا کردن، حتی پیام‌های مکتوب توافق، به‌عنوان مدرک ارزش دارن. البته هر چی دقیق‌تر و رسمی‌تر باشه، اثباتش راحت‌تره.",
      "## بندهای ضروری",
      "۱. مشخصات طرفین. اسم کامل، کد ملی یا شناسه‌ی شرکت، شماره‌ی تماس و نشانی. اگر طرف قرارداد شرکته، اسم کسی که حق امضا داره رو بنویس.",
      "۲. موضوع قرارداد. یک جمله‌ی روشن: «طراحی رابط کاربری و تجربه کاربری اپلیکیشن موبایل X برای سیستم‌عامل‌های اندروید و iOS».",
      "۳. شرح خدمات و تحویلی‌ها. مهم‌ترین بند. دقیق بنویس چه چیزی تحویل داده می‌شه: تعداد صفحه‌ها یا جریان‌ها، اندازه‌های صفحه، فایل فیگما با کامپوننت، پروتوتایپ، راهنمای سبک. بهتره بریف تأییدشده رو به‌عنوان پیوست قرارداد بذاری. اگر بریف نداری، با [فرم بریف مشتری](/tools/client-brief) بسازش.",
      "۴. چیزهایی که شامل قرارداد نیست. این بند رو خیلی‌ها نمی‌نویسن و بعداً پشیمون می‌شن. مثلاً: تولید محتوای متنی، عکاسی، خرید فونت یا تصویر پولی، پیاده‌سازی و کدنویسی، طراحی لوگو.",
      "۵. مراحل و زمان‌بندی. پروژه رو به چند مرحله تقسیم کن، مثلاً تحقیق، وایرفریم، طراحی بصری و تحویل، و برای هر مرحله تاریخ تحویل و تاریخ بازخورد کارفرما بنویس. حتماً بنویس که تأخیر کارفرما در بازخورد یا ارسال محتوا، زمان‌بندی رو به همون اندازه عقب می‌بره.",
      "۶. دورهای اصلاح. تعداد دورهای اصلاح هر مرحله رو مشخص کن، مثلاً دو دور. و بنویس اصلاح یعنی تغییر در همون مسیر، نه عوض کردن کامل ایده. اصلاحات بیشتر یا تغییر محدوده، با هزینه‌ی جدا و توافق مکتوب.",
      "۷. مبلغ و نحوه‌ی پرداخت. مبلغ کل، به عدد و حروف. پرداخت مرحله‌ای، مثلاً ۴۰ درصد پیش‌پرداخت، ۳۰ درصد بعد از تأیید وایرفریم، ۳۰ درصد قبل از تحویل نهایی. شماره‌ی حساب یا کارت. اگر نمی‌دونی چقدر بگیری، مقاله‌ی [قیمت‌گذاری پروژه‌ی طراحی](/articles/design-project-pricing) رو ببین.",
      "۸. مالکیت فکری. معمولاً حقوق مادی طرح بعد از تسویه‌ی کامل به کارفرما منتقل می‌شه، نه قبلش. این بند مهم‌ترین اهرم تو برای گرفتن پول آخره. قانون حمایت حقوق مؤلفان و مصنفان و هنرمندان هم از آثار هنری حمایت می‌کنه، ولی بهتره همه‌چیز توی قرارداد صریح نوشته بشه.",
      "۹. حق استفاده در نمونه‌کار. بنویس طراح حق داره کار رو در نمونه‌کار و کیس‌استادی‌ش نشون بده. اگر پروژه محرمانه‌ست، یک زمان مشخص بذار، مثلاً بعد از انتشار عمومی محصول یا شش ماه بعد از تحویل.",
      "۱۰. محرمانگی. طراح اطلاعات کسب‌وکار کارفرما رو به کسی نمی‌ده. این بند برای کارفرما خیلی اطمینان‌بخشه و هزینه‌ای برای تو نداره.",
      "۱۱. فسخ و هزینه‌ی توقف. اگر کارفرما وسط کار پروژه رو متوقف کرد، چی می‌شه؟ معمولاً هزینه‌ی کار انجام‌شده تا اون لحظه پرداخت می‌شه و پیش‌پرداخت برگشت داده نمی‌شه. اگر طراح نتونست ادامه بده، فایل‌های تا اون لحظه تحویل داده می‌شه و مبلغ کار انجام‌نشده برمی‌گرده.",
      "۱۲. پشتیبانی و حل اختلاف. چند هفته بعد از تحویل، طراح برای سؤال‌های برنامه‌نویس در دسترسه؟ و اگر اختلاف پیش اومد، اول مذاکره، بعد داوری یک نفر مورد قبول هر دو طرف، و در نهایت مراجع قانونی.",
      "## بند استفاده از هوش مصنوعی",
      "این بند جدیده و کمتر کسی می‌نویسه. اگر توی کارت از [ابزارهای هوش مصنوعی](/ai-for-designers) برای تولید تصویر یا محتوا استفاده می‌کنی، شفاف بنویس. بعضی کارفرماها، مخصوصاً شرکت‌های بزرگ، درباره‌ی تصاویر تولیدشده و ورود داده‌ی محرمانه به این ابزارها سیاست خاص دارن. بهتره اول کار روشن بشه تا وسط کار.",
      "## اشتباه‌های رایج",
      "نوشتن «طراحی سایت» بدون جزئیات. این جمله یعنی هر چیزی که کارفرما بعداً بخواد.",
      "شروع کار قبل از امضا و پیش‌پرداخت. حتی اگر کارفرما آشناست.",
      "تحویل فایل منبع قبل از تسویه. خروجی تصویری با واترمارک برای تأیید کافیه.",
      "قرارداد بیش از حد طولانی و پیچیده. کارفرما باید بتونه بخونه و بفهمه. پانزده صفحه بند حقوقی، اعتماد نمی‌سازه، ترس می‌سازه.",
      "## سؤال‌های پرتکرار",
      "**قرارداد آنلاین و بدون امضای حضوری معتبره؟** توافق مکتوب، حتی از طریق پیام یا ایمیل، به‌عنوان مدرک ارزش داره. برای اطمینان بیشتر، فایل PDF قرارداد رو هر دو طرف امضا کنن و نسخه‌ی امضاشده رو برای هم بفرستن. برای مبالغ بالا، مشورت با وکیل یا ثبت رسمی رو در نظر بگیر.",
      "**برای پروژه‌های خیلی کوچیک هم قرارداد لازمه؟** حداقل یک توافق مکتوب کوتاه لازمه: چی تحویل می‌دی، چند دور اصلاح، چقدر و کی پرداخت می‌شه. حتی یک پیام چندخطی که کارفرما تأییدش کرده، از هیچی خیلی بهتره.",
      "**اگر کارفرما قرارداد خودش رو آورد چی؟** بخونش و بندهای مهم این مقاله رو باهاش مقایسه کن، مخصوصاً مالکیت فکری، تعداد اصلاحات، فسخ و حق نمایش در نمونه‌کار. پیشنهاد اصلاح دادن کاملاً طبیعیه و کارفرمای حرفه‌ای ازش ناراحت نمی‌شه.",
      "**کارفرما پول آخر رو نمی‌ده، چی‌کار کنم؟** اگر بند مالکیت فکری رو درست نوشته باشی، حق استفاده از طرح تا تسویه‌ی کامل منتقل نشده و این اهرم مهمیه. اول با یک پیام مکتوب و محترمانه بند مربوط به پرداخت رو یادآوری کن. اگر به نتیجه نرسید، مسیر داوری یا مراجع قانونی که توی قرارداد نوشتی رو دنبال کن.",
      "## نمونه‌ی آماده",
      "برای اینکه هر بار از صفر ننویسی، یک [نمونه قرارداد طراحی](/tools/design-contract) ساختیم که همه‌ی این بندها رو داره. اطلاعات خودت و کارفرما رو وارد می‌کنی، مبلغ و مراحل رو تنظیم می‌کنی، و یک فایل تمیز برای چاپ یا PDF تحویل می‌گیری. قبل از امضا، متن رو یک بار کامل بخون و با شرایط پروژه‌ی خودت تطبیق بده.",
      "قرارداد خوب، به‌علاوه‌ی بریف خوب، نصف مشکلات فریلنسری رو قبل از اینکه پیش بیاد حل می‌کنه. نصف دیگه‌ش مهارت ارتباط با کارفرماست، که توی [دوره‌های ملینا](/courses) کنار مهارت طراحی تمرینش می‌کنیم."
    ],
    "date": "۱۴۰۵/۰۹/۱۶",
    "readTime": 10,
    "tags": [
      "Contract",
      "Freelance",
      "Career"
    ],
    "category": "بازار کار",
    "color": "#F5F1EA",
    "accent": "#7c5c3c"
  },
  {
    id: "1",
    slug: "ai-and-designer-job",
    cover: "/images/articles/ai-and-designer-job.jpg",
    title: "هوش مصنوعی جای طراح‌ها رو می‌گیره؟",
    excerpt: "جواب کوتاه: نه. ولی طراحی که از هوش مصنوعی استفاده می‌کنه، جای طراحی که استفاده نمی‌کنه رو می‌گیره. بذار دقیق‌تر حرف بزنیم.",
    body: [
      "این سوال رو تقریباً هر هفته از من می‌پرسن. یکی تازه می‌خواد وارد این حوزه بشه و می‌ترسه چند سال دیگه بازارش نباشه. یکی هم چند ساله کار می‌کنه و نگرانه مهارتش بی‌ارزش بشه. هر دو نگرانی منطقیه، ولی جوابش اونی نیست که فکر می‌کنید.",
      "واقعیت اینه که هوش مصنوعی توی تولید خروجی بصری خیلی سریع شده. می‌تونه ده تا نسخه از یک صفحه بسازه، متن دکمه پیشنهاد بده، آیکون بکشه و حتی کد کامپوننت رو بنویسه. اگر تصور شما از شغل طراح فقط همین بود، بله، اون بخش داره ارزون می‌شه.",
      "ولی کار اصلی یک طراح محصول هیچ‌وقت کشیدن مستطیل نبوده. کار اصلی اینه که بفهمه مسئله چیه، کدوم کاربر داره چه رنجی می‌کشه، کسب‌وکار دنبال چه عددیه، و بین این‌ها کجا باید مصالحه کرد. این تصمیم‌ها به بستر و آدم‌ها وابسته‌ست و هوش مصنوعی به اون بستر دسترسی نداره.",
      "چیزی که عوض شده، توزیع زمانه. قبلاً شاید هفتاد درصد وقت طراح صرف تولید می‌شد و سی درصد صرف فکر کردن. الان داره برعکس می‌شه. کسی که این سی درصد رو بلد نبود و فقط با سرعت دستش نون می‌خورد، الان تحت فشاره. کسی که تحلیل بلده، الان قوی‌تر از همیشه‌ست چون تولید براش تقریباً رایگان شده.",
      "پیشنهاد عملی من اینه: هوش مصنوعی رو مثل یک کارآموز پرانرژی ولی بی‌تجربه ببینید. کاری بهش بدید که حجمش زیاده و ریسکش کم. تولید حالت‌های مختلف یک کامپوننت، نوشتن پیش‌نویس متن‌های رابط، خلاصه کردن مصاحبه‌های کاربری، ساختن داده‌ی نمونه برای تست. تصمیم نهایی و مسئولیتش با شماست.",
      "و یک هشدار. اگر خروجی هوش مصنوعی رو بدون فهمیدن تحویل بدید، اولین جلسه‌ای که ازتون بپرسن چرا این تصمیم رو گرفتی، لو می‌رید. مهارت اصلی همچنان دفاع از تصمیمه، نه داشتن خروجی قشنگ.",
    ],
    date: "۱۴۰۵/۰۴/۲۸",
    readTime: 6,
    tags: ["AI", "Career", "Product Design"],
    category: "هوش مصنوعی",
    color: "#F3F0FF",
    accent: "#7c3aed",
  },
  {
    id: "2",
    slug: "prompting-for-designers",
    cover: "/images/articles/prompting-for-designers.jpg",
    title: "پرامپت‌نویسی برای طراح‌ها، فراتر از «یه صفحه لاگین بساز»",
    excerpt: "بیشتر طراح‌ها از هوش مصنوعی خروجی بی‌کیفیت می‌گیرن چون بد سوال می‌پرسن. ساختار یک درخواست خوب رو با هم مرور کنیم.",
    body: [
      "وقتی می‌نویسید «یک صفحه لاگین طراحی کن»، مدل مجبوره همه‌چیز رو حدس بزنه. برای کی؟ با چه لحنی؟ روی چه دستگاهی؟ نتیجه یک خروجی متوسط و بی‌روحه که شبیه هزار نمونه‌ی دیگه‌ست. مشکل از مدل نیست، از صورت سوال شماست.",
      "یک درخواست خوب چهار تا چیز داره. اول بستر: محصول چیه و کاربرش کیه. دوم هدف: قراره چه اتفاقی برای کاربر بیفته. سوم محدودیت: چه چیزهایی حتماً باید رعایت بشه، مثل رنگ برند یا اینکه فقط یک ستون داشته باشه. چهارم شکل خروجی: لیست بده، جدول بده، یا کد بده.",
      "همون مثال لاگین رو با این ساختار بنویسیم. یک اپلیکیشن مالی برای کاربران بالای چهل سال که با تکنولوژی خیلی راحت نیستن. هدف اینه که کاربر بدون سردرگمی وارد بشه و اگر رمزش رو فراموش کرده، مسیر بازیابی رو گم نکنه. محدودیت: فونت درشت، حداکثر دو فیلد در صفحه‌ی اول، رنگ اصلی سرمه‌ای. خروجی: ساختار صفحه به صورت لیست به همراه متن دقیق هر دکمه.",
      "تفاوت خروجی این دو تا درخواست از زمین تا آسمونه. توی حالت دوم شما در واقع دارید تفکر طراحیتون رو منتقل می‌کنید، نه اینکه منتظر باشید مدل به جای شما فکر کنه.",
      "یک تکنیک دیگه که خیلی جواب می‌ده اینه که به مدل نقش بدید و ازش بخواید قبل از جواب دادن سوال بپرسه. مثلاً بگید تو یک طراح محصول باتجربه‌ای، قبل از اینکه چیزی پیشنهاد بدی سه تا سوال ازم بپرس که ابهام‌ها رو رفع کنه. این کار کیفیت خروجی رو به شکل عجیبی بالا می‌بره.",
      "و آخرین نکته که مهم‌ترینه: هیچ‌وقت اولین جواب رو قبول نکنید. بهترین استفاده از این ابزارها گفت‌وگوی رفت و برگشتیه. بگید این بخش رو ساده‌تر کن، این لحن رو رسمی‌تر کن، این حالت خطا رو هم اضافه کن. کیفیت توی تکرار ساخته می‌شه.",
    ],
    date: "۱۴۰۵/۰۴/۱۵",
    readTime: 7,
    tags: ["AI", "Workflow", "Prompting"],
    category: "هوش مصنوعی",
    color: "#F5F3FF",
    accent: "#6d28d9",
  },
  {
    id: "3",
    slug: "designing-ai-interfaces",
    cover: "/images/articles/designing-ai-interfaces.jpg",
    title: "طراحی رابط برای محصولات هوش مصنوعی",
    excerpt: "محصولات هوش مصنوعی یک مشکل قدیمی رو برگردوندن: کاربر نمی‌دونه سیستم چقدر مطمئنه و کِی اشتباه می‌کنه. اینجا وظیفه‌ی ماست.",
    body: [
      "توی نرم‌افزارهای معمولی، وقتی دکمه‌ای رو می‌زنید نتیجه قابل پیش‌بینیه. توی محصولات مبتنی بر هوش مصنوعی این‌طور نیست. همون ورودی ممکنه دو تا خروجی متفاوت بده و بعضی وقت‌ها جواب کاملاً غلط ولی با اعتماد به نفس ارائه می‌شه. این عدم قطعیت، هسته‌ی همه‌ی چالش‌های طراحی این محصولاته.",
      "اولین مسئولیت ما اینه که انتظار کاربر رو درست تنظیم کنیم. قبل از اینکه کاربر چیزی تایپ کنه باید بفهمه این ابزار چه کارهایی رو خوب انجام می‌ده و چه کارهایی رو نه. نمونه‌های آماده توی صفحه‌ی خالی بهترین ابزار برای این کارن، چون هم‌زمان آموزش می‌دن و ترس صفحه‌ی سفید رو هم از بین می‌برن.",
      "دومین نکته انتظار کشیدنه. تولید جواب زمان می‌بره و سکوت باعث می‌شه کاربر فکر کنه چیزی خراب شده. نمایش تدریجی متن در حین تولید فقط یک افکت قشنگ نیست، یک ابزار جدیه برای اینکه انتظار قابل تحمل بشه و کاربر بفهمه سیستم داره کار می‌کنه.",
      "سومین نکته و شاید مهم‌ترینشون، مسیر اصلاحه. فرض رو بذارید که جواب اشتباهه. کاربر باید بتونه راحت دوباره تلاش کنه، جواب رو ویرایش کنه، یا بگه این خوب نبود و دلیلش رو بگه. اگر تنها گزینه‌ی کاربر شروع دوباره از صفر باشه، خیلی زود ابزار رو رها می‌کنه.",
      "چهارم، منبع و شفافیت. هر جا که ممکنه نشون بدید جواب از کجا اومده. اگر سیستم داره حدس می‌زنه، بگید داره حدس می‌زنه. کاربری که بدونه کجا باید دوباره چک کنه، به محصول شما بیشتر اعتماد می‌کنه تا محصولی که همیشه قاطع حرف می‌زنه و گاهی غلط می‌گه.",
      "و در نهایت، حریم خصوصی. کاربر باید بدونه چیزی که می‌نویسه کجا می‌ره و چقدر می‌مونه. این رو نباید ته صفحه‌ی قوانین قایم کنید. همون‌جا کنار فیلد ورودی، با یک جمله‌ی ساده بگید.",
    ],
    date: "۱۴۰۵/۰۳/۳۰",
    readTime: 8,
    tags: ["AI", "UX", "Product Design"],
    category: "هوش مصنوعی",
    color: "#EEF3FF",
    accent: "#1d4ed8",
  },
  {
    id: "4",
    slug: "form-design-mistakes",
    cover: "/images/articles/form-design-mistakes.jpg",
    title: "۱۰ اشتباه رایج در طراحی فرم‌ها",
    excerpt: "فرم جاییه که کاربر یا کارش راه می‌افته یا بی‌خیال می‌شه. بیشتر اشتباه‌ها هم تکراری و قابل پیشگیری‌ان.",
    body: [
      "فرم پرتکرارترین جاییه که کاربر باید کار کنه، نه فقط نگاه کنه. از ورود به حساب تا تکمیل خرید. برای همین کوچک‌ترین اصطکاک توی فرم مستقیم روی نتیجه‌ی کسب‌وکار اثر می‌ذاره.",
      "اشتباه اول، استفاده از متن راهنمای داخل فیلد به جای برچسب. به محض اینکه کاربر شروع به تایپ می‌کنه اون متن محو می‌شه و دیگه معلوم نیست این فیلد چی بوده. برچسب رو همیشه بالای فیلد و ثابت نگه دارید.",
      "اشتباه دوم، اعتبارسنجی فقط موقع ثبت نهایی. کاربر ده تا فیلد پر می‌کنه، دکمه رو می‌زنه و تازه می‌فهمه فیلد دوم اشتباه بوده. اعتبارسنجی رو موقع خروج از هر فیلد انجام بدید، ولی نه موقع تایپ کردن که آزاردهنده‌ست.",
      "اشتباه سوم، پرسیدن چیزهایی که لازم نیست. هر فیلد اضافه یعنی احتمال بیشتر رها کردن فرم. اگر اطلاعاتی رو الان لازم ندارید، بذارید برای بعد.",
      "اشتباه چهارم، پیام خطای بی‌فایده. جمله‌ی «خطایی رخ داد» هیچی به کاربر نمی‌گه. بگید مشکل چیه و راه حلش چیه. مثلاً بگید این ایمیل قبلاً ثبت شده، وارد حساب بشید یا رمزتون رو بازیابی کنید.",
      "اشتباه پنجم، مخفی نگه داشتن رمز بدون امکان دیدن. دکمه‌ی نمایش رمز یک قابلیت لوکس نیست، جلوی کلی خطای تایپی رو می‌گیره. نمایش قدرت رمز هم کمک می‌کنه کاربر بدونه چرا رمزش قبول نشده.",
      "بقیه‌ی اشتباه‌ها هم از همین جنسن. دکمه‌ای که موقع ارسال حالت انتظار نداره و کاربر چند بار می‌زندش. فیلدهایی که روی موبایل کیبورد اشتباه باز می‌کنن. چیدمانی که ترتیب حرکت با کیبورد توش بهم ریخته‌ست. و فرمی که بعد از خطا، اطلاعات پر شده رو پاک می‌کنه که تقریباً نابخشودنیه.",
    ],
    date: "۱۴۰۵/۰۳/۱۲",
    readTime: 6,
    tags: ["UI Design", "Forms", "UX"],
    category: "آموزش UI",
    color: "#FFF0EE",
    accent: "#dc2626",
  },
  {
    id: "5",
    slug: "design-system-guide",
    cover: "/images/articles/design-system-guide.jpg",
    title: "دیزاین سیستم رو از کجا شروع کنیم",
    excerpt: "دیزاین سیستم فقط مجموعه‌ای از کامپوننت‌ها نیست. یک زبان مشترکه بین طراح و برنامه‌نویس. بیاید از پایه بسازیمش.",
    body: [
      "خیلی‌ها فکر می‌کنن دیزاین سیستم یعنی یک فایل فیگما پر از دکمه. ولی اگر فقط کامپوننت داشته باشید و قاعده نداشته باشید، شش ماه بعد باز هم پنج مدل دکمه‌ی متفاوت توی محصول می‌بینید. چیزی که سیستم رو سیستم می‌کنه، قاعده‌هاشه.",
      "قبل از هر چیز پایه‌ها رو تعریف کنید. رنگ، مقیاس تایپوگرافی، سیستم فاصله‌گذاری، شعاع گوشه‌ها، سایه‌ها و آیکون‌ها. بدون این‌ها هر کامپوننتی که بسازید روی شن ساخته شده.",
      "برای رنگ‌ها یک لایه‌ی معنایی بسازید. به جای اینکه توی کامپوننت مستقیم کد رنگ بنویسید، اسم بذارید. مثلاً رنگ خطا، رنگ سطح، رنگ متن روی سطح. وقتی روزی بخواید حالت تیره اضافه کنید یا برند عوض بشه، فقط یک لایه رو عوض می‌کنید نه سیصد تا فایل رو.",
      "بعد سراغ کامپوننت‌ها برید و از ساده‌ترین‌ها شروع کنید. دکمه، فیلد ورودی، برچسب، آواتار. برای هر کدوم همه‌ی حالت‌ها رو بسازید. اندازه‌های مختلف، حالت غیرفعال، حالت در حال بارگذاری، حالت خطا. کامپوننتی که فقط حالت عادیش ساخته شده، توی پروژه‌ی واقعی به درد نمی‌خوره.",
      "مستندسازی رو جدی بگیرید و ازش نترسید. لازم نیست کتاب بنویسید. برای هر کامپوننت سه تا جمله کافیه: کِی ازش استفاده کنیم، کِی استفاده نکنیم، و چرا این‌طوری طراحی شده. همین سه جمله جلوی کلی سوال تکراری رو می‌گیره.",
      "و در آخر، سیستم رو با آدم‌ها بسازید نه برای آدم‌ها. اگر برنامه‌نویس‌ها توی ساختش نقش نداشته باشن، ازش استفاده نمی‌کنن. یک جلسه‌ی کوتاه هفتگی برای بازبینی مشترک، بیشتر از هر مستنداتی به بقای سیستم کمک می‌کنه.",
    ],
    date: "۱۴۰۵/۰۲/۲۵",
    readTime: 8,
    tags: ["Design System", "Figma", "Components"],
    category: "فیگما",
    color: "#F0FDFA",
    accent: "#0d9488",
  },
  {
    id: "6",
    slug: "color-in-ui",
    cover: "/images/articles/color-in-ui.jpg",
    title: "رنگ در رابط کاربری، فراتر از سلیقه",
    excerpt: "انتخاب رنگ توی محصول یک تصمیم کارکردیه نه ذوقی. بیاید ببینیم یک پالت درست چطور ساخته می‌شه.",
    body: [
      "خیلی وقت‌ها رنگ رو آخرین مرحله‌ی طراحی می‌بینن، یک لایه‌ی تزئینی که آخر کار روی طرح می‌کشن. ولی رنگ توی رابط کاربری وظیفه داره. باید بگه چی مهم‌تره، چی قابل کلیکه، چی خطرناکه و چی موفقیت‌آمیز بوده.",
      "پالت خودتون رو با یک رنگ برند شروع کنید، ولی همون‌جا متوقف نشید. برای هر رنگ به یک طیف نیاز دارید، معمولاً نه تا ده پله از خیلی روشن تا خیلی تیره. رنگ پررنگ برای دکمه، رنگ کم‌رنگ برای پس‌زمینه‌ی همون دکمه در حالت ثانویه، و رنگ تیره برای متن.",
      "بعد رنگ‌های وضعیت رو تعریف کنید. موفقیت، خطا، هشدار و اطلاع. اینجا یک اشتباه رایج وجود داره: خیلی‌ها فقط با رنگ پیام می‌دن. کاربری که کوررنگیه فرق سبز و قرمز رو نمی‌فهمه. همیشه کنار رنگ یک آیکون یا متن بذارید.",
      "کنتراست جاییه که بیشترین طرح‌ها می‌لنگن. متن معمولی باید حداقل نسبت چهار و نیم به یک با پس‌زمینه‌ش کنتراست داشته باشه. اون متن خاکستری روشن روی پس‌زمینه‌ی سفید که خیلی مینیمال به نظر می‌رسه، برای بخش زیادی از کاربرها عملاً ناخواناست.",
      "خنثی‌ها رو دست‌کم نگیرید. بیشتر سطح یک محصول جدی با خاکستری‌ها پر می‌شه نه با رنگ برند. یک مجموعه‌ی خوب از خاکستری‌های کمی گرم یا کمی سرد، بیشتر از رنگ اصلی توی حس نهایی کار اثر داره.",
      "قاعده‌ی ساده‌ای که همیشه جواب می‌ده اینه: هر چه رنگ کمتر، تاکید بیشتر. اگر همه‌جای صفحه رنگیه، هیچ‌جا مهم نیست. رنگ برند رو برای کاری که واقعاً می‌خواید کاربر انجام بده نگه دارید.",
    ],
    date: "۱۴۰۵/۰۲/۱۰",
    readTime: 6,
    tags: ["Color", "UI Design", "Accessibility"],
    category: "آموزش UI",
    color: "#FFF7ED",
    accent: "#ea580c",
  },
  {
    id: "7",
    slug: "accessibility-basics",
    cover: "/images/articles/accessibility-basics.jpg",
    title: "دسترس‌پذیری، کاری که نکردنش یعنی حذف کردن آدم‌ها",
    excerpt: "دسترس‌پذیری یک قابلیت اضافه برای گروه کوچکی از کاربرها نیست. کیفیت پایه‌ی کار شماست.",
    body: [
      "وقتی از دسترس‌پذیری حرف می‌زنیم، خیلی‌ها فقط نابینایی رو تصور می‌کنن. ولی طیف خیلی وسیع‌تره. کسی که دستش شکسته و با یک دست کار می‌کنه، کسی که توی آفتاب گوشیش رو نگاه می‌کنه، کسی که سنش بالاست و دستش می‌لرزه. همه‌ی این‌ها موقتاً یا دائماً از طراحی بد ضربه می‌خورن.",
      "از کنتراست شروع کنید چون ارزون‌ترین و پرتاثیرترین کاره. متن اصلی باید به اندازه‌ی کافی از پس‌زمینه جدا باشه. همین یک کار، خوانایی محصول شما رو برای همه بهتر می‌کنه، نه فقط برای گروه خاصی.",
      "اندازه‌ی ناحیه‌ی لمسی نکته‌ی بعدیه. هر چیزی که قابل زدنه باید حداقل چهل و چهار در چهل و چهار باشه. آیکون کوچیک بدون فضای اطراف، روی موبایل یعنی چند بار تلاش ناموفق و یک کاربر عصبانی.",
      "حرکت و انیمیشن رو فراموش نکنید. بعضی آدم‌ها با حرکت زیاد دچار سرگیجه می‌شن و توی تنظیمات دستگاهشون کاهش حرکت رو روشن کردن. محصول شما باید این تنظیم رو ببینه و انیمیشن‌های غیرضروری رو خاموش کنه.",
      "ترتیب حرکت با کیبورد رو خودتون تست کنید. موس رو کنار بذارید و فقط با تب توی صفحه بچرخید. اگر نتونستید کاری رو انجام بدید یا نفهمیدید الان کجای صفحه هستید، یعنی مشکل دارید. حلقه‌ی فوکوس رو هرگز حذف نکنید، فقط قشنگش کنید.",
      "و مهم‌ترین توصیه: این‌ها رو آخر پروژه انجام ندید. دسترس‌پذیری اگر از اول توی تصمیم‌ها باشه تقریباً رایگانه. اگر آخر کار بخواید بهش برسید، تبدیل می‌شه به بازطراحی.",
    ],
    date: "۱۴۰۵/۰۱/۲۲",
    readTime: 7,
    tags: ["Accessibility", "UX", "Quality"],
    category: "تجربه کاربری",
    color: "#ECFDF5",
    accent: "#059669",
  },
  {
    id: "8",
    slug: "portfolio-guide",
    cover: "/images/articles/portfolio-guide.jpg",
    title: "پرتفولیویی که کارفرما تا آخر می‌خونه",
    excerpt: "بیشتر پرتفولیوها گالری تصویرن. چیزی که استخدام‌کننده دنبالشه، طرز فکر شماست نه تعداد صفحه‌هاتون.",
    body: [
      "یک استخدام‌کننده در بهترین حالت چند دقیقه به پرتفولیوی شما وقت می‌ده. توی این چند دقیقه دنبال یک چیزه: آیا این آدم بلده مسئله رو حل کنه یا فقط بلده فتوشاپ و فیگما کار کنه.",
      "برای همین سه تا پروژه‌ی عمیق خیلی بهتر از ده تا پروژه‌ی سطحیه. پروژه‌هایی که ضعیف‌ترن، سطح کل پرتفولیو رو پایین می‌کشن. بی‌رحم باشید و حذف کنید.",
      "هر پروژه رو مثل یک داستان تعریف کنید. مسئله چی بود، محدودیت‌ها چی بودن، شما چه گزینه‌هایی رو بررسی کردید، چرا این یکی رو انتخاب کردید و در نهایت چه اتفاقی افتاد. اون بخش «چرا» همون چیزیه که شما رو از بقیه جدا می‌کنه.",
      "عدد اگر دارید حتماً بیارید. نرخ تکمیل بالا رفت، تعداد تیکت پشتیبانی کم شد، زمان انجام کار کوتاه‌تر شد. اگر عدد ندارید هم اشکالی نداره، ولی حداقل بگید چطور فهمیدید کارتون جواب داده.",
      "شکست‌ها رو هم بنویسید. جمله‌ای مثل «نسخه‌ی اول رو ساختیم و توی تست معلوم شد کاربرها اصلاً این دکمه رو نمی‌بینن، برای همین این‌طور تغییرش دادیم» بیشتر از هر ادعایی نشون می‌ده شما حرفه‌ای هستید.",
      "و از پروژه‌ی تمرینی نترسید. اگر هنوز پروژه‌ی واقعی ندارید، یک محصول موجود رو بردارید و مسئله‌ی مشخصی ازش رو حل کنید. فقط صادق باشید و بنویسید این کار تمرینیه. صداقت به اعتبارتون اضافه می‌کنه.",
    ],
    date: "۱۴۰۵/۰۱/۰۸",
    readTime: 7,
    tags: ["Portfolio", "Career", "Case Study"],
    category: "بازار کار",
    color: "#FDF2F8",
    accent: "#db2777",
  },
  {
    id: "9",
    slug: "user-research-basics",
    cover: "/images/articles/user-research-basics.jpg",
    title: "تحقیق کاربر بدون بودجه و بدون تیم",
    excerpt: "لازم نیست آزمایشگاه و بودجه داشته باشید. پنج تا مکالمه‌ی درست، بیشتر از صد تا حدس ارزش داره.",
    body: [
      "رایج‌ترین بهانه برای انجام ندادن تحقیق کاربر اینه که وقت و بودجه نیست. ولی تحقیق لزوماً یعنی مطالعه‌ی چند ماهه نیست. گاهی یعنی نیم ساعت حرف زدن با پنج نفر که واقعاً از محصول استفاده می‌کنن.",
      "قبل از هر چیز مشخص کنید دنبال چی هستید. سوال «کاربرها از محصول ما راضی‌ان؟» بی‌فایده‌ست چون جوابش تعارفه. سوال درست اینه: «کاربر برای اینکه سفارشش رو پیگیری کنه دقیقاً چه کارهایی می‌کنه؟»",
      "توی مصاحبه از پرسیدن نظر پرهیز کنید و سراغ رفتار برید. نپرسید «این طراحی رو دوست داری؟» چون آدم‌ها مودبن و دروغ مصلحتی می‌گن. بپرسید «آخرین باری که این کار رو انجام دادی، دقیقاً چی شد؟» خاطره‌ی واقعی خیلی صادق‌تر از نظر کلیه.",
      "سکوت رو یاد بگیرید. بعد از اینکه طرف حرفش تموم شد، سه ثانیه صبر کنید. بیشتر وقت‌ها همون جمله‌ای که بعد از این مکث گفته می‌شه، ارزشمندترین چیزیه که اون روز می‌شنوید.",
      "تست کردن هم لازم نیست پیچیده باشه. طرح رو بدید دست کاربر و یک کار مشخص بهش بدید. مثلاً بگید می‌خوای اشتراکت رو لغو کنی، انجام بده. بعد ساکت بشینید و فقط نگاه کنید. جایی که مکث می‌کنه، همون جای مشکله. راهنماییش نکنید، وگرنه تست بی‌معنی می‌شه.",
      "و از هوش مصنوعی برای مرتب کردن نتایج کمک بگیرید. متن مصاحبه‌ها رو بدید و بخواید الگوهای تکرارشونده رو دربیاره. ولی خودتون هم متن‌ها رو بخونید، چون جمله‌ی طلایی معمولاً توی خلاصه گم می‌شه.",
    ],
    date: "۱۴۰۴/۱۲/۱۸",
    readTime: 7,
    tags: ["Research", "UX", "Interview"],
    category: "تجربه کاربری",
    color: "#FEFCE8",
    accent: "#ca8a04",
  },
  {
    id: "10",
    slug: "first-design-job",
    cover: "/images/articles/first-design-job.jpg",
    title: "اولین کار طراحی، چطور شروع کنیم",
    excerpt: "بین «دوره رو تموم کردم» تا «اولین پروژه رو گرفتم» یک فاصله‌ای هست که کسی درباره‌ش حرف نمی‌زنه.",
    body: [
      "بعد از تموم شدن دوره، بیشتر آدم‌ها یک حس گیجی دارن. مهارت رو یاد گرفتن ولی نمی‌دونن از کجا باید مشتری یا کارفرما پیدا کنن. این فاصله طبیعیه و راه عبور ازش هم مشخصه.",
      "اول از همه، منتظر آماده شدن کامل نمونید. هیچ‌وقت حس نمی‌کنید آماده‌اید. کسی که با سه پروژه‌ی متوسط شروع کرده و شش ماه تجربه‌ی واقعی گرفته، خیلی جلوتر از کسیه که یک سال دیگه هم داره تمرین می‌کنه.",
      "برای شروع، کوچک فکر کنید. کسب‌وکارهای کوچک اطرافتون معمولاً به طراحی نیاز دارن و بودجه‌ی محدودی دارن. همین پروژه‌ها بهترین زمین تمرینن چون با آدم واقعی و محدودیت واقعی سر و کار دارید.",
      "قیمت‌گذاری اولین چالش جدیه. رایگان کار نکنید حتی اگر تازه‌کارید، چون هم ارزش کارتون رو پایین می‌آره هم مشتری اون پروژه رو جدی نمی‌گیره. عدد کوچک ولی واقعی بگید و توی هر پروژه یک پله بالا بیاید.",
      "حضور آنلاین رو دست‌کم نگیرید. لازم نیست هر روز پست بذارید. همین که هر چند وقت یک بار پروژه‌ای که انجام دادید رو با توضیح تصمیم‌هاتون منتشر کنید، بعد از چند ماه شما رو تبدیل می‌کنه به کسی که ازش کار می‌خوان.",
      "و آخرین چیز که کمتر گفته می‌شه: مهارت ارتباط با کارفرما تقریباً هم‌وزن مهارت طراحیه. کسی که سر وقت جواب می‌ده، انتظارات رو شفاف می‌کنه و بد خبر رو زود می‌گه، پروژه‌ی بعدی رو هم می‌گیره. حتی اگر طرحش از رقیبش کمی ضعیف‌تر باشه.",
    ],
    date: "۱۴۰۴/۱۲/۰۲",
    readTime: 6,
    tags: ["Career", "Freelance", "Beginners"],
    category: "بازار کار",
    color: "#EFF6FF",
    accent: "#2563eb",
  },
];

// ─── Free Resources ─────────────────────────────────────────

export type FreeResourceType = "course" | "voice" | "file";

export interface FreeResource {
  id: string;
  type: FreeResourceType;
  title: string;
  description: string;
  meta: string;
  url?: string;
  color: string;
  accent: string;
  emoji: string;
  /** کاور تصویری، فقط برای منابعی که داریم */
  image?: string;
  /** آیکون و متن دکمه، وقتی نوعِ منبع خودش گویا نیست (مثل کتابچه‌ای که کنار دوره‌ها می‌شینه) */
  icon?: "play" | "mic" | "file" | "book";
  cta?: string;
}

// ─── Student Projects ────────────────────────────────────────

export type ProjectLinkType = "figma" | "telegram";
export type ProjectCourseType = "ui" | "ux";

export interface StudentProject {
  id: string;
  studentName: string;
  projectTitle: string;
  description: string;
  courseType: ProjectCourseType;
  linkType: ProjectLinkType;
  url: string;
  tags: string[];
  cohort?: string;
  coverImage?: string;
}

export const studentProjects: StudentProject[] = [
  {
    id: "sp1",
    studentName: "محمد طالبی، بهار جوادنیا، نیایش اخوان، ریحانه فلاحتی، فریبا محمدی",
    projectTitle: "iLearn — فروشگاه دوره‌های آموزشی",
    description: "۲۵ صفحه، ۱۵۰+ کامپوننت، Auto Layout کامل، Prototype و Style Guide — دوره UI بی‌نهایت تیر ۱۴۰۴.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1554128498227554681",
    tags: ["UI Design", "Design System", "Prototype", "E-Learning"],
    cohort: "بی‌نهایت UI — تیر ۱۴۰۴",
    coverImage: "/images/student_work/ilearn.jpg",
  },
  {
    id: "sp2",
    studentName: "محمدرضا قدیانی، عاطفه نادری، انسیه قلی‌پور، الهام حسنی",
    projectTitle: "Lozi — فروشگاه خدمات گرافیکی",
    description: "۴۰+ صفحه، ۴۰+ کامپوننت، Style Guide و Prototype کامل — دوره UI بی‌نهایت دی ۱۴۰۳.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1493930701191069492/lozi-graphic-services-assets-shop",
    tags: ["UI Design", "Marketplace", "Components", "Figma"],
    cohort: "بی‌نهایت UI — دی ۱۴۰۳",
    coverImage: "/images/student_work/lowzi.jpg",
  },
  {
    id: "sp3",
    studentName: "ملیحه پورهاشمی، مهلا افخمی",
    projectTitle: "NFT Marketplace",
    description: "۵۰+ صفحه، ۱۰۰+ کامپوننت، فلوی کامل و Style Guide — دوره UI بی‌نهایت مهر ۱۴۰۳.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1460688492571171768",
    tags: ["UI Design", "NFT", "Marketplace", "Dark Mode"],
    cohort: "بی‌نهایت UI — مهر ۱۴۰۳",
    coverImage: "/images/student_work/digiden_nft.jpg",
  },
  {
    id: "sp4",
    studentName: "مبینا جمشیدجم، شیرین ایازی، راهیل عمرانیان، مریم محمدی",
    projectTitle: "Soundflow — دانلود و استریم موزیک",
    description: "+۲۰ صفحه، +۱۰۰ کامپوننت، Auto Layout، فول ریسپانسیو (دسکتاپ و موبایل)، Prototype و Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1470124207420369005",
    tags: ["UI Design", "Music", "Web App", "Prototype"],
    cohort: "UI — مهر ۱۴۰۳",
    coverImage: "/images/student_work/photo_2026-07-05_13-34-51.jpg",
  },
  {
    id: "sp5",
    studentName: "مینا برهانی، فاضل میکائیلی، سیران انوری",
    projectTitle: "NFT Product Marketplace",
    description: "+۶۰ صفحه، +۲۰ کامپوننت، Auto Layout، ریسپانسیو، Prototype و Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1504098789553909930",
    tags: ["UI Design", "NFT", "Marketplace", "Web"],
    cohort: "UI — بهمن ۱۴۰۳",
    coverImage: "/images/student_work/photo_2026-07-05_13-35-45.jpg",
  },
  {
    id: "sp6",
    studentName: "فاطمه یوسفی، ثنا صفایی، فاطمه صفری، آیدا اسمعیلی، زینب علی‌عباسی",
    projectTitle: "NFT Marketplace — Rare NFTs",
    description: "+۲۰۰ صفحه، +۸۰ کامپوننت و ورینت، Auto Layout، فول ریسپانسیو، Prototype و Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1467881887507428083/nft-marketplace-website",
    tags: ["UI Design", "NFT", "Marketplace", "Dark Mode"],
    cohort: "بی‌نهایت UI — آبان ۱۴۰۳",
    coverImage: "/images/student_work/photo_2026-07-05_13-36-08.jpg",
  },
  {
    id: "sp8",
    studentName: "رویا سلطان‌محمدی، زهرا محمدزاده، عاطفه نایبی، غزاله قلاعی، فاطمه سلطانی",
    projectTitle: "نماپلاس — اپلیکیشن استریم فیلم",
    description: "+۱۰۰ صفحه، +۵۰ کامپوننت، Auto Layout، ورینت‌نویسی، Prototype و انیمیشن، Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1452942610336143487",
    tags: ["UI Design", "Streaming", "Mobile App", "Animation"],
    cohort: "UI — مهر ۱۴۰۳",
    coverImage: "/images/student_work/photo_2026-07-05_13-37-18.jpg",
  },
  {
    id: "sp9",
    studentName: "بهنام موسوی، کیمیا پیرنیا، فاطمه وفایی",
    projectTitle: "IELTS — اپلیکیشن آموزش زبان",
    description: "+۵۰ صفحه، +۱۲۰ کامپوننت، Auto Layout، ورینت‌نویسی، فلوی کامل و Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1442570217140975232/ielts-applicationcommunity",
    tags: ["UI Design", "EdTech", "Mobile App", "Components"],
    cohort: "UI — مرداد ۱۴۰۳",
    coverImage: "/images/student_work/photo_2026-07-05_13-37-38.jpg",
  },
  {
    id: "sp10",
    studentName: "غزاله شیری، آرزو محمدعلیزاده، حدیث حیدری، نفس عمادلو",
    projectTitle: "رگال — فروشگاه لباس بانوان",
    description: "+۱۰۰ صفحه، +۵۰ کامپوننت، ورینت‌نویسی، نسخه موبایل، فول ریسپانسیو، Auto Layout و Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1442524078847947352",
    tags: ["UI Design", "E-Commerce", "Responsive", "Fashion"],
    cohort: "UI — مرداد ۱۴۰۳",
    coverImage: "/images/student_work/photo_2026-07-05_13-38-25.jpg",
  },
  {
    id: "sp11",
    studentName: "محمد نصراللهی، سیما شیردل، کارن علایی، مریم گل‌افزانی",
    projectTitle: "T.Movie — استریم فیلم و سریال",
    description: "+۱۰ صفحه، +۳۰ کامپوننت، پروژه داشبوردی با اینتراکشن جذاب و Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1429484601530346250/movie-series-streaming-platform",
    tags: ["UI Design", "Streaming", "Dashboard", "Interaction"],
    cohort: "UI — تیر ۱۴۰۳",
    coverImage: "/images/student_work/photo_2026-07-05_13-38-48.jpg",
  },
  {
    id: "sp12",
    studentName: "محمد عبدی، مهرداد ترابی",
    projectTitle: "تکنوشاپ — فروشگاه لوازم دیجیتال",
    description: "+۳۰ صفحه، +۸۰ کامپوننت، ریسپانسیو، همراه با نسخه اپلیکیشن و Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/design/gJn8Yaar5itb1Tu8bHZzwL/technoshop%2F-eccomerce-website-(Community)?node-id=2748-9905",
    tags: ["UI Design", "E-Commerce", "Responsive", "App"],
    cohort: "UI — دی ۱۴۰۲",
    coverImage: "/images/student_work/photo_2026-07-05_13-39-11.jpg",
  },
  {
    id: "sp13",
    studentName: "زهرا سعیدی، مینا احمدی، محمد عبدی، علیرضا رکنی، زهرا بعیدی",
    projectTitle: "ورزش ۳ — بازطراحی وبسایت",
    description: "بازطراحی +۸ صفحه، کامپوننت‌نویسی، ریسپانسیو، همراه با نسخه اپلیکیشن و Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1391495504933329979/varzesh-3-sports-news-websites",
    tags: ["UI Design", "News", "Redesign", "Sports"],
    cohort: "UI — مهر ۱۴۰۲",
    coverImage: "/images/student_work/photo_2026-07-05_13-39-35.jpg",
  },
  {
    id: "sp14",
    studentName: "الهام جراح‌زاده، محمدجواد عظیمی، پرند محمدی",
    projectTitle: "Music Streaming — دانلود و استریم موزیک",
    description: "+۲۵ صفحه، +۱۰۰ کامپوننت، ورینت‌نویسی، فول ریسپانسیو (موبایل و دسکتاپ)، Auto Layout و Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1424405619131836758",
    tags: ["UI Design", "Music", "Responsive", "Web App"],
    cohort: "UI — تیر ۱۴۰۳",
    coverImage: "/images/student_work/photo_2026-07-05_13-40-09.jpg",
  },
  {
    id: "sp15",
    studentName: "امیرحسین آذرگشت، آرش زارعی، محمدرضا جهان‌نما، زهرا وادی‌پور",
    projectTitle: "استریم فیلم و سریال — وبسایت",
    description: "+۲۰ صفحه، حالت دارک و لایت، فول ریسپانسیو، Prototype جذاب و Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1345709891812866081",
    tags: ["UI Design", "Streaming", "Dark & Light", "Prototype"],
    cohort: "UI — آذر ۱۴۰۲",
    coverImage: "/images/student_work/photo_2026-07-05_13-40-49.jpg",
  },
  {
    id: "sp16",
    studentName: "نگین نوروزی",
    projectTitle: "اپلیکیشن فروشگاه کتاب کودکان",
    description: "+۱۵ صفحه، کامپوننت‌نویسی، Prototype و Style Guide — طراح بعد از دوره به‌عنوان طراح استخدام شد.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1343499102868966569/online-book-app-ui-kit",
    tags: ["UI Design", "Kids", "Mobile App", "Books"],
    cohort: "UI — آذر ۱۴۰۲",
    coverImage: "/images/student_work/photo_2026-07-05_13-40-58.jpg",
  },
  {
    id: "sp17",
    studentName: "الهه بصیرنیا، امیرحسین تقی‌زاده، رضا عباسی",
    projectTitle: "MelodyMatrix — استریم موزیک",
    description: "+۲۵ صفحه، +۴۰ کامپوننت (Responsive Cards)، Auto Layout، فول ریسپانسیو، Prototype و Style Guide.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1343578815185390827",
    tags: ["UI Design", "Music", "Responsive", "Prototype"],
    cohort: "UI — آذر ۱۴۰۲",
    coverImage: "/images/student_work/photo_2026-07-05_13-41-25.jpg",
  },

  // ── UX Case Studies ──────────────────────────────────────
  {
    id: "sp18",
    studentName: "آیدا بهروزی، معصومه کمالی، زهرا قنبرطلب، محدثه آدینه، پگاه خارند",
    projectTitle: "WH — اپلیکیشن سلامت زنان",
    description: "طراحی یک راه‌حل یکپارچه برای بهبود تجربه سلامت زنان با تمرکز بر افزایش آگاهی و همدلی.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/871",
    tags: ["UX Research", "Case Study", "Health", "Mobile App"],
    coverImage: "/images/student_work/photo_2026-07-05_13-52-24.jpg",
  },
  {
    id: "sp19",
    studentName: "حنانه فرکوش",
    projectTitle: "بازطراحی دیوار — بهینه‌سازی ثبت آگهی",
    description: "بازطراحی فرایند ثبت و مدیریت آگهی برای کاهش ریزش کاربر و افزایش اعتماد و امنیت معاملات.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/845",
    tags: ["UX Research", "Case Study", "Redesign", "Marketplace"],
    coverImage: "/images/student_work/photo_2026-07-05_13-52-48.jpg",
  },
  {
    id: "sp20",
    studentName: "مرضیه نریمان‌پور، فاطمه‌سادات معتمدفر، مینا برهانی",
    projectTitle: "Calmind — اتوماسیون تکالیف دانشجویان",
    description: "راهکاری هوشمند و یکپارچه برای مدیریت تکالیف هفتگی، کنترل استرس و ثبت احساسات دانشجویان.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/820",
    tags: ["UX Research", "Case Study", "Student", "Mobile App"],
    coverImage: "/images/student_work/photo_2026-07-05_13-53-10.jpg",
  },
  {
    id: "sp21",
    studentName: "بهار جوادنیا، معصومه احمدی، فریبا حیدری، شاهین سیفی آلاگوز، تکتم مظاهری",
    projectTitle: "یونی‌مایند — سلامت روان دانشجویان",
    description: "اپلیکیشنی برای آرام‌سازی ذهن، ثبت احساسات و مبارزه با فرسودگی ذهنی دانشجویان پراسترس.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/818",
    tags: ["UX Research", "Case Study", "Mental Health", "Mobile App"],
    coverImage: "/images/student_work/photo_2026-07-05_13-53-28.jpg",
  },
  {
    id: "sp22",
    studentName: "پرند شوکت‌یاری، مژگان عبودی، سمانه عابدینی",
    projectTitle: "پتزی — نگهداری آسان از پت",
    description: "خلق تجربه‌ای کم‌دردسر در نگهداری پت برای افراد پرمشغله؛ رزرو همراه مطمئن و نظارت از راه دور.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/816",
    tags: ["UX Research", "Case Study", "Pet Care", "Mobile App"],
    coverImage: "/images/student_work/photo_2026-07-05_13-53-45.jpg",
  },
  {
    id: "sp23",
    studentName: "کیمیا پیرنیا، باران امیرخانلو، محمد نوربخش، سعیده امامی، کیمیا فولادی",
    projectTitle: "ویتا فیت — تعهد به ورزش و رژیم",
    description: "ارتقای تعهد به ورزش و رژیم غذایی از طریق شخصی‌سازی و گیمیفیکیشن برای افراد پرمشغله.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/813",
    tags: ["UX Research", "Case Study", "Fitness", "Gamification"],
    coverImage: "/images/student_work/photo_2026-07-05_13-54-01.jpg",
  },
  {
    id: "sp24",
    studentName: "ملیحه پورهاشمی، مهلا افخمی، مهسا وهاب‌زاده",
    projectTitle: "DietBetes — رژیم غذایی دیابت",
    description: "تسریع و ساده‌سازی فرایند دریافت رژیم غذایی برای افراد مبتلا به دیابت با کمک هوش مصنوعی.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/780",
    tags: ["UX Research", "Case Study", "Health", "AI"],
    coverImage: "/images/student_work/photo_2026-07-05_13-54-18.jpg",
  },
  {
    id: "sp25",
    studentName: "زینب بنی‌هاشمی، هستی رد، غزل معصوم‌پور، ناهید قهرمانی، مریم حافظی",
    projectTitle: "DevLoop — انگیزه برنامه‌نویسان تازه‌کار",
    description: "بهبود انگیزه برنامه‌نویسان تازه‌کار در مسیر یادگیری و نمایش پروژه‌ها به کارفرما.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/771",
    tags: ["UX Research", "Case Study", "EdTech", "Mobile App"],
    coverImage: "/images/student_work/photo_2026-07-05_13-54-37.jpg",
  },
  {
    id: "sp26",
    studentName: "آیدا اسماعیلی، فریماه حاصلی، مهدی حسین‌آبادی، آذرنوش میرزائی",
    projectTitle: "آیاد — دستیار دانش‌آموز",
    description: "برنامه‌ریزی شخصی و افزایش تمرکز دانش‌آموز با یادآوری هوشمند تسک‌ها و مدیریت زمان.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/690",
    tags: ["UX Research", "Case Study", "Student", "Mobile App"],
    coverImage: "/images/student_work/photo_2026-07-05_13-54-52.jpg",
  },
  {
    id: "sp27",
    studentName: "مبینا جمشیدجم، بهار سراغی، مهین خدایاری، زینب سیاح، فائزه دشتی",
    projectTitle: "تاکسی آنلاین کودک و نوجوان",
    description: "سیستم حمل‌ونقل امن با نظارت والدین و تجربه سفر مطمئن برای گروه سنی کودک و نوجوان.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/679",
    tags: ["UX Research", "Case Study", "Mobility", "Kids"],
    coverImage: "/images/student_work/photo_2026-07-05_13-55-08.jpg",
  },
  {
    id: "sp28",
    studentName: "صفا جهانخواه",
    projectTitle: "پلتفرم VOD — تماشای فیلم و سریال",
    description: "پروژه‌ای واقعی؛ تماشای فیلم و سریال، پیشنهاد هوشمند، تماشای گروهی و ارتباط با فیلم‌بازان.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/661",
    tags: ["UX Research", "Case Study", "Streaming", "Real Project"],
    coverImage: "/images/student_work/photo_2026-07-05_13-55-43.jpg",
  },
  {
    id: "sp29",
    studentName: "بهشید محمدی، عارف لنگری، فاطمه یوسفی، نگین نیک‌سرشت، شیدا هدایتی",
    projectTitle: "دستیار هوشمند تربیت فرزند",
    description: "دریافت مشاوره اختصاصی و هوشمند تربیت فرزند با حفظ امنیت داده‌های هر مراجع.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/659",
    tags: ["UX Research", "Case Study", "Parenting", "Mobile App"],
    coverImage: "/images/student_work/photo_2026-07-05_14-54-31.jpg",
  },
  {
    id: "sp30",
    studentName: "غزاله شیری",
    projectTitle: "رگال — اپلیکیشن مزون لباس بانوان",
    description: "راهنمای گام‌به‌گام اندازه‌گیری سایز، تجربه خرید آسان و جستجوی پیشرفته برای مزون لباس بانوان.",
    courseType: "ux",
    linkType: "telegram",
    url: "https://t.me/mojtabaui/648",
    tags: ["UX Research", "Case Study", "E-Commerce", "Fashion"],
    coverImage: "/images/student_work/photo_2026-07-05_13-56-07.jpg",
  },
  {
    id: "sp31",
    studentName: "سحر نژادبهرام",
    projectTitle: "ZENON — داشبورد چت‌بات هوش مصنوعی",
    description: "داشبورد یک چت‌بات هوش مصنوعی؛ بیش از ۱۰ صفحه، ۱۰۰+ کامپوننت و ورینت، به‌همراه Prototype کامل. طی ۱۰ هفته در دوره‌ی UI بی‌نهایت طراحی شده.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1555243394966561696",
    tags: ["UI Design", "AI", "Dashboard", "Prototype"],
    cohort: "بی‌نهایت UI — تیر ۱۴۰۴",
    coverImage: "/images/student_work/new.jpg",
  },
  {
    id: "sp32",
    studentName: "سمیرا میرزائی",
    projectTitle: "MetaMint — مارکت‌پلیس NFT",
    description: "یک مارکت‌پلیس NFT کامل با همه‌ی صفحات ضروری؛ از خانه و مارکت‌پلیس و جزئیات آیتم تا فلوی خرید، پروفایل کاربر، اتصال کیف پول و صفحه‌ی ۴۰۴. تجربه‌ای حرفه‌ای و آماده‌ی عرضه.",
    courseType: "ui",
    linkType: "figma",
    url: "https://www.figma.com/community/file/1548624750344389338/metamint-nft-marketplace",
    tags: ["UI Design", "NFT", "Marketplace", "Web3"],
    coverImage: "/images/student_work/news.png",
  },
];

// پروژه‌های منتخب صفحه‌ی اصلی — سه‌تای اول + نماپلاس، رگال، آیلتس
export const featuredProjects = ["sp1", "sp2", "sp3", "sp8", "sp10", "sp9"]
  .map((id) => studentProjects.find((p) => p.id === id))
  .filter((p): p is StudentProject => Boolean(p));

export const freeResources: FreeResource[] = [
  {
    id: "course-earning",
    type: "course",
    title: "شروع و کسب درآمد از UI/UX دیزاین",
    description:
      "شانزده قسمت ویدیویی از صفر: اینکه UI و UX دقیقاً چی هستن، شرح شغلی هرکدوم، باورهای نادرست این حوزه و راه‌های واقعی درآمد از استخدام تا فریلنسری و درآمد غیرفعال.",
    meta: "۱۶ ویدیو · رایگان",
    url: "https://t.me/mojtabaui/704",
    color: "#EEF3FF",
    accent: "#1d4ed8",
    emoji: "🎬",
  },
  {
    id: "course-smart-designer",
    type: "course",
    title: "دیزاینر پولساز = دیزاینر باهوش",
    description:
      "هفت روز، هفت جلسه‌ی ویس، هرکدوم مستقل: درآمد هوشمندانه، نمونه‌کار پولساز، گرفتن اولین پروژه، ساختن تجربه بدون پروژه‌ی واقعی و شرایط کار بین‌المللی.",
    meta: "۷ ویس · ۷ روز",
    url: "https://t.me/mojtabaui/611",
    color: "#F0FDF4",
    accent: "#16a34a",
    emoji: "🎧",
  },
  {
    id: "voice-ideation",
    type: "voice",
    title: "ایده‌یابی برای طراحان",
    description:
      "نکته‌های کلیدی برای پیدا کردن ایده‌ی طراحی. به درد طراح UI، گرافیک و سوشال مدیا می‌خوره.",
    meta: "ویس تلگرام",
    url: "https://t.me/mojtabaui/738",
    color: "#FFF0EE",
    accent: "#dc2626",
    emoji: "🎙",
  },
  {
    id: "voice-no-experience",
    type: "voice",
    title: "چطور بدون پروژه و سابقه کار مشغول بشیم؟",
    description:
      "چرا دیگه توی این حوزه سابقه‌ی کار قبلی شرط نیست، و اون اشتباهی که نمی‌ذاره هنوز مشغول بشی.",
    meta: "ویس تلگرام",
    url: "https://t.me/mojtabaui/754",
    color: "#FFF0EE",
    accent: "#dc2626",
    emoji: "🎙",
  },
  {
    id: "file-1",
    type: "file",
    image: "/images/free/50-styles.jpg",
    title: "۵۰ پرامپت طراحی پوستر",
    description: "۵۰ پرامپت آماده برای طراحی پوستر، هرکدوم با نمونه‌ی بصری که ببینی خروجی چه شکلیه.",
    meta: "PDF · ۵.۹ مگابایت",
    url: "/downloads/melina-50-ui-styles.pdf",
    color: "#F5F0FF",
    accent: "#7c5cfc",
    emoji: "🎨",
  },
  {
    id: "file-2",
    type: "file",
    image: "/images/free/700-chatgpt.jpg",
    title: "۷۰۰ پرامپت چت جی‌پی‌تی",
    description: "مجموعه‌ی ۷۰۰ پرامپت آماده که مستقیم کپی کنی و توی کارت استفاده کنی.",
    meta: "PDF · ۱.۵ مگابایت",
    url: "/downloads/melina-700-chatgpt.pdf",
    color: "#F0FDF4",
    accent: "#16a34a",
    emoji: "📋",
  },
  {
    id: "file-capsule",
    type: "course",
    icon: "book",
    cta: "دریافت کتابچه در تلگرام",
    title: "کتابچه کپسول UI/UX",
    description:
      "شروع سریع یادگیری: مقدمه و تاریخچه‌ی این حوزه، سیستمی که یه طراح لازم داره، و خلاصه‌ی هر مبحث UX و UI همراه با منابع یادگیری همون مبحث. از مقالات و تجربه‌ی خودم جمع شده.",
    meta: "کتابچه · تلگرام",
    url: "https://t.me/mojtabaui/643",
    color: "#FFF7ED",
    accent: "#ea580c",
    emoji: "📘",
  },
];
