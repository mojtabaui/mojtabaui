/**
 * متن‌های هیروهای آزمایشی (/hero-lab).
 *
 * عددها از HOME.stats خونده می‌شن، نه این‌جا؛ تا با بقیهٔ صفحه یکی بمونن.
 */

const fa = {
  common: {
    primary: "مشاهده دوره‌ها",
    secondary: "از کجا شروع کنم؟",
  },

  canvas: {
    eyebrow: "مدرسه‌ی دیزاین ملینا · UI / UX / AI",
    titleTop: "طراحی محصول رو",
    titleBottom: "روی پروژه‌ی واقعی یاد بگیر.",
    body: "دوره‌های UI و UX با برنامه‌ی هفتگی، کار گروهی و فیدبکِ مستقیم روی همون فایلی که داری می‌سازی. لازم نیست از قبل چیزی بلد باشی.",
    frameLabel: "Hero / Desktop",
    layersTitle: "دوره‌ها",
    layers: ["طراحی رابط کاربری بی‌نهایت", "طراحی تجربه کاربری بی‌نهایت", "طراحی پرتفولیو", "ROBOTYPE"],
    comment: "دکمه‌ها رو هم‌اندازه کن و فاصله‌شون رو ۸ بذار، بقیه‌ش عالیه.",
    commentBy: "فیدبکِ این هفته",
    cursors: ["سارا", "امید", "نگار"],
  },

  editorial: {
    eyebrow: "مدرسه‌ی آنلاین طراحی محصول دیجیتال",
    lines: ["یاد بگیر.", "بساز.", "نشون بده."],
    body: "از اصول UI و UX تا پرتفولیو و طراحی با هوش مصنوعی. هر دوره با یک پروژه‌ی واقعی تموم می‌شه که می‌تونی توی پرتفولیوت بذاری.",
    index: [
      { name: "UI Infinity", href: "/courses/ui-infinity", desc: "طراحی رابط کاربری" },
      { name: "UX Infinity", href: "/courses/ux-infinity", desc: "طراحی تجربه کاربری" },
      { name: "Portfolio", href: "/courses/portfolio", desc: "طراحی پرتفولیو" },
      { name: "ROBOTYPE", href: "/robotype", desc: "طراحی محصول با AI" },
    ],
    tiles: ["Mobile app", "Dashboard", "Design system", "Landing", "Typography", "Checkout"],
  },

  path: {
    eyebrow: "مسیرِ یادگیری",
    title: "از اولین اسکچ تا محصولی که منتشر می‌شه.",
    body: "هر مرحله رو با یک تمرین واقعی جلو می‌ری و هر هفته کسی کارت رو می‌بینه و نظر می‌ده.",
    stages: [
      { n: "۰۱", name: "اسکچ", desc: "ایده و مسئله" },
      { n: "۰۲", name: "وایرفریم", desc: "ساختار و جریان" },
      { n: "۰۳", name: "رابط کاربری", desc: "رنگ، تایپ و کامپوننت" },
      { n: "۰۴", name: "محصول", desc: "ساخت و انتشار" },
    ],
  },

  dark: {
    eyebrow: "UI · UX · AI-NATIVE DESIGN",
    titleTop: "طراحی محصول،",
    titleBottom: "برای عصرِ هوش مصنوعی.",
    body: "پایه‌های UI و UX رو اصولی یاد می‌گیری، بعد با Figma AI و Claude Code ایده رو تا محصولِ زنده می‌بری. هر هفته هم روی کارِ خودت فیدبک می‌گیری.",
    secondary: "آشنایی با ROBOTYPE",
    prompt: "یه صفحه برای پیگیری تمرین‌های هفتگی بساز",
    generated: "Generated · Card",
  },
};

type Copy = typeof fa;

const en: Copy = {
  common: {
    primary: "Browse courses",
    secondary: "Where do I start?",
  },

  canvas: {
    eyebrow: "Molina Design School · UI / UX / AI",
    titleTop: "Learn product design",
    titleBottom: "on real projects.",
    body: "UI and UX courses with a weekly plan, team projects and direct feedback on the very file you are building. No prior experience needed.",
    frameLabel: "Hero / Desktop",
    layersTitle: "Courses",
    layers: ["UI Design Infinity", "UX Design Infinity", "Portfolio Design", "ROBOTYPE"],
    comment: "Make the buttons the same size and set the gap to 8. The rest is great.",
    commentBy: "This week's feedback",
    cursors: ["Sara", "Omid", "Negar"],
  },

  editorial: {
    eyebrow: "An online school for digital product design",
    lines: ["Learn it.", "Build it.", "Show it."],
    body: "From UI and UX fundamentals to your portfolio and AI-native design. Every course ends with a real project you can put in your portfolio.",
    index: [
      { name: "UI Infinity", href: "/courses/ui-infinity", desc: "Interface design" },
      { name: "UX Infinity", href: "/courses/ux-infinity", desc: "Experience design" },
      { name: "Portfolio", href: "/courses/portfolio", desc: "Portfolio design" },
      { name: "ROBOTYPE", href: "/robotype", desc: "Product design with AI" },
    ],
    tiles: ["Mobile app", "Dashboard", "Design system", "Landing", "Typography", "Checkout"],
  },

  path: {
    eyebrow: "The learning path",
    title: "From the first sketch to a shipped product.",
    body: "You move through each stage with a real exercise, and every week someone looks at your work and gives you notes.",
    stages: [
      { n: "01", name: "Sketch", desc: "Idea and problem" },
      { n: "02", name: "Wireframe", desc: "Structure and flow" },
      { n: "03", name: "Interface", desc: "Color, type, components" },
      { n: "04", name: "Product", desc: "Build and ship" },
    ],
  },

  dark: {
    eyebrow: "UI · UX · AI-NATIVE DESIGN",
    titleTop: "Product design,",
    titleBottom: "for the age of AI.",
    body: "Learn UI and UX fundamentals properly, then take an idea all the way to a live product with Figma AI and Claude Code. Every week you get feedback on your own work.",
    secondary: "Meet ROBOTYPE",
    prompt: "Build a page to track weekly exercises",
    generated: "Generated · Card",
  },
};

export const HERO_COPY = { fa, en };
