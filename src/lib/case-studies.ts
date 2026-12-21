/**
 * کیس استادی‌های کامل دانشجوها. متن هر صفحه از فایل فیگمای خودِ تیم گرفته شده
 * و تصویرها برشِ همون فریم کیس استادی‌ان: ایمیل‌ها، کارت مشخصات کارفرما و اسم
 * شرکت‌کننده‌های تحقیق قبل از خروجی گرفتن از تصویر برداشته شدن.
 */

type Text = { fa: string; en: string };

export interface CaseStudy {
  slug: string;
  title: Text;
  /** جملهٔ اصلی صفحه، زیر عنوان */
  summary: Text;
  accent: string;
  /** سال و حجم کار فقط وقتی میان که خود تیم توی کیس استادی نوشته باشه */
  year?: Text;
  duration: Text;
  screens?: Text;
  team: Text[];
  mentors: { name: Text; role: Text }[];
  figmaUrl: string;
  sections: { title: Text; body: Text }[];
  /** ارتفاع هر برش؛ عرض همه‌شون imageWidth ـه و فایل‌ها 01.webp، 02.webp و… */
  imageWidth: number;
  imageHeights: number[];
}

const MOJTABA: Text = { fa: "مجتبی یزدان‌پناه", en: "Mojtaba Yazdanpanah" };

