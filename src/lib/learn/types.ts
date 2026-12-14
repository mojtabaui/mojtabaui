/**
 * شکلِ دادهٔ بخش «آموزش متنی» (/learn).
 *
 * هر دوره (Track) چند فصل داره، هر فصل چند درس. هر درس صفحهٔ خودش رو
 * داره: /learn/<track>/<lesson>. سایدبار سمت راست فهرست فصل‌ها و درس‌ها
 * رو از همین داده می‌سازه.
 *
 * متن درس‌ها بلوک‌به‌بلوکه، نه markdown، تا بدون کتابخونهٔ اضافه و
 * با کنترل کامل روی تایپوگرافی فارسی رندر بشن.
 */

export type LearnBlock =
  /** پاراگراف معمولی. **پررنگ** داخل متن پشتیبانی می‌شه. */
  | { type: "p"; text: string }
  /** زیرعنوان داخل درس؛ توی فهرست «در این درس» هم میاد */
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  /** فهرست نقطه‌ای یا شماره‌دار */
  | { type: "list"; items: string[]; ordered?: boolean }
  /** کادر نکته: tip سبز، warn نارنجی، note بنفش */
  | { type: "callout"; tone: "tip" | "warn" | "note"; title?: string; text: string }
  /** نقل‌قول یا تعریف از یک منبع */
  | { type: "quote"; text: string; cite?: string }
  /** مثال درست و غلط کنار هم */
  | { type: "compare"; good: { title: string; text: string }; bad: { title: string; text: string } }
  /** جدول ساده؛ سطر اول هدره */
  | { type: "table"; head: string[]; rows: string[][] }
  /** متن قابل‌کپی، مثل پرامپت یا قالب */
  | { type: "code"; text: string; label?: string }
  /** تمرین پایان بخش */
  | { type: "exercise"; title: string; steps: string[] };

export interface LearnLesson {
  /** لاتین، کوتاه، با خط تیره */
  slug: string;
  title: string;
  /** یک جمله برای متا و کارت */
  summary: string;
  /** زمان مطالعه به دقیقه */
  minutes: number;
  blocks: LearnBlock[];
  /** منابع بیشتر برای مطالعه */
  sources?: { title: string; url: string }[];
}

export interface LearnChapter {
  title: string;
  lessons: LearnLesson[];
}

export interface LearnTrack {
  /** ux | ui | prompt | personal-brand */
  slug: string;
  title: string;
  /** یک خط برای کارت و متا */
  summary: string;
  /** دو سه جمله برای صفحهٔ معرفی دوره */
  intro: string;
  /** رنگ شاخص دوره، hex */
  accent: string;
  /** سطح: مقدماتی */
  level: string;
  chapters: LearnChapter[];
}
