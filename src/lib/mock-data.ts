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
  /** کمپینی که قیمتِ این دوره رو پایین آورده؛ applyCampaignPrice پرش می‌کنه */
  campaignId?: string;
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
  "پشتیبانی همیشگی از طریق تلگرام",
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
  { q: "فرق این دوره با نسخه بی‌نهایت چیه؟", a: "محتوای ویدیویی کاملاً یکسانه. این نسخه هم برنامه‌ی هفتگی داره و منتور هر هفته تسک‌هات رو چک می‌کنه. فرقش اینه که جلسه‌ی گروهی زنده نداره و بازبینی تسک‌ها جداگانه انجام می‌شه." },
  { q: "بعد از دوره چی می‌تونم انجام بدم؟", a: "پرتفولیو داری با ۵ پروژه واقعی. آماده‌ای برای ورود به بازار کار به عنوان طراح UI." },
];

const uxOfflineFAQs: FAQ[] = [
  { q: "آیا نیاز به تجربه قبلی در طراحی دارم؟", a: "نه. دوره از صفر مطلق شروع می‌شه. تنها چیزی که لازمه آشنایی پایه با کامپیوتره." },
  { q: "چه نرم‌افزاری نیاز دارم؟", a: "Figma، Miro و FigJam — هر سه نسخه رایگان دارن." },
  { q: "پشتیبانی ۱ ساله یعنی چی دقیقاً؟", a: "می‌تونی از طریق پشتیبانی تلگرام سوالاتت رو بپرسی و در طول ۱ سال پاسخ می‌گیری. سرعت پاسخ معمولاً ۲۴ تا ۴۸ ساعته." },
  { q: "آیا محتوا آپدیت می‌شه؟", a: "آره. هر بار که دوره آپدیت بشه، دسترسی به محتوای جدید برای همیشه رایگانه." },
  { q: "فرق این دوره با نسخه بی‌نهایت چیه؟", a: "محتوای ویدیویی کاملاً یکسانه. این نسخه هم برنامه‌ی هفتگی داره و منتور هر هفته تسک‌هات رو چک می‌کنه. فرقش اینه که جلسه‌ی گروهی زنده نداره و بازبینی تسک‌ها جداگانه انجام می‌شه." },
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
  "برنامه‌ی هفتگی؛ منتور هر هفته تسک‌هات رو چک می‌کنه",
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
    // ثبت‌نام بسته‌ست (۳۰ آذر ۱۴۰۵). برای باز کردن دوباره این خط رو بردار.
    comingSoon: true,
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
    // ثبت‌نام بسته‌ست (۳۰ آذر ۱۴۰۵). برای باز کردن دوباره این خط رو بردار.
    comingSoon: true,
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
      "همون محتوای دوره‌ی بی‌نهایت: ۵۵ ساعت ویدیو و ۵ پروژه‌ی واقعی، با برنامه‌ی هفتگی. منتور هر هفته تسک‌هات رو چک می‌کنه و یک سال پشتیبانی داری.",
    longDescription:
      "همون ویدیوها و پروژه‌های دوره‌ی بی‌نهایت. برنامه‌ی هفتگی داری و منتور هر هفته تسک‌هات رو چک می‌کنه و فیدبک می‌ده؛ کنارش یک سال پشتیبانی تلگرامی هم هست.",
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
      "همون محتوای دوره‌ی بی‌نهایت: ۳۵ ساعت ویدیو و ۲ پروژه‌ی واقعی، با برنامه‌ی هفتگی. منتور هر هفته تسک‌هات رو چک می‌کنه و یک سال پشتیبانی داری.",
    longDescription:
      "همون ویدیوها و پروژه‌های دوره‌ی بی‌نهایت. برنامه‌ی هفتگی داری و منتور هر هفته تسک‌هات رو چک می‌کنه و فیدبک می‌ده؛ کنارش یک سال پشتیبانی تلگرامی هم هست.",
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
    features: [
      "آموزش ویدیویی قدم‌به‌قدم، بدون برنامه‌ی هفتگی",
      "4 پروژه عملی در ویدیوها",
      "گروه دانشجویی دوره",
      "پشتیبانی ۱۲ ماهه از طریق تلگرام",
      "گواهی پایان دوره",
      "لایسنس اسپات پلیر بعد از خرید",
    ],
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
    features: [
      "آموزش ویدیویی قدم‌به‌قدم، بدون برنامه‌ی هفتگی",
      "2 پروژه عملی در ویدیوها",
      "گروه دانشجویی دوره",
      "پشتیبانی ۱۲ ماهه از طریق تلگرام",
      "گواهی پایان دوره",
      "لایسنس اسپات پلیر بعد از خرید",
    ],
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
    return type === "infinity" ? "Infinity" : type === "workshop" ? "Workshop" : "Video + mentor";
  }
  return type === "infinity" ? "بی‌نهایت" : type === "workshop" ? "کارگاه" : "ویدیویی + منتور";
}

/**
 * برچسبِ قالبِ یک دورهٔ مشخص. از بین دوره‌های ویدیویی فقط نسخه‌های UI و UX
 * برنامهٔ هفتگی و بازبینیِ منتور دارن؛ پرتفولیو و پروتوتایپ فقط ویدیو هستن.
 */
export function courseTypeLabel(course: Pick<Course, "slug" | "type">, lang: "fa" | "en" = "fa"): string {
  if (course.type === "offline" && !course.slug.endsWith("-offline")) return lang === "en" ? "Video" : "ویدیویی";
  return typeLabel(course.type, lang);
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

export interface ArticlePromo {
  /** متن دقیق تیتری که جعبه قبلش میاد، بدون «## » */
  before: string;
  title: string;
  body: string;
  /** اولی دکمهٔ اصلیه */
  links: { href: string; label: string }[];
}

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
  /** تاریخ آخرین بازنگری محتوا (شمسی، مثل date)؛ برای dateModified اسکیما */
  updated?: string;
  /** عنوان کوتاه برای نتیجهٔ گوگل (حدود ۵۵ حرف)؛ بدون اسم مدرسه. نبودش یعنی همون title */
  seoTitle?: string;
  /** جعبه‌های پیشنهاد وسط متن؛ هرکدوم درست قبل از تیتر `before` می‌شینه */
  promos?: ArticlePromo[];
  downloadFile?: { name: string; size: string; url: string };
}

// بدنهٔ مقاله‌های جدیدتر در src/lib/articles؛ فقط داده‌ست و تایپش رو از همین فایل می‌گیره.
import { decemberArticles } from "@/lib/articles";