export const caseStudies: CaseStudy[] = [
  {
    slug: "fontnegar",
    title: { fa: "فونت‌نگار؛ انتخاب آگاهانه‌ی فونت فارسی", en: "Fontnegar: choosing Persian fonts with confidence" },
    summary: {
      fa: "پلتفرمی برای جستجو، مقایسه، تست و خرید فونت فارسی، که از دل مصاحبه با طراح‌ها شکل گرفته.",
      en: "A platform to search, compare, test and buy Persian fonts, shaped by interviews with designers.",
    },
    accent: "#4a8f97",
    year: { fa: "۲۰۲۵", en: "2025" },
    duration: { fa: "۱ ماه", en: "1 month" },
    screens: { fa: "+۴۰ صفحه", en: "40+ screens" },
    team: [
      { fa: "کارن علائی", en: "Karen Alaei" },
      { fa: "یلدا محرابیان", en: "Yalda Mehrabian" },
      { fa: "امیرمحسن زارعی", en: "Amir Mohsen Zarei" },
      { fa: "مهتاب ملک‌زاده", en: "Mahtab Malekzadeh" },
    ],
    mentors: [
      { name: MOJTABA, role: { fa: "استاد", en: "Instructor" } },
      { name: { fa: "جواد فضلی", en: "Javad Fazli" }, role: { fa: "منتور", en: "Mentor" } },
    ],
    figmaUrl: "https://www.figma.com/design/pYnfxIulz0brUKOYkqhM5u/Fontnegar-Project",
    sections: [
      {
        title: { fa: "مسئله", en: "The problem" },
        body: {
          fa: "طراح‌ها برای پیدا کردن فونت فارسی بین سایت‌های پراکنده سرگردان بودن. پیش‌نمایش محدود بود، فیلترها سطحی بودن و معلوم نبود هر لایسنس دقیقاً چه اجازه‌ای می‌ده.",
          en: "Designers were lost among scattered font sites, with limited previews, shallow filters and licences that never said clearly what they allowed.",
        },
      },
      {
        title: { fa: "چیزی که تحقیق نشون داد", en: "What research showed" },
        body: {
          fa: "تیم اول فکر می‌کرد کاربرها فقط دنبال «فونت زیبا» هستن. مصاحبه‌ها نشون داد نیاز اصلی اعتماد، کنترل و صرفه‌جویی در زمانه. همین، تمرکز پروژه رو از نمایش فونت به راهنمایی برای انتخاب درست برد.",
          en: "The team first assumed people only wanted a beautiful font. Interviews showed they needed trust, control and saved time, which moved the project from displaying fonts to guiding the choice.",
        },
      },
      {
        title: { fa: "مسیر طراحی", en: "The process" },
        body: {
          fa: "کار با الگوی دابل دایموند جلو رفت: مصاحبه و تحلیل رقبا، پرسونا و نقشه‌ی همدلی، نقشه‌ی سفر کاربر، اولویت‌بندی ویژگی‌ها، فلوها و در آخر رابط کاربری و استایل گاید با بیش از ۱۰۰ کامپوننت.",
          en: "The work followed the Double Diamond: interviews and competitor analysis, personas and empathy maps, journey maps, feature prioritisation, flows, then the UI and a style guide with 100+ components.",
        },
      },
    ],
    imageWidth: 1357,
    imageHeights: [1601, 1900, 2390, 1654, 1900, 1850, 1954, 2015, 1564, 1919, 2288, 1905, 1908, 1691, 1943, 1900, 1808],
  },
  {
    slug: "bemabespar",
    title: { fa: "به‌مابسپار؛ طراحی دوباره برای جلب اعتماد", en: "BeMaBespar: a redesign built around trust" },
    summary: {
      fa: "بازطراحی سایت یک آژانس دیجیتال که خدماتش خوب معرفی نمی‌شد و بازدیدکننده دلیلی برای اعتماد پیدا نمی‌کرد.",
      en: "Redesigning a digital agency's website that gave visitors too little reason to trust it.",
    },
    accent: "#32127a",
    year: { fa: "۲۰۲۵", en: "2025" },
    duration: { fa: "۸ هفته", en: "8 weeks" },
    screens: { fa: "+۳۰ صفحه", en: "30+ screens" },
    team: [
      { fa: "آیناز ایلچی", en: "Aynaz Ilchi" },
      { fa: "ایلیا اسدپور", en: "Ilia Asadpour" },
    ],
    mentors: [
      { name: MOJTABA, role: { fa: "منتور", en: "Mentor" } },
      { name: { fa: "پریچه قهارزاده", en: "Paricheh Ghaharzadeh" }, role: { fa: "منتور", en: "Mentor" } },
    ],
    figmaUrl: "https://www.figma.com/design/Q1fhz0Aw826qq0lBLDkiDK/BeMaBespar--Copy-",
    sections: [
      {
        title: { fa: "مسئله", en: "The problem" },
        body: {
          fa: "به‌مابسپار طراحی سایت، سئو و آموزش سئو انجام می‌ده. نمونه‌کارها فقط چند تصویر ساده بودن و کاربر نه روند کار رو می‌دید، نه قیمت‌ها رو. نتیجه‌اش شک به توانایی تیم بود.",
          en: "BeMaBespar offers web design, SEO and SEO training. Its portfolio was a few plain images, with no view of the process or the prices, so people doubted the team.",
        },
      },
      {
        title: { fa: "چیزی که تحقیق نشون داد", en: "What research showed" },
        body: {
          fa: "پرسشنامه، مصاحبه، تحقیق زمینه‌ای و تحلیل رقبا به یک جواب رسیدن: چیزی که اعتماد می‌سازه نمونه‌کار با جزئیات، قیمت شفاف و پشتیبانی متعهده.",
          en: "A survey, interviews, contextual research and competitor analysis agreed: detailed case studies, clear pricing and committed support are what build trust.",
        },
      },
      {
        title: { fa: "راه‌حل", en: "The solution" },
        body: {
          fa: "تیم با تفکر طراحی جلو رفت و به داشبورد مشتری برای پیگیری پروژه، نمونه‌کارهای کامل، پکیج‌های قیمت و بخش مشکلات حل‌شده رسید. بعد وایرفریم، استایل گاید و رابط نهایی ساخته شد.",
          en: "Using design thinking, the team arrived at a client dashboard for tracking projects, full case studies, pricing packages and a section on solved problems, then built the wireframes, style guide and final UI.",
        },
      },
    ],
    imageWidth: 1256,
    imageHeights: [1840, 1801, 1884, 1897, 1897, 2011, 1992, 1885, 1900, 1787, 2112, 1912, 2010, 1900, 1900, 1893, 2147],
  },
  {
    slug: "ggt",
    title: { fa: "گلف‌گیت؛ از ابهام تا اقتدار", en: "GulfGate: from doubt to confidence" },
    summary: {
      fa: "طراحی دوباره‌ی سایت یک موسسه‌ی مهاجرتی برای عمان، سوئیس و آلمان؛ جایی که کاربر قبل از هر خرجی بدونه کجای مسیره.",
      en: "Redesigning the site of an immigration firm for Oman, Switzerland and Germany, so people know where they stand before they spend.",
    },
    accent: "#0f3fb0",
    year: { fa: "۲۰۲۵", en: "2025" },
    duration: { fa: "۸ هفته", en: "8 weeks" },
    screens: { fa: "+۷۰ صفحه", en: "70+ screens" },
    team: [
      { fa: "زهره فربود", en: "Zohreh Farbod" },
      { fa: "بهشاد داودی", en: "Behshad Davoodi" },
      { fa: "کارن علائی", en: "Karen Alaei" },
    ],
    mentors: [
      { name: MOJTABA, role: { fa: "استاد", en: "Instructor" } },
      { name: { fa: "پریچه قهارزاده", en: "Paricheh Ghaharzadeh" }, role: { fa: "منتور", en: "Mentor" } },
    ],
    figmaUrl: "https://www.figma.com/design/cW65ZiFtbOENQTVbLQ0klM/GGT-Ui",
    sections: [
      {
        title: { fa: "مسئله", en: "The problem" },
        body: {
          fa: "اطلاعات مهاجرت پراکنده و ضدونقیضه و تصمیمش پر از استرس. سایت قبلی گلف‌گیت هم ناوبری پیچیده‌ای داشت و پرونده‌های موفق، فرم ارزیابی، رزرو مشاوره و هزینه‌ها توش پیدا نبود.",
          en: "Immigration information is scattered and contradictory, and the decision is stressful. GulfGate's old site had confusing navigation and no clear success stories, assessment form, booking or costs.",
        },
      },
      {
        title: { fa: "چیزی که تحقیق نشون داد", en: "What research showed" },
        body: {
          fa: "مصاحبه با کاربرها و ذی‌نفعان، پرسشنامه و تحلیل رقبا نشون داد کاربر می‌خواد شرایط خودش رو بسنجه و مسیر مناسبش رو بشناسه. بیشتر رقبا ابزاری برای این کار نداشتن.",
          en: "User and stakeholder interviews, a survey and competitor analysis showed that people want to check their own eligibility and find the right route. Most competitors offered no tool for that.",
        },
      },
      {
        title: { fa: "راه‌حل", en: "The solution" },
        body: {
          fa: "فرم ارزیابی شرایط، رزرو مشاوره، شبیه‌ساز مصاحبه‌ی سفارت و داشبوردی برای پیگیری مدارک و جلسه‌ها. همه‌ی این‌ها روی یک استایل گاید اتمیک ساخته شد و با تست کاربردپذیری اصلاح شد.",
          en: "An eligibility assessment, consultation booking, an embassy interview simulator and a dashboard for documents and sessions, built on an atomic style guide and refined through usability testing.",
        },
      },
    ],
    imageWidth: 1600,
    imageHeights: [2292, 2438, 2303, 2513, 2388, 2250, 1838, 2017, 2197, 2250, 2564, 2370, 2080, 2250, 2032, 2465, 2243, 1841, 2948, 2285, 2043, 2273, 2282, 2268, 2118, 2460, 2516, 2453, 1844, 2249, 2503, 2250, 2115, 2523, 1628],
  },
  {
    slug: "blue-mohajer",
    title: { fa: "بلومهاجر؛ مسیر روشن اپلای تحصیلی", en: "Blue Mohajer: a clear path to studying abroad" },
    summary: {
      fa: "بازطراحی سایت خدمات مهاجرت تحصیلی، با تمرکز روی شفاف کردن مراحل و جلب اعتماد متقاضی.",
      en: "Redesigning a study-abroad service around clear steps and the applicant's trust.",
    },
    accent: "#0b3f9b",
    duration: { fa: "۲ ماه", en: "2 months" },
    team: [
      { fa: "زینب حسن‌پور", en: "Zeinab Hasanpor" },
      { fa: "مبینا جمشیدجم", en: "Mobina Jamshidjam" },
      { fa: "مرجان کریمی", en: "Marjan Karimi" },
      { fa: "مهسا میرجمالی", en: "Mahsa Mirjamali" },
      { fa: "مریم حرمی", en: "Maryam Harami" },
    ],
    mentors: [
      { name: MOJTABA, role: { fa: "مدرس دوره", en: "Instructor" } },
      { name: { fa: "آرمیتا فرهادیان", en: "Armita Farhadian" }, role: { fa: "منتور", en: "Mentor" } },
    ],
    figmaUrl: "https://www.figma.com/design/MpLULz9hmiRe7bfL2ohWg6/Blue-Mohajer",
    sections: [
      {
        title: { fa: "مسئله", en: "The problem" },
        body: {
          fa: "سایت‌های مهاجرتی پر از محتوان، ولی کاربر نمی‌فهمه قدم بعدی چیه و فرم‌ها هم انگیزه‌ای برای پر کردن نمی‌دن. چالش بلومهاجر این بود که بازدیدکننده رو به متقاضی واقعی تبدیل کنه.",
          en: "Immigration sites are full of content, yet people can't tell what to do next and the forms give them little reason to continue. Blue Mohajer needed to turn visitors into real applicants.",
        },
      },
      {
        title: { fa: "چیزی که تحقیق نشون داد", en: "What research showed" },
        body: {
          fa: "توی پرسشنامه، نزدیک به نصف کاربرها شفافیت مراحل و تعرفه‌ها رو مهم‌ترین اولویتشون دونستن و ۵۵ درصد می‌خواستن مراحل مهاجرت رو همون صفحه‌ی اصلی ببینن. پشت بیشتر دغدغه‌ها یک نیاز بود: اطمینان خاطر.",
          en: "In the survey, almost half named clear steps and fees as their top priority, and 55% wanted to see the process on the home page. Behind most concerns was one need: reassurance.",
        },
      },
      {
        title: { fa: "راه‌حل", en: "The solution" },
        body: {
          fa: "تیم ایده‌ها رو با ماتریس اثر و تلاش اولویت‌بندی کرد و به مقایسه‌گر دانشگاه‌ها، فیلتر پیشرفته، رزرو مشاوره، صفحه‌ی اختصاصی هر مشاور و دستیار هوش مصنوعی برای پیدا کردن استاد و پوزیشن رسید.",
          en: "The team ranked ideas on an impact-effort matrix and arrived at a university comparison tool, advanced filters, consultation booking, a page for each adviser and an AI assistant for finding professors and positions.",
        },
      },
    ],
    imageWidth: 1600,
    imageHeights: [2266, 2251, 2266, 2587, 2537, 2366, 2588, 1978, 2539, 2362, 2960, 1938, 1938, 1998, 2177, 2383, 2576, 1973, 2268, 2143],
  },
  {
    slug: "sarir",
    title: { fa: "آکادمی صریر؛ خانه‌ی دیجیتال یک آموزشگاه هنر", en: "Sarir Academy: a digital home for an art school" },
    summary: {
      fa: "طراحی اولین سایت آکادمی هنر و اندیشه‌ی صریر، برای والدینی که دنبال اطمینانن و هنرجوهایی که دنبال ثبت‌نام بی‌دردسرن.",
      en: "Designing the first website of Sarir Academy of Art and Thought, for parents who need reassurance and students who want easy enrolment.",
    },
    accent: "#8a6a2f",
    duration: { fa: "۸ هفته", en: "8 weeks" },
    screens: { fa: "+۲۰ صفحه", en: "20+ screens" },
    team: [
      { fa: "نفیسه فتحی", en: "Nafiseh Fathi" },
      { fa: "عاطفه حلمی", en: "Atefeh Helmi" },
      { fa: "مریم پناهی", en: "Maryam Panahi" },
      { fa: "مریم طهماسبی", en: "Maryam Tahmasebi" },
    ],
    mentors: [
      { name: MOJTABA, role: { fa: "منتور", en: "Mentor" } },
      { name: { fa: "آرمیتا فرهادیان", en: "Armita Farhadian" }, role: { fa: "منتور", en: "Mentor" } },
    ],
    figmaUrl: "https://www.figma.com/design/DhvjyGl1iJg0HaqEqkvHQF/Sarir-Academy",
    sections: [
      {
        title: { fa: "مسئله", en: "The problem" },
        body: {
          fa: "صریر سایتی نداشت و همه‌چیز از واتساپ، اینستاگرام و تلفن پیش می‌رفت. پیدا کردن اطلاعات دوره‌ها، استادها و هزینه‌ها سخت بود و ثبت‌نام زمان می‌برد.",
          en: "Sarir had no website; everything ran through WhatsApp, Instagram and phone calls. Details of courses, teachers and fees were hard to find and enrolment took time.",
        },
      },
      {
        title: { fa: "چیزی که تحقیق نشون داد", en: "What research showed" },
        body: {
          fa: "توی پرسشنامه، ۸۰ درصد والدین فیلتر سن و ظرفیت می‌خواستن و ۷۵ درصد قبل از پرداخت، هزینه‌ی کل، ویدیو و امتیاز استاد رو چک می‌کردن. اعتماد از دیدن جزئیات میاد، نه از وعده.",
          en: "In the survey, 80% of parents wanted to filter by age and availability, and 75% checked the total cost, a video and the teacher's rating before paying. Trust came from visible detail, not promises.",
        },
      },
      {
        title: { fa: "راه‌حل", en: "The solution" },
        body: {
          fa: "مسیر والدین و هنرجوها از هم جدا شد و صفحه‌ی دوره‌ها با تقویم، مهدکودک، معرفی استادها، گالری آثار و پنل کاربری شکل گرفت. رنگ و تایپوگرافی هم از هنر ایرانی اومده، با حال‌وهوای رترو.",
          en: "Parents and students got separate paths, with a course calendar, a kindergarten section, teacher profiles, an art gallery and a user panel. The colours and type draw on Iranian art, with a retro feel.",
        },
      },
    ],
    imageWidth: 1600,
    imageHeights: [2325, 2433, 2250, 2476, 2393, 2380, 2403, 2149, 2250, 2070, 2250, 2262, 2306, 1983, 2098, 2120, 2308, 2144, 1963, 1778, 2150, 2564, 2084, 2416, 2250, 953],
  },
];

export const caseStudyCover = (slug: string) => `/images/case-studies/${slug}/cover.webp`;
