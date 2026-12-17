/**
 * پرسش‌نامهٔ بریف کارفرما: طراح لینکش رو برای مشتری می‌فرسته یا در جلسه با هم
 * پرش می‌کنن. خروجیش یک بریف مرتبه که ضمیمهٔ قرارداد می‌شه.
 */

export type BriefType = "ui" | "web" | "brand" | "graphic" | "social";

export const BRIEF_TYPES: { id: BriefType; label: string }[] = [
  { id: "ui", label: "اپلیکیشن" },
  { id: "web", label: "سایت" },
  { id: "brand", label: "لوگو و هویت بصری" },
  { id: "graphic", label: "گرافیک و چاپ" },
  { id: "social", label: "شبکه‌های اجتماعی" },
];

export type Question = {
  id: string;
  label: string;
  hint?: string;
  placeholder?: string;
  kind: "text" | "long" | "choice" | "multi";
  options?: string[];
  /** فقط برای این نوع پروژه‌ها نشون داده بشه */
  only?: BriefType[];
  required?: boolean;
};

export type Step = { id: string; title: string; intro: string; questions: Question[] };

export const STEPS: Step[] = [
  {
    id: "business",
    title: "کسب‌وکار",
    intro: "اول بگید کی هستید و چه کار می‌کنید. همین چند خط، نصف تصمیم‌های طراحی رو روشن می‌کنه.",
    questions: [
      { id: "company", label: "نام کسب‌وکار یا برند", kind: "text", required: true },
      { id: "contact", label: "نام شما و راه ارتباط", placeholder: "نام، تلفن یا ایمیل", kind: "text", required: true },
      { id: "about", label: "کسب‌وکارتون رو در دو سه جمله توضیح بدید", hint: "چی می‌فروشید یا چه خدمتی می‌دید، و از کی شروع کردید.", kind: "long", required: true },
      { id: "diff", label: "چه چیزی شما رو از رقبا متمایز می‌کنه؟", kind: "long" },
      { id: "website", label: "سایت یا صفحهٔ فعلی (اگر دارید)", placeholder: "آدرس سایت یا اینستاگرام", kind: "text" },
    ],
  },
  {
    id: "project",
    title: "پروژه",
    intro: "حالا بریم سراغ خود پروژه: چرا الان، و قراره چه مشکلی حل بشه.",
    questions: [
      { id: "why", label: "چرا الان این پروژه رو شروع می‌کنید؟", hint: "مثلاً محصول جدید، رقیب تازه، فروش پایین یا ظاهر قدیمی.", kind: "long", required: true },
      { id: "problem", label: "مهم‌ترین مشکلی که باید حل بشه چیه؟", kind: "long", required: true },
      { id: "goal", label: "اگر پروژه موفق بشه، چه چیزی عوض می‌شه؟", hint: "تا جای ممکن عددی: فروش، ثبت‌نام، تماس، زمان انجام کار.", kind: "long", required: true },
      { id: "screens", label: "حدوداً چه صفحه‌ها یا بخش‌هایی لازمه؟", hint: "مثلاً ثبت‌نام، صفحهٔ محصول، سبد خرید، پروفایل.", kind: "long", only: ["ui", "web"] },
      { id: "platform", label: "روی چه پلتفرمی؟", kind: "multi", options: ["iOS", "اندروید", "وب موبایل", "وب دسکتاپ", "پنل مدیریت"], only: ["ui", "web"] },
      { id: "brandItems", label: "به چه چیزهایی نیاز دارید؟", kind: "multi", options: ["لوگو", "پالت رنگ و فونت", "کارت ویزیت و سربرگ", "راهنمای برند", "قالب شبکه‌های اجتماعی", "بسته‌بندی"], only: ["brand"] },
      { id: "logoType", label: "چه نوع لوگویی در ذهنتونه؟", kind: "choice", options: ["نوشتاری (فقط اسم)", "نشانه + نوشته", "حرف اول یا مونوگرام", "هنوز نمی‌دونم"], only: ["brand"] },
      { id: "print", label: "مشخصات چاپ یا انتشار", hint: "اندازه، تیراژ، نوع کاغذ یا محل نصب.", kind: "long", only: ["graphic"] },
      { id: "posts", label: "در ماه چند پست و استوری لازمه؟", kind: "text", only: ["social"] },
      { id: "channels", label: "کدوم شبکه‌ها؟", kind: "multi", options: ["اینستاگرام", "تلگرام", "لینکدین", "آپارات و یوتیوب", "روبیکا و ایتا"], only: ["social"] },
    ],
  },
  {
    id: "audience",
    title: "مخاطب",
    intro: "طراحی برای همه، یعنی طراحی برای هیچ‌کس. مخاطب اصلی‌تون رو تا جای ممکن دقیق توصیف کنید.",
    questions: [
      { id: "who", label: "مخاطب اصلی کیه؟", hint: "سن، شغل، شهر، سطح آشنایی با تکنولوژی.", kind: "long", required: true },
      { id: "need", label: "این آدم‌ها دنبال چی‌ان و چه نگرانی‌ای دارن؟", kind: "long" },
      { id: "now", label: "الان این کار رو چطور انجام می‌دن؟", hint: "از رقیب، تلفنی، حضوری یا اصلاً انجامش نمی‌دن.", kind: "long" },
    ],
  },
  {
    id: "style",
    title: "سلیقه و رقبا",
    intro: "نمونه‌ها کمک می‌کنن حرف همدیگه رو زودتر بفهمیم. لازم نیست طراح باشید؛ فقط بگید چی رو دوست دارید و چرا.",
    questions: [
      { id: "competitors", label: "سه رقیب یا نمونهٔ مشابه", placeholder: "اسم یا لینک", kind: "long" },
      { id: "likes", label: "چه نمونه‌هایی رو دوست دارید و چرا؟", hint: "از هر صنعتی، نه فقط رقبا.", kind: "long" },
      { id: "dislikes", label: "چه چیزی رو اصلاً نمی‌خواید؟", kind: "long" },
      { id: "mood", label: "حس برند به کدوم نزدیک‌تره؟", kind: "multi", options: ["جدی و قابل اعتماد", "صمیمی و گرم", "لوکس", "جوان و پرانرژی", "مینیمال", "سنتی و اصیل", "فنی و دقیق", "بامزه"] },
      { id: "assets", label: "از هویت فعلی چی باید بمونه؟", hint: "لوگو، رنگ یا فونتی که نباید عوض بشه.", kind: "long" },
    ],
  },
  {
    id: "content",
    title: "محتوا و فنی",
    intro: "چیزهایی که معمولاً وسط کار یادمون می‌افته و پروژه رو عقب می‌ندازه.",
    questions: [
      { id: "copy", label: "متن‌ها رو کی آماده می‌کنه؟", kind: "choice", options: ["خودمون آماده داریم", "خودمون می‌نویسیم", "به نویسنده نیاز داریم", "هنوز معلوم نیست"] },
      { id: "photos", label: "عکس و تصویر", kind: "choice", options: ["عکس اختصاصی داریم", "عکاسی می‌کنیم", "از عکس استوک استفاده کنیم", "تصویرسازی لازمه"] },
      { id: "dev", label: "پیاده‌سازی رو کی انجام می‌ده؟", kind: "choice", options: ["تیم فنی خودمون", "یک تیم بیرونی", "هنوز نداریم", "لازم نیست"], only: ["ui", "web"] },
      { id: "tech", label: "محدودیت فنی یا ابزار مشخص", hint: "مثلاً وردپرس، فریمر، اپ موجود، درگاه پرداخت.", kind: "long", only: ["ui", "web"] },
    ],
  },
  {
    id: "budget",
    title: "زمان و بودجه",
    intro: "بدون بودجه و ددلاین نمی‌شه پیشنهاد دقیقی داد. یک بازهٔ تقریبی هم کافیه.",
    questions: [
      { id: "deadline", label: "تا کی باید آماده باشه؟ دلیلش چیه؟", hint: "مثلاً رونمایی، نمایشگاه یا شروع کمپین.", kind: "text", required: true },
      { id: "budget", label: "بازهٔ بودجه", kind: "choice", options: ["کمتر از ۱۰ میلیون تومان", "۱۰ تا ۳۰ میلیون", "۳۰ تا ۸۰ میلیون", "بیشتر از ۸۰ میلیون", "هنوز مشخص نیست"], required: true },
      { id: "decider", label: "چه کسی طرح‌ها رو نهایی تأیید می‌کنه؟", hint: "اسم و سمت. هر چه کمتر، پروژه سریع‌تر.", kind: "text" },
      { id: "extra", label: "هر چیز دیگه‌ای که باید بدونیم", kind: "long" },
    ],
  },
];