export const articles: Article[] = [
  {
    "id": "25",
    "slug": "ai-website-design",
    "cover": "/images/articles/ai-website-design.jpg",
    "title": "طراحی سایت با هوش مصنوعی؛ از یک پرامپت تا سایت واقعی، قدم‌به‌قدم",
    "excerpt": "طراحی سایت با هوش مصنوعی حالا واقعاً کار می‌کنه، ولی نه همه‌جا. کدوم ابزار برای کدوم مرحله‌ست، مسیر کامل از بریف تا انتشار چیه، فارسی و راست‌به‌چپ رو چطور درست کنیم و کجا هنوز طراح لازمه.",
    "body": [
      "تا دو سال پیش، طراحی سایت با هوش مصنوعی بیشتر یک دموی جذاب توی توییتر بود: یک جمله می‌نوشتی و یک صفحه‌ی شلوغ و بی‌هویت تحویل می‌گرفتی. الان ماجرا فرق کرده. ابزارها می‌تونن از یک بریف درست، ساختار صفحه بچینن، رابط کاربری قابل ویرایش بسازن و حتی کد واقعی و قابل انتشار بنویسن. ولی هنوز هم بین «یک صفحه که خوب به نظر می‌رسه» و «سایتی که کار می‌کنه، فارسی رو درست نشون می‌ده و فروش می‌آره» فاصله‌ی زیادی هست. این مقاله درباره‌ی همین فاصله‌ست.",
      "اینجا قرار نیست فهرست بلندی از ابزارها ردیف کنیم. می‌خوایم ببینیم هوش مصنوعی دقیقاً کجای کار طراحی سایت به دردت می‌خوره، هر ابزار برای چه مرحله‌ایه، یک مسیر کامل از بریف تا انتشار چه شکلیه، و کجاها هنوز طراح لازمه. اگه دنبال فهرست کلی ابزارها برای همه‌ی کارهای طراحی هستی، [صفحه‌ی هوش مصنوعی برای طراح‌ها](/ai-for-designers) رو هم ببین.",
      "## طراحی سایت با هوش مصنوعی امروز چه کارهایی رو واقعاً خوب انجام می‌ده؟",
      "بیایم صادق باشیم. هوش مصنوعی در چهار کار واقعاً خوب شده و ارزش وقت گذاشتن داره:",
      "**نوشتن و مرتب کردن محتوا.** مدل‌های زبانی مثل Claude و ChatGPT در ساختن نقشه‌ی سایت (Sitemap)، پیشنهاد بخش‌های هر صفحه و نوشتن پیش‌نویس متن عالی‌ان. متنی که می‌دن پیش‌نویسه، ولی همین که صفحه‌ی سفید جلوت نباشه، نصف راهه.",
      "**ساختن نسخه‌ی اول رابط.** ابزارهایی مثل Google Stitch و Figma Make از یک توضیح متنی چند نسخه‌ی اولیه از صفحه می‌سازن. برای اینکه سریع چند جهت مختلف رو کنار هم ببینی و با کارفرما درباره‌ش حرف بزنی، فوق‌العاده‌ان.",
      "**تبدیل طرح به کد.** ابزارهایی مثل v0، Lovable و Bolt از توضیح یا اسکرین‌شات، کد واقعی می‌سازن که توی مرورگر اجرا می‌شه. برای پروتوتایپ تعاملی یا یک لندینگ ساده، فاصله‌ی ایده تا نسخه‌ی قابل‌کلیک رو از چند روز به چند ساعت رسوندن.",
      "**کارهای تکراری.** ساختن چند نسخه از یک بنر، نوشتن متن جایگزین تصویر، پیشنهاد عنوان و توضیح متا برای صفحه‌ها، تبدیل یک جدول به کامپوننت. این‌ها کارهایی‌ان که قبلاً وقت زیادی می‌گرفتن و حالا در چند دقیقه انجام می‌شن.",
      "و کجاها هنوز ضعیفه؟ در فهمیدن کسب‌وکار، در تصمیم‌گیری بین دو گزینه‌ی خوب، در ساختن هویت بصری متمایز، و (برای ما مهم‌تر از همه) در فارسی و راست‌به‌چپ. خروجی بیشتر این ابزارها شبیه هم‌دیگه‌ست، چون همه از الگوهای پرتکرار وب یاد گرفتن. اگه برندت باید متفاوت دیده بشه، این تفاوت رو خودت باید بسازی.",
      "## کدوم ابزار برای کدوم کار؟ مقایسه‌ی صادقانه",
      "ابزارها رو بر اساس کاری که انجام می‌دن دسته‌بندی کن، نه بر اساس اینکه کدوم معروف‌تره. تقریباً هیچ ابزاری همه‌ی مسیر رو خوب نمی‌ره.",
      "**Relume:** برای مرحله‌ی ساختار عالیه. از توضیح کسب‌وکار، نقشه‌ی سایت و وایرفریم بخش‌به‌بخش می‌سازه و خروجیش رو می‌شه به فیگما یا Webflow برد. اگه سایت‌های شرکتی و لندینگ طراحی می‌کنی، این ابزار سرعت مرحله‌ی معماری اطلاعات رو خیلی بالا می‌بره. ظاهر نهایی رو اما باید خودت بسازی.",
      "**Google Stitch:** ابزار تجربی گوگل که از متن یا تصویر، طرح رابط کاربری برای وب و موبایل می‌سازه و خروجی فیگما و کد هم می‌ده. برای تولید سریع چند ایده‌ی بصری مناسبه. طرح‌هاش تمیزن ولی معمولاً بی‌شخصیت؛ نقطه‌ی شروع خوبیه، نه نقطه‌ی پایان.",
      "**Figma Make و Figma AI:** اگه کارت توی فیگماست، این‌ها نزدیک‌ترین گزینه‌ان. Figma Make از پرامپت یا فریم‌های موجود، پروتوتایپ تعاملی می‌سازه. قابلیت‌های هوش مصنوعی داخل خود فیگما هم برای نام‌گذاری لایه‌ها، پر کردن محتوای نمونه و ساختن نسخه‌ی اولیه به کار میان. مزیت بزرگشون اینه که خروجی کنار دیزاین سیستم خودت می‌مونه.",
      "**Framer AI:** برای سایت‌های معرفی، پورتفولیو و لندینگ‌هایی که باید زیبا باشن و سریع منتشر بشن. از یک پرامپت صفحه‌ی اولیه می‌سازه و بعد همه‌چیز رو در یک ویرایشگر بصری تغییر می‌دی و از همون‌جا منتشر می‌کنی. کنترل طراحی بالایی داری و برای طراح‌هایی که کد نمی‌زنن انتخاب منطقیه.",
      "**v0:** محصول Vercel که از توضیح یا تصویر، کامپوننت و صفحه با React و Tailwind می‌سازه. کدش تمیز و استاندارده و اگه قراره یک برنامه‌نویس ادامه‌ی کار رو بگیره، بهترین نقطه‌ی تحویله.",
      "**Lovable و Bolt:** این دو یک قدم جلوتر می‌رن و اپلیکیشن کامل‌تر می‌سازن: چند صفحه، فرم، اتصال به دیتابیس. برای ساختن نسخه‌ی اولیه‌ی یک محصول (MVP) یا ابزار داخلی عالی‌ان. برای سایت معرفی ساده، معمولاً بیش از نیازن.",
      "**Wix و Webflow با هوش مصنوعی:** سایت‌سازهایی که قابلیت‌های هوش مصنوعی بهشون اضافه شده. Wix برای کسب‌وکارهای کوچیکی که می‌خوان خودشون سایت رو مدیریت کنن ساده‌تره. Webflow کنترل حرفه‌ای‌تری روی طراحی و سئو می‌ده ولی منحنی یادگیری بیشتری داره.",
      "پس جواب کوتاه به سؤال «بهترین هوش مصنوعی برای طراحی سایت کدومه؟» اینه: بستگی داره سایتت چیه و ادامه‌ی کار دست کیه. برای لندینگ و پورتفولیو Framer، برای ساختار Relume، برای ایده‌ی بصری Stitch و Figma Make، و برای کد v0 یا Lovable. ما در [مقاله‌ی ابزارهای هوش مصنوعی برای طراح‌ها](/articles/ai-tools-for-designers) این‌ها رو مرحله‌به‌مرحله بازتر کردیم.",
      "## مسیر کامل طراحی سایت با هوش مصنوعی، قدم‌به‌قدم",
      "این مسیر رو روی پروژه‌های واقعی امتحان کردیم. ترتیبش مهمه: بیشتر شکست‌ها از اینجا میاد که آدم‌ها از قدم چهارم شروع می‌کنن.",
      "**قدم ۱: بریف رو بنویس، نه پرامپت رو.** قبل از اینکه به هیچ ابزاری دست بزنی، بدون کسب‌وکار کیه، مخاطب کیه، سایت قراره چه کاری انجام بده و موفقیت یعنی چی. «سایت شیک برای کافه» بریف نیست. «سایتی که مشتری‌های محله ساعت کاری و منو رو ببینن و میز رزرو کنن، با حس گرم و دست‌ساز» بریفه. اگه برای مشتری کار می‌کنی، [فرم بریف کارفرما](/tools/client-brief) همه‌ی این سؤال‌ها رو مرتب ازش می‌پرسه. اگه فقط می‌خوای تمرین کنی، [بریف‌ساز](/tools/brief-generator) یک پروژه‌ی تمرینی کامل بهت می‌ده.",
      "**قدم ۲: نقشه‌ی سایت و محتوا با مدل زبانی.** بریف رو به Claude یا ChatGPT بده و ازش بخواه نقشه‌ی سایت و بخش‌های هر صفحه رو پیشنهاد بده. یک پرامپت نمونه: «تو یک معمار اطلاعات باتجربه‌ای. بر اساس این بریف، نقشه‌ی سایت رو با حداکثر ۶ صفحه پیشنهاد بده. برای صفحه‌ی اصلی بخش‌ها رو به ترتیب بنویس و برای هر بخش هدفش رو در یک جمله توضیح بده. Hero، Social proof و CTA رو فراموش نکن. اگه اطلاعاتی کمه، قبل از جواب ازم بپرس.» آخرین جمله مهمه: مدل رو مجبور می‌کنه به‌جای حدس زدن، سؤال بپرسه.",
      "بعد متن هر بخش رو بنویس. متن رو قبل از طراحی آماده کن، چون طراحی با متن واقعی خیلی دقیق‌تر از طراحی با لورم ایپسومه. برای پرامپت‌نویسی بهتر، [مقاله‌ی پرامپت‌نویسی برای طراح‌ها](/articles/prompting-for-designers) و [کتابخونه‌ی پرامپت‌های آماده](/tools/prompts) رو ببین.",
      "**قدم ۳: وایرفریم.** با Relume یا حتی با دست، ساختار هر صفحه رو بچین. این مرحله رو جدی بگیر: اگه ساختار غلط باشه، هیچ رنگ و فونتی نجاتش نمی‌ده. وایرفریم رو به کارفرما نشون بده و تأیید بگیر، قبل از اینکه وقتت رو روی جزئیات بصری بذاری.",
      "**قدم ۴: تولید رابط کاربری.** حالا سراغ Stitch، Figma Make یا Framer برو. یک پرامپت خوب برای این مرحله: «یک صفحه‌ی اصلی برای کافه‌ی محلی طراحی کن. جهت صفحه RTL و زبان فارسیه. سبک: گرم، دست‌ساز، با رنگ‌های کرم و قهوه‌ای و یک رنگ تأکیدی سبز زیتونی. بخش‌ها به ترتیب: Hero با عکس فضای کافه و دکمه‌ی رزرو، منوی پرفروش‌ها به‌صورت کارت، ساعت کاری و نقشه، نظر مشتری‌ها، Footer با شبکه‌های اجتماعی. فاصله‌ها سخاوتمندانه، تایپوگرافی بزرگ، بدون گرادیانت و بدون سایه‌ی سنگین.» هر چی دقیق‌تر بگی چه چیزی نمی‌خوای، خروجی کمتر شبیه بقیه‌ی سایت‌ها می‌شه.",
      "از هر ابزار چند نسخه بگیر و بهترین ایده‌ها رو از هر کدوم جدا کن. هدف این مرحله پیدا کردن جهته، نه طرح نهایی.",
      "**قدم ۵: ویرایش در فیگما.** اینجا کار طراح شروع می‌شه. طرح انتخابی رو به فیگما بیار و درستش کن: دیزاین سیستم بساز، فاصله‌ها رو یکدست کن، فونت فارسی درست بذار، حالت‌های مختلف دکمه و فرم رو اضافه کن، نسخه‌ی موبایل رو جدی طراحی کن. خروجی ابزارهای هوش مصنوعی معمولاً در همین جزئیات می‌لنگه و همین جزئیاته که سایت حرفه‌ای رو از سایت معمولی جدا می‌کنه.",
      "**قدم ۶: ساختن.** سه راه داری. اگه سایت معرفیه و می‌خوای خودت مدیریتش کنی، طرح رو در Framer یا Webflow بساز. اگه برنامه‌نویس داری، کامپوننت‌ها رو با v0 بساز و تحویل بده. اگه به منطق بیشتری نیاز داری (فرم رزرو، پنل مدیریت)، Lovable یا Bolt نسخه‌ی اول رو سریع می‌سازن، ولی قبل از انتشار حتماً یک برنامه‌نویس کد رو بررسی کنه. یک پرامپت نمونه برای v0: «این طرح رو به یک صفحه‌ی React با Tailwind تبدیل کن. کل صفحه dir=rtl باشه، از logical properties مثل ms و pe استفاده کن نه ml و pr، فونت Vazirmatn، اعداد فارسی، و همه‌ی تصاویر alt فارسی داشته باشن. کامپوننت‌ها جدا و قابل استفاده‌ی دوباره باشن.»",
      "**قدم ۷: انتشار و تست.** قبل از انتشار، سایت رو روی گوشی واقعی باز کن، فرم‌ها رو پر کن، سرعت رو با PageSpeed Insights بسنج و متن‌ها رو یک بار با صدای بلند بخون. هوش مصنوعی خطاهای ظریف زیادی جا می‌ذاره که فقط با دیدن واقعی پیدا می‌شن.",
      "## مشکلات فارسی و راست‌به‌چپ، و راه‌حلشون",
      "تقریباً همه‌ی این ابزارها اول برای انگلیسی ساخته شدن. این‌ها رایج‌ترین مشکلاتیه که در طراحی سایت با AI برای فارسی می‌بینی:",
      "**فونت.** خروجی پیش‌فرض یا فونت فارسی نداره یا از فونت سیستم استفاده می‌کنه که روی هر دستگاه یک شکل دیده می‌شه. همیشه فونت رو صریح مشخص کن و فایلش رو خودت بارگذاری کن. برای انتخاب فونت مناسب، [فهرست فونت‌های فارسی](/resources/persian-fonts) رو ببین؛ وزیرمتن یک انتخاب امن و رایگانه.",
      "**جهت.** خیلی وقت‌ها جهت متن درسته ولی چیدمان نه: منو سمت چپه، آیکون فلش برعکسه، اسلایدر از چپ شروع می‌شه. در پرامپت صریح بنویس که کل صفحه RTL باشه و بعد آیکون‌های جهت‌دار رو یکی‌یکی چک کن. در [مقاله‌ی نکته‌های طراحی راست‌به‌چپ](/articles/rtl-design-tips) دقیق گفتیم چه چیزی آینه می‌شه و چه چیزی نه.",
      "**اعداد.** قیمت، تاریخ و شماره تلفن معمولاً با ارقام انگلیسی میان یا جای جداکننده‌ی هزارگان اشتباهه. تصمیم بگیر کجا ارقام فارسی می‌خوای و کجا انگلیسی (مثلاً شماره کارت و کد تخفیف معمولاً انگلیسی بهترن) و همین رو در پرامپت بنویس.",
      "**متن.** متن فارسی تولیدشده گاهی ترجمه‌ای و خشکه، نیم‌فاصله نداره، یا لحنش با برند جور نیست. متن رو همیشه یک آدم فارسی‌زبان بازنویسی کنه. یک «می‌شود» به‌جای «می‌شه» یا برعکس، کل حس برند رو عوض می‌کنه.",
      "## دسترسی از ایران",
      "بیشتر این سرویس‌ها کاربران ایران رو محدود کردن یا پرداخت با کارت ایرانی رو قبول نمی‌کنن. طراح‌ها معمولاً برای پرداخت از سرویس‌های واسط استفاده می‌کنن و برای دسترسی به ابزار ابزارهای تغییر IP. این مسیرها ریسک دارن: حساب ممکنه بسته بشه و پروژه‌ای که داخلش ساختی از دسترس خارج بشه. دو توصیه‌ی عملی: کار مهم رو فقط داخل یک سرویس نگه ندار و مرتب خروجی بگیر (فایل فیگما، کد، متن‌ها)، و قبل از اینکه کل پروژه‌ی یک مشتری رو به یک ابزار گره بزنی، مطمئن شو اگه دسترسی‌ت قطع شد، کار قابل ادامه‌ست. برای میزبانی سایت نهایی هم اگه مخاطبت داخل ایرانه، سرعت باز شدن از داخل کشور رو حتماً تست کن.",
      "## سئوی سایتی که با هوش مصنوعی ساختی",
      "گوگل با محتوای تولیدشده با هوش مصنوعی مشکلی نداره، با محتوای بی‌ارزش مشکل داره. سایتی که همه‌ی متن‌هاش کلی و تکراریه، چه آدم نوشته باشه چه ماشین، رتبه نمی‌گیره. چند نکته که در سایت‌های ساخته‌شده با این ابزارها زیاد جا می‌افته:",
      "**عنوان و توضیح متا** برای هر صفحه جدا و دقیق نوشته بشه، نه یک متن تکراری برای همه. **ساختار تیترها** منطقی باشه: یک H1 در هر صفحه و بعد H2 و H3 به ترتیب. ابزارهای خودکار گاهی تیتر رو فقط برای اندازه‌ی بزرگ انتخاب می‌کنن. **سرعت** رو بسنج: تصاویر سنگین و انیمیشن‌های زیاد، رایج‌ترین دلیل کندی این سایت‌هاست. **متن جایگزین تصاویر** فارسی و توصیفی باشه. و مهم‌تر از همه، **محتوای واقعی و متمایز**: تجربه، عکس واقعی، نمونه‌کار، نظر مشتری. همین چیزهاییه که هوش مصنوعی نمی‌تونه از خودش بسازه و گوگل هم دنبال همین‌هاست.",
      "## کی هنوز طراح لازمه؟",
      "سؤال درست این نیست که «هوش مصنوعی جای طراح رو می‌گیره یا نه»، سؤال اینه که در این پروژه کدوم تصمیم‌ها مهمه. برای یک صفحه‌ی ساده‌ی معرفی کسب‌وکار کوچیک، ابزارهای هوش مصنوعی به‌تنهایی نتیجه‌ی قابل قبولی می‌دن. ولی وقتی برند باید متمایز باشه، وقتی سایت قراره بفروشه و هر درصد نرخ تبدیل مهمه، وقتی محصول پیچیده‌ست و کاربرها مسیرهای مختلف دارن، یا وقتی دسترس‌پذیری و فارسی درست اهمیت داره، طراح نقش اصلی رو داره.",
      "تغییر واقعی اینه که طراحی که این ابزارها رو بلده، کاری که قبلاً دو هفته طول می‌کشید رو در چند روز تحویل می‌ده و وقتش رو روی تصمیم‌های مهم می‌ذاره. کارفرماها هم کم‌کم همین رو انتظار دارن. اگه می‌خوای این مسیر رو جدی و روی یک پروژه‌ی واقعی یاد بگیری، [دوره‌ی روبوتایپ](/courses/robotype) در هفت فصل از اولین پرامپت تا محصولی که خودت می‌سازی و منتشر می‌کنی پیش می‌ره، با Claude، ChatGPT، Codex و Figma AI.",
      "## اشتباه‌های رایج",
      "**شروع از ابزار به‌جای مسئله.** اول بریف، بعد ابزار. ابزار خوب با ورودی بد، خروجی بد می‌ده.",
      "**قبول کردن اولین خروجی.** نسخه‌ی اول تقریباً همیشه معمولیه. چند نسخه بگیر، مقایسه کن و ترکیب کن.",
      "**نادیده گرفتن موبایل.** بیشتر بازدید سایت‌های فارسی از موبایله، ولی خیلی از این ابزارها اول دسکتاپ می‌سازن. نسخه‌ی موبایل رو جدا بررسی و اصلاح کن.",
      "**تحویل کد بدون بازبینی.** کد تولیدشده ممکنه کار کنه ولی امن یا قابل نگهداری نباشه، به‌خصوص وقتی فرم و دیتابیس داره. قبل از انتشار، یک آدم فنی ببینه.",
      "**همه‌چیز در یک سرویس.** اگه دسترسی قطع بشه یا اشتراک تموم بشه، نباید کل پروژه از دست بره. از هر مرحله خروجی نگه دار.",
      "**فراموش کردن هویت.** سایتی که شبیه هزار سایت دیگه‌ست، دیده نمی‌شه. رنگ، تایپوگرافی، عکس و لحن برند رو خودت تعیین کن و به ابزار دیکته کن.",
      "## سؤال‌های رایج",
      "**آیا هوش مصنوعی می‌تونه سایت کامل طراحی کنه؟** برای یک سایت ساده‌ی معرفی، بله، نسخه‌ای قابل انتشار می‌سازه. ولی برای سایتی که هویت متمایز، فارسی درست، سئوی خوب و تجربه‌ی کاربری دقیق می‌خواد، خروجی هوش مصنوعی نقطه‌ی شروعه و هنوز به تصمیم‌ها و اصلاح‌های طراح نیاز داره.",
      "**بهترین هوش مصنوعی برای طراحی سایت کدومه؟** یک ابزار برای همه‌چیز وجود نداره. برای لندینگ و پورتفولیو Framer AI، برای ساختار و وایرفریم Relume، برای ایده‌ی بصری Google Stitch و Figma Make، و برای ساختن کد v0، Lovable یا Bolt انتخاب‌های خوبی‌ان. انتخاب به نوع سایت و کسی که ادامه‌ی کار دستشه بستگی داره.",
      "**طراحی سایت با هوش مصنوعی رایگانه؟** بیشتر این ابزارها نسخه‌ی رایگان یا اعتبار اولیه دارن که برای امتحان کردن کافیه، ولی برای انتشار سایت روی دامنه‌ی خودت یا استفاده‌ی جدی معمولاً اشتراک پولی لازمه. پرداخت از ایران هم محدودیت داره، پس قبل از شروع پروژه‌ی واقعی تکلیف هزینه و دسترسی رو روشن کن.",
      "**برای ساخت سایت با هوش مصنوعی باید برنامه‌نویسی بلد باشم؟** نه. با Framer، Wix یا Webflow بدون کدنویسی سایت می‌سازی و منتشر می‌کنی. ولی اگه از ابزارهای کدساز مثل v0 و Lovable استفاده می‌کنی، آشنایی پایه با HTML و CSS کمک می‌کنه خطاها رو بفهمی و درستشون کنی.",
      "**سایتی که با هوش مصنوعی ساخته شده توی گوگل رتبه می‌گیره؟** ابزار ساخت مهم نیست، کیفیت مهمه. اگه محتوا اصیل و مفید باشه، عنوان‌ها و توضیحات متا درست نوشته بشن، سایت سریع باشه و روی موبایل خوب کار کنه، شانس رتبه گرفتن مثل هر سایت دیگه‌ایه."
    ],
    "date": "۱۴۰۵/۰۹/۲۶",
    "readTime": 13,
    "tags": [
      "AI",
      "Web Design",
      "No-code"
    ],
    "category": "هوش مصنوعی",
    "color": "#F3F0FF",
    "accent": "#7c3aed"
  },
  // مقاله‌ی بالا کاور داره و featured صفحه‌ی مقالات می‌مونه؛ جدیدها بلافاصله بعدش.
  ...decemberArticles,
  {
    "id": "24",
    "slug": "usability-testing-guide",
    "cover": "/images/articles/usability-testing-guide.jpg",
    "title": "تست کاربردپذیری با ۵ کاربر؛ راهنمای گام‌به‌گام از تسک تا گزارش",
    "excerpt": "برای پیدا کردن بیشتر مشکل‌های یک طرح، آزمایشگاه و بودجه‌ی بزرگ لازم نیست. با پنج کاربر، چند تسک خوب و یک سناریوی ساده می‌شه کلی چیز یاد گرفت. ولی قانون ۵ کاربر شرط‌هایی داره که باید بدونی.",
    "body": [
      "تست کاربردپذیری یعنی تماشا کردن آدم‌های واقعی در حالی که با طرح یا محصولت یک کار واقعی رو انجام می‌دن. نه نظرسنجی، نه پرسیدن «خوشت اومد؟»، بلکه دیدن اینکه کجا مکث می‌کنن، کجا اشتباه می‌زنن و کجا کلاً گیر می‌کنن. هیچ مقدار بحث در تیم جای بیست دقیقه دیدن یک کاربر واقعی رو نمی‌گیره.",
      "خیلی از تیم‌ها تست رو عقب می‌ندازن چون فکر می‌کنن پرهزینه و پیچیده‌ست. این راهنما نشون می‌ده چطور با پنج کاربر، یک لپ‌تاپ و یک روز کاری یک تست قابل اتکا اجرا کنی، و کجا این روش کافی نیست.",
      "## قانون ۵ کاربر از کجا اومده",
      "سال ۲۰۰۰ یاکوب نیلسن مقاله‌ای با عنوان «چرا فقط به ۵ کاربر برای تست نیاز داری» منتشر کرد. استدلالش بر پایه‌ی مدلی بود که با تامس لنداور ساخته بودن: هر کاربر بخشی از مشکل‌ها رو پیدا می‌کنه، کاربرهای بعدی بیشتر همون مشکل‌ها رو تکرار می‌کنن، و بعد از حدود پنج نفر، بیشتر مشکل‌های رایج پیدا شده‌ن. عدد معروفی که از این مدل میاد حدود ۸۵ درصده.",
      "ولی پیام اصلی نیلسن «فقط ۵ نفر تست کن» نبود، بلکه این بود: **به جای یک تست بزرگ، چند تست کوچیک پشت سر هم انجام بده.** با بودجه‌ی پونزده کاربر، سه دور تست پنج‌نفره بکن. دور اول مشکل‌ها رو پیدا می‌کنی، اصلاح می‌کنی، دور دوم می‌بینی اصلاح‌ها کار کرده یا نه و مشکل‌های عمیق‌تری که قبلاً پشت مشکل‌های بزرگ پنهان بودن پیدا می‌شن.",
      "## کجا ۵ کاربر کافی نیست",
      "**وقتی گروه‌های کاربری خیلی متفاوت داری.** اگر اپت هم برای مشتری‌هاست هم برای فروشنده‌ها، این دو گروه کارهای متفاوتی انجام می‌دن و هر کدوم باید جدا تست بشن. برای هر گروه سه چهار نفر معمولاً کافیه. پرسوناهات اینجا کمک می‌کنن گروه‌ها رو تعریف کنی؛ اگر پرسونا نداری، [راهنمای ساختن پرسونا](/articles/persona-guide) رو ببین.",
      "**وقتی عدد می‌خوای.** تست پنج‌نفره کیفیه: می‌گه چه مشکلی هست و چرا، ولی نمی‌گه چند درصد کاربرها گیر می‌کنن یا نسخه‌ی A بهتر از B ـه. برای سنجش عددی مثل نرخ موفقیت یا زمان انجام تسک با دقت آماری، نمونه‌ی خیلی بزرگ‌تری لازمه؛ معمولاً ده‌ها نفر.",
      "**وقتی مشکل‌ها نادرن.** مدل پنج‌نفره برای مشکل‌هایی خوب کار می‌کنه که بخش قابل توجهی از کاربرها باهاشون روبه‌رو می‌شن. اگر دنبال مشکلی هستی که فقط برای درصد کمی از کاربرها پیش میاد (مثلاً یک حالت خاص پرداخت)، با پنج نفر احتمالاً نمی‌بینیش.",
      "## قدم اول: هدف تست رو بنویس",
      "قبل از هر چیز در یک یا دو جمله بنویس می‌خوای چی رو یاد بگیری. «ببینیم اپ خوبه یا نه» هدف نیست. «ببینیم کاربرهای جدید می‌تونن بدون کمک اولین سفارششون رو ثبت کنن یا نه، و کجای مسیر پرداخت گیر می‌کنن» هدفه. هدف مشخص می‌کنه کدوم صفحه‌ها رو تست کنی، کیا رو دعوت کنی و چه تسک‌هایی بنویسی.",
      "تست رو می‌شه روی هر چیزی انجام داد: اسکچ کاغذی، پروتوتایپ فیگما، نسخه‌ی آزمایشی یا محصول منتشرشده. هر چه زودتر تست کنی، اصلاح ارزون‌تره. پروتوتایپ فیگما برای بیشتر تست‌ها کافیه، به شرطی که مسیرهایی که تسک‌ها لازم دارن واقعاً کلیک بخورن.",
      "## قدم دوم: تسک‌های خوب بنویس",
      "تسک قلب تسته. تسک خوب یک هدف واقعی رو توصیف می‌کنه، نه مراحل رو. بد: «روی دکمه‌ی سبد خرید بزن و گزینه‌ی پرداخت رو انتخاب کن.» خوب: «یک کیف مدرسه برای خواهرزاده‌ت می‌خوای، زیر یک میلیون تومن. پیداش کن و سفارشش رو تا مرحله‌ی پرداخت جلو ببر.»",
      "در متن تسک از کلمه‌هایی که روی رابط نوشته شده استفاده نکن. اگر دکمه‌ت «افزودن به سبد» ـه و تسک می‌گه «به سبد اضافه‌ش کن»، کاربر فقط داره کلمه‌ها رو پیدا می‌کنه، نه اینکه رابط رو بفهمه. تسک‌ها رو واقعی و آشنا بنویس، با جزئیاتی که کاربر بتونه خودش رو جای اون آدم بذاره.",
      "برای یک جلسه‌ی ۴۵ دقیقه‌ای معمولاً سه تا پنج تسک کافیه. تسک‌ها رو از ساده به پیچیده بچین تا شرکت‌کننده اول اعتمادبه‌نفس بگیره. برای هر تسک از قبل مشخص کن «موفقیت» یعنی چی، تا بعداً سر نتیجه بحث نکنید.",
      "## قدم سوم: سناریوی جلسه",
      "یک متن ثابت برای شروع جلسه بنویس و برای همه یکسان بخونش. این متن باید چند چیز رو بگه: ما داریم طرح رو تست می‌کنیم نه تو رو، هیچ جواب غلطی وجود نداره، اگر جایی گیر کردی تقصیر طراحیه نه تو، و لطفاً موقع کار بلند فکر کن. اگر جلسه ضبط می‌شه، قبلش اجازه بگیر و بگو ضبط فقط برای تیم داخلیه.",
      "**بلند فکر کردن (Think-Aloud)** مهم‌ترین تکنیک این تسته. از شرکت‌کننده می‌خوای هرچی به ذهنش می‌رسه بگه: دنبال چی می‌گرده، چی انتظار داره و چی براش عجیبه. بیشتر آدم‌ها چند دقیقه اول یادشون می‌ره؛ با یک جمله‌ی ساده مثل «الان به چی فکر می‌کنی؟» یادآوری کن.",
      "در طول جلسه کمترین دخالت رو داشته باش. وقتی کاربر می‌پرسه «اینجا باید چی‌کار کنم؟» جواب نده؛ بپرس «فکر می‌کنی باید چی‌کار کنی؟» وقتی گیر کرده و ساکته، چند ثانیه صبر کن. سکوت ناخوشایندِ تو، اغلب مفیدترین لحظه‌ی تسته. فقط وقتی کاملاً بن‌بست شد و ادامه‌ی تست غیرممکنه کمکش کن، و یادداشت کن که اونجا کمک لازم شد.",
      "آخر جلسه چند سؤال کلی بپرس: سخت‌ترین بخش کدوم بود؟ اگر یک چیز رو می‌تونستی عوض کنی چی بود؟ اگر عدد هم می‌خوای، پرسش‌نامه‌ی استاندارد SUS (مقیاس کاربردپذیری سیستم) ده سؤال کوتاه داره و نمره‌ای از صفر تا صد می‌ده که بین دورهای تست قابل مقایسه‌ست. فقط یادت باشه با پنج نفر این عدد فقط یک نشونه‌ست.",
      "## حضوری یا از راه دور",
      "**تست حضوری** بیشترین اطلاعات رو می‌ده: حالت صورت، مکث‌ها و اینکه کاربر گوشی رو چطور دست می‌گیره. برای اپ موبایل، شرکت‌کننده بهتره با گوشی خودش کار کنه و تو صفحه رو با اشتراک‌گذاری صفحه یا یک دوربین ساده ببینی.",
      "**تست از راه دور با ناظر** (Moderated Remote) با یک تماس تصویری و اشتراک صفحه انجام می‌شه. ارزون‌تر و سریع‌تره و شرکت‌کننده در محیط طبیعی خودشه. از ابزاری استفاده کن که شرکت‌کننده بدون نصب برنامه‌ی جدید یا دردسر اینترنت بتونه وصل بشه؛ برای کاربر ایرانی، اتصال پایدار از خود ابزار مهم‌تره. قبل از جلسه یک تست اتصال کوتاه بگیر.",
      "**تست بدون ناظر** (Unmoderated) یعنی شرکت‌کننده تسک‌ها رو خودش انجام می‌ده و ضبط می‌شه. برای تعداد بیشتر خوبه، ولی نمی‌تونی سؤال پیگیری بپرسی. برای اولین تست‌ها، روش با ناظر رو پیشنهاد می‌کنیم.",
      "## پیدا کردن شرکت‌کننده در ایران",
      "شرکت‌کننده باید شبیه کاربرهای واقعی باشه، نه همکار و دوست طراح. اگر محصول مشتری داره، از فهرست مشتری‌ها شروع کن. اگر نه، استوری اینستاگرام، کانال‌های تلگرامی مرتبط و گروه‌های تخصصی منابع خوبی‌ان. یک پرسش‌نامه‌ی کوتاه غربالگری بذار که مطمئن شی آدم مناسب انتخاب می‌کنی؛ مثلاً «در شش ماه گذشته چند بار بلیت قطار آنلاین خریدی؟»",
      "وقت آدم‌ها رو جبران کن: کارت هدیه، شارژ، کد تخفیف یا اشتراک رایگان. مبلغش لازم نیست زیاد باشه، ولی نشون می‌ده براش احترام قائلی. همیشه یکی دو نفر اضافه هماهنگ کن، چون معمولاً یک نفر نمیاد. و از هر شرکت‌کننده فقط اطلاعاتی بگیر که لازمه.",
      "## تحلیل: از یادداشت به یافته",
      "بهتره یک نفر جلسه رو هدایت کنه و یک نفر دیگه یادداشت برداره. یادداشت‌ها باید مشاهده باشن، نه تفسیر: «سه بار دنبال دکمه‌ی پرداخت گشت و بالای صفحه رو نگاه کرد» بهتر از «دکمه‌ی پرداخت بده»ـه. بعد از هر جلسه ده دقیقه وقت بذار و مهم‌ترین چیزها رو تا تازه‌ست بنویس.",
      "بعد از همه‌ی جلسه‌ها، مشاهده‌ها رو کنار هم بذار و مشکل‌های تکراری رو پیدا کن. برای هر مشکل بنویس چند نفر از پنج نفر باهاش روبه‌رو شدن و چقدر جدیه. یک مقیاس ساده‌ی جدیت کافیه: **بحرانی** (کاربر نمی‌تونه تسک رو تموم کنه)، **جدی** (تموم می‌کنه ولی با سختی یا اشتباه)، **جزئی** (کمی کندش می‌کنه). مشکل‌هایی که هم جدی‌ان و هم تکراری، اول اصلاح می‌شن.",
      "خیلی وقت‌ها مشکل‌ها ریشه‌ی مشترک دارن. مثلاً سه مشکل جدا در صفحه‌های مختلف ممکنه از یک برچسب مبهم بیان. اینجا قانون‌های UX مثل [قانون جیکوب](/tools/ux-laws/jakobs-law) یا [بار شناختی](/tools/ux-laws/cognitive-load) کمک می‌کنن توضیح بدی چرا کاربر این‌طوری رفتار کرده و راه‌حل بهتری پیدا کنی.",
      "## گزارش: کوتاه، قابل اقدام",
      "گزارش طولانی کسی نمی‌خونه. یک گزارش خوب این‌ها رو داره: هدف تست و تسک‌ها در چند خط، خلاصه‌ی سه تا پنج یافته‌ی مهم در صفحه‌ی اول، و برای هر یافته شرح مشکل، تعداد شرکت‌کننده‌هایی که باهاش روبه‌رو شدن، میزان جدیت، یک نقل‌قول یا کلیپ کوتاه، و پیشنهاد اصلاح.",
      "کلیپ‌های کوتاه از لحظه‌هایی که کاربر گیر کرده، از هر استدلالی قانع‌کننده‌ترن. اگر مدیر یا کارفرما فقط یک دقیقه وقت داره، همون کلیپ رو نشونش بده. یافته‌های مثبت رو هم بنویس، تا تیم بدونه چی رو نباید در اصلاح‌ها خراب کنه.",
      "## برای نمونه‌کار",
      "یک تست کاربردپذیری کوچیک و واقعی، کیس‌استادی رو از «این طرح منه» به «این‌ها تصمیم‌ها و نتیجه‌شونه» تبدیل می‌کنه. نسخه‌ی قبل و بعد از اصلاح، به همراه مشکلی که تست نشونت داده، یکی از قوی‌ترین بخش‌هاییه که می‌تونی نشون بدی. اگر پروژه نداری، از [بریف‌ساز طراحی](/tools/brief-generator) یک پروژه‌ی تمرینی بگیر و همین فرایند رو روش اجرا کن.",
      "پایه‌های تحقیق و تست رو در [مبانی تحقیق کاربر](/articles/user-research-basics) و [آموزش متنی UX](/learn/ux) هم مرور کن. برای اجرای یک پروژه‌ی کامل با بازبینی منتور، [دوره‌های ملینا](/courses) رو ببین.",
      "## سؤال‌های رایج",
      "**واقعاً ۵ کاربر کافیه؟** برای پیدا کردن مشکل‌های رایج یک گروه کاربری مشابه، معمولاً بله، به‌خصوص اگر تست رو چند دور تکرار کنی. برای چند گروه متفاوت یا وقتی عدد دقیق آماری می‌خوای، کافی نیست.",
      "**هر جلسه چقدر طول بکشه؟** بین ۳۰ تا ۶۰ دقیقه. بیشتر از یک ساعت، شرکت‌کننده خسته می‌شه و کیفیت داده پایین میاد.",
      "**می‌تونم دوست‌ها و همکارها رو تست کنم؟** بهتره نه. همکارها اصطلاحات رو می‌دونن و دوست‌ها معمولاً مؤدب‌تر از اونی‌ان که بگن کجا گیر کردن. شرکت‌کننده باید شبیه کاربر واقعی باشه.",
      "**تست روی پروتوتایپ فیگما معتبره؟** بله، تا وقتی مسیرهای لازم برای تسک‌ها کار کنه. خیلی از مشکل‌های جریان و برچسب‌ها خیلی قبل از کدنویسی پیدا می‌شن.",
      "**تست کاربردپذیری با نظرسنجی چه فرقی داره؟** نظرسنجی می‌پرسه آدم‌ها چی فکر می‌کنن؛ تست کاربردپذیری می‌بینه چی‌کار می‌کنن. این دو تا اغلب با هم فرق دارن."
    ],
    "date": "۱۴۰۵/۰۹/۲۵",
    "readTime": 12,
    "tags": [
      "Usability Testing",
      "UX Research",
      "UX"
    ],
    "category": "تجربه کاربری",
    "color": "#F0FDFA",
    "accent": "#0d9488"
  },
  {
    "id": "23",
    "slug": "persona-guide",
    "cover": "/images/articles/persona-guide.jpg",
    "title": "پرسونا چیست و چطور با داده‌ی واقعی بسازیمش",
    "excerpt": "پرسونایی که فقط اسم، سن، عکس استوک و «عاشق قهوه‌ست» داره به هیچ دردی نمی‌خوره. یاد بگیر پرسونای فرضی و تحقیقاتی چه فرقی دارن، داده رو از کجا بیاری، چه فیلدهایی واقعاً لازمه و چطور پرسونا رو با Jobs to be Done ترکیب کنی.",
    "body": [
      "تقریباً هر نمونه‌کار UX یک اسلاید پرسونا داره: عکس یک آدم خندون، اسم، سن، شغل، چند جمله درباره‌ی علاقه‌هاش و یک نقل‌قول. بیشترشون رو اگر از کیس‌استادی حذف کنی هیچ تصمیمی عوض نمی‌شه. همین نشون می‌ده اون پرسونا ابزار تصمیم‌گیری نبوده، تزئین بوده.",
      "پرسونا وقتی ارزش داره که تیم رو وادار کنه به یک آدم مشخص فکر کنه و بحث‌های «به نظر من کاربر این رو دوست داره» رو تموم کنه. این مقاله توضیح می‌ده پرسونای خوب از چی ساخته می‌شه، داده‌ش رو از کجا بیاری، و چطور ازش در تصمیم‌های واقعی طراحی استفاده کنی.",
      "## پرسونا دقیقاً چیه",
      "پرسونا توصیف یک کاربر نمونه‌ست که الگوهای مشترک یک گروه از کاربرهای واقعی رو در قالب یک آدم خلاصه می‌کنه. این مفهوم رو آلن کوپر در اواخر دهه‌ی نود میلادی در کتاب The Inmates Are Running the Asylum مطرح کرد. هدفش این بود که طراح‌ها و برنامه‌نویس‌ها برای «کاربر» کلی و مبهم طراحی نکنن، بلکه یک آدم مشخص با هدف و محدودیت مشخص رو در ذهن داشته باشن.",
      "پرسونا آدم واقعی نیست، ولی از داده‌ی واقعی ساخته می‌شه. فرقش با «کاربر هدف» در بریف اینه که کاربر هدف معمولاً یک برش جمعیتیه (مثلاً «زن‌های ۲۵ تا ۳۵ ساله‌ی شهرهای بزرگ»)، ولی پرسونا رفتار، هدف، نگرانی و زمینه‌ی استفاده رو توصیف می‌کنه. دو نفر با سن و شغل یکسان می‌تونن رفتار کاملاً متفاوتی با یک اپ داشته باشن.",
      "## پرسونای فرضی در برابر پرسونای تحقیقاتی",
      "**پرسونای فرضی (Proto-Persona)** از دانسته‌ها و حدس‌های تیم ساخته می‌شه، قبل از اینکه تحقیقی انجام شده باشه. این ایده در رویکرد Lean UX رایج شد. تیم در یک جلسه‌ی چندساعته هرچی درباره‌ی کاربرها می‌دونه یا فرض می‌کنه می‌نویسه، و بعد این فرض‌ها رو با تحقیق آزمایش می‌کنه.",
      "**پرسونای تحقیقاتی** از داده‌ی جمع‌آوری‌شده ساخته می‌شه: مصاحبه، مشاهده، نظرسنجی و داده‌ی رفتاری. ساختنش وقت بیشتری می‌بره ولی قابل اتکاتره.",
      "هیچ‌کدوم بد نیست، به شرطی که صادق باشی. مشکل وقتی پیش میاد که پرسونای فرضی رو مثل پرسونای تحقیقاتی ارائه کنی. اگر پروژه‌ی تمرینیه و فرصت تحقیق نداشتی، در کیس‌استادی بنویس که پرسونا فرضیه و کدوم فرض‌ها رو بعداً باید چک کرد. استخدام‌کننده‌ها این صداقت رو خیلی بیشتر از یک پرسونای خوش‌ظاهر و بی‌پشتوانه می‌پسندن.",
      "## داده رو از کجا بیاری",
      "منبع اصلی پرسونای تحقیقاتی **مصاحبه‌ی کاربر**ه. با پنج تا ده مصاحبه‌ی خوب معمولاً الگوهای اصلی پیدا می‌شن. سؤال‌ها باید درباره‌ی رفتار گذشته باشه، نه نظر درباره‌ی آینده. «آخرین باری که بلیت قطار خریدی چطور بود؟» خیلی بیشتر از «اپ بلیت ایده‌آلت چه ویژگی‌هایی داره؟» اطلاعات می‌ده. اصول مصاحبه رو در [مبانی تحقیق کاربر](/articles/user-research-basics) مفصل نوشتیم.",
      "**داده‌ی رفتاری** محصول موجود (اگر هست) نشون می‌ده آدم‌ها واقعاً چی‌کار می‌کنن: کدوم بخش‌ها رو زیاد باز می‌کنن، کجا رها می‌کنن، از چه دستگاهی و چه ساعتی میان. این داده «چی» رو می‌گه ولی «چرا» رو نه. برای «چرا» باید به مصاحبه برگردی.",
      "**پشتیبانی و فروش** معدن طلای اطلاعاتن. تیکت‌های پشتیبانی، پیام‌های تلگرام و دایرکت‌های اینستاگرام و سؤال‌هایی که تیم فروش زیاد می‌شنوه، دقیقاً نگرانی‌ها و گیرهای کاربر رو با زبان خودش نشون می‌دن. یک ساعت خوندن پیام‌های پشتیبانی معمولاً از چند روز حدس زدن مفیدتره.",
      "**نظرسنجی** برای سنجیدن اندازه‌ی یک الگو خوبه، نه کشف کردنش. اول با مصاحبه الگوها رو پیدا کن، بعد با نظرسنجی ببین هر الگو چقدر رایجه. **نظرهای کاربرها در فروشگاه اپ و نقدهای رقبا** هم منبع ارزون و مفیدیه، به‌خصوص وقتی دسترسی به کاربر نداری.",
      "## از داده به پرسونا",
      "بعد از جمع کردن داده، یافته‌ها رو روی کارت یا یادداشت بنویس، هر یادداشت یک مشاهده: «قبل از خرید سه اپ رو مقایسه می‌کنه»، «همیشه بلیت رو برای پدر و مادرش می‌خره»، «به پیامک تأیید اعتماد نداره و اسکرین‌شات می‌گیره». بعد یادداشت‌ها رو گروه‌بندی کن (روشی که بهش Affinity Mapping می‌گن) تا الگوها پیدا بشن.",
      "حالا به دنبال **متغیرهای رفتاری** بگرد: محورهایی که کاربرها روشون با هم فرق دارن. مثلاً «یک‌بار در سال خرید می‌کنه» تا «هر هفته خرید می‌کنه»، یا «فقط قیمت براش مهمه» تا «فقط راحتی براش مهمه». هر مصاحبه‌شونده رو روی این محورها بذار. آدم‌هایی که روی چند محور کنار هم قرار می‌گیرن، یک پرسونا رو تشکیل می‌دن.",
      "برای بیشتر محصول‌ها دو تا چهار پرسونا کافیه. یکی رو **پرسونای اصلی** انتخاب کن: کسی که اگر محصول برای او خوب کار کنه، برای بقیه هم قابل قبوله. اگر سعی کنی برای همه یکسان طراحی کنی، محصولی می‌سازی که برای هیچ‌کس عالی نیست.",
      "## فیلدهایی که واقعاً لازمه",
      "یک پرسونای کاربردی این بخش‌ها رو داره: **اسم و یک عنوان توصیفی** که رفتار رو نشون بده، مثل «مسافر هفتگی کم‌حوصله» (نه فقط «سارا، ۲۸ ساله»). **زمینه**: کجا و کی با محصول سروکار داره، با چه دستگاهی و در چه شرایطی. **هدف‌ها**: می‌خواد به چی برسه، هم هدف کاری و هم هدف احساسی. **نگرانی‌ها و موانع**: چی جلوش رو می‌گیره یا نگرانش می‌کنه. **رفتار فعلی**: الان این کار رو چطور انجام می‌ده.",
      "**نقل‌قول واقعی** از مصاحبه‌ها هم خیلی کمک می‌کنه، چون صدای کاربر رو وارد جلسه‌ها می‌کنه. نقل‌قول ساختگی نذار. یک جمله‌ی واقعی و ساده مثل «هر بار می‌ترسم پول کم بشه و بلیت صادر نشه» از هر شعار ساختگی‌ای قوی‌تره.",
      "برای محصول‌های ایرانی دو فیلد دیگه هم معمولاً ارزشمنده: **سطح آشنایی با تکنولوژی و دستگاه** (گوشی اقتصادی با فضای کم، اینترنت ناپایدار، یا استفاده‌ی مشترک از یک گوشی در خانواده) و **اعتماد**. خیلی از کاربرها به پرداخت آنلاین، ثبت اطلاعات شخصی یا اپ‌های ناشناخته بدبین‌ان و این بدبینی مستقیم روی طراحی صفحه‌ی پرداخت، پیام‌های تأیید و ورود اثر می‌ذاره.",
      "چیزهایی که معمولاً لازم نیست: رنگ مورد علاقه، فیلم محبوب، اسم حیوون خونگی و جزئیاتی که هیچ تصمیم طراحی‌ای رو تغییر نمی‌دن. یک تست ساده برای هر فیلد: اگر این فیلد رو حذف کنم، تصمیمی در طراحی عوض می‌شه؟ اگر نه، حذفش کن.",
      "عکس هم بحث خودش رو داره. عکس آدم واقعی و جذاب ممکنه تیم رو به سمت کلیشه‌ها ببره. بعضی تیم‌ها از تصویرسازی ساده یا حتی بدون تصویر استفاده می‌کنن تا تمرکز روی رفتار بمونه. اگر عکس می‌ذاری، از کلیشه‌های جنسیتی و سنی دوری کن.",
      "## پرسونا و Jobs to be Done",
      "یکی از نقدهای جدی به پرسونا اینه که روی «کی» تمرکز می‌کنه، در حالی که چیزی که رفتار رو تعیین می‌کنه «چه کاری می‌خواد انجام بشه»ـه. چارچوب Jobs to be Done که کلیتون کریستنسن مشهورش کرد، می‌گه آدم‌ها محصول رو «استخدام» می‌کنن تا یک کار مشخص در یک موقعیت مشخص براشون انجام بده.",
      "ساختار معروفش یک جمله‌ی سه‌بخشیه: «وقتی [موقعیت]، می‌خوام [انگیزه]، تا [نتیجه‌ی مطلوب].» مثلاً: «وقتی پنجشنبه‌شب بلیت برگشت رو می‌خرم، می‌خوام در کمتر از یک دقیقه صندلی کنار پنجره بگیرم، تا شنبه صبح سر کار برسم و راحت بخوابم.» این جمله دقیقاً می‌گه چه چیزی باید سریع باشه و چه چیزی اولویت داره.",
      "بهترین کار ترکیب این دو تاست: پرسونا آدم و زمینه رو زنده نگه می‌داره، و جمله‌های Job به هر پرسونا مشخص می‌کنن در هر موقعیت دنبال چیه. برای هر پرسونای اصلی دو یا سه Job بنویس و در طراحی جریان‌ها مستقیم از همین جمله‌ها استفاده کن.",
      "## پرسونا رو چطور استفاده کنیم",
      "پرسونا اگر در یک فایل PDF بمونه، می‌میره. اسم پرسونا رو وارد زبان تیم کن: «این جریان برای مسافر هفتگی خیلی طولانیه» خیلی دقیق‌تر از «این برای کاربر طولانیه»ـه. در بررسی طرح‌ها از هم بپرسید: «پرسونای اصلی اینجا چی‌کار می‌کنه؟ کجا گیر می‌کنه؟»",
      "در اولویت‌بندی ویژگی‌ها هم کمک می‌کنه. هر ویژگی پیشنهادی رو کنار هدف‌ها و نگرانی‌های پرسونای اصلی بذار. اگر به هیچ‌کدوم ربط نداره، احتمالاً اولویت نیست. در سناریوی تست کاربردپذیری هم کاربرهایی رو انتخاب کن که شبیه پرسوناها باشن و تسک‌ها رو از روی Jobها بنویس. مراحل کامل تست رو در [تست کاربردپذیری با ۵ کاربر](/articles/usability-testing-guide) آوردیم.",
      "## اشتباه‌های رایج",
      "**پرسونای بی‌داده که ادعای تحقیق داره.** اگر مصاحبه‌ای نکردی، بنویس فرضیه. **پرسونای جمعیت‌شناختی** که فقط سن و جنسیت و درآمد داره و رفتار نداره. **پرسونای خیلی زیاد**: ده پرسونا یعنی عملاً هیچ پرسونایی، چون نمی‌شه برای همه همزمان طراحی کرد. **پرسونای کلیشه‌ای** که از تصورات تیم ساخته شده، نه از داده؛ مثلاً اینکه «مسن‌ترها تکنولوژی بلد نیستن».",
      "**پرسونای ثابت** هم مشکل‌سازه. محصول و بازار عوض می‌شن و پرسونا هم باید هر چند وقت با داده‌ی تازه بازبینی بشه. آخرین اشتباه، **پرسونای ایده‌آل**ه: کاربری که دقیقاً همونیه که تیم دلش می‌خواد. پرسونا باید کاربر واقعی رو نشون بده، با همه‌ی بی‌حوصلگی‌ها و بی‌اعتمادی‌هاش.",
      "## برای تمرین",
      "اگر هنوز پروژه‌ی واقعی نداری، از [بریف‌ساز طراحی](/tools/brief-generator) یک بریف تمرینی بگیر. هر بریف یک پرسونای اولیه داره. اون رو به‌عنوان پرسونای فرضی در نظر بگیر، سه نفر شبیهش پیدا کن، باهاشون مصاحبه کن و ببین چقدر از فرض‌ها درست بود. همین مقایسه می‌تونه قوی‌ترین بخش کیس‌استادی‌ات بشه.",
      "اصول تحقیق و پرسونا بخشی از [آموزش متنی UX](/learn/ux) رایگان ماست. برای اینکه یک پروژه‌ی کامل UX رو با بازبینی هفتگی منتور جلو ببری، [دوره‌های ملینا](/courses) رو ببین.",
      "## سؤال‌های رایج",
      "**برای ساختن پرسونا چند مصاحبه لازمه؟** برای پیدا کردن الگوهای اصلی یک گروه نسبتاً همگن، پنج تا ده مصاحبه‌ی خوب معمولاً کافیه. اگر کاربرها خیلی متنوعن، برای هر گروه چند مصاحبه‌ی جدا لازم داری.",
      "**پرسونای فرضی رو می‌شه در نمونه‌کار گذاشت؟** بله، به شرطی که صادقانه بنویسی فرضیه و بگی کدوم فرض‌ها رو بعداً باید با تحقیق سنجید. پنهان کردنش بیشتر ضرر می‌زنه.",
      "**پرسونا بهتره یا Jobs to be Done؟** این دو رقیب هم نیستن. پرسونا آدم و زمینه رو نشون می‌ده و Job می‌گه در هر موقعیت دنبال چیه. ترکیبشون معمولاً بهترین نتیجه رو می‌ده.",
      "**یک محصول چند پرسونا لازم داره؟** معمولاً دو تا چهار، با یک پرسونای اصلی که طراحی اول برای اون بهینه می‌شه.",
      "**عکس پرسونا لازمه؟** نه. عکس می‌تونه کمک کنه پرسونا به یاد بمونه، ولی ممکنه کلیشه هم بسازه. اگر می‌ذاری، با دقت انتخابش کن."
    ],
    "date": "۱۴۰۵/۰۹/۲۴",
    "readTime": 11,
    "tags": [
      "UX Research",
      "Persona",
      "UX"
    ],
    "category": "تجربه کاربری",
    "color": "#ECFDF5",
    "accent": "#059669"
  },
  {
    "id": "22",
    "slug": "persian-typography-ui",
    "cover": "/images/articles/persian-typography-ui.jpg",
    "title": "تایپوگرافی فارسی در رابط کاربری؛ فونت، اندازه، ارتفاع خط و نیم‌فاصله",
    "excerpt": "فونت فارسی با همون اندازه‌ای که برای انگلیسی جواب می‌ده، کوچیک و فشرده دیده می‌شه. از انتخاب فونت تا ارتفاع خط، ارقام، کشیده، نیم‌فاصله و جفت کردن با فونت لاتین، هر چیزی که برای متن خوانا در اپ و سایت فارسی لازمه.",
    "body": [
      "بیشتر راهنماهای تایپوگرافی که می‌خونیم برای خط لاتین نوشته شدن. وقتی همون عددها رو روی فارسی پیاده می‌کنی، نتیجه معمولاً متنیه که ریز به نظر می‌رسه، نقطه‌هاش به هم می‌چسبن و خط‌هاش روی هم سوار می‌شن. خط فارسی پیوسته‌ست، نقطه‌های زیاد داره، دندونه‌هاش ریزه و بخشی از حروفش بالا و پایین خط کرسی کشیده می‌شه. این‌ها یعنی قاعده‌هاش هم باید فرق کنه.",
      "این مقاله تصمیم‌های اصلی تایپوگرافی رو به ترتیب جلو می‌بره: انتخاب فونت، اندازه، ارتفاع خط، وزن، ارقام، کشیده و نیم‌فاصله، و جفت کردن با فونت لاتین. آخرش هم یک چک‌لیست کوتاه داری که قبل از تحویل طرح مرورش کنی.",
      "## اول: فونت رو برای کار انتخاب کن، نه برای سلیقه",
      "فونت متن رابط کاربری با فونت پوستر و لوگو فرق داره. فونتی که در عنوان بزرگ جذابه، ممکنه در اندازه‌ی ۱۳ پیکسل روی گوشی ارزون یک لکه‌ی سیاه بشه. برای متن اصلی رابط دنبال این ویژگی‌ها باش: دندونه‌های واضح، چشم‌های باز در حروفی مثل «ف» و «ق» و «و»، نقطه‌هایی که از بدنه فاصله‌ی کافی دارن، و چند وزن هماهنگ از نازک تا سیاه.",
      "چند فونت فارسی رایگان و خوش‌ساخت برای رابط کاربری داریم. وزیرمتن (Vazirmatn) از پرکاربردترین‌هاست، با لایسنس آزاد OFL و وزن‌های متعدد. استعداد هم رایگانه و برای متن رابط خوب جواب می‌ده. در کنارشون فونت‌های تجاری مثل خانواده‌ی ایران‌یکان هم در محصول‌های ایرانی زیاد دیده می‌شن، ولی برای استفاده‌ی تجاری لایسنس لازم دارن. اگر برای مشتری کار می‌کنی، لایسنس فونت رو از اول در برآورد هزینه بیار.",
      "فهرست کامل فونت‌ها با توضیح، وزن‌ها و نوع لایسنس رو در [فونت‌های فارسی](/resources/persian-fonts) جمع کردیم. قبل از انتخاب، می‌تونی متن خودت رو با هر فونت در [تست فونت فارسی](/tools/persian-fonts) ببینی. همیشه با متن واقعی محصولت تست کن، نه یک جمله‌ی نمونه.",
      "## اندازه: فارسی یکی دو پله بزرگ‌تر",
      "در بیشتر فونت‌های فارسی، بدنه‌ی اصلی حروف نسبت به کل ارتفاع فونت کوچیک‌تر از فونت‌های لاتینه. نتیجه اینکه متن فارسی ۱۴ پیکسلی معمولاً هم‌اندازه‌ی متن انگلیسی ۱۲ یا ۱۳ پیکسلی دیده می‌شه. برای همین متن اصلی رابط فارسی رو معمولاً یک یا دو پیکسل بزرگ‌تر از معادل انگلیسیش می‌ذارن.",
      "یک نقطه‌ی شروع امن برای موبایل: متن اصلی ۱۵ یا ۱۶ پیکسل، متن کمکی و توضیح زیر فیلد ۱۳ پیکسل، و هیچ متن خوندنی زیر ۱۲ پیکسل. برای دسکتاپ متن اصلی ۱۶ پیکسل جای خوبیه و برای متن‌های بلند مثل مقاله تا ۱۸ پیکسل هم می‌شه رفت. این‌ها قانون نیستن، ولی از اینجا شروع کن و با فونت خودت روی گوشی واقعی چک کن.",
      "برای عنوان‌ها یک مقیاس (Type Scale) بساز تا اندازه‌ها تصادفی انتخاب نشن. با نسبت‌هایی مثل ۱٫۲ یا ۱٫۲۵ معمولاً سلسله‌مراتب واضحی می‌گیری بدون اینکه عنوان‌ها خیلی بزرگ بشن. [ابزار مقیاس تایپوگرافی](/tools/type-scale) این پله‌ها رو برات حساب می‌کنه و خروجی CSS می‌ده. پله‌ها رو کم نگه دار: پنج یا شش اندازه برای کل محصول معمولاً کافیه.",
      "## ارتفاع خط: بیشتر از چیزی که عادت داری",
      "حروف فارسی بالای خط (مثل سرکش «ک» و «گ» و ستون «ا» و «ل») و زیر خط (مثل دنباله‌ی «ی» و «ن» و «ج») جای زیادی می‌گیرن و نقطه‌ها هم فضای عمودی می‌خوان. با ارتفاع خط ۱٫۴ یا ۱٫۵ که برای انگلیسی معموله، خط‌های فارسی به هم نزدیک می‌شن و چشم موقع رفتن به خط بعد گم می‌شه.",
      "برای پاراگراف فارسی ارتفاع خط بین ۱٫۷ تا ۲ معمولاً راحت خونده می‌شه. برای متن‌های یک‌خطی در دکمه و فیلد، ارتفاع خط کمتر مشکلی نیست، ولی مطمئن شو حروف پایین‌رونده بریده نمی‌شن. برای عنوان‌های بزرگ چندخطی هم چیزی حدود ۱٫۳ تا ۱٫۵ خوبه، چون فاصله‌ی زیاد بین خط‌های عنوان، اونو تکه‌تکه نشون می‌ده.",
      "طول خط هم مهمه. پاراگراف‌هایی که از کنار تا کنار صفحه‌ی دسکتاپ کشیده می‌شن خسته‌کننده‌ن. برای متن بلند فارسی عرض ستون رو طوری محدود کن که هر خط حدود ۶۰ تا ۸۰ نویسه داشته باشه.",
      "## وزن: نازک‌ها رو برای عنوان بزرگ نگه دار",
      "وزن‌های خیلی نازک (Thin و ExtraLight) در فارسی زودتر از لاتین خراب می‌شن، چون نقطه‌ها و دندونه‌های ریز تقریباً محو می‌شن. برای متن کوچیک از Regular یا Medium استفاده کن و وزن‌های نازک رو فقط برای عنوان‌های خیلی بزرگ نگه دار.",
      "سلسله‌مراتب رو با ترکیب اندازه و وزن بساز، نه فقط یکی. مثلاً عنوان بخش ۲۰ پیکسل Bold، عنوان کارت ۱۶ پیکسل SemiBold و متن ۱۵ پیکسل Regular. دو یا سه وزن در کل رابط معمولاً کافیه. هر چه وزن بیشتری اضافه کنی، هم صفحه شلوغ‌تر می‌شه و هم حجم فونتی که کاربر دانلود می‌کنه بالاتر می‌ره.",
      "یادت باشه خط فارسی حروف بزرگ (Uppercase) و ایتالیک واقعی نداره. اگر در طرح انگلیسی برای تأکید از حروف بزرگ یا ایتالیک استفاده کردی، در نسخه‌ی فارسی جاش رو با وزن، رنگ یا اندازه پر کن. ایتالیکی که مرورگر به‌زور با کج کردن حروف می‌سازه، در فارسی زشت و ناخواناست.",
      "## فاصله‌ی حروف: صفر",
      "در طرح‌های انگلیسی رایجه که برای برچسب‌های کوچیک یا متن تمام‌بزرگ فاصله‌ی حروف (Letter Spacing) اضافه کنن. این کار رو روی فارسی نکن. فارسی خط پیوسته‌ست و فاصله‌ی اضافه بین حروف یا اتصال‌ها رو از هم جدا می‌کنه یا ظاهر کلمه رو به هم می‌ریزه. وقتی یک استایل متن رو از طرح انگلیسی کپی می‌کنی، اول همین مقدار رو صفر کن.",
      "## ارقام فارسی",
      "در رابط فارسی، ارقام فارسی (۰ تا ۹) طبیعی‌تر خونده می‌شن و با متن هماهنگ‌ترن. بعضی فونت‌ها نسخه‌ای دارن که ارقام لاتین رو هم به شکل فارسی نشون می‌ده، و بعضی‌ها نه. پس دو راه داری: یا متن رو با ارقام فارسی در داده ذخیره و نمایش بدی، یا از نسخه‌ی مخصوص ارقام فارسی فونت استفاده کنی. هر کدوم رو انتخاب کردی، در کل محصول یکی باشه.",
      "در جدول‌ها و قیمت‌ها به عرض ارقام هم دقت کن. اگر ارقام فونتت عرض یکسان نداشته باشن، ستون قیمت‌ها نامرتب می‌شه و مقایسه‌ی عددها سخت‌تر. بعضی فونت‌ها گزینه‌ی ارقام هم‌عرض (Tabular) دارن. برای جدا کردن سه‌رقمی‌ها هم از جداکننده‌ی فارسی (٬) یا ویرگول استفاده کن و در کل محصول یکسانش نگه دار.",
      "## کشیده: در رابط کاربری نه",
      "کشیده (کَشیدَن اتصال حروف، مثل «بـــــرای») در خوشنویسی و گاهی در طراحی گرافیک کاربرد داره، ولی در رابط کاربری تقریباً هیچ‌وقت. متن رو با کشیده دستی تراز نکن، چون جست‌وجو و کپی متن رو خراب می‌کنه و صفحه‌خوان‌ها ممکنه عجیب بخونن.",
      "همین‌طور تراز دوطرفه (Justify) رو برای متن‌های رابط کنار بذار. مرورگرها متن دوطرفه رو با کش دادن فاصله‌ها پر می‌کنن و در ستون‌های باریک موبایل، فاصله‌های بزرگ وسط خط می‌افته. متن رابط فارسی رو راست‌چین بذار. نکته‌های بیشتر چیدمان راست‌به‌چپ رو در [طراحی راست‌به‌چپ](/articles/rtl-design-tips) نوشتیم.",
      "## نیم‌فاصله: کوچیک‌ترین جزئیات، بیشترین اثر",
      "نیم‌فاصله (فاصله‌ی مجازی یا ZWNJ) نویسه‌ایه که دو حرف رو کنار هم نگه می‌داره بدون اینکه به هم وصلشون کنه. «می‌کنم»، «کتاب‌ها» و «طراحی‌شده» با نیم‌فاصله درست نوشته می‌شن. اگر جاش فاصله‌ی کامل بیاد، کلمه وسط خط شکسته می‌شه و «می» یک خط بالا و «کنم» خط بعد میفته. اگر هم چسبیده نوشته بشه، «میکنم» و «کتابها» خوندنشون سخت‌تره.",
      "در صفحه‌کلید استاندارد فارسی، نیم‌فاصله با Shift و Space تایپ می‌شه. ولی بیشتر متن‌ها از جاهای دیگه کپی می‌شن و پر از فاصله‌ی اشتباه‌ان. [ابزار ویرایش متن فارسی](/tools/persian-text) نیم‌فاصله‌ها، «ی» و «ک» عربی و فاصله‌های اضافه رو اصلاح می‌کنه. متن‌های طرحت رو یک بار ازش رد کن، مخصوصاً متن دکمه‌ها و عنوان‌ها که بیشتر دیده می‌شن.",
      "یک نکته‌ی فنی هم هست: «ی» و «ک» عربی و فارسی در یونیکد نویسه‌های متفاوتی‌ان. اگر داده‌ها مخلوط باشن، جست‌وجو کار نمی‌کنه. یعنی کاربر «کیف» رو جست‌وجو می‌کنه و محصولی که با «ك» عربی ثبت شده پیدا نمی‌شه. این رو به برنامه‌نویس هم یادآوری کن.",
      "## جفت کردن با فونت لاتین",
      "تقریباً هر رابط فارسی یک جایی متن لاتین داره: اسم برند، ایمیل، کد تخفیف یا اصطلاح فنی. بعضی فونت‌های فارسی حروف لاتین خودشون رو هم دارن و این ساده‌ترین راهه، چون هماهنگی وزن و ارتفاع از قبل حساب شده. اگر فونت فارسیت لاتین نداره یا لاتینش ضعیفه، یک فونت لاتین انتخاب کن که با فارسی هم‌وزن به نظر برسه.",
      "معیار انتخاب: ضخامت خط‌ها نزدیک به هم باشه، حس کلی دو فونت (هندسی، انسانی، رسمی) یکی باشه، و وقتی در یک خط کنار هم میان یکی از اون یکی خیلی بزرگ‌تر یا کوچیک‌تر دیده نشه. اگر لازم بود، اندازه‌ی فونت لاتین رو کمی کوچیک‌تر کن تا هم‌قد فارسی بشه. فهرست [فونت‌های انگلیسی](/resources/english-fonts) برای پیدا کردن جفت مناسب کمکت می‌کنه.",
      "## کنتراست و دسترس‌پذیری",
      "دندونه‌ها و نقطه‌های ریز فارسی در رنگ‌های کم‌کنتراست زودتر محو می‌شن. متن خاکستری روشن روی زمینه‌ی کرم ممکنه در فیگما شیک باشه، ولی زیر نور آفتاب روی گوشی خونده نمی‌شه. نسبت کنتراست متن معمولی رو حداقل ۴٫۵ به ۱ نگه دار و با [ابزار تست کنتراست](/tools/contrast-checker) چک کن. باقی اصول رو در [مبانی دسترس‌پذیری](/articles/accessibility-basics) نوشتیم.",
      "## چک‌لیست قبل از تحویل",
      "متن اصلی موبایل حداقل ۱۵ پیکسله؟ ارتفاع خط پاراگراف‌ها حدود ۱٫۷ یا بیشتره؟ فاصله‌ی حروف همه‌ی استایل‌های فارسی صفره؟ وزن‌های نازک فقط در عنوان‌های بزرگ استفاده شدن؟ ارقام در کل محصول یکسانن؟ کشیده و تراز دوطرفه حذف شدن؟ نیم‌فاصله‌ها و «ی» و «ک» اصلاح شدن؟ متن لاتین کنار فارسی هم‌قد دیده می‌شه؟ کنتراست همه‌ی متن‌ها چک شده؟",
      "تایپوگرافی یکی از پایه‌های [آموزش متنی UI](/learn/ui) ماست که رایگان و فصل‌به‌فصل جلو می‌ره. اگر می‌خوای روی پروژه‌ی واقعی و با بازخورد منتور تمرینش کنی، [دوره‌های ملینا](/courses) رو ببین.",
      "## سؤال‌های رایج",
      "**بهترین فونت فارسی برای اپلیکیشن کدومه؟** فونت «بهترین» وجود نداره، ولی برای متن رابط فونتی رو انتخاب کن که در اندازه‌ی کوچیک خوانا بمونه و چند وزن داشته باشه. وزیرمتن و استعداد گزینه‌های رایگان خوبی‌ان. برای فونت‌های تجاری لایسنس رو از اول در نظر بگیر.",
      "**چرا متن فارسی من از انگلیسی کوچیک‌تر دیده می‌شه؟** چون بدنه‌ی حروف در بیشتر فونت‌های فارسی نسبت به کل ارتفاع فونت کوچیک‌تره. برای همین متن فارسی رو معمولاً یکی دو پیکسل بزرگ‌تر از معادل انگلیسی می‌ذارن.",
      "**نیم‌فاصله رو چطور تایپ کنم؟** در صفحه‌کلید استاندارد فارسی با Shift و Space. برای اصلاح متن‌های کپی‌شده هم می‌تونی از ابزار ویرایش متن فارسی استفاده کنی.",
      "**ارتفاع خط مناسب برای متن فارسی چقدره؟** برای پاراگراف بین ۱٫۷ تا ۲، و برای عنوان‌های چندخطی حدود ۱٫۳ تا ۱٫۵. همیشه با فونت خودت و روی صفحه‌ی واقعی تست کن.",
      "**می‌تونم برای فارسی از Letter Spacing استفاده کنم؟** نه. فارسی خط پیوسته‌ست و فاصله‌ی اضافه بین حروف ظاهر کلمه رو خراب می‌کنه. برای همه‌ی استایل‌های فارسی مقدارش رو صفر بذار."
    ],
    "date": "۱۴۰۵/۰۹/۲۳",
    "readTime": 11,
    "tags": [
      "Typography",
      "Persian",
      "UI Design"
    ],
    "category": "آموزش UI",
    "color": "#FFF7E8",
    "accent": "#d97706"
  },
  {
    "id": "21",
    "slug": "rtl-design-tips",
    "cover": "/images/articles/rtl-design-tips.jpg",
    "title": "طراحی راست‌به‌چپ (RTL)؛ نکته‌هایی که ابزارها و طراح‌ها جا می‌ندازن",
    "excerpt": "راست‌به‌چپ کردن یک طرح فقط آینه کردن صفحه نیست. آیکون‌ها، عددها، شماره‌تلفن، تاریخ، اسلایدر و نمودار هر کدوم قاعده‌ی خودشون رو دارن. این راهنما همه‌ی جاهایی رو که معمولاً خراب می‌شه یکجا مرور می‌کنه.",
    "body": [
      "بیشتر ابزارها و کیت‌های UI با فرض چپ‌به‌راست ساخته شدن. وقتی یک اپ فارسی طراحی می‌کنی، خیلی وسوسه‌انگیزه که کل صفحه رو یک دکمه‌ای آینه کنی و بری سراغ کار بعدی. نتیجه معمولاً صفحه‌ایه که در نگاه اول درسته، ولی چند جاش عجیب کار می‌کنه: فلش برگشت به سمت اشتباه اشاره می‌کنه، شماره‌ی کارت بانکی برعکس خونده می‌شه، نمودار فروش از آینده به گذشته می‌ره و آیکون پخش ویدیو انگار داره عقب می‌زنه.",
      "این مقاله فهرست همون جاهاییه که در پروژه‌های واقعی بارها دیدیم خراب می‌شه. قاعده‌ی کلی ساده‌ست: **هر چیزی که جهت خوندن یا ترتیب زمانی رو نشون می‌ده، آینه می‌شه. هر چیزی که شیء واقعی یا قرارداد جهانی رو نشون می‌ده، آینه نمی‌شه.** بقیه‌ی مقاله جزئیات همین جمله‌ست.",
      "## چیدمان کلی: از راست شروع کن، نه از وسط",
      "در RTL نقطه‌ی شروع چشم بالا سمت راسته. یعنی لوگو و عنوان صفحه سمت راست می‌شینن، منوی همبرگری یا دکمه‌ی برگشت هم سمت راست، و اکشن‌های ثانویه مثل جست‌وجو و پروفایل سمت چپ. ترتیب ستون‌ها در جدول، ترتیب تب‌ها و ترتیب کارت‌ها در یک ردیف هم از راست شروع می‌شه. اولین تب، تبیه که کاربر بیشتر لازمش داره و باید راست‌ترین باشه.",
      "یک خطای رایج اینه که طراح ترتیب عناصر رو آینه می‌کنه ولی تراز متن‌ها رو نه. متن فارسی وقتی وسط‌چین یا چپ‌چین می‌شه، لبه‌ی شروع خط‌ها نامنظم می‌شه و خوندنش سخت‌تر. پاراگراف و لیست فارسی تقریباً همیشه راست‌چین. وسط‌چین رو برای عنوان‌های کوتاه و حالت‌های خالی نگه دار.",
      "اگر می‌خوای مطمئن بشی ترتیب‌ها منطقیه، از [قانون جیکوب](/tools/ux-laws/jakobs-law) کمک بگیر: کاربر فارسی‌زبان ساعت‌ها با اپ‌های بانکی، تاکسی اینترنتی و فروشگاه‌های ایرانی کار کرده. هر چیزی که با عادت اون‌ها فرق داره، باید دلیل خیلی خوبی داشته باشه.",
      "## آیکون‌ها: کدوم آینه می‌شه، کدوم نه",
      "این بخش بیشترین اشتباه رو داره، چون بیشتر پک‌های آیکون فقط نسخه‌ی چپ‌به‌راست دارن. قاعده‌ها رو این‌طوری به خاطر بسپار:",
      "**آینه می‌شن:** فلش برگشت و جلو، شِورون‌های لیست (اون فلش کوچیک ته هر ردیف تنظیمات)، آیکون «ارسال» در پیام‌رسان، آیکون تورفتگی متن و تراز، آیکون لیست با بولت، آیکون خروج (Logout) که فلشش جهت داره، نوار پیشرفت مراحل، و آیکون‌هایی که یک حرکت در جهت خوندن رو نشون می‌دن مثل «بعدی» و «قبلی».",
      "**آینه نمی‌شن:** ساعت (عقربه‌ها همه‌جای دنیا یک جهت می‌چرخن)، آیکون پخش و توقف و جلو زدن ویدیو، چون به جهت نوار زمان رسانه گره خوردن و تقریباً همه‌ی اپ‌های فارسی هم آینه‌شون نمی‌کنن، علامت تیک، آیکون جست‌وجو (ذره‌بین)، دوربین، سبد خرید، آیکون‌های برند، و هر آیکونی که یک شیء واقعی رو نشون می‌ده. دست راستی که موس رو گرفته هم قرار نیست چپ‌دست بشه.",
      "**جاهای بحث‌برانگیز:** آیکون علامت سؤال در بعضی خط‌ها آینه می‌شه، ولی در فارسی شکل علامت سؤال خودش برعکس انگلیسیه (؟)، پس اگر آیکونت از حرف لاتین ساخته شده، بهتره یک نسخه با «؟» فارسی داشته باشی یا از نشانه‌ی خنثی‌تری استفاده کنی. آیکون «undo» و «redo» هم معمولاً آینه می‌شن، چون به ترتیب زمانی و جهت خوندن مربوطن.",
      "برای دیدن رفتار درست آیکون‌ها در کامپوننت‌های رایج، صفحه‌ی [دکمه‌ی آیکونی](/components/icon-button) و [منو](/components/menu) در دانشنامه‌ی کامپوننت‌ها نکته‌های راست‌به‌چپ هر کدوم رو جدا نوشته.",
      "## عددها، شماره‌تلفن و شماره‌کارت",
      "عددها حتی وسط متن فارسی از چپ به راست خونده می‌شن. یعنی «۱۲۵۰۰۰» همیشه یک‌صد و بیست و پنج هزاره، نه عددی که از راست شروع بشه. مرورگر و سیستم‌عامل این رو خودشون درست می‌کنن، ولی مشکل وقتی پیش میاد که عدد کنار علامت یا متن لاتین قرار می‌گیره.",
      "**شماره‌تلفن و شماره‌کارت** رو همیشه به‌صورت یک بلوک چپ‌به‌راست نگه دار. اگر شماره‌ی کارت رو با فاصله در چهار گروه چهاررقمی نشون می‌دی، در محیط RTL ممکنه ترتیب گروه‌ها برعکس بشه و کاربر «۶۰۳۷» رو آخر ببینه. در کد این با dir=ltr روی همون بخش حل می‌شه. در فیگما هم بهتره متن شماره‌کارت رو در یک فریم جدا با تراز چپ‌به‌راست بذاری تا برنامه‌نویس دقیقاً همون رو ببینه.",
      "**فیلد ورود شماره** هم همین‌طوره. فیلد موبایل، کد ملی، کد تأیید پیامکی و شماره‌ی شبا رو چپ‌به‌راست بساز، با لیبل فارسی بالای فیلد. اگر فیلد کد تأیید چند خونه‌ی جدا داره، خونه‌ی اول باید سمت چپ باشه، چون کاربر عدد رو از چپ می‌خونه و تایپ می‌کنه. جزئیات بیشتر فیلدها رو در [فیلد متنی](/components/text-field) نوشتیم.",
      "**انتخاب نوع رقم:** برای متن و قیمت در رابط فارسی، ارقام فارسی طبیعی‌تره. ولی ورودی کاربر رو باید با هر دو نوع رقم قبول کنی، چون کیبورد خیلی‌ها رقم انگلیسی تایپ می‌کنه. یکی از رایج‌ترین باگ‌های اپ‌های ایرانی همینه که کد تأیید با ارقام فارسی قبول نمی‌شه.",
      "## متن مخلوط فارسی و انگلیسی",
      "وقتی وسط جمله‌ی فارسی یک کلمه‌ی انگلیسی میاد، مثل اسم یک برنامه یا یک اصطلاح فنی، الگوریتم دوجهته‌ی یونیکد خودش ترتیب رو مدیریت می‌کنه. مشکل وقتی پیش میاد که آخر عبارت انگلیسی علامت نگارشی باشه. مثلاً «من از Figma.» ممکنه نقطه رو اشتباه سمت چپ کلمه نشون بده، یا «نسخه‌ی 2.0 (بتا)» پرانتزهاش جابه‌جا بشه.",
      "راه‌حل در طراحی اینه که این حالت‌ها رو در موکاپ‌ها با متن واقعی تست کنی، نه با لورم ایپسوم. ابزار [لورم ایپسوم فارسی](/tools/persian-lorem) برای پر کردن طرح خوبه، ولی قبل از تحویل، چند متن واقعی مخلوط هم بذار. در کد هم عبارت‌های لاتین مستقل باید داخل عنصر bdi یا با dir=auto نوشته بشن تا جهتشون جدا تشخیص داده بشه.",
      "یک نکته‌ی دیگه: اسم کاربر می‌تونه فارسی یا انگلیسی باشه. در لیست کاربران، پیام‌ها و نظرها، جهت هر اسم باید خودکار تشخیص داده بشه. اگر همه‌ی اسم‌ها رو اجباری راست‌چین کنی، اسم «Sara_92» با یک زیرخط و عدد ممکنه عجیب نمایش داده بشه.",
      "## تاریخ و زمان",
      "تقویم شمسی ترتیب ماه‌ها و روزها رو تغییر می‌ده ولی جهت خوندن تاریخ عددی مثل «۱۴۰۵/۱۰/۰۱» رو نه. این تاریخ از چپ به راست نوشته می‌شه: سال، ماه، روز. چیزی که در RTL عوض می‌شه، چیدمان تقویم ماهانه‌ست: ستون اول (راست‌ترین) شنبه‌ست و روزها از راست به چپ پیش می‌رن. هفته هم با شنبه شروع می‌شه، نه یکشنبه یا دوشنبه.",
      "برای متن‌های نسبی مثل «۳ ساعت پیش» یا «دیروز» معمولاً مشکلی پیش نمیاد. ولی برای بازه‌ی تاریخ (مثلاً رزرو هتل از ۱۲ تا ۱۵) جهت انتخاب بازه در تقویم باید از راست به چپ باشه، یعنی روز شروع سمت راست روز پایان. نکته‌های کامل‌ترش رو در صفحه‌ی [انتخاب تاریخ](/components/date-picker) ببین.",
      "## اسلایدر، نوار پیشرفت و جهت زمان",
      "نوار پیشرفت در RTL از راست پر می‌شه. اسلایدر هم مقدار کمینه‌اش سمت راسته و مقدار بیشینه سمت چپ. این برای کاربر فارسی‌زبان طبیعیه، چون «جلو رفتن» برای او یعنی حرکت به سمت چپ. استپرها و نوار مراحل خرید هم همین‌طور: مرحله‌ی اول راست‌ترین.",
      "استثنای مهم **نوار زمان ویدیو و صوت**ه. تقریباً همه‌ی پلیرها، حتی در اپ‌های فارسی مثل آپارات و فیلیمو، نوار زمان رو چپ‌به‌راست نگه می‌دارن، چون کاربر به این قرارداد جهانی عادت کرده. اگر این رو آینه کنی، دکمه‌های جلو و عقب با جهت نوار ناهماهنگ می‌شن. پیشنهاد ما اینه که پلیر رو آینه نکنی.",
      "برای [اسلایدر](/components/slider) و [نوار پیشرفت](/components/progress) جزئیات حالت‌ها و دسترس‌پذیری رو در دانشنامه‌ی کامپوننت‌ها نوشتیم. یک نکته‌ی دسترس‌پذیری هم هست: کلیدهای جهت‌دار کیبورد در اسلایدر RTL باید با جهت بصری هماهنگ باشن، یعنی کلیدی که دستگیره رو به سمت مقدار بیشتر می‌بره، همون جهتی باشه که کاربر روی صفحه می‌بینه. این رو حتماً با کیبورد تست کن.",
      "## نمودارها",
      "نمودارها ترکیب سختی‌ان. محور زمان در بیشتر داشبوردهای فارسی هنوز چپ‌به‌راسته، یعنی گذشته سمت چپ و حال سمت راست. دلیلش اینه که بیشتر آدم‌ها نمودار رو با همین قرارداد از مدرسه و رسانه یاد گرفتن. ولی بقیه‌ی اجزا باید فارسی بمونن: عنوان و توضیح راست‌چین، راهنمای رنگ‌ها (Legend) سمت راست، و برچسب محور عددی سمت راست نمودار.",
      "هر تصمیمی گرفتی، در کل محصول ثابت نگهش دار. بدترین حالت اینه که یک نمودار گذشته رو سمت چپ نشون بده و نمودار بغلی سمت راست. نمودارهای میله‌ای افقی که مقایسه‌ی دسته‌ها رو نشون می‌دن (نه زمان) رو می‌تونی کامل راست‌به‌چپ کنی تا میله‌ها از راست شروع بشن.",
      "## ویژگی‌های منطقی: زبان مشترک طراح و برنامه‌نویس",
      "در CSS جدید به جای left و right از ویژگی‌های منطقی استفاده می‌شه: margin-inline-start به جای margin-left، padding-inline-end به جای padding-right، و inset-inline-start برای موقعیت. «start» یعنی سمت شروع خوندن، که در فارسی راسته و در انگلیسی چپ. با این روش، یک کامپوننت برای هر دو زبان کار می‌کنه.",
      "برای تو به‌عنوان طراح، این یعنی در مستندات و هندآف هم به جای «فاصله‌ی چپ ۱۶» بنویس «فاصله‌ی شروع ۱۶». در فیگما هم Auto Layout رو طوری بساز که با عوض شدن جهت لایه، ترتیب عناصر درست بمونه. اگر سایت یا اپ دوزبانه‌ست، یک نسخه از هر صفحه‌ی کلیدی رو در هر دو جهت طراحی کن تا مشکل‌ها قبل از پیاده‌سازی پیدا بشن.",
      "## چک‌لیست قبل از تحویل",
      "قبل از اینکه طرح RTL رو تحویل بدی، این‌ها رو یک بار مرور کن: فلش‌های برگشت و شورون‌ها آینه شدن؟ آیکون‌های شیء و برند دست‌نخورده موندن؟ شماره‌تلفن، کارت، شبا و کد تأیید چپ‌به‌راست‌ان؟ تقویم از شنبه شروع می‌شه؟ نوار پیشرفت و استپر از راست شروع می‌شن؟ پلیر ویدیو آینه نشده؟ محور زمان نمودارها در کل محصول یکسانه؟ متن‌های مخلوط با داده‌ی واقعی تست شدن؟",
      "اگر می‌خوای این‌ها رو کنار اصول پایه‌ی رابط کاربری به‌شکل منظم یاد بگیری، [آموزش متنی UI](/learn/ui) رایگانه و از صفر شروع می‌کنه. برای کار پروژه‌محور با بازبینی منتور هم [دوره‌های ملینا](/courses) رو ببین.",
      "## سؤال‌های رایج",
      "**آیا باید کل طرح فیگما رو برای نسخه‌ی فارسی دوباره بکشم؟** نه، اگر از اول با Auto Layout و کامپوننت ساخته باشی. ولی صفحه‌های کلیدی رو حتماً جدا در RTL بچین و نگاه کن، چون آیکون‌ها، عددها و متن‌های مخلوط معمولاً دستی اصلاح لازم دارن.",
      "**آیکون پخش ویدیو در اپ فارسی آینه می‌شه؟** معمولاً نه. نوار زمان رسانه یک قرارداد جهانیه و اپ‌های فارسی پرکاربرد هم آینه‌ش نمی‌کنن. اگر آینه کنی، کاربر سر دکمه‌های جلو و عقب گیج می‌شه.",
      "**ارقام رو فارسی بنویسم یا انگلیسی؟** در متن و قیمت فارسی، ارقام فارسی. ولی ورودی‌ها باید هر دو نوع رقم رو قبول کنن و شماره‌ها مثل کارت و موبایل در یک بلوک چپ‌به‌راست نمایش داده بشن.",
      "**چرا شماره‌کارت در طرحم برعکس نمایش داده می‌شه؟** چون گروه‌های عددی جداشده با فاصله، در یک پاراگراف راست‌به‌چپ ترتیبشون عوض می‌شه. اون بخش رو در یک فریم یا عنصر چپ‌به‌راست جدا بذار.",
      "**نمودار زمانی رو از راست شروع کنم یا از چپ؟** هر دو دیده می‌شه، ولی بیشتر داشبوردهای فارسی محور زمان رو چپ‌به‌راست نگه می‌دارن. مهم‌تر از انتخاب، ثابت بودنش در کل محصوله."
    ],
    "date": "۱۴۰۵/۰۹/۲۲",
    "readTime": 11,
    "tags": [
      "RTL",
      "UI Design",
      "Persian"
    ],
    "category": "آموزش UI",
    "color": "#EEF3FF",
    "accent": "#1d4ed8"
  },
  {
    "id": "20",
    "slug": "ux-case-study",
    "cover": "/images/articles/ux-case-study.jpg",
    "title": "کیس‌استادی UX؛ چطور پروژه‌ت رو تعریف کنی که خونده بشه",
    "excerpt": "کیس‌استادی گالری تصویر نیست و گزارش کامل همه‌ی کارهایی که کردی هم نیست. داستان یک تصمیمه. این مقاله ساختار، یک نمونه‌ی طرح‌واره و اشتباه‌های رایج رو با هم مرور می‌کنه.",
    "body": [
      "تقریباً همه‌ی مدیرهای طراحی یک چیز رو می‌گن: نمونه‌کارها رو سریع مرور می‌کنن. اول اسکرول می‌کنن، تیترها و تصویرها رو می‌بینن، و اگه چیزی توجهشون رو جلب کرد، برمی‌گردن و با دقت می‌خونن. پس کیس‌استادی‌ت باید دو جور خواننده رو راضی کنه: کسی که سی ثانیه وقت داره و کسی که ده دقیقه.",
      "این مقاله می‌گه کیس‌استادی خوب چه اجزایی داره، داستانش رو چطور بچینی، چی رو حذف کنی و چه اشتباه‌هایی بیشترین ضرر رو می‌زنن. آخرش هم یک طرح‌واره‌ی کامل برای یک پروژه‌ی نمونه هست که می‌تونی ازش الگو بگیری.",
      "## کیس‌استادی دقیقاً چیه؟",
      "کیس‌استادی روایت یک پروژه‌ست با تمرکز روی اینکه چه مسئله‌ای وجود داشت، تو چطور بهش فکر کردی، چه تصمیم‌هایی گرفتی و چه نتیجه‌ای داشت. فرقش با یک گالری اینه که گالری می‌گه «این رو ساختم» و کیس‌استادی می‌گه «این رو ساختم، چون...».",
      "استخدام‌کننده از روی کیس‌استادی سه چیز رو می‌سنجه: آیا مسئله رو می‌فهمی؟ آیا تصمیم‌هات دلیل دارن؟ آیا کیفیت اجرات خوبه؟ هر بخش کیس‌استادی باید حداقل به یکی از این سه سؤال جواب بده. هر بخشی که به هیچ‌کدوم جواب نمی‌ده، کاندید حذفه.",
      "## ساختار پیشنهادی",
      "**۱. خلاصه‌ی بالای صفحه.** قبل از هر چیز، در چند خط بگو این پروژه چی بود: محصول، مسئله، نقش تو، مدت پروژه، و نتیجه. همراهش یک تصویر از طرح نهایی. خواننده‌ی سی‌ثانیه‌ای فقط همین بخش رو می‌خونه، پس باید به‌تنهایی کامل باشه.",
      "**۲. زمینه و مسئله.** محصول چیه، کاربرهاش کی‌ان و چه مشکلی وجود داشت. مسئله رو با شواهد بگو: «۴۰ درصد سفارش‌ها توی مرحله‌ی انتخاب آدرس رها می‌شدن» خیلی قوی‌تر از «تجربه‌ی خرید ضعیف بود» هست. اگه عدد نداری، از نقل‌قول کاربر یا مشاهده‌ی مستقیم استفاده کن.",
      "**۳. نقش و محدودیت‌ها.** دقیقاً کدوم بخش کار با تو بود؟ تیم چند نفر بود؟ زمان و منابع چقدر بود؟ محدودیت‌ها رو قایم نکن؛ اتفاقاً همین محدودیت‌ها نشون می‌دن تصمیم‌هات چقدر سنجیده بودن.",
      "**۴. فهمیدن مسئله.** تحقیقی که انجام دادی، به‌صورت خلاصه. نه همه‌ی یادداشت‌های مصاحبه، بلکه یافته‌هایی که روی طراحی اثر گذاشتن. سه یافته‌ی کلیدی که هر کدوم به یک تصمیم ربط پیدا می‌کنن، از ده یافته‌ی بی‌ربط مفیدتره.",
      "**۵. گزینه‌ها و تصمیم‌ها.** قلب کیس‌استادی همین بخشه. چه راه‌هایی رو بررسی کردی، چرا یکی رو انتخاب کردی و بقیه رو کنار گذاشتی؟ نشون دادن یک گزینه‌ی ردشده کنار گزینه‌ی انتخاب‌شده، با یک جمله دلیل، یکی از قوی‌ترین کارهاییه که می‌تونی بکنی.",
      "**۶. طرح نهایی.** صفحه‌های کلیدی، با توضیح کوتاه کنار هر کدوم. لازم نیست همه‌ی صفحه‌ها رو بذاری. سه تا پنج صفحه‌ای که بیشترین تصمیم پشتشونه کافیه. حالت‌های خطا، حالت خالی و حالت بارگذاری رو هم اگه طراحی کردی نشون بده؛ این‌ها نشونه‌ی طراحی کامله.",
      "**۷. نتیجه و یادگیری.** چه اتفاقی افتاد؟ اگه عدد داری، بنویس. اگه پروژه منتشر نشد یا داده‌ای نداری، بگو موفقیت رو با چه معیاری می‌سنجیدی. و در آخر، یکی دو جمله درباره‌ی اینکه اگه دوباره انجامش می‌دادی چی رو عوض می‌کردی. این بخش بلوغ کاریت رو نشون می‌ده.",
      "## داستان، نه گزارش",
      "بزرگ‌ترین فرق کیس‌استادی خوب و بد، روایته. کیس‌استادی بد شبیه گزارش کاره: «اول تحقیق کردم. بعد پرسونا ساختم. بعد یوزرفلو کشیدم. بعد وایرفریم زدم.» این ترتیب کارهاست، نه داستان.",
      "کیس‌استادی خوب حول یک کشمکش ساخته شده: یک مشکل که حلش ساده نبود. «فکر می‌کردیم کاربرها به‌خاطر هزینه‌ی ارسال سبد رو رها می‌کنن. ولی توی مصاحبه‌ها فهمیدیم مشکل اصلی اینه که نمی‌دونستن سفارش کی می‌رسه.» این جمله خواننده رو می‌کشه جلو، چون یک فرض اشتباه و یک کشف داره.",
      "یک تمرین ساده: کل پروژه رو در سه جمله بنویس. «مسئله این بود. فهمیدیم که. برای همین این کار رو کردیم و این نتیجه رو گرفتیم.» اگه نتونستی، هنوز داستان پروژه‌ت برای خودت روشن نیست.",
      "## چی رو حذف کنیم؟",
      "کیس‌استادی‌ها معمولاً بیش از حد بلندن. چند چیز که تقریباً همیشه می‌شه حذفشون کرد یا خیلی کوتاهشون کرد:",
      "**پرسونای کلیشه‌ای.** پرسونایی با عکس استوک، اسم، سن و جمله‌هایی مثل «دوست داره قهوه بخوره» که هیچ ربطی به تصمیم‌های طراحی نداره، فقط جا می‌گیره. اگه پرسونا ساختی، فقط بخش‌هایی رو نشون بده که روی طراحی اثر گذاشتن.",
      "**نمودار فرایند عمومی.** دایره‌ی معروف «همدلی، تعریف، ایده‌پردازی، پروتوتایپ، تست» چیزی درباره‌ی پروژه‌ی تو نمی‌گه. همه این نمودار رو دیدن.",
      "**همه‌ی صفحه‌ها.** چهل صفحه‌ی موکاپ پشت هم، خواننده رو خسته می‌کنه. صفحه‌هایی رو نگه دار که داستان دارن.",
      "**اسکرین‌شات‌های ناخوانا.** یوزرفلو یا نقشه‌ی سفری که توی تصویر آن‌قدر کوچیکه که خونده نمی‌شه، کمکی نمی‌کنه. یا یک بخشش رو بزرگ کن، یا خلاصه‌ش رو با متن بنویس.",
      "## یک طرح‌واره‌ی نمونه",
      "فرض کن پروژه‌ت بازطراحی فلوی رزرو نوبت یک کلینیک بوده. طرح‌واره‌ی کیس‌استادی می‌تونه این شکلی باشه:",
      "**خلاصه:** «بازطراحی رزرو نوبت آنلاین کلینیک؛ طراح UI/UX در تیم سه‌نفره؛ شش هفته. رزرو از هفت مرحله به سه مرحله رسید و تماس‌های تلفنی برای رزرو کاهش پیدا کرد.»",
      "**مسئله:** «بیشتر بیمارها با وجود اپ، برای رزرو زنگ می‌زدن. منشی‌ها روزانه ده‌ها تماس می‌گرفتن که بیشترش رزرو ساده بود.»",
      "**فهمیدن مسئله:** «با هشت بیمار و دو منشی مصاحبه کردیم. سه یافته‌ی کلیدی: بیمارها نمی‌دونستن کدوم پزشک برای مشکلشون مناسبه؛ تقویم نوبت‌ها روزهای پر رو مثل روزهای خالی نشون می‌داد؛ و بعد از رزرو تأییدیه‌ای نمی‌گرفتن و برای اطمینان زنگ می‌زدن.»",
      "**تصمیم‌ها:** «برای یافته‌ی اول، دو گزینه داشتیم: فیلتر تخصص یا انتخاب بر اساس علائم. انتخاب بر اساس علائم رو کنار گذاشتیم چون ریسک تشخیص اشتباه داشت و به‌جاش توضیح کوتاه هر تخصص رو اضافه کردیم. برای یافته‌ی دوم، اولین زمان خالی رو بالای صفحه آوردیم. برای یافته‌ی سوم، پیامک تأیید و یادآوری.»",
      "**طرح نهایی:** سه صفحه‌ی اصلی، حالت «نوبت خالی نیست» و صفحه‌ی تأیید، هر کدوم با یک جمله توضیح.",
      "**نتیجه و یادگیری:** «طبق گزارش کلینیک، تماس‌های رزرو در ماه اول به‌طور محسوس کم شد. اگه دوباره انجامش می‌دادم، زودتر با منشی‌ها تست می‌کردم؛ چون بخشی از فلو رو اونا از طرف بیمارهای مسن انجام می‌دن.»",
      "می‌بینی که هر بخش کوتاهه، ولی همه‌ی تصمیم‌ها به یک یافته وصل شدن. این زنجیره‌ی «یافته به تصمیم» چیزیه که کیس‌استادی رو قانع‌کننده می‌کنه. اگه دنبال یک پروژه‌ی تمرینی برای ساختن همچین کیس‌استادی هستی، [بریف‌ساز تمرینی](/tools/brief-generator) بریف‌هایی با مسئله، پرسونا و محدودیت واقعی‌نما می‌ده.",
      "## قالب و ظاهر",
      "کیس‌استادی رو می‌تونی توی سایت شخصی، بیهنس، یا یک فایل PDF منتشر کنی. سایت شخصی بیشترین کنترل رو بهت می‌ده و بیهنس دیده شدن بیشتری داره. مهم‌تر از پلتفرم، خوانایی متنه: تیترهای روشن که خواننده‌ی سریع بتونه با اسکرول ساختار رو بفهمه، پاراگراف‌های کوتاه، و تصویرهایی که با توضیح همراهن.",
      "تیترها رو طوری بنویس که خودشون داستان رو بگن. به‌جای «تحقیق»، بنویس «بیمارها نمی‌دونستن کدوم پزشک رو انتخاب کنن». خواننده‌ای که فقط تیترها رو بخونه هم باید بفهمه چه اتفاقی افتاد. برای الهام گرفتن از نمونه‌کارهای خوب، [منابع الهام و رفرنس](/resources/inspiration) رو ببین.",
      "## اشتباه‌های رایج",
      "**شروع با فرایند به‌جای مسئله.** اگه پاراگراف اول درباره‌ی متدولوژی باشه، خواننده‌ی سریع قبل از رسیدن به اصل ماجرا می‌ره.",
      "**پنهان کردن نقش.** «ما» گفتن درباره‌ی کار تیمی درسته، ولی باید معلوم باشه کدوم تصمیم‌ها مال تو بوده.",
      "**ادعای بدون شاهد.** «تجربه‌ی کاربری رو بهبود دادم» بدون هیچ شاهدی، ادعای خالیه. عدد، نقل‌قول، نتیجه‌ی تست، یا حداقل معیاری که می‌خواستی اندازه بگیری رو بیار.",
      "**جا انداختن شکست‌ها.** پروژه‌ای که همه‌چیزش بی‌نقص پیش رفته، قابل‌باور نیست. یک فرض اشتباه که با تحقیق اصلاح شد، داستان رو قوی‌تر می‌کنه، نه ضعیف‌تر.",
      "**یک کیس‌استادی برای همه‌ی پروژه‌ها.** همه‌ی پروژه‌ها لازم نیست کیس‌استادی کامل باشن. دو سه کیس‌استادی عمیق، به‌علاوه‌ی چند پروژه‌ی کوتاه‌تر با یک پاراگراف توضیح، ترکیب بهتریه. درباره‌ی انتخاب و چیدن پروژه‌ها توی [راهنمای ساخت نمونه‌کار](/articles/portfolio-guide) نوشتیم.",
      "## از کیس‌استادی تا مصاحبه",
      "کیس‌استادی خوب فقط برای خوندن نیست؛ اسکلت مصاحبه‌ته. توی تقریباً همه‌ی مصاحبه‌های طراحی ازت می‌خوان یک پروژه رو تعریف کنی، و اگه کیس‌استادی رو با ساختار «مسئله، یافته، تصمیم، نتیجه» نوشته باشی، همون ساختار رو برای تعریف شفاهی هم داری. قبل از مصاحبه، هر کیس‌استادی رو یک بار با صدای بلند در پنج دقیقه تعریف کن و ببین کجاها گیر می‌کنی. همون‌جاها معمولاً جاهایی‌ان که توی متن هم ضعیف‌ترن.",
      "یک فرق مهم هم هست: توی مصاحبه، طرف مقابل وسط حرفت سؤال می‌پرسه. برای هر تصمیم کلیدی، دلیل دومی هم آماده داشته باش که توی متن ننوشتی. سؤال‌های پرتکرار و اینکه جواب خوب چه شکلیه رو توی [سؤال‌های مصاحبه‌ی استخدام طراح UI/UX](/articles/ui-ux-interview-questions) جمع کردیم.",
      "اگه هنوز با روش‌های تحقیق مثل مصاحبه، کارت‌سورتینگ و تست کاربردپذیری آشنا نیستی و نمی‌دونی بخش «فهمیدن مسئله» رو با چی پر کنی، از [آموزش متنی تجربه کاربری](/learn/ux) شروع کن. هر روشی که اونجا یاد می‌گیری، یک ابزار برای پیدا کردن همون یافته‌هاییه که کیس‌استادی رو قوی می‌کنن.",
      "## سؤال‌های رایج",
      "**کیس‌استادی چقدر باید بلند باشه؟** اون‌قدر که داستان کامل بشه و نه بیشتر. معمولاً خوندنش بین پنج تا ده دقیقه طول می‌کشه. اگه خلاصه‌ی بالای صفحه به‌تنهایی کامل باشه، طول بقیه کمتر مشکل‌سازه.",
      "**برای پروژه‌ی تمرینی هم کیس‌استادی بنویسم؟** حتماً، با برچسب صادقانه‌ی «پروژه‌ی مفهومی». توی پروژه‌ی تمرینی داده‌ی واقعی نداری، پس روی فرایند فکر، فرضیات و تصمیم‌ها تمرکز کن و چند مصاحبه‌ی کوچیک با آدم‌های واقعی هم انجام بده.",
      "**اطلاعات محرمانه‌ی پروژه رو چی‌کار کنم؟** عددها رو به درصد تبدیل کن، اسم مشتری رو بردار یا کلی بنویس («یک فروشگاه آنلاین بزرگ») و داده‌های حساس رو از تصویرها پاک کن. اگه قرارداد اجازه‌ی نمایش نمی‌ده، فرایند رو با طرح‌های بازسازی‌شده تعریف کن.",
      "**کیس‌استادی رو فارسی بنویسم یا انگلیسی؟** به مخاطبت بستگی داره. برای بازار ایران فارسی کافیه و خوانایی بیشتری داره؛ برای کار بین‌المللی، انگلیسی. اگه وقتش رو داری، بهترین پروژه‌ت رو به هر دو زبان داشته باش.",
      "**از کجا بازخورد بگیرم؟** کیس‌استادی رو قبل از انتشار به یک طراح دیگه نشون بده و ازش بخواه بعد از دو دقیقه مرور، داستان پروژه رو برات تعریف کنه. اگه نتونست، ساختار مشکل داره. توی [دوره‌ی طراحی پرتفولیو](/courses/portfolio) یاد می‌گیری کیس‌استادی رو طوری بچینی که از همین تست سربلند بیرون بیاد."
    ],
    "date": "۱۴۰۵/۰۹/۳۰",
    "readTime": 11,
    "tags": [
      "Case Study",
      "Portfolio",
      "UX"
    ],
    "category": "تجربه کاربری",
    "color": "#EEF6FF",
    "accent": "#2563eb"
  },
  {
    "id": "19",
    "slug": "ui-ux-interview-questions",
    "cover": "/images/articles/ui-ux-interview-questions.jpg",
    "title": "سؤال‌های مصاحبه‌ی استخدام طراح UI/UX و اینکه جواب خوب چه شکلیه",
    "excerpt": "مصاحبه‌ی طراحی امتحان حفظی نیست. مصاحبه‌کننده می‌خواد ببینه چطور فکر می‌کنی. اینجا پرتکرارترین سؤال‌ها رو جمع کردیم، با اینکه پشت هر سؤال دنبال چی می‌گردن.",
    "body": [
      "بیشتر استرس مصاحبه از ندونستن میاد: نمی‌دونی چی می‌پرسن و نمی‌دونی جواب «درست» چیه. خبر خوب اینکه سؤال‌های مصاحبه‌ی طراحی، با وجود ظاهرهای مختلف، چند دسته‌ی ثابت دارن. و خبر بهتر اینکه جواب درست تقریباً هیچ‌وقت یک جمله‌ی حفظی نیست؛ یک داستان واقعی از کار خودته که با ساختار درست تعریفش کنی.",
      "این مقاله سؤال‌ها رو دسته‌بندی می‌کنه و برای هر دسته می‌گه مصاحبه‌کننده دنبال چی می‌گرده و یک جواب خوب چه اجزایی داره. هدف این نیست که جواب حفظ کنی؛ هدف اینه که قبل از مصاحبه داستان‌هات رو آماده کنی.",
      "## مراحل معمول یک فرایند استخدام",
      "شرکت‌ها با هم فرق دارن، ولی الگوی رایج این شکلیه: یک تماس کوتاه با کارشناس جذب برای آشنایی و انتظار حقوقی، یک مصاحبه با مدیر طراحی یا طراح ارشد که بیشتر روی نمونه‌کار می‌گذره، یک تمرین طراحی (حضوری یا در خونه)، و گاهی یک جلسه با مدیر محصول یا برنامه‌نویس‌ها برای سنجش همکاری. توی شرکت‌های کوچیک ممکنه همه‌ی این‌ها توی یک یا دو جلسه خلاصه بشه.",
      "دونستن این مراحل کمک می‌کنه برای هر جلسه درست آماده بشی. لازم نیست توی تماس اول کل کیس‌استادی رو تعریف کنی، و لازم نیست توی جلسه‌ی فنی درباره‌ی انتظار حقوقی چونه بزنی.",
      "## دسته‌ی اول: «خودت رو معرفی کن»",
      "این سؤال تقریباً همیشه اولین سؤاله و خیلی‌ها با خوندن رزومه از حفظ خرابش می‌کنن. مصاحبه‌کننده رزومه‌ت رو جلوش داره. چیزی که می‌خواد بشنوه، داستانه: از کجا اومدی، الان روی چی تمرکز داری، و چرا این نقش.",
      "یک ساختار خوب برای یک تا دو دقیقه: یک جمله درباره‌ی مسیرت («از گرافیک اومدم و سه ساله روی محصول دیجیتال کار می‌کنم»)، یک جمله درباره‌ی کاری که بهش افتخار می‌کنی، و یک جمله درباره‌ی اینکه چرا این شرکت. جمله‌ی آخر نشون می‌ده که درباره‌ی شرکت تحقیق کردی و فقط برای هر آگهی درخواست نفرستادی.",
      "## دسته‌ی دوم: مرور نمونه‌کار",
      "مهم‌ترین بخش بیشتر مصاحبه‌های طراحی اینه که یک یا دو پروژه رو از نمونه‌کارت تعریف کنی. معمولاً می‌گن «یکی از پروژه‌هایی که بهش افتخار می‌کنی رو برامون تعریف کن.» اینجا جاییه که بیشترین امتیاز رو می‌گیری یا از دست می‌دی.",
      "مصاحبه‌کننده دنبال این‌هاست: مسئله رو فهمیدی یا فقط صفحه کشیدی؟ چه گزینه‌هایی رو بررسی کردی و چرا یکی رو انتخاب کردی؟ با محدودیت‌ها چطور کنار اومدی؟ نقش خودت دقیقاً چی بود؟ و نتیجه چی شد؟",
      "ساختاری که جواب می‌ده: زمینه (محصول، کاربر، مسئله در یک دو جمله)، نقش تو، فرایند با تأکید روی دو سه تصمیم کلیدی، و نتیجه. روی تصمیم‌ها بیشتر از تصویرها وقت بذار. جمله‌ای مثل «دو راه داشتیم، این یکی رو انتخاب کردیم چون...» از ده تا صفحه‌ی قشنگ ارزشمندتره.",
      "پروژه‌ای رو انتخاب کن که درباره‌ش با جزئیات می‌تونی حرف بزنی، نه لزوماً خوشگل‌ترینش رو. و آماده باش وسط حرفت سؤال بپرسن: «چرا اینجا از تب استفاده کردی نه از منوی کشویی؟» اگه برای تصمیم‌هات دلیل داری، این سؤال‌ها فرصتن، نه تهدید. برای ساختن کیس‌استادی‌ای که این داستان رو داره، مقاله‌ی [کیس‌استادی UX](/articles/ux-case-study) رو بخون.",
      "## دسته‌ی سوم: فرایند و روش کار",
      "سؤال‌هایی مثل «فرایند طراحیت چه شکلیه؟» یا «یک پروژه‌ی جدید رو از کجا شروع می‌کنی؟» جواب کتابی رو جذب می‌کنن: «اول تحقیق، بعد ایده‌پردازی، بعد پروتوتایپ، بعد تست.» این جواب غلط نیست، ولی هیچ چیزی درباره‌ی تو نمی‌گه.",
      "جواب بهتر نشون می‌ده فرایندت رو با شرایط تطبیق می‌دی. مثلاً: «بستگی به زمان و ریسک داره. توی پروژه‌ی آخرم فقط دو هفته وقت داشتیم، پس به‌جای تحقیق کامل، پنج مصاحبه‌ی سریع با کاربرهای فعلی گرفتیم و داده‌ی پشتیبانی رو مرور کردیم.» با یک مثال واقعی جواب بده، نه با نمودار.",
      "اگه سؤال درباره‌ی تحقیق کاربره، بدون اینکه ادعای بزرگ کنی بگو دقیقاً چه کارهایی انجام دادی. مبانیش رو توی [راهنمای تحقیق کاربر](/articles/user-research-basics) نوشتیم.",
      "## دسته‌ی چهارم: همکاری و اختلاف نظر",
      "«یک بار که با مدیر محصول یا برنامه‌نویس سر طرح اختلاف داشتی رو تعریف کن.» این سؤال برای سنجش بلوغ کاریه. مصاحبه‌کننده نمی‌خواد بشنوه که همیشه حق با تو بود؛ می‌خواد ببینه چطور با دلیل و داده بحث می‌کنی و کی کوتاه میای.",
      "یک قالب مفید برای این سؤال‌ها روش STAR‌ه: موقعیت (Situation)، وظیفه (Task)، اقدام (Action) و نتیجه (Result). موقعیت رو کوتاه بگو، روی کاری که خودت کردی تمرکز کن و با نتیجه تموم کن، حتی اگه نتیجه این بود که فهمیدی اشتباه می‌کردی. یک داستان صادقانه درباره‌ی اشتباه و یادگیری، از داستان قهرمانانه‌ی بی‌نقص قابل‌باورتره.",
      "سؤال‌های مشابه: «با بازخورد منفی چطور برخورد می‌کنی؟»، «وقتی ددلاین نمی‌رسه چی‌کار می‌کنی؟»، «چطور طرحت رو به برنامه‌نویس تحویل می‌دی؟» برای هر کدوم یک داستان واقعی آماده داشته باش.",
      "## دسته‌ی پنجم: عدد و اثر",
      "«از کجا فهمیدی طراحیت موفق بود؟» این سؤال توی شرکت‌های محصول‌محور تقریباً قطعیه. جواب ضعیف: «کارفرما راضی بود.» جواب قوی به یک معیار مشخص اشاره می‌کنه: نرخ تکمیل یک فلو، تعداد تیکت پشتیبانی، زمان انجام یک کار، یا نتیجه‌ی یک تست کاربردپذیری.",
      "اگه توی پروژه‌هات به داده دسترسی نداشتی، صادق باش و بگو اگه دسترسی داشتی چی رو اندازه می‌گرفتی. «اونجا داده نداشتیم، ولی اگه داشتیم، درصد کسانی که از صفحه‌ی سبد به پرداخت می‌رسن رو دنبال می‌کردم» نشون می‌ده طرز فکر درست رو داری.",
      "## دسته‌ی ششم: سؤال‌های طراحی روی هوا",
      "بعضی مصاحبه‌ها یک سؤال طراحی می‌پرسن که باید همون‌جا روش فکر کنی: «یک اپ برای یادآوری مصرف دارو طراحی کن» یا «تجربه‌ی یک دستگاه خودپرداز رو بهتر کن.» اینجا جواب نهایی مهم نیست؛ نحوه‌ی فکر کردنت مهمه.",
      "قبل از کشیدن هر چیزی سؤال بپرس: کاربر کیه؟ مهم‌ترین مشکلش چیه؟ محدودیت‌ها چی‌ان؟ موفقیت یعنی چی؟ بعد بلند فکر کن، چند گزینه رو کنار هم بذار و یکی رو با دلیل انتخاب کن. سکوت طولانی و کشیدن بی‌صدا بدترین کاریه که می‌شه کرد. اصول روان‌شناسی که پشت تصمیم‌هات هست، مثل [قانون هیک](/tools/ux-laws/hicks-law) یا [قانون فیتس](/tools/ux-laws/fitts-law)، اینجا خیلی به کار میان.",
      "## تمرین در خونه (Take-home)",
      "خیلی از شرکت‌ها یک تمرین طراحی می‌دن که چند روز وقت داری انجامش بدی. چند نکته که فرق ایجاد می‌کنه:",
      "**زمان رو رعایت کن.** اگه گفتن چهار تا شش ساعت، سه روز روش کار نکن. مصاحبه‌کننده می‌خواد ببینه با زمان محدود چطور اولویت‌بندی می‌کنی، و کاری که با زمان بی‌نهایت ساخته شده چیزی درباره‌ی این مهارت نشون نمی‌ده.",
      "**فرضیاتت رو بنویس.** هر جا اطلاعات کم بود، یک فرض منطقی کن و بنویسش. «فرض کردم بیشتر کاربرها با گوشی وارد می‌شن چون...» نشون می‌ده آگاهانه تصمیم گرفتی.",
      "**فرایند رو نشون بده، نه فقط نتیجه.** یک صفحه برای مسئله و فرضیات، یک صفحه برای یوزرفلو، چند صفحه‌ی طراحی، و یک صفحه برای «اگه وقت بیشتری داشتم چی‌کار می‌کردم». این آخری خیلی مهمه.",
      "اگه تمرین خیلی بزرگه و بوی کار مجانی برای پروژه‌ی واقعی شرکت می‌ده، حق داری بپرسی محدوده‌ش چقدره یا پیشنهاد بدی یک نمونه‌کار موجودت رو با جزئیات تعریف کنی.",
      "## مصاحبه‌ی آنلاین؛ چند نکته‌ی فنی",
      "خیلی از مصاحبه‌ها حالا آنلاین برگزار می‌شن و جزئیات فنی می‌تونه کل جلسه رو خراب کنه. قبل از جلسه، لینک تماس رو یک بار باز کن و اشتراک صفحه رو امتحان کن. فایل یا سایت نمونه‌کارت رو از قبل باز داشته باش و تب‌های بی‌ربط رو ببند؛ هیچ‌کس دوست نداره وسط مرور نمونه‌کار، پیام‌های شخصی‌ت رو ببینه.",
      "موقع ارائه‌ی نمونه‌کار، به‌جای اسکرول سریع یک صفحه‌ی بلند، روی هر بخش مکث کن و بگو چی داره نشون می‌ده. اگه اینترنتت ناپایداره، یک نسخه‌ی PDF آماده داشته باش که بتونی توی چت بفرستی. و یادت باشه توی تماس تصویری، سکوت طولانی‌تر از جلسه‌ی حضوری حس می‌شه؛ وقتی داری فکر می‌کنی، بلند بگو «یک لحظه بذار فکر کنم» تا طرف مقابل بدونه ارتباط قطع نشده.",
      "اگه تمرین طراحی زنده توی فیگما یا فیگجم ازت خواستن، از قبل با میانبرهای اصلی راحت باش. سرعت لازم نیست بالا باشه، ولی گیر کردن سر پیدا کردن یک ابزار ساده، تمرکز هر دو طرف رو از فکر کردن به مسئله پرت می‌کنه.",
      "## سؤال‌هایی که تو باید بپرسی",
      "آخر تقریباً همه‌ی مصاحبه‌ها می‌پرسن «سؤالی داری؟» و «نه، ممنون» بدترین جوابه. این فرصتیه که هم علاقه نشون بدی و هم بفهمی این شغل به دردت می‌خوره یا نه. چند سؤال خوب:",
      "«تیم طراحی چند نفره‌ست و به کی گزارش می‌ده؟» «طراح‌ها از کدوم مرحله وارد پروژه می‌شن؛ از تعریف مسئله یا وقتی همه‌چیز مشخص شده؟» «آخرین باری که یک تصمیم طراحی به‌خاطر نتیجه‌ی تحقیق عوض شد کی بود؟» «دیزاین سیستم دارید؟ کی نگهش می‌داره؟» «یک طراح موفق در شش ماه اول اینجا چه کاری کرده؟»",
      "جواب‌های این سؤال‌ها بهت می‌گه طراحی توی این شرکت جدی گرفته می‌شه یا فقط «قشنگ کردن» کار برنامه‌نویس‌هاست.",
      "## چند اشتباه رایج",
      "**بد گفتن از کارفرمای قبلی.** حتی اگه حق با تو بوده، توی مصاحبه بی‌طرف حرف بزن. «اونجا فرصت تحقیق نداشتیم و دنبال جایی هستم که داشته باشم» خیلی بهتر از گلایه‌ست.",
      "**«ما» به‌جای «من».** کار تیمی ارزشمنده، ولی مصاحبه‌کننده می‌خواد بدونه نقش خود تو چی بود. هر جا لازمه، مشخص کن کدوم بخش کار خودت بوده.",
      "**نمونه‌کار آفلاین نداشتن.** اینترنت ممکنه قطع بشه یا لینک باز نشه. یک نسخه‌ی PDF از کیس‌استادی‌هات روی لپ‌تاپ داشته باش.",
      "## سؤال‌های رایج",
      "**مصاحبه‌ی طراحی چقدر طول می‌کشه؟** هر جلسه معمولاً بین ۴۵ تا ۹۰ دقیقه‌ست، و کل فرایند بسته به شرکت از یک هفته تا یک ماه. شرکت‌های کوچیک سریع‌ترن.",
      "**درباره‌ی حقوق کی حرف بزنم؟** معمولاً کارشناس جذب توی تماس اول می‌پرسه. قبلش با پرس‌وجو از هم‌سطح‌هات یک بازه‌ی واقع‌بینانه پیدا کن و بازه بگو، نه یک عدد دقیق.",
      "**اگه جواب سؤالی رو نمی‌دونستم چی؟** صادقانه بگو و نشون بده چطور پیداش می‌کنی. «با این روش کار نکردم، ولی اگه لازم باشه از اینجا شروع می‌کنم...» از حدس زدن و ادعای بی‌پشتوانه خیلی بهتره.",
      "**چند پروژه برای مصاحبه آماده کنم؟** دو پروژه که بتونی با جزئیات تعریفشون کنی کافیه، به‌علاوه‌ی چند داستان کوتاه برای سؤال‌های رفتاری. کیفیت تعریف مهم‌تر از تعداد پروژه‌ست.",
      "**از کجا برای مصاحبه آماده بشم؟** اول نمونه‌کار و [رزومه‌ت](/articles/ui-designer-resume) رو مرتب کن، بعد داستان‌هات رو بلند تمرین کن. اگه می‌خوای نمونه‌کارت رو از پایه مرتب کنی، [دوره‌ی طراحی پرتفولیو](/courses/portfolio) قدم‌به‌قدم همین رو یاد می‌ده."
    ],
    "date": "۱۴۰۵/۰۹/۲۹",
    "readTime": 11,
    "tags": [
      "Interview",
      "Career",
      "UX"
    ],
    "category": "بازار کار",
    "color": "#EEFBF8",
    "accent": "#0d9488"
  },
  {
    "id": "18",
    "slug": "ui-designer-resume",
    "cover": "/images/articles/ui-designer-resume.jpg",
    "title": "رزومه‌ی طراح UI/UX که دعوت به مصاحبه می‌گیره؛ ساختار، نمونه و اشتباه‌ها",
    "excerpt": "رزومه‌ی طراح قرار نیست جای نمونه‌کار رو بگیره. کارش اینه که در کمتر از یک دقیقه قانع کنه لینک نمونه‌کارت ارزش باز کردن داره. این مقاله می‌گه چطور.",
    "body": [
      "خیلی از طراح‌ها فکر می‌کنن رزومه برای کسی که نمونه‌کار داره بی‌اهمیته. در عمل برعکسه. توی بیشتر شرکت‌ها، اولین کسی که درخواستت رو می‌بینه مدیر طراحی نیست، کارشناس جذبه که روزی ده‌ها رزومه رو مرور می‌کنه و برای هر کدوم چند ثانیه وقت داره. اگه رزومه‌ت توی همون چند ثانیه نگه‌ش نداره، لینک نمونه‌کارت هیچ‌وقت باز نمی‌شه.",
      "پس رزومه‌ی طراح یک وظیفه‌ی مشخص داره: نشون بده تو برای این نقش مناسبی و آدم رو به نمونه‌کارت بفرسته. نه بیشتر، نه کمتر. با همین دید، تصمیم‌گیری درباره‌ی چیزی که توش بنویسی خیلی راحت‌تر می‌شه.",
      "## رزومه و نمونه‌کار؛ هر کدوم کار خودش",
      "نمونه‌کار جاییه که فرایند فکرت رو نشون می‌دی: مسئله، تحقیق، گزینه‌ها، تصمیم‌ها و نتیجه. رزومه خلاصه‌ی سابقه‌ته: کجا کار کردی، چه نقشی داشتی و چه اثری گذاشتی. اشتباه رایج اینه که یکی رو جای اون یکی بذاری. رزومه‌ای که پر از تصویر طرح‌هاته، نه درست خونده می‌شه و نه جای نمونه‌کار رو می‌گیره.",
      "اگه هنوز نمونه‌کار درستی نداری، قبل از رزومه سراغ اون برو. توی [راهنمای ساخت نمونه‌کار](/articles/portfolio-guide) قدم‌به‌قدم نوشتیم چی لازم داری.",
      "## ساختار پیشنهادی، از بالا به پایین",
      "**سربرگ:** اسم، عنوان شغلی که دنبالشی (نه عنوانی که داشتی)، شهر، ایمیل، شماره، و مهم‌تر از همه لینک نمونه‌کار. لینک نمونه‌کار باید بالای صفحه و قابل کلیک باشه، نه آخر صفحه و نه به‌شکل QR کد. لینکدین هم اگه به‌روزه، بذار.",
      "**خلاصه‌ی دوسه‌خطی:** نه یک پاراگراف کلی درباره‌ی عشق به طراحی. دو سه خط مشخص: چند ساله کار می‌کنی، روی چه نوع محصولی، و قوی‌ترین نقطه‌ت چیه. مثلاً: «طراح محصول با سه سال سابقه در فین‌تک؛ تمرکزم روی فلوهای پرداخت و ساده‌سازی فرم‌های طولانیه.» همین دو خط از یک پاراگراف شعاری خیلی بیشتر کار می‌کنه.",
      "**سابقه‌ی کاری:** از جدید به قدیم. برای هر شرکت اسم، عنوان، بازه‌ی زمانی و سه تا پنج بولت. بخش اصلی رزومه همینه و پایین‌تر مفصل درباره‌ش حرف می‌زنیم.",
      "**پروژه‌های منتخب:** اگه سابقه‌ی کاری کمی داری، این بخش رو بالاتر از سابقه بذار. دو یا سه پروژه با یک خط توضیح و لینک مستقیم به کیس‌استادی همون پروژه.",
      "**مهارت‌ها و ابزارها:** کوتاه و دسته‌بندی‌شده. مثلاً «طراحی: تحقیق کاربر، معماری اطلاعات، طراحی رابط، دیزاین سیستم» و «ابزار: فیگما، فیگجم، Maze». نوار درصدی مهارت نکش؛ «فیگما ۹۰٪» برای کسی که می‌خونه هیچ معنای قابل سنجشی نداره.",
      "**تحصیلات و دوره‌ها:** آخر رزومه و کوتاه. اگه رشته‌ت بی‌ربطه، مشکلی نیست؛ خیلی از طراح‌های خوب از رشته‌های دیگه اومدن. دوره‌های مرتبط رو هم با اسم مؤسسه بنویس.",
      "## هر بولت سابقه رو چطور بنویسیم؟",
      "بیشتر رزومه‌ها پر از جمله‌هایی مثل «طراحی رابط کاربری اپلیکیشن» یا «همکاری با تیم توسعه» هستن. این جمله‌ها غلط نیستن، فقط هیچ چیزی رو از بقیه‌ی متقاضی‌ها متمایز نمی‌کنن. هر بولت خوب سه جزء داره: چه کاری کردی، چطور، و چه نتیجه‌ای داشت.",
      "به‌جای «طراحی فرآیند ثبت‌نام» بنویس: «فرم ثبت‌نام هفت‌مرحله‌ای رو با حذف فیلدهای غیرضروری و ورود با کد یک‌بارمصرف به سه مرحله رسوندم؛ نرخ تکمیل ثبت‌نام حدود ۲۰ درصد بیشتر شد.» این جمله نشون می‌ده مسئله رو فهمیدی، راه‌حل داشتی و نتیجه رو دنبال کردی.",
      "اگه عدد دقیق نداری، دروغ نگو و عدد نساز. می‌تونی اثر کیفی رو بنویسی: «تعداد تیکت‌های پشتیبانی درباره‌ی پیگیری سفارش به‌طور محسوس کم شد» یا «این کامپوننت‌ها در چهار تیم محصول استفاده شدن.» مصاحبه‌کننده درباره‌ی هر عددی که بنویسی سؤال می‌پرسه، پس فقط چیزی بنویس که بتونی ازش دفاع کنی.",
      "فعل‌ها رو هم دقیق انتخاب کن. «مشارکت داشتم» نقشت رو گنگ می‌کنه. اگه خودت طراحی کردی بنویس «طراحی کردم»، اگه تیم رو هدایت کردی بنویس «هدایت کردم». کار تیمی رو هم صادقانه بنویس: «همراه یک محقق، دوازده مصاحبه با فروشنده‌ها انجام دادیم.»",
      "## پروژه‌ها رو چطور معرفی کنیم؟",
      "برای هر پروژه‌ی منتخب یک خط کافیه که بگه محصول چی بود، مسئله چی بود و نقش تو چی بود، و بعد لینک مستقیم به کیس‌استادی. لینک مستقیم مهمه؛ اگه فقط لینک صفحه‌ی اول نمونه‌کار رو بدی، خواننده باید خودش بگرده که این پروژه کجاست.",
      "پروژه‌ی تمرینی هم کاملاً قابل قبوله، به شرطی که صادقانه بنویسی تمرینی بوده. «پروژه‌ی مفهومی: بازطراحی فلوی رزرو نوبت کلینیک» از یک پروژه‌ی تمرینی که خودش رو واقعی جا بزنه خیلی محترمانه‌تره. برای پیدا کردن پروژه‌ی تمرینی واقعی‌نما، [بریف‌ساز تمرینی](/tools/brief-generator) دقیقاً برای همین ساخته شده.",
      "## رزومه‌ی فارسی یا انگلیسی؟",
      "به جایی که درخواست می‌دی بستگی داره. بیشتر شرکت‌های ایرانی رزومه‌ی فارسی رو راحت‌تر می‌خونن، ولی خیلی از استارتاپ‌ها و شرکت‌های فناوری رزومه‌ی انگلیسی هم قبول می‌کنن و بعضی‌هاشون ترجیحش می‌دن. برای شرکت‌های خارجی و کار ریموت، انگلیسی الزامیه.",
      "پیشنهاد عملی: هر دو نسخه رو داشته باش و با هم هماهنگ نگه دار. نسخه‌ی انگلیسی ترجمه‌ی تحت‌اللفظی نسخه‌ی فارسی نباشه؛ اصطلاحات رایج حوزه رو به کار ببر، مثل Led، Designed، Shipped و Improved. توی نسخه‌ی فارسی هم واژه‌های تخصصی رو بی‌دلیل فارسی‌سازی نکن؛ «یوزرفلو» برای خواننده‌ی این حوزه از «جریان کاربری» آشناتره، ولی یکدست بودن مهم‌تر از انتخاب خود واژه‌ست.",
      "## سامانه‌های غربالگری رزومه (ATS)",
      "شرکت‌های بزرگ‌تر، مخصوصاً خارجی‌ها، رزومه‌ها رو اول با نرم‌افزارهای ردیابی متقاضی (ATS) غربال می‌کنن. این نرم‌افزارها متن رزومه رو می‌خونن و دنبال کلمه‌های کلیدی آگهی می‌گردن. رزومه‌ای که متنش داخل تصویره یا با جدول‌های پیچیده چیده شده، ممکنه درست خونده نشه.",
      "چند قانون ساده: رزومه رو به‌صورت PDF متنی بفرست، نه عکس. از ساختار یک‌ستونه یا دوستونه‌ی ساده استفاده کن. عنوان بخش‌ها رو معمولی بنویس (Experience، Skills، Education). و کلمه‌های کلیدی آگهی رو، اگه واقعاً بلدی، با همون عبارت‌ها توی رزومه بیار. اگه آگهی نوشته Design Systems و تو نوشتی «کتابخونه‌ی کامپوننت»، ممکنه نرم‌افزار ربطشون رو نفهمه.",
      "## خود رزومه یک تمرین طراحیه",
      "کسی که رزومه‌ی طراح رو می‌خونه، ناخودآگاه دنبال نشونه‌های مهارت طراحی توی خود رزومه‌ست. سلسله‌مراتب روشن، فاصله‌گذاری منظم، تایپوگرافی خوانا و هم‌ترازی درست، خودشون یک نمونه‌کار کوچیکن. یک فونت یا دو فونت کافیه، یک رنگ تأکیدی کافیه، و حاشیه‌ی سفید کافی از هر تزئینی ارزشمندتره.",
      "ولی خلاقیت زیادی هم ضرر داره. رزومه‌ای که شبیه پوستره، یا متنش روی پس‌زمینه‌ی رنگی کم‌کنتراسته، یا برای خوندنش باید چشم رو دنبال مسیرهای عجیب کشید، کار خواننده رو سخت می‌کنه. اصول خوانایی که توی [مبانی رابط کاربری](/learn/ui) یاد می‌گیری، اینجا هم صدق می‌کنه. برای فونت فارسی هم از [فهرست فونت‌های فارسی](/resources/persian-fonts) یک فونت متن خوانا انتخاب کن.",
      "طول رزومه: برای تازه‌کار یک صفحه، برای کسی با سابقه‌ی چندساله حداکثر دو صفحه. اگه بیشتر شد، یعنی داری جزئیاتی می‌نویسی که جاش توی نمونه‌کار یا مصاحبه‌ست.",
      "## یک نمونه‌ی قبل و بعد",
      "بیا یک بخش سابقه رو با هم بازنویسی کنیم. نسخه‌ی اول، همون چیزی که توی خیلی از رزومه‌ها می‌بینیم: «طراح UI در شرکت فلان؛ طراحی صفحات اپلیکیشن، همکاری با تیم برنامه‌نویسی، طراحی بنر برای شبکه‌های اجتماعی.» هیچ‌کدوم از این جمله‌ها غلط نیست، ولی خواننده نمی‌فهمه این آدم چه مسئله‌ای رو حل کرده و کارش چقدر اثر داشته.",
      "نسخه‌ی دوم: «طراح UI در یک اپ تحویل غذا (۱۴۰۲ تا ۱۴۰۴). صفحه‌ی پیگیری سفارش رو بر اساس تحلیل تیکت‌های پشتیبانی بازطراحی کردم و زمان تقریبی رسیدن رو بالای صفحه آوردم؛ سؤال‌های پشتیبانی درباره‌ی وضعیت سفارش کم شد. یک کتابخونه‌ی ۴۰ کامپوننتی ساختم که دو تیم محصول ازش استفاده می‌کنن. با برنامه‌نویس‌ها روند تحویل طرح رو مستند کردیم و رفت‌وبرگشت‌ها کمتر شد.» بنر شبکه‌های اجتماعی حذف شد، چون برای نقش طراح محصول اهمیتی نداره.",
      "طول هر دو نسخه تقریباً یکیه، ولی دومی به سه سؤال جواب می‌ده که مصاحبه‌کننده توی ذهنشه: چه مسئله‌ای، چه کاری، چه اثری. همین سه سؤال رو برای هر بولت رزومه‌ت بپرس.",
      "## اشتباه‌های رایج",
      "**فهرست کردن همه‌ی ابزارها.** فتوشاپ، ایلاستریتور، افتر افکت، بلندر، فیگما، XD، اسکچ، اینویژن... وقتی همه‌چیز رو بنویسی، هیچ‌چیز برجسته نمی‌شه. ابزارهایی رو بنویس که به این نقش مربوطن و واقعاً باهاشون کار کردی.",
      "**عکس پرسنلی و اطلاعات شخصی غیرضروری.** وضعیت تأهل، تاریخ تولد و کد ملی به ارزیابی مهارتت کمکی نمی‌کنه. عکس هم برای شرکت‌های خارجی معمولاً توصیه نمی‌شه.",
      "**یک رزومه برای همه‌ی آگهی‌ها.** لازم نیست برای هر آگهی از صفر بنویسی، ولی خلاصه‌ی بالای رزومه و ترتیب پروژه‌ها رو با آگهی هماهنگ کن. اگه آگهی برای محصول B2B‌ه، پروژه‌ی پنل مدیریتت رو اول بیار.",
      "**لینک خراب یا قفل.** قبل از فرستادن، لینک نمونه‌کار رو توی یک مرورگر ناشناس باز کن. فایل فیگمایی که دسترسی‌ش بسته‌ست یا سایتی که از خارج باز نمی‌شه، یعنی فرصت از دست رفته.",
      "**غلط تایپی.** یک غلط تایپی برای طراحی که ادعای دقت در جزئیات داره، گرون تموم می‌شه. رزومه رو با صدای بلند بخون یا بده یک نفر دیگه بخونه.",
      "## بعد از فرستادن",
      "رزومه فقط در رو باز می‌کنه. بعدش نوبت مصاحبه‌ست، که توی مقاله‌ی [سؤال‌های مصاحبه‌ی استخدام طراح UI/UX](/articles/ui-ux-interview-questions) مفصل درباره‌ش نوشتیم. اگه هم هنوز اولین کارت رو پیدا نکردی، [راهنمای پیدا کردن اولین کار طراحی](/articles/first-design-job) مسیر رو قدم‌به‌قدم توضیح داده.",
      "## سؤال‌های رایج",
      "**رزومه‌ی طراح باید رنگی و خلاقانه باشه؟** لازم نیست. رزومه‌ی تمیز با سلسله‌مراتب روشن و یک رنگ تأکیدی، بیشتر از رزومه‌ی پرزرق‌وبرق نشون می‌ده که طراحی بلدی. خلاقیت رو برای نمونه‌کار نگه دار.",
      "**بدون سابقه‌ی کاری چی بنویسم؟** بخش پروژه‌ها رو بالاتر بیار و دو سه پروژه‌ی تمرینی یا داوطلبانه‌ی خوب رو با لینک کیس‌استادی بنویس. کارآموزی، پروژه‌ی فریلنس کوچیک و کار برای یک کسب‌وکار آشنا هم سابقه‌ی واقعی حساب می‌شه.",
      "**مدرک دوره‌ها رو بنویسم؟** دوره‌های مرتبط و معتبر رو کوتاه بنویس، ولی جای نمونه‌کار رو نمی‌گیرن. استخدام‌کننده بیشتر به چیزی که ساختی نگاه می‌کنه تا گواهی که گرفتی.",
      "**رزومه رو با هوش مصنوعی بنویسم؟** برای ویرایش، کوتاه کردن جمله‌ها و پیدا کردن فعل‌های دقیق‌تر خیلی کمک می‌کنه. ولی محتوا باید از کار واقعی خودت بیاد؛ عددها و ادعاهایی که هوش مصنوعی پیشنهاد می‌ده رو بدون بررسی نذار. ابزارهای مفیدش رو توی [هوش مصنوعی برای طراح‌ها](/ai-for-designers) جمع کردیم.",
      "**چطور نمونه‌کار و رزومه رو با هم آماده کنم؟** توی [دوره‌ی طراحی پرتفولیو](/courses/portfolio) هر دو رو کنار هم کار می‌کنیم: کیس‌استادی‌هایی که داستان دارن و رزومه‌ای که آدم رو به سمتشون می‌فرسته."
    ],
    "date": "۱۴۰۵/۰۹/۲۸",
    "readTime": 10,
    "tags": [
      "Resume",
      "Career",
      "Portfolio"
    ],
    "category": "بازار کار",
    "color": "#FFF7E8",
    "accent": "#d97706"
  },
  {
    "id": "17",
    "slug": "figma-auto-layout",
    "cover": "/images/articles/figma-auto-layout.jpg",
    "title": "اتولی‌اوت فیگما از صفر؛ از یک دکمه تا لی‌اوت واکنش‌گرا",
    "excerpt": "اتولی‌اوت مهم‌ترین قابلیت فیگماست و اگه درست یادش بگیری، نصف کارهای دستیت حذف می‌شه. این راهنما از یک دکمه‌ی ساده شروع می‌کنه و به صفحه‌ای می‌رسه که با تغییر عرض، خودش جمع‌وجور می‌شه.",
    "body": [
      "اگه هنوز وقتی متن یک دکمه رو عوض می‌کنی، مجبوری مستطیل پشتش رو دستی بکشی که اندازه بشه، یا وقتی یک آیتم وسط لیست اضافه می‌کنی بقیه رو یکی‌یکی جابه‌جا می‌کنی، این مقاله برای توئه. اتولی‌اوت (Auto Layout) کاری می‌کنه که فریم‌ها مثل یک صفحه‌ی وب واقعی رفتار کنن: محتوا که عوض شد، ظرف خودش رو باهاش تنظیم کنه.",
      "خبر خوب اینکه منطقش خیلی ساده‌ست. اگه چهار پنج مفهوم پایه رو بفهمی، بقیه‌ش ترکیب همین‌هاست. خبر بد اینکه اگه این مفهوم‌ها رو سرسری رد کنی، بعداً با فریم‌هایی درگیر می‌شی که بی‌دلیل کش میان یا جمع می‌شن و نمی‌فهمی چرا.",
      "## اتولی‌اوت دقیقاً چیه؟",
      "اتولی‌اوت یک تنظیم روی فریمه که می‌گه بچه‌های این فریم چطور کنار هم چیده بشن. یا افقی کنار هم، یا عمودی زیر هم، یا از نسخه‌های جدید فیگما به‌صورت گرید. وقتی اتولی‌اوت روشنه، دیگه جای بچه‌ها رو با کشیدن موس تعیین نمی‌کنی؛ ترتیب، فاصله و حاشیه تعیینش می‌کنن.",
      "اگه با CSS آشنایی داری، اتولی‌اوت تقریباً همون Flexbox‌ه. جهت (direction) یعنی flex-direction، فاصله (gap) همون gap‌ه، حاشیه‌ی داخلی (padding) همون padding‌ه و تراز (alignment) همون align-items و justify-content. همین شباهت دلیل اصلیه که برنامه‌نویس‌ها طرح‌های اتولی‌اوت‌دار رو خیلی راحت‌تر پیاده می‌کنن.",
      "برای اضافه کردنش، لایه‌ها رو انتخاب کن و Shift+A بزن. فیگما یک فریم دورشون می‌کشه و اتولی‌اوت رو روشن می‌کنه. اگه روی یک فریم موجود بزنی، همون فریم اتولی‌اوت‌دار می‌شه.",
      "## چهار تنظیم اصلی",
      "**جهت:** افقی برای چیزهایی مثل دکمه، ردیف آیکون و تب‌ها. عمودی برای کارت، فرم، لیست و تقریباً کل یک صفحه‌ی موبایل. یک قانون سرانگشتی: هر جا چیزها زیر هم میان، یک فریم عمودی لازم داری و هر جا کنار هم، یک فریم افقی.",
      "**فاصله‌ی بین آیتم‌ها (Gap):** یک عدد که فاصله‌ی همه‌ی بچه‌ها رو یکسان می‌کنه. اینجا جاییه که سیستم فاصله‌گذاری به کار میاد. به‌جای عددهای تصادفی مثل ۱۳ و ۱۷، از یک مقیاس ثابت مثل ۴، ۸، ۱۲، ۱۶، ۲۴ و ۳۲ استفاده کن. درباره‌ی دلیلش توی درس [سیستم فاصله‌گذاری](/learn/ui/spacing-system) مفصل نوشتیم.",
      "گزینه‌ی Auto برای Gap هم داری که فضای خالی رو بین آیتم‌ها پخش می‌کنه، مثل space-between توی CSS. برای هدری که لوگو یک سرش و منو سر دیگه‌ش هست عالیه.",
      "**حاشیه‌ی داخلی (Padding):** فاصله‌ی محتوا از لبه‌های فریم. می‌تونی برای هر چهار طرف یکسان بذاری یا افقی و عمودی رو جدا کنی. دکمه‌ای با padding افقی ۱۶ و عمودی ۱۰، با هر متنی که داشته باشه، ظاهرش ثابت می‌مونه.",
      "**تراز (Alignment):** اینکه بچه‌ها کجای فریم بشینن. یک مربع نُه‌خونه توی پنل راست فیگما داری که با کلیک روی هر خونه، تراز عوض می‌شه. برای ردیف‌های افقی معمولاً «وسط چین عمودی» می‌خوای تا آیکون و متن هم‌تراز بشن.",
      "## Hug، Fill و Fixed؛ جایی که بیشتر آدم‌ها گیر می‌کنن",
      "هر لایه‌ای که داخل یک فریم اتولی‌اوت‌دار باشه، و خود فریم، برای عرض و ارتفاعش یکی از این سه حالت رو داره. فهمیدن همین سه کلمه نصف مشکلات اتولی‌اوت رو حل می‌کنه.",
      "**Hug contents:** اندازه به اندازه‌ی محتوا. دکمه‌ای که عرضش Hug باشه، با متن بلندتر پهن‌تر می‌شه. برای دکمه، تگ، چیپ و هر چیزی که باید دور محتواش بپیچه، Hug انتخاب درستیه.",
      "**Fill container:** پر کردن فضای خالی والد. ورودی متنی که عرضش Fill باشه، هر چقدر فرم پهن‌تر بشه، باهاش کش میاد. اگه دو بچه هر دو Fill باشن، فضا رو مساوی بین خودشون تقسیم می‌کنن؛ همون flex: 1 توی CSS.",
      "**Fixed:** یک عدد ثابت. آواتار ۴۰ در ۴۰ یا آیکون ۲۴ در ۲۴ باید Fixed باشه، چون نمی‌خوای با تغییر محتوا تغییر کنه.",
      "نکته‌ی مهم: Fill فقط وقتی کار می‌کنه که والد اندازه‌ی مشخصی داشته باشه. اگه والد Hug باشه و بچه Fill، فیگما گیج می‌شه که کی باید اندازه‌ی کی رو تعیین کنه. معمولاً زنجیره این شکلیه: فریم صفحه Fixed (مثلاً ۳۹۰ پیکسل برای موبایل)، بخش‌های داخلش Fill، و آیتم‌های ریز مثل دکمه و تگ Hug.",
      "## یک مثال قدم‌به‌قدم: کارت محصول",
      "بیا یک کارت محصول فروشگاهی بسازیم که هم توی لیست دوتایی موبایل جا بشه و هم توی گرید چهارتایی دسکتاپ.",
      "اول تصویر محصول رو بذار و عرضش رو Fill کن، ارتفاعش رو با نسبت ابعاد ثابت نگه دار. بعد عنوان، قیمت و دکمه‌ی «افزودن به سبد» رو زیرش بچین و همه رو انتخاب کن و Shift+A بزن تا یک فریم عمودی بسازه. Gap رو بذار ۸ و Padding رو ۱۲.",
      "حالا عنوان محصول رو Fill کن تا اگه عنوان بلند بود، به‌جای اینکه کارت رو پهن کنه، بره خط بعد. برای قیمت و دکمه یک ردیف افقی بساز: قیمت سمت راست با عرض Fill، دکمه سمت چپ با عرض Hug. حالا هر قیمتی بنویسی، دکمه سر جاش می‌مونه.",
      "آخر سر، عرض خود کارت رو Fill کن و کارت رو داخل یک فریم افقی بذار که چندتا کارت کنار هم دارن. با تغییر عرض اون فریم، کارت‌ها خودشون پهن و باریک می‌شن. اینجا اولین بار حس می‌کنی چرا اتولی‌اوت ارزش یاد گرفتن داره.",
      "## Wrap و گرید؛ وقتی آیتم‌ها جا نمی‌شن",
      "توی ردیف افقی، اگه آیتم‌ها زیاد باشن از فریم بیرون می‌زنن. گزینه‌ی Wrap می‌گه وقتی جا تموم شد، برو خط بعد. برای لیست تگ‌ها، فیلترهای انتخابی یا گالری عکس عالیه. با Wrap یک فاصله‌ی دوم هم پیدا می‌شه: فاصله‌ی بین خط‌ها، که می‌تونی جدا از فاصله‌ی افقی تنظیمش کنی.",
      "نسخه‌های جدید فیگما حالت Grid هم به اتولی‌اوت اضافه کردن که شبیه CSS Grid‌ه: تعداد ستون و ردیف تعیین می‌کنی و آیتم‌ها توی خونه‌ها می‌شینن، حتی می‌تونی یک آیتم رو چند ستون پهن کنی. برای داشبورد و گالری‌هایی که ستون‌هاشون باید دقیقاً هم‌تراز باشه، Grid از Wrap مطمئن‌تره.",
      "## حداقل و حداکثر عرض",
      "Fill خیلی خوبه، ولی گاهی زیادی خوبه. یک فیلد متنی که توی دسکتاپ ۱۲۰۰ پیکسل کش بیاد زشت و ناخواناست. برای همین فیگما Min width و Max width داره. به کارت بگو حداقل ۱۶۰ و حداکثر ۳۲۰ پیکسل باشه، و دکمه‌ی اصلی حداقل ۱۲۰ پیکسل، تا حتی با متن کوتاه «باشه» هم دکمه‌ی ریز و بی‌جونی نشه.",
      "این تنظیم‌ها همون min-width و max-width توی CSS‌ان و وقتی توی فایل باشن، برنامه‌نویس دیگه لازم نیست حدس بزنه که طرح توی صفحه‌ی بزرگ چه رفتاری داره.",
      "## موقعیت مطلق؛ وقتی یک چیز نباید توی صف باشه",
      "گاهی لازمه یک لایه داخل فریم اتولی‌اوت باشه ولی از قانون چیدمان پیروی نکنه. مثلاً نشان «جدید» گوشه‌ی کارت، یا عدد اعلان روی آیکون زنگ. برای این‌ها گزینه‌ی Absolute position رو روشن کن. لایه از ترتیب خارج می‌شه و می‌تونی آزادانه جاش رو تعیین کنی، و با Constraints بهش بگی به کدوم گوشه بچسبه.",
      "فقط زیاده‌روی نکن. اگه دیدی نصف لایه‌های یک فریم Absolute‌ان، یعنی ساختار اشتباهه و باید فریم رو بشکنی.",
      "## فریم‌های تودرتو؛ راز صفحه‌های تمیز",
      "یک صفحه‌ی واقعی، یک فریم اتولی‌اوت نیست؛ ده‌ها فریم تودرتوئه. صفحه یک فریم عمودیه، هدر داخلش یک فریم افقیه، هر کارت یک فریم عمودیه، و ردیف قیمت داخل کارت یک فریم افقیه. این لایه‌لایه بودن ترسناک به نظر میاد، ولی در عمل همون چیزیه که صفحه رو قابل نگهداری می‌کنه.",
      "یک راه خوب برای فکر کردن بهش: صفحه رو از بیرون به داخل بخون. «این صفحه سه بخش زیر هم داره. بخش دوم یک عنوان و یک لیست کارت داره. هر کارت یک تصویر و یک بخش متنی داره.» هر جمله‌ای که نوشتی، یک فریم اتولی‌اوته.",
      "اسم گذاشتن روی فریم‌ها رو هم جدی بگیر. «Frame 482» هیچی به هم‌تیمیت نمی‌گه، ولی «card / product» یا «row / price» می‌گه. وقتی فایلت رو به برنامه‌نویس تحویل می‌دی، همین اسم‌ها بخشی از مستنداتت هستن.",
      "## اتولی‌اوت و کامپوننت",
      "اتولی‌اوت و کامپوننت با هم معنا پیدا می‌کنن. دکمه‌ای که با اتولی‌اوت ساخته شده و کامپوننت شده، توی هر جای فایل با هر متنی درست رفتار می‌کنه. اگه یک آیکون اختیاری هم توش بذاری و با یک property بولین روشن و خاموشش کنی، اتولی‌اوت خودش فاصله رو درست می‌کنه؛ وقتی آیکون خاموشه، فضای خالی هم حذف می‌شه.",
      "برای اینکه ببینی یک کامپوننت کامل چه حالت‌ها و جزئیاتی لازم داره، صفحه‌ی [دکمه](/components/button) و [فیلد متنی](/components/text-field) توی دانشنامه‌ی کامپوننت‌ها رو ببین. آناتومی هر کدوم رو که بخونی، می‌فهمی کدوم بخش‌ها باید Hug باشن و کدوم Fill.",
      "## اشتباه‌های رایج",
      "**هر فاصله‌ای رو با Padding درست کردن.** اگه فاصله‌ی بین دو آیتم رو با Padding یکی‌شون درست کنی، با جابه‌جا کردنشون همه‌چیز به هم می‌ریزه. فاصله‌ی بین آیتم‌ها کار Gap‌ه، فاصله از لبه کار Padding.",
      "**لایه‌ی خالی برای فاصله.** مستطیل شفافی که فقط برای ایجاد فاصله اونجاست، یعنی ساختار درست نیست. تقریباً همیشه با یک فریم جدید و Gap درست قابل حذفه.",
      "**عرض ثابت برای متن.** متنی که عرضش Fixed باشه، با ترجمه یا تغییر محتوا یا سرریز می‌کنه یا یک عالمه فضای خالی می‌سازه. متن‌ها تقریباً همیشه Fill یا Hug‌ان.",
      "**فراموش کردن راست‌به‌چپ.** فیگما توی فریم افقی آیتم‌ها رو از چپ به راست می‌چینه. برای رابط فارسی، ترتیب لایه‌ها رو برعکس کن یا جهت چیدمان رو عوض کن تا اولین آیتم سمت راست بشینه. درباره‌ی بقیه‌ی نکته‌های راست‌به‌چپ توی درس [تراز و راست‌به‌چپ](/learn/ui/alignment-rtl) نوشتیم.",
      "**اتولی‌اوت روی همه‌چیز، از روز اول.** وقتی هنوز داری ایده رو اسکچ می‌کنی، اتولی‌اوت دست‌وپاگیره. اول آزادانه بچین، وقتی ساختار جا افتاد، اتولی‌اوت رو اضافه کن.",
      "## چطور تمرینش کنیم؟",
      "یک هفته فقط با اتولی‌اوت کار کن. هر روز یک بخش از یک اپ واقعی رو که هر روز باهاش کار می‌کنی بازسازی کن: روز اول دکمه‌ها و تگ‌ها، روز دوم کارت‌ها، روز سوم یک لیست با آیتم‌های متفاوت، روز چهارم یک فرم کامل، و روز پنجم کل یک صفحه. بعد عرض صفحه رو از ۳۶۰ تا ۴۳۰ پیکسل تغییر بده و ببین چی خراب می‌شه. هر چیزی که خراب شد، یعنی یک تنظیم Hug یا Fill اشتباهه.",
      "اگه دنبال پروژه‌ی تمرینی هستی که مجبورت کنه صفحه‌ی واقعی بسازی، از [بریف‌ساز تمرینی](/tools/brief-generator) یک بریف بگیر. و برای اینکه ببینی صفحه‌هات توی اندازه‌های مختلف چطور باید رفتار کنن، درس [طراحی واکنش‌گرا](/learn/ui/responsive) رو بخون.",
      "## سؤال‌های رایج",
      "**اتولی‌اوت فیگما همون Flexbox‌ه؟** خیلی شبیهشه. جهت، فاصله، حاشیه، تراز و پر کردن فضا تقریباً یک‌به‌یک به مفهوم‌های Flexbox نگاشت می‌شن، و حالت Grid جدید هم شبیه CSS Grid‌ه. برای همین طرح اتولی‌اوت‌دار برای برنامه‌نویس قابل فهم‌تره.",
      "**چرا Fill کار نمی‌کنه؟** معمولاً چون والدش Hug‌ه. وقتی والد اندازه‌ش رو از بچه‌ها می‌گیره، بچه نمی‌تونه فضای والد رو پر کنه. والد رو Fixed یا Fill کن تا مشکل حل بشه.",
      "**اتولی‌اوت فایل رو سنگین می‌کنه؟** نه به‌شکل محسوس. فایل‌ها بیشتر به‌خاطر تصویرهای بزرگ و تعداد زیاد صفحه سنگین می‌شن. اتولی‌اوت در عوض زمان ویرایش رو خیلی کم می‌کنه.",
      "**برای پرتفولیو هم باید اتولی‌اوت استفاده کنم؟** کسی فایل فیگمای پرتفولیوت رو باز نمی‌کنه، ولی توی مصاحبه یا تمرین طراحی ممکنه بخوان فایلت رو ببینن. فایل تمیز با اتولی‌اوت و نام‌گذاری درست، خودش نشونه‌ی طراحیه که با تیم کار کرده.",
      "**از کجا ادامه بدم؟** بعد از اتولی‌اوت، سراغ کامپوننت و Variant‌ها برو، بعد Variables. نقشه‌ی کاملش رو توی [آموزش فیگما از صفر](/articles/figma-learning-roadmap) چیدیم، و اگه مسیر منظم با بازخورد منتور می‌خوای، [دوره‌های ملینا](/courses) رو ببین."
    ],
    "date": "۱۴۰۵/۰۹/۲۷",
    "readTime": 11,
    "tags": [
      "Figma",
      "Auto Layout",
      "UI Design"
    ],
    "category": "فیگما",
    "color": "#F0FBF4",
    "accent": "#16a34a"
  },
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
      "برای اینکه ببینی کدوم سمت بیشتر بهت می‌خوره، یک راه بامزه هم هست: [تست شخصیت «شخصیت طراحیت به کدوم کاراکتر مارول می‌خوره؟»](/quiz). جدی نگیرش، ولی جوابش معمولاً یه چیزی درباره‌ی سبک کارت می‌گه.",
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
  /** اسلاگ کیس استادی کامل در lib/case-studies؛ کارت به‌جای فیگما به /projects/[slug] می‌ره */
  caseStudy?: string;
}

