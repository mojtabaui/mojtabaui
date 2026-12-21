/**
 * متن‌های صفحهٔ خانه.
 *
 * ارقام هم ترجمه می‌شن، نه فقط کلمه‌ها — «۶٬۵۰۰+» توی متن انگلیسی خوانده
 * نمی‌شه. هر جا عدد بخشی از متنه، هر زبان شکل خودش رو داره.
 */

export const HOME = {
  fa: {
    hero: {
      badge: "تا به حال +۶٬۵۰۰ نفر در دوره‌ها شرکت کرده‌اند",
      title: "آموزش اصولی و پروژه‌محورِ طراحی محصول دیجیتال",
      body: "از صفر شروع می‌کنی، پروژه‌ی واقعی می‌سازی و هر هفته فیدبک می‌گیری. لازم نیست قبلش چیزی بلد باشی.",
      primary: "مشاهده دوره‌ها",
      secondary: "از کجا شروع کنم؟",
      proof: "+۶٬۵۰۰ دانشجوی حرفه‌ای",
      avatars: ["م", "ع", "س", "ف", "ن"],
      portraitAlt: "مجتبا یزدان‌پناه",
    },

    // هیروی «دو دست» (?hero=hands)؛ کلمهٔ accent رنگی می‌شه
    heroHands: {
      titleTop: "طراحی را اصولی یاد بگیر،",
      titleBottom: "با هوش مصنوعی",
      accent: "بساز",
      stop: ".",
      toolsLabel: "ابزارهایی که در دوره‌ها باهاشون کار می‌کنی",
    },

    stats: [
      { value: "۶٬۵۰۰+", label: "دانشجو" },
      { value: "۴۰۰+", label: "پروژه گروهی" },
      { value: "۴۰+", label: "کد کلاس" },
      { value: "۹۰+", label: "ساعت محتوا" },
    ],

    whyUs: {
      kicker: "WHY US",
      titleTop: "۸ سال تجربه،",
      titleBottom: "یه مدل آموزشی که کار می‌کنه",
      body: "۸ سال طراحی حرفه‌ای UI/UX و ۵ سال آموزش مستقیم به دانشجوها — این تجربه باعث شد یه مدل هیبریدی طراحی کنیم که جای هیچ‌جا ندیدیم: ویدیوی ضبط‌شده با کیفیت بالا، کنار جلسات منتورینگ گروهی هفتگی. نه فقط یاد می‌گیری — پروژه واقعی می‌سازی و فیدبک مستقیم می‌گیری.",
      gifAlt: "مدل آموزشی هیبریدی",
      points: [
        { num: "۸+", label: "سال تجربه حرفه‌ای طراحی UI/UX" },
        { num: "۵+", label: "سال آموزش مستقیم به دانشجوها" },
        { num: "۴۰+", label: "کد کلاس با منتورینگ واقعی" },
        { num: "۴۰۰+", label: "پروژه گروهی تحویل داده شده" },
      ],
    },

    workshop: {
      badge: "دورهٔ جدید",
      kicker: "PROMPT TO PRODUCT",
      title: "دورهٔ پرامپت تا پروداکت",
      body: "موجِ AI اومده و طراحی رو زیر و رو کرده. من کلِ ورک‌فلوی طراحیم رو هوشمند کردم، توی همین چند ماه دو تا محصول منتشر کردم و یه پروژه‌ی فول‌تایم رو هم با ورک‌فلوی AI پیش می‌برم. توی این دوره دقیقاً می‌گم چطور می‌شه AI رو وارد فرایندِ طراحی کرد.",
      bullets: [
        "مهندسیِ لوپ و مهندسیِ پرامپت",
        "استفاده از ایجنت‌ها در فرایندِ طراحی",
        "یادگیریِ Claude Code و Figma AI",
        "دیپلوی سبک و تستِ خروجی",
      ],
      duration: "۹ ساعت ویدیو",
      date: "شهریور ۱۴۰۵",
      price: "۸٬۰۰۰٬۰۰۰",
      currency: "تومان",
      cta: "به زودی!",
      bannerAlt: "دورهٔ پرامپت تا پروداکت",
    },

    courses: {
      kicker: "COURSES",
      title: "دوره‌ها",
      subtitle: "بی‌نهایت با منتورینگ، یا ویدیویی به تمپوی خودت",
      all: "همه دوره‌ها",
    },

    whyCourses: {
      kicker: "WHY OUR COURSES",
      title: "چرا دوره‌های ما؟",
      body: "تفاوت یادگیری تنها با یادگیری هدایت‌شده، همینه که کجا تموم می‌شه. یکی دور خودش می‌چرخه و یکی به مقصد می‌رسه.",
      items: [
        { num: "۰۱", title: "ویدیوهای ضبط‌شده", desc: "هر وقت خواستی نگاه می‌کنی، هر چند بار که لازم شد." },
        { num: "۰۲", title: "منتورینگ زنده", desc: "توی دوره‌های بی‌نهایت هر هفته یه جلسه‌ی گروهی با مجتبا داری." },
        { num: "۰۳", title: "پروژه عملی", desc: "چیزی که می‌سازی رو می‌تونی توی پرتفولیوت بذاری." },
        { num: "۰۴", title: "برنامه هفتگی", desc: "هر هفته معلومه چی کار کنی، پس ویدیوها روی هم تلنبار نمی‌شن." },
        { num: "۰۵", title: "پشتیبانی مدرس", desc: "سوالت رو خود مجتبا جواب می‌ده. نه ربات، نه فرم." },
        { num: "۰۶", title: "از صفر بدون پیش‌نیاز", desc: "اگه اصلاً دیزاین بلد نباشی هم از اول شروع می‌کنیم." },
      ],
    },

    howItWorks: {
      kicker: "HOW IT WORKS",
      title: "روند دوره‌ها به چه صورته؟",
      body: "از لحظه‌ای که ثبت‌نام می‌کنی تا ارائه‌ی پروژه‌ی نهایی. هر نسخه ریتم خودش رو داره، ولی هیچ‌کدوم تنهات نمی‌ذاره.",
      digits: "۱۲۳۴۵",
      tracks: [
        {
          name: "دوره‌های بی‌نهایت",
          tag: "۱۰ هفته · منتورینگ گروهی",
          steps: [
            "دریافت لایسنس ویدیوها، لینک گروه و کانال، و برنامه‌ی هفتگی تماشای ویدیوها",
            "جلسه‌ی معارفه‌ی آنلاین، شروع برنامه‌ی ده‌هفته‌ای و معرفی خودت به بقیه‌ی اعضای گروه",
            "انجام تسک اول به‌صورت انفرادی، جلسه‌ی منتورینگ و تحلیل تمام تسک‌ها",
            "گروه‌بندی و شروع پروژه‌ی اصلی دوره، انتخاب موضوع و تقسیم کارها",
            "کار روی پروژه به‌مدت نه هفته، همزمان با تماشای ویدیوها و پشتیبانی آنلاین",
          ],
        },
        {
          name: "دوره‌های ویدیویی + منتور",
          tag: "۸ هفته · برنامه‌ی هفتگی · چک تسک توسط منتور",
          steps: [
            "دریافت لایسنس ویدیوها، لینک گروه و کانال، و برنامه‌ی هفتگی تماشای ویدیوها",
            "معرفی خودت به بقیه‌ی اعضای گروه و شروع برنامه‌ی هشت‌هفته‌ای دوره",
            "انجام تسک‌های هفتگی؛ منتور هر هفته تسک‌هات رو چک می‌کنه و فیدبک می‌ده",
            "شروع پروژه‌ی اصلی دوره و انتخاب موضوع",
            "کار روی پروژه به‌مدت هفت هفته، همزمان با تماشای ویدیوها",
          ],
        },
      ],
      notes: [
        { title: "آپدیت‌های دوره رایگانه", desc: "هر بار محتوای دوره به‌روز بشه، بدون هزینه‌ی اضافه در اختیارته." },
        { title: "جلسات آنلاین بی‌نهایت", desc: "روی گوگل‌میت یا اسکای‌روم برگزار می‌شن، بسته به شرایط." },
        { title: "پشتیبانی تلگرامی", desc: "سوالت رو می‌پرسی و توی تلگرام جوابت رو می‌گیری." },
      ],
    },

    testimonialsSection: {
      kicker: "TESTIMONIALS",
      title: "دانشجوها چی می‌گن؟",
      subtitle: "+۶٬۵۰۰ نفر تا الان یاد گرفتن",
    },

    studentWork: {
      kicker: "STUDENT WORK",
      title: "نمونه کارهای دانشجوها",
      subtitle: "چیزی که بعد از دوره می‌سازی",
      all: "همه پروژه‌ها",
      allLong: "مشاهده همه نمونه کارها",
      groupProject: "پروژه گروهی",
    },

    articles: {
      kicker: "ARTICLES",
      title: "مقالات",
      note: "آموزش متنی + فایل دانلودی",
      all: "همه مقالات",
    },

    about: {
      kicker: "ABOUT",
      heading: "درباره من",
      name: "مجتبا یزدان‌پناه",
      role: "طراح محصول و محقق تجربه کاربری",
      bio: "بیش از ۷ سال در طراحی محصولات enterprise، e-commerce و پلتفرم کار کردم. برام طراحی یعنی تبدیل «ابهام» به ساختاری که کاربر بتونه باهاش کار کنه — نه با حدس، با تحقیق. پروژه‌هام با سوال شروع می‌شن و با خروجی قابل‌اندازه‌گیری تموم می‌شن. بنیان‌گذار مدرسه دیزاین ملینا هستم و تا امروز با بیش از ۶٬۵۰۰ نفر همراه بودم.",
      stats: [
        { num: "+۸", label: "سال تجربه" },
        { num: "+۷K", label: "دانش‌آموز" },
        { num: "+۳۰", label: "پروژه تحویل‌داده‌شده" },
      ],
      expertise: [
        { title: "Enterprise & Platform UX", desc: "طراحی محصولات پیچیده با flow های چندلایه کاربری" },
        { title: "Design System", desc: "ساخت سیستم‌های مقیاس‌پذیر برای تیم‌های بزرگ" },
        { title: "UX Research", desc: "تحقیق کاربری، A/B testing و تصمیم‌های داده‌محور" },
      ],
      photoAlt: "مجتبا یزدانپناه",
    },

    faq: {
      kicker: "FAQ",
      title: "سوالای پرتکرار",
      body: "اگر جوابت اینجا نبود، توی تلگرام بپرس.",
    },

    cta: {
      badge: "پشتیبانی آنلاین — همین حالا پاسخ‌گوییم",
      title: "آماده‌ای شروع کنی؟",
      body: "ثبت‌نام دوره‌های ویدیویی و روبوتایپ بازه. برای مشاوره‌ی رایگان و ثبت‌نام همین حالا در تلگرام پیام بده؛ پرداخت کارت‌به‌کارته.",
      stats: [
        { num: "+۸", label: "سال تجربه" },
        { num: "+۶٬۵۰۰", label: "دانشجو" },
        { num: "۴.۹", label: "از ۵ رضایت" },
      ],
      telegram: "مشاوره و ثبت‌نام در تلگرام",
      allCourses: "همه‌ی دوره‌ها",
    },

    notify: {
      kicker: "GET NOTIFIED",
      title: "از تخفیف‌ها جا نمون",
      body: "شماره‌ت رو بذار تا زمان تخفیف دوره‌ها و ثبت‌نام‌های ویژه رو اول از همه بهت خبر بدیم.",
    },
  },

  en: {
    hero: {
      badge: "6,500+ people have taken these courses so far",
      title: "Product design taught properly, one real project at a time",
      body: "You start from zero, build a real project, and get feedback every week. Nothing to know beforehand.",
      primary: "Browse courses",
      secondary: "Where do I start?",
      proof: "6,500+ designers trained",
      avatars: ["M", "A", "S", "F", "N"],
      portraitAlt: "Mojtaba Yazdanpanah",
    },

    heroHands: {
      titleTop: "Learn design properly.",
      titleBottom: "Build it with",
      accent: "AI",
      stop: ".",
      toolsLabel: "Tools you work with in the courses",
    },

    stats: [
      { value: "6,500+", label: "Students" },
      { value: "400+", label: "Group projects" },
      { value: "40+", label: "Class groups" },
      { value: "90+", label: "Hours of video" },
    ],

    whyUs: {
      kicker: "WHY US",
      titleTop: "Eight years of practice,",
      titleBottom: "in a model that actually works",
      body: "Eight years designing UI/UX professionally and five years teaching it directly gave us a hybrid model we hadn't seen anywhere else: high-quality recorded video alongside weekly group mentoring. You don't just watch — you build a real project and get feedback on it.",
      gifAlt: "The hybrid teaching model",
      points: [
        { num: "8+", label: "years designing UI/UX professionally" },
        { num: "5+", label: "years teaching students directly" },
        { num: "40+", label: "class groups with real mentoring" },
        { num: "400+", label: "group projects delivered" },
      ],
    },

    workshop: {
      badge: "New course",
      kicker: "PROMPT TO PRODUCT",
      title: "Prompt to Product",
      body: "AI has turned design upside down. I rebuilt my entire design workflow around it, shipped two products in the last few months, and run a full-time project on an AI workflow. This course is exactly how you bring AI into the design process.",
      bullets: [
        "Loop engineering and prompt engineering",
        "Putting agents to work inside the design process",
        "Working with Claude Code and Figma AI",
        "Lightweight deploys and testing what comes out",
      ],
      duration: "9 hours of video",
      date: "September 2026",
      price: "8,000,000",
      currency: "Toman",
      cta: "Coming soon",
      bannerAlt: "Prompt to Product course",
    },

    courses: {
      kicker: "COURSES",
      title: "Courses",
      subtitle: "Infinity with mentoring, or video at your own tempo",
      all: "All courses",
    },

    whyCourses: {
      kicker: "WHY OUR COURSES",
      title: "Why these courses?",
      body: "Learning alone and learning with guidance differ in where they end. One goes in circles; the other arrives.",
      items: [
        { num: "01", title: "Recorded video", desc: "Watch whenever you want, as many times as you need." },
        { num: "02", title: "Live mentoring", desc: "On Infinity courses you get a weekly group session with Mojtaba." },
        { num: "03", title: "A real project", desc: "What you build is something you can put in your portfolio." },
        { num: "04", title: "A weekly plan", desc: "Every week has its own task, so the videos never pile up." },
        { num: "05", title: "Answers from the teacher", desc: "Mojtaba answers you himself. No bot, no ticket form." },
        { num: "06", title: "No prerequisites", desc: "If you've never designed anything, we start at the beginning." },
      ],
    },

    howItWorks: {
      kicker: "HOW IT WORKS",
      title: "How does a course run?",
      body: "From the moment you enrol to presenting the final project. Each format has its own rhythm, and none of them leaves you on your own.",
      digits: "12345",
      tracks: [
        {
          name: "Infinity courses",
          tag: "10 weeks · group mentoring",
          steps: [
            "You get the video licence, the group and channel links, and the weekly watching plan",
            "An online kickoff session, the ten-week plan begins, and you introduce yourself to the group",
            "You do the first task on your own, then a mentoring session where every task is reviewed",
            "Groups are formed and the main project starts — you pick a subject and split the work",
            "Nine weeks on the project, alongside the videos and online support",
          ],
        },
        {
          name: "Video + mentor courses",
          tag: "8 weeks · mentor review",
          steps: [
            "You get the video licence, the group and channel links, and the weekly watching plan",
            "You introduce yourself to the group and the eight-week plan begins",
            "You do the first task on your own and a mentor reviews it",
            "The main project starts and you pick a subject",
            "Seven weeks on the project, alongside the videos",
          ],
        },
      ],
      notes: [
        { title: "Updates are free", desc: "Whenever the course content is updated, you get it at no extra cost." },
        { title: "Live sessions on Infinity", desc: "Held on Google Meet or Skyroom, depending on conditions." },
        { title: "Support on Telegram", desc: "You ask your question and get the answer on Telegram." },
      ],
    },

    testimonialsSection: {
      kicker: "TESTIMONIALS",
      title: "What students say",
      subtitle: "6,500+ people have learned here",
    },

    studentWork: {
      kicker: "STUDENT WORK",
      title: "Work our students made",
      subtitle: "What you walk away with",
      all: "All projects",
      allLong: "See all student work",
      groupProject: "Group project",
    },

    articles: {
      kicker: "ARTICLES",
      title: "Articles",
      note: "Written lessons + downloadable files",
      all: "All articles",
    },

    about: {
      kicker: "ABOUT",
      heading: "About me",
      name: "Mojtaba Yazdanpanah",
      role: "Product designer and UX researcher",
      bio: "I've spent more than seven years designing enterprise, e-commerce and platform products. To me design means turning ambiguity into something a person can actually work with — by research, not by guessing. My projects start with a question and end with a result you can measure. I founded Melina Design School and have taught more than 6,500 people so far.",
      stats: [
        { num: "8+", label: "years of practice" },
        { num: "7K+", label: "students" },
        { num: "30+", label: "products delivered" },
      ],
      expertise: [
        { title: "Enterprise & Platform UX", desc: "Complex products with multi-layered user flows" },
        { title: "Design System", desc: "Scalable systems built for large teams" },
        { title: "UX Research", desc: "User research, A/B testing and decisions backed by data" },
      ],
      photoAlt: "Mojtaba Yazdanpanah",
    },

    faq: {
      kicker: "FAQ",
      title: "Common questions",
      body: "If your answer isn't here, ask on Telegram.",
    },

    cta: {
      badge: "Support is online — we're answering right now",
      title: "Ready to start?",
      body: "Enrolment for the video courses and Robotype is open. For free advice and to enrol, message us on Telegram now. Payment is by bank transfer.",
      stats: [
        { num: "8+", label: "years of practice" },
        { num: "6,500+", label: "students" },
        { num: "4.9", label: "out of 5 rated" },
      ],
      telegram: "Ask and enrol on Telegram",
      allCourses: "All courses",
    },

    notify: {
      kicker: "GET NOTIFIED",
      title: "Don't miss a discount",
      body: "Leave your number and you'll be first to hear about course discounts and special enrolments.",
    },
  },
} as const;
