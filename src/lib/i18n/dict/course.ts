import type { Lang } from "@/lib/i18n";

/**
 * متنِ صفحهٔ تکِ دوره، لندینگ دورهٔ ویژه و کارت مقایسهٔ نسخه‌ها.
 *
 * چیزهایی که عدد توشون هست تابع شدن نه رشته، چون جای عدد توی جملهٔ فارسی و
 * انگلیسی یکی نیست («۵۵ ساعت ویدیو» در برابر «55 hours of video») و با
 * چسبوندنِ ساده جمله‌ها توی یکی از دو زبان می‌شکست.
 */

export const COURSE = {
  fa: {
    back: "بازگشت به دوره‌ها",
    students: "دانشجو",
    videoHours: (n: string) => `${n} ساعت ویدیو`,
    mentoringHours: (n: string) => `${n} ساعت منتورینگ`,
    support: (n: string) => `پشتیبانی ${n} ماهه`,
    projects: (n: string) => `${n} پروژه عملی`,
    discount: (n: string) => `↓ ${n}٪ تخفیف`,
    supportNote: "پرداخت کارت‌به‌کارته؛ سؤالی داشتی در تلگرام بپرس",
    counterpart: {
      offline: "نسخه ویدیویی + منتورِ همین دوره:",
      infinity: "نسخه بی‌نهایت با منتورینگ:",
    },

    basics: {
      title: "اصلاً UI و UX چی هستن؟",
      focus: "تمرکز این دوره",
      goodFor: "این دوره به درد کیا می‌خوره؟",
    },

    overview: [
      { num: "۰۱", label: "چی یاد می‌گیری" },
      { num: "۰۲", label: "این دوره برای کیه" },
      { num: "۰۳", label: "بعد از دوره چی داری" },
    ],

    prerequisites: "قبلش چی باید بلد باشی؟",

    curriculum: {
      title: "سرفصل‌های دوره",
      chapters: (n: string) => `${n} فصل`,
    },

    roadmap: {
      title: "مسیر یادگیری، قدم به قدم",
      body: "از صفر شروع می‌کنی و هر قدم روی قدم قبلی سوار می‌شه — آخرش یه خروجی واقعی داری.",
    },

    mentoring: {
      title: "جلسات منتورینگ چطوره؟",
      weeksNum: "۱۰",
      weeks: "هفته",
      body: "هر هفته یه جلسه گروهی آنلاین — پروژه‌ها بررسی میشن، فیدبک مستقیم می‌گیری و از فیدبک بقیه هم یاد می‌گیری",
      items: [
        { num: "۱", title: "جلسه گروهی", desc: "همه هم‌دوره‌ای‌ها با هم. از فیدبک بقیه هم یاد می‌گیری." },
        { num: "۲", title: "بررسی پروژه", desc: "کار هفته قبل بررسی میشه — نقاط قوت، ضعف و راه بهبود." },
        { num: "۳", title: "فردی یا گروهی", desc: "پروژه رو تنها انجام بده یا با یه هم‌دوره‌ای. انتخاب با خودته." },
        { num: "۴", title: "ضبط جلسات", desc: "همه جلسات ضبط میشن. هیچ جلسه‌ای از دست نمیره." },
      ],
    },

    faq: "سوالات پرتکرار",
    testimonials: "دانشجوها می‌گن",

    work: {
      title: "نمونه‌کار دانشجوها",
      all: "همه‌ی نمونه‌کارها",
    },

    certificate: {
      title: "گواهی پایان دوره، قابل استعلام",
      body: "بعد از اتمام دوره گواهی می‌گیری که یه کد یکتا داره — هر کسی (و هر کارفرمایی) می‌تونه اعتبارش رو همین‌جا روی سایت چک کنه.",
      cta: "استعلام گواهی",
    },

    instructor: {
      avatar: "م",
      role: "طراح UI/UX — @mojtabaui",
      all: "دیدن همه دوره‌ها",
    },

    guarantees: "چی تحویل می‌گیری؟",

    finalCta: {
      title: "هنوز مطمئن نیستی این دوره مناسبته؟",
      body: "قبل از ثبت‌نام بپرس. توی تلگرام بگو الان کجای مسیری و چی می‌خوای — اگه این دوره برات مناسب نبود، خودم صادقانه می‌گم.",
      telegram: "مشاوره در تلگرام",
      compare: "مقایسه با بقیه دوره‌ها",
    },

    heroVisual: { hours: "ساعت ویدیو" },

    // ── بخش‌های فروشِ صفحهٔ تکِ دوره (src/components/course-detail) ──
    // هر جمله این‌جا باید با داده‌ی خود سایت بخونه: planner.ts، howItWorks در
    // home.ts، EnrollModal و START_NOTES. ادعای تازه (ظرفیت، تاریخ شروع) این‌جا
    // نمیاد مگه اول مالک تأیید کرده باشه. بازگشت وجه (تا یک هفته بعد از ثبت‌نام)،
    // گواهی و گروه دانشجویی دوره‌های ویدیویی رو مالک تأیید کرده.
    detail: {
      buyBar: { enroll: "ثبت‌نام", from: "قیمت دوره" },

      trust: {
        title: "قبل از خرید ببین",
        graduates: (n: string) => `${n} نفر گواهی این رشته رو گرفتن`,
        testimonials: (n: string) => `${n} نظر از دانشجوهای همین دوره`,
        verify: "استعلام گواهی با کد",
        projects: "نمونه‌کار دانشجوها",
      },

      runs: {
        kicker: "HOW IT RUNS",
        title: {
          infinity: "ده هفته‌ی بی‌نهایت، از ثبت‌نام تا پروژه‌ی نهایی",
          mentor: "هشت هفته، با برنامه و منتوری که تسک‌هات رو چک می‌کنه",
          video: "این دوره چطوری جلو می‌ره؟",
        },
        journey: "از ثبت‌نام تا آخر دوره",
        week: "یه هفته‌ت چه شکلیه؟",
        rhythm: {
          infinity: [
            { title: "ویدیوهای همون هفته", desc: "طبق برنامه‌ی هفتگی، ویدیوهای اون هفته رو هر وقت راحتی می‌بینی؛ نه همه رو یه‌جا." },
            { title: "کار روی پروژه", desc: "روی تسک یا پروژه‌ی اصلی دوره کار می‌کنی، تنها یا با هم‌گروهی‌هات." },
            { title: "جلسه‌ی گروهی زنده", desc: "هفته‌ای یه جلسه‌ی آنلاین روی گوگل‌میت یا اسکای‌روم؛ کار هفته بررسی می‌شه و فیدبک مستقیم می‌گیری." },
            { title: "ضبط و پشتیبانی", desc: "جلسه ضبط می‌شه، پس اگه نرسیدی بعداً می‌بینیش. سؤال‌های وسط هفته رو توی تلگرام می‌پرسی." },
          ],
          mentor: [
            { title: "فصل‌های همون هفته", desc: "برنامه می‌گه این هفته کدوم فصل‌ها رو ببینی. کل برنامه رو همین پایین می‌بینی." },
            { title: "تسک هفته", desc: "هر هفته یه تسک مشخص داری که مستقیم به پروژه‌ی خودت وصله." },
            { title: "بررسی منتور", desc: "تسک رو توی تلگرام می‌فرستی؛ منتور چکش می‌کنه و فیدبک می‌ده." },
            { title: "گروه و کانال", desc: "کنار کانال دوره یه گروه از بقیه‌ی دانشجوها هست. فایل‌های کمکی و موقعیت‌های کاری هم توی کانال میاد." },
          ],
          video: [
            { title: "به تمپوی خودت", desc: "برنامه‌ی هفتگی و ضرب‌الاجل نداره؛ هر وقت خواستی می‌بینی." },
            { title: "تمرین همراه ویدیو", desc: "پروژه‌های داخل ویدیوها رو قدم‌به‌قدم با خودت می‌سازی." },
            { title: "گروه دانشجویی", desc: "توی گروه دانشجوهای دوره عضو می‌شی و می‌تونی سؤال و کارت رو با بقیه در میون بذاری." },
            { title: "لایسنس اسپات‌پلیر", desc: "بعد از خرید لایسنس اسپات‌پلیر می‌گیری و ویدیوها در اختیارته تا هر وقت خواستی مرور کنی." },
          ],
        },
        note: {
          infinity: "",
          mentor: "این نسخه جلسه‌ی زنده‌ی گروهی نداره. اگه جلسه‌ی هفتگی و فیدبک رودررو می‌خوای، نسخه‌ی بی‌نهایت رو ببین.",
          video: "این دوره فقط ویدیوئه: برنامه‌ی هفتگی و بررسی تسک توسط منتور نداره.",
        },
        noteLink: "نسخه‌ی بی‌نهایت",
      },

      plan: {
        kicker: "WEEKLY PLAN",
        title: "برنامه‌ی هفته‌به‌هفته",
        body: "همون برنامه‌ای که بعد از ثبت‌نام دستت می‌رسه: هر هفته چه فصل‌هایی رو ببینی و چه تسکی تحویل بدی. روی هر هفته بزن تا بازش کنی.",
        week: (n: string) => `هفته‌ی ${n}`,
        chapters: "فصل‌های این هفته",
        tasks: "تسک‌های این هفته",
        either: "یکی از این‌ها رو انجام بده",
        chapterPrefix: (n: string) => `فصل ${n}`,
        summary: (ch: string, tk: string) => `${ch} فصل · ${tk} تسک`,
        reviewed: "هر تسکی که می‌فرستی رو منتور چک می‌کنه",
        tasksInFarsi: "",
      },

      forYou: {
        title: "این دوره به درد کی نمی‌خوره؟",
        body: "صادقانه، اگه یکی از این‌ها تویی، احتمالاً یه گزینه‌ی دیگه برات بهتره.",
        see: "ببین",
        infinity: [
          { text: "اگه دنبال کلاس حضوری هستی؛ همه‌ی جلسه‌ها آنلاینن." },
          { text: "اگه هفته‌ای چند ساعت برای تمرین و پروژه وقت نداری؛ این‌جا یادگیری با تمرین جا می‌افته." },
          { text: "اگه جلسه‌ی زنده لازم نداری و فقط می‌خوای یکی تسک‌هات رو چک کنه؛ نسخه‌ی ویدیویی + منتور برات کافیه.", alt: true },
        ],
        mentor: [
          { text: "اگه جلسه‌ی زنده و فیدبک رودررو می‌خوای؛ این نسخه جلسه‌ی گروهی نداره و بی‌نهایت برات بهتره.", alt: true },
          { text: "اگه دنبال کلاس حضوری هستی؛ همه‌چیز آنلاین و توی تلگرامه." },
          { text: "اگه هفته‌ای چند ساعت وقت تمرین نداری؛ برنامه‌ی هفتگی بدون تسک‌هاش نصفه‌ست." },
        ],
        video: [
          { text: "اگه می‌خوای کسی تسک‌هات رو چک کنه؛ این دوره فقط ویدیوئه. دوره‌ی رابط کاربری نسخه‌ی ویدیویی + منتور داره.", alt: true },
        ],
        videoExtra: {
          portfolio: "اگه هنوز هیچ پروژه‌ای برای نشون دادن نداری؛ اول با یه دوره‌ی UI یا UX پروژه بساز، بعد پرتفولیو.",
          prototype: "اگه هنوز با فیگما کار نکردی؛ این دوره سطحش متوسطه و بهتره اول پایه‌ی فیگما رو داشته باشی.",
        } as Record<string, string>,
      },

      compare: {
        kicker: "FORMATS",
        title: "سه مدل دوره داریم؛ این کدومه؟",
        body: "فرق اصلی‌شون توی همراهیه. ستونِ پررنگ همین دوره‌ست.",
        current: "همین دوره",
        see: "دیدن دوره",
        cols: {
          infinity: { name: "بی‌نهایت", sub: "۱۰ هفته · منتورینگ گروهی" },
          mentor: { name: "ویدیویی + منتور", sub: "۸ هفته · چک تسک توسط منتور" },
          video: { name: "ویدیویی", sub: "پرتفولیو و پروتوتایپ · به تمپوی خودت" },
        },
        rows: [
          { label: "ویدیوی ضبط‌شده", has: [true, true, true] },
          { label: "پروژه‌ی عملی", has: [true, true, true] },
          { label: "برنامه‌ی هفتگی", has: [true, true, false] },
          { label: "بررسی تسک و پروژه توسط منتور", has: [true, true, false] },
          { label: "جلسه‌ی گروهی زنده هر هفته", has: [true, false, false] },
          { label: "گواهی پایان دوره", has: [true, true, true] },
          { label: "گروه دانشجویی", has: [true, true, true] },
        ],
        price: "قیمت",
        from: (p: string) => `از ${p}`,
      },

      faq: {
        payment: {
          q: "پرداخت و ثبت‌نام چطوریه؟",
          a: "کارت‌به‌کارت. مبلغ رو واریز می‌کنی و نام فارسی و انگلیسی، ایمیل، شماره موبایل و تصویر رسید رو برای پشتیبانی تلگرام می‌فرستی. دسترسی به ویدیوها با لایسنس اسپات‌پلیره که بعد از خرید می‌گیری.",
        },
        mentorWhat: {
          q: "منتور دقیقاً چی‌کار می‌کنه؟",
          a: "هر هفته تسک‌هایی که توی تلگرام می‌فرستی رو چک می‌کنه و فیدبک می‌ده. بررسی تسک‌ها و پشتیبانی کاملاً توی تلگرامه؛ جلسه‌ی زنده‌ی گروهی جزو این نسخه نیست.",
        },
        planWhat: {
          q: "برنامه‌ی هفتگی چند هفته‌ست و چی توشه؟",
          a: (weeks: string, tasks: string) =>
            `${weeks} هفته و ${tasks} تسک. هر هفته معلومه کدوم فصل‌ها رو ببینی و چه تسکی انجام بدی؛ کل برنامه رو همین صفحه، بخش «برنامه‌ی هفته‌به‌هفته» ببین.`,
        },
        binge: {
          q: "می‌تونم همه‌ی ویدیوها رو یه‌جا ببینم؟",
          a: "می‌تونی، ولی پیشنهاد نمی‌کنیم. اینکه دوره رو یه هفته‌ای سریالی ببینی اتفاق خوبی نمی‌سازه؛ کنار ویدیوها تسک انجام بده و به برنامه‌ی هفتگی وفادار بمون.",
        },
        where: {
          q: "جلسه‌ها کجا و چطور برگزار می‌شن؟",
          a: "آنلاین، روی گوگل‌میت یا اسکای‌روم بسته به شرایط. هر هفته یه جلسه‌ی گروهی داری و همه‌ی جلسه‌ها ضبط می‌شن.",
        },
        support: {
          q: "پشتیبانی این دوره تا کِی هست؟",
          a: "پشتیبانی دوره‌ی بی‌نهایت همیشگیه و محدودیت زمانی نداره؛ سؤال‌هات رو توی تلگرام می‌پرسی.",
        },
        updates: {
          q: "اگه دوره آپدیت بشه چی؟",
          a: "هر بار محتوای دوره به‌روز بشه، بدون هزینه‌ی اضافه در اختیارته.",
        },
        videoMentor: {
          q: "این دوره منتور یا بررسی تسک داره؟",
          a: "نه. این دوره فقط ویدیوئه و برنامه‌ی هفتگی یا بررسی تسک نداره. اگه اینا رو می‌خوای، دوره‌های رابط کاربری و تجربه کاربری نسخه‌ی ویدیویی + منتور دارن.",
        },
        videoGroup: {
          q: "گروه دانشجویی و گواهی هم دارم؟",
          a: "بله. توی گروه دانشجوهای دوره عضو می‌شی، پشتیبانی ۱۲ ماهه‌ی تلگرامی داری و بعد از دوره گواهی پایان دوره می‌گیری.",
        },
        refund: {
          q: "سیاست بازگشت وجه چیه؟",
          a: "تا یک هفته بعد از ثبت‌نام می‌تونی درخواست بازگشت وجه بدی. از پشتیبانی تلگرام پیگیری کن.",
        },
        videoAccess: {
          q: "تا کِی به ویدیوها دسترسی دارم؟",
          a: "ویدیوها بعد از خرید در دسترست می‌مونن تا هر وقت خواستی مرور کنی.",
        },
      },
    },

    compare: {
      title: "کدوم نسخه به تو می‌خوره؟",
      body: "محتوای ویدیویی هر دو نسخه دقیقاً یکیه. فرق‌شون توی همراهیه.",
      details: "جزئیات دوره",
      infinity: {
        name: "بی‌نهایت",
        tag: "الان باز است",
        closedTag: "ثبت‌نام بسته‌ست",
        desc: "برای کسی که می‌خواد کنارش کسی باشه.",
        rows: [
          "۵۵ ساعت ویدیوی کامل",
          "۵ پروژه عملی",
          "۲۰ ساعت منتورینگ زنده",
          "برنامه‌ی هفتگی و گروه هم‌دوره‌ای",
          "فیدبک مستقیم روی کارت",
          "گواهی پایان دوره",
        ],
      },
      offline: {
        name: "ویدیویی + منتور",
        tag: "الان باز است",
        desc: "همون محتوا و برنامه‌ی هفتگی؛ منتور هر هفته تسک‌هات رو چک می‌کنه.",
        rows: [
          "۵۵ ساعت ویدیوی کامل",
          "۵ پروژه عملی",
          "برنامه‌ی هفتگی",
          "منتور هر هفته تسک‌هات رو چک می‌کنه",
          "پشتیبانی تلگرامی ۱۲ ماهه",
          "گواهی پایان دوره",
        ],
      },
    },

    workshop: {
      back: "بازگشت به دوره‌ها",
      badge: "دورهٔ ویدیویی",
      hours: (n: string) => `${n} ساعت`,
      capacity: (n: string) => `ظرفیت ${n} نفر`,
      bonus: "همراه با کتابخانه‌ی پرامپت و فایل‌های آموزشی",
      values: [
        { title: "هوشمندتر کار کن", sub: "نه سخت‌تر" },
        { title: "بهتر طراحی کن", sub: "با قدرت هوش مصنوعی" },
        { title: "سریع‌تر تحویل بده", sub: "با اطمینان" },
      ],
      pillars: {
        title: "مسیر دوره در ۵ قدم",
        body: "از ریسرچ تا تحویل — با Claude کنارت در هر مرحله",
        items: [
          { fa: "ریسرچ و اینسایت", desc: "از دیتای خام تا persona و journey map" },
          { fa: "ایده و کانسپت", desc: "ایده‌پردازی، یوزرفلو و UX writing" },
          { fa: "دیزاین‌سیستم", desc: "توکن، کامپوننت و مستندسازی" },
          { fa: "پروتوتایپ کدمحور", desc: "با Artifacts — بدون برنامه‌نویس" },
          { fa: "تحویل و بهبود", desc: "نقد، ممیزی و هندآف" },
        ],
      },
      curriculum: {
        title: "دو جلسه، شش ساعت",
        body: "دستی و تعاملی روی یه پروژه‌ی واقعی",
        sessions: ["جلسه اول", "جلسه دوم"],
        nums: ["۰۱", "۰۲"],
        length: "۳ ساعت",
      },
      outcomes: ["چی یاد می‌گیری", "این دوره برای کیه", "بعد از دوره چی داری"],
      outcomeNums: ["۰۱", "۰۲", "۰۳"],
      faq: "سوالات پرتکرار",
      finalCta: { line1: "آماده‌ای Claude رو", line2: "وارد کارت کنی؟" },
      priceLine: (price: string, capacity: string) => `${price} · ظرفیت ${capacity} نفر`,
    },
  },

  en: {
    back: "Back to courses",
    students: "students",
    videoHours: (n: string) => `${n} hours of video`,
    mentoringHours: (n: string) => `${n} hours of mentoring`,
    support: (n: string) => `${n} months of support`,
    projects: (n: string) => `${n} hands-on projects`,
    discount: (n: string) => `↓ ${n}% off`,
    supportNote: "Payment is by card transfer; ask us anything on Telegram",
    counterpart: {
      offline: "The video + mentor version of this course:",
      infinity: "The Infinity version, with mentoring:",
    },

    basics: {
      title: "What actually are UI and UX?",
      focus: "What this course focuses on",
      goodFor: "Who is this course for?",
    },

    overview: [
      { num: "01", label: "What you learn" },
      { num: "02", label: "Who it's for" },
      { num: "03", label: "What you walk away with" },
    ],

    prerequisites: "What do you need to know first?",

    curriculum: {
      title: "The curriculum",
      chapters: (n: string) => `${n} chapters`,
    },

    roadmap: {
      title: "The path, step by step",
      body: "You start from zero and every step stands on the one before it — at the end you have something real to show.",
    },

    mentoring: {
      title: "How do the mentoring sessions work?",
      weeksNum: "10",
      weeks: "weeks",
      body: "One live group session a week — projects get reviewed, you get direct feedback, and you learn from everyone else's feedback too",
      items: [
        { num: "1", title: "A group session", desc: "The whole cohort together. You learn from other people's feedback as well." },
        { num: "2", title: "Project review", desc: "Last week's work gets reviewed — what works, what doesn't, how to fix it." },
        { num: "3", title: "Alone or in a group", desc: "Do the project on your own or with a classmate. Your call." },
        { num: "4", title: "Every session recorded", desc: "All sessions are recorded. You never lose one." },
      ],
    },

    faq: "Frequently asked",
    testimonials: "What students say",

    work: {
      title: "Student work",
      all: "All student work",
    },

    certificate: {
      title: "A certificate you can verify",
      body: "When you finish you get a certificate with a unique code on it — anyone, an employer included, can check it right here on the site.",
      cta: "Verify a certificate",
    },

    instructor: {
      avatar: "M",
      role: "UI/UX designer — @mojtabaui",
      all: "See all courses",
    },

    guarantees: "What you actually get",

    finalCta: {
      title: "Still not sure this course is the right one?",
      body: "Ask before you enrol. Tell me on Telegram where you are and what you want — if this course isn't right for you, I'll say so honestly.",
      telegram: "Ask on Telegram",
      compare: "Compare with the other courses",
    },

    heroVisual: { hours: "hours of video" },

    detail: {
      buyBar: { enroll: "Enrol", from: "Course price" },

      trust: {
        title: "See for yourself first",
        graduates: (n: string) => `${n} people hold a certificate in this track`,
        testimonials: (n: string) => `${n} reviews from students of this course`,
        verify: "Verify a certificate by code",
        projects: "Student work",
      },

      runs: {
        kicker: "HOW IT RUNS",
        title: {
          infinity: "Ten weeks of Infinity, from enrolment to the final project",
          mentor: "Eight weeks, with a plan and a mentor who checks your tasks",
          video: "How does this course work?",
        },
        journey: "From enrolment to the end",
        week: "What does a week look like?",
        rhythm: {
          infinity: [
            { title: "That week's videos", desc: "Following the weekly plan, you watch that week's videos whenever suits you — not all at once." },
            { title: "Project work", desc: "You work on the task or the course's main project, alone or with your group." },
            { title: "A live group session", desc: "One online session a week on Google Meet or Skyroom; the week's work is reviewed and you get direct feedback." },
            { title: "Recordings and support", desc: "Sessions are recorded, so if you miss one you watch it later. Mid-week questions go on Telegram." },
          ],
          mentor: [
            { title: "That week's chapters", desc: "The plan tells you which chapters to watch this week. The full plan is just below." },
            { title: "The week's task", desc: "Every week has one clear task, tied directly to your own project." },
            { title: "Mentor review", desc: "You send the task on Telegram; a mentor checks it and gives you feedback." },
            { title: "Group and channel", desc: "Next to the course channel there's a group with the other students. Helper files and job openings are posted in the channel." },
          ],
          video: [
            { title: "At your own tempo", desc: "No weekly plan and no deadlines; watch whenever you like." },
            { title: "Practise along", desc: "You build the projects in the videos step by step yourself." },
            { title: "Student group", desc: "You join the course's student group, where you can ask questions and share your work with the others." },
            { title: "SpotPlayer licence", desc: "After purchase you get a SpotPlayer licence and the videos stay with you to revisit whenever you want." },
          ],
        },
        note: {
          infinity: "",
          mentor: "This version has no live group sessions. If you want a weekly session and face-to-face feedback, look at the Infinity version.",
          video: "This course is video only: there is no weekly plan and no mentor review of tasks.",
        },
        noteLink: "The Infinity version",
      },

      plan: {
        kicker: "WEEKLY PLAN",
        title: "The plan, week by week",
        body: "The same plan you get after enrolling: which chapters to watch each week and which task to hand in. Tap a week to open it.",
        week: (n: string) => `Week ${n}`,
        chapters: "This week's chapters",
        tasks: "This week's tasks",
        either: "Do one of these",
        chapterPrefix: (n: string) => n,
        summary: (ch: string, tk: string) => `${ch} chapters · ${tk} tasks`,
        reviewed: "A mentor checks every task you send",
        tasksInFarsi: "Task descriptions are in Persian, as in the course.",
      },

      forYou: {
        title: "Who is this course not for?",
        body: "Honestly, if one of these is you, another option probably suits you better.",
        see: "See",
        infinity: [
          { text: "If you want in-person classes — every session is online." },
          { text: "If you can't set aside a few hours a week for practice and the project — here, learning sticks through practice." },
          { text: "If you don't need live sessions and just want someone to check your tasks — the video + mentor version is enough.", alt: true },
        ],
        mentor: [
          { text: "If you want live sessions and face-to-face feedback — this version has no group sessions; Infinity suits you better.", alt: true },
          { text: "If you want in-person classes — everything is online and on Telegram." },
          { text: "If you can't spare a few hours a week to practise — the weekly plan is only half a plan without its tasks." },
        ],
        video: [
          { text: "If you want someone to check your tasks — this course is video only. The UI course has a video + mentor version.", alt: true },
        ],
        videoExtra: {
          portfolio: "If you don't have any project to show yet — build one in a UI or UX course first, then the portfolio.",
          prototype: "If you've never worked in Figma — this course is intermediate, so it helps to know Figma basics first.",
        } as Record<string, string>,
      },

      compare: {
        kicker: "FORMATS",
        title: "We run three formats. Which one is this?",
        body: "The main difference is the support around you. The highlighted column is this course.",
        current: "This course",
        see: "See course",
        cols: {
          infinity: { name: "Infinity", sub: "10 weeks · group mentoring" },
          mentor: { name: "Video + mentor", sub: "8 weeks · mentor task review" },
          video: { name: "Video", sub: "Portfolio and prototype · your own tempo" },
        },
        rows: [
          { label: "Recorded video", has: [true, true, true] },
          { label: "Hands-on projects", has: [true, true, true] },
          { label: "A weekly plan", has: [true, true, false] },
          { label: "Tasks and project reviewed by a mentor", has: [true, true, false] },
          { label: "A live group session every week", has: [true, false, false] },
          { label: "Certificate of completion", has: [true, true, true] },
          { label: "A student group", has: [true, true, true] },
        ],
        price: "Price",
        from: (p: string) => `from ${p}`,
      },

      faq: {
        payment: {
          q: "How do payment and enrolment work?",
          a: "By card transfer. You pay the amount and send your name in Persian and English, your email, phone number and a picture of the receipt to support on Telegram. The videos are delivered through a SpotPlayer licence you get after purchase.",
        },
        mentorWhat: {
          q: "What exactly does the mentor do?",
          a: "Every week they check the tasks you send on Telegram and give you feedback. Task review and support all happen on Telegram; live group sessions aren't part of this version.",
        },
        planWhat: {
          q: "How long is the weekly plan, and what's in it?",
          a: (weeks: string, tasks: string) =>
            `${weeks} weeks and ${tasks} tasks. Each week tells you which chapters to watch and which task to do; the whole plan is on this page under “The plan, week by week”.`,
        },
        binge: {
          q: "Can I watch all the videos at once?",
          a: "You can, but we don't recommend it. Bingeing the course in a week doesn't lead anywhere good; do the tasks alongside the videos and stick to the weekly plan.",
        },
        where: {
          q: "Where and how are the sessions held?",
          a: "Online, on Google Meet or Skyroom depending on conditions. You have one group session a week, and every session is recorded.",
        },
        support: {
          q: "How long does support last on this course?",
          a: "Support on the Infinity course is lifelong, with no time limit; you ask your questions on Telegram.",
        },
        updates: {
          q: "What if the course is updated?",
          a: "Whenever the course content is updated, you get it at no extra cost.",
        },
        videoMentor: {
          q: "Does this course have a mentor or task review?",
          a: "No. This course is video only, with no weekly plan or task review. If you want those, the UI and UX courses have a video + mentor version.",
        },
        videoGroup: {
          q: "Is there a student group and a certificate?",
          a: "Yes. You join the course's student group, get 12 months of Telegram support, and receive a certificate of completion after the course.",
        },
        refund: {
          q: "What is the refund policy?",
          a: "You can ask for a refund up to one week after you enrol. Follow it up with support on Telegram.",
        },
        videoAccess: {
          q: "How long do I have access to the videos?",
          a: "The videos stay available after purchase, to go back over whenever you want.",
        },
      },
    },

    compare: {
      title: "Which version suits you?",
      body: "The video content of both versions is exactly the same. What differs is the company you keep.",
      details: "Course details",
      infinity: {
        name: "Infinity",
        tag: "Open now",
        closedTag: "Enrolment closed",
        desc: "For someone who wants a person alongside them.",
        rows: [
          "55 hours of full video",
          "5 hands-on projects",
          "20 hours of live mentoring",
          "A weekly plan and a cohort group",
          "Direct feedback on your work",
          "Certificate of completion",
        ],
      },
      offline: {
        name: "Video + mentor",
        tag: "Open now",
        desc: "The same material and weekly plan; a mentor checks your tasks every week.",
        rows: [
          "55 hours of full video",
          "5 hands-on projects",
          "A weekly plan",
          "A mentor checks your tasks every week",
          "12 months of Telegram support",
          "Certificate of completion",
        ],
      },
    },

    workshop: {
      back: "Back to courses",
      badge: "Video course",
      hours: (n: string) => `${n} hours`,
      capacity: (n: string) => `${n} places`,
      bonus: "Comes with the prompt library and the course files",
      values: [
        { title: "Work smarter", sub: "not harder" },
        { title: "Design better", sub: "with AI behind you" },
        { title: "Ship faster", sub: "and with confidence" },
      ],
      pillars: {
        title: "The course in 5 steps",
        body: "From research to handoff — with Claude beside you at every step",
        items: [
          { fa: "Research and insight", desc: "From raw data to personas and journey maps" },
          { fa: "Ideas and concept", desc: "Ideation, user flows and UX writing" },
          { fa: "Design system", desc: "Tokens, components and documentation" },
          { fa: "Code-based prototype", desc: "With Artifacts — no developer needed" },
          { fa: "Deliver and improve", desc: "Critique, audit and handoff" },
        ],
      },
      curriculum: {
        title: "Two sessions, six hours",
        body: "Hands-on and interactive, on a real project",
        sessions: ["First session", "Second session"],
        nums: ["01", "02"],
        length: "3 hours",
      },
      outcomes: ["What you learn", "Who this course is for", "What you walk away with"],
      outcomeNums: ["01", "02", "03"],
      faq: "Frequently asked",
      finalCta: { line1: "Ready to bring Claude", line2: "into your work?" },
      priceLine: (price: string, capacity: string) => `${price} · ${capacity} places`,
    },
  },
} as const;

export type CourseDict = (typeof COURSE)[Lang];