export type Answers = Record<string, string | string[]>;

export function visibleQuestions(step: Step, type: BriefType) {
  return step.questions.filter((q) => !q.only || q.only.includes(type));
}

export function isAnswered(v: Answers[string] | undefined) {
  return Array.isArray(v) ? v.length > 0 : !!v?.trim();
}

export function briefSections(type: BriefType, answers: Answers) {
  return STEPS.map((s) => ({
    title: s.title,
    rows: visibleQuestions(s, type)
      .filter((q) => isAnswered(answers[q.id]))
      .map((q) => ({ label: q.label, value: Array.isArray(answers[q.id]) ? (answers[q.id] as string[]).join("، ") : (answers[q.id] as string).trim() })),
  })).filter((s) => s.rows.length);
}

export function briefToText(type: BriefType, answers: Answers) {
  const typeLabel = BRIEF_TYPES.find((t) => t.id === type)?.label ?? "";
  const lines = [`بریف پروژهٔ ${typeLabel}${answers.company ? ` · ${answers.company}` : ""}`, ""];
  for (const s of briefSections(type, answers)) {
    lines.push(`■ ${s.title}`);
    for (const r of s.rows) lines.push(`${r.label}`, `${r.value}`, "");
  }
  lines.push("ساخته‌شده با فرم بریف کارفرمای مدرسه دیزاین ملینا · mojtabaui.ir/tools/client-brief");
  return lines.join("\n");
}
