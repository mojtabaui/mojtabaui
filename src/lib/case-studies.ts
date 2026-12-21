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
  year: Text;
  duration: Text;
  screens: Text;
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
];

export const caseStudyCover = (slug: string) => `/images/case-studies/${slug}/cover.webp`;