export const studentProjects: StudentProject[] = [
  {
    id: "sp33",
    studentName: "کارن علائی، یلدا محرابیان، امیرمحسن زارعی، مهتاب ملک‌زاده",
    projectTitle: "فونت‌نگار — پلتفرم فونت فارسی",
    description: "کیس استادی کامل، از مصاحبه با طراح‌ها تا رابط نهایی؛ +۴۰ صفحه و +۱۰۰ کامپوننت.",
    courseType: "ux",
    linkType: "figma",
    url: "https://www.figma.com/design/pYnfxIulz0brUKOYkqhM5u/Fontnegar-Project",
    tags: ["Case Study", "UX Research", "UI Design", "Design System"],
    coverImage: "/images/case-studies/fontnegar/cover.webp",
    caseStudy: "fontnegar",
  },
  {
    id: "sp34",
    studentName: "آیناز ایلچی، ایلیا اسدپور",
    projectTitle: "به‌مابسپار — بازطراحی سایت آژانس دیجیتال",
    description: "کیس استادی کامل یک بازطراحی با هدف جلب اعتماد؛ تحقیق کاربر، استایل گاید و +۳۰ صفحه در ۸ هفته.",
    courseType: "ux",
    linkType: "figma",
    url: "https://www.figma.com/design/Q1fhz0Aw826qq0lBLDkiDK/BeMaBespar--Copy-",
    tags: ["Case Study", "Design Thinking", "UX Redesign", "Trust UX"],
    coverImage: "/images/case-studies/bemabespar/cover.webp",
    caseStudy: "bemabespar",
  },
  {
    id: "sp35",
    studentName: "زهره فربود، بهشاد داودی، کارن علائی",
    projectTitle: "گلف‌گیت — سایت موسسه‌ی مهاجرتی",
    description: "کیس استادی کامل یک بازطراحی؛ از مصاحبه با ذی‌نفعان تا تست کاربردپذیری، +۷۰ صفحه در ۸ هفته.",
    courseType: "ux",
    linkType: "figma",
    url: "https://www.figma.com/design/cW65ZiFtbOENQTVbLQ0klM/GGT-Ui",
    tags: ["Case Study", "UX Research", "UX Redesign", "Dashboard"],
    coverImage: "/images/case-studies/ggt/cover.webp",
    caseStudy: "ggt",
  },
  {
    id: "sp36",
    studentName: "زینب حسن‌پور، مبینا جمشیدجم، مرجان کریمی، مهسا میرجمالی، مریم حرمی",
    projectTitle: "بلومهاجر — سایت مهاجرت تحصیلی",
    description: "کیس استادی کامل یک بازطراحی؛ پرسشنامه و مصاحبه، پرسونا، مقایسه‌گر دانشگاه‌ها و دستیار هوش مصنوعی.",
    courseType: "ux",
    linkType: "figma",
    url: "https://www.figma.com/design/MpLULz9hmiRe7bfL2ohWg6/Blue-Mohajer",
    tags: ["Case Study", "UX Research", "UX Redesign", "AI Agent"],
    coverImage: "/images/case-studies/blue-mohajer/cover.webp",
    caseStudy: "blue-mohajer",
  },
  {
    id: "sp37",
    studentName: "نفیسه فتحی، عاطفه حلمی، مریم پناهی، مریم طهماسبی",
    projectTitle: "آکادمی صریر — سایت آموزشگاه هنر",
    description: "کیس استادی کامل اولین سایت یک آکادمی هنر؛ تحقیق با والدین و هنرجوها، سایت‌مپ، استایل گاید و رابط نهایی.",
    courseType: "ux",
    linkType: "figma",
    url: "https://www.figma.com/design/DhvjyGl1iJg0HaqEqkvHQF/Sarir-Academy",
    tags: ["Case Study", "UX Research", "UI Design", "Branding"],
    coverImage: "/images/case-studies/sarir/cover.webp",
    caseStudy: "sarir",
  },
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
