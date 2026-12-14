/**
 * ویراستار متن فارسی: قاعده‌های امن و قابل‌پیش‌بینی، هر کدوم جدا و قابل خاموش کردن.
 * هر قاعده تعداد تغییرهایی که داده رو هم برمی‌گردونه تا کاربر بدونه چی عوض شد.
 */

export const ZWNJ = "‌";

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

/** حرف‌های فارسی/عربی (بدون رقم و علامت) */
const L = "ء-يٱ-ۓۺ-ۼچژکگی";

export type RuleId =
  | "arabic"
  | "digits"
  | "halfSpace"
  | "punctuation"
  | "spaces"
  | "kashida"
  | "quotes"
  | "ellipsis";

export type DigitMode = "fa" | "en";

export type Rule = { id: RuleId; label: string; hint: string; defaultOn: boolean };

export const RULES: Rule[] = [
  { id: "arabic", label: "ی و ک عربی به فارسی", hint: "ي، ى و ك می‌شن ی و ک؛ رقم‌های عربی هم فارسی می‌شن", defaultOn: true },
  { id: "halfSpace", label: "نیم‌فاصله", hint: "می و نمی، ها و های، تر و ترین، و «ه» قبل از ی، ای و ام", defaultOn: true },
  { id: "punctuation", label: "علامت‌گذاری فارسی", hint: "ویرگول، نقطه‌ویرگول و علامت سؤال فارسی، فاصلهٔ درست کنار علامت‌ها", defaultOn: true },
  { id: "spaces", label: "فاصله‌های اضافه", hint: "فاصلهٔ تکراری، فاصلهٔ کنار نیم‌فاصله و پرانتز", defaultOn: true },
  { id: "kashida", label: "حذف کشیده (ـ)", hint: "«سلـــام» می‌شه «سلام»", defaultOn: true },
  { id: "digits", label: "یکسان‌سازی رقم‌ها", hint: "همهٔ رقم‌ها فارسی یا همه انگلیسی", defaultOn: true },
  { id: "quotes", label: "گیومهٔ فارسی", hint: "\"متن\" می‌شه «متن»", defaultOn: false },
  { id: "ellipsis", label: "سه‌نقطه", hint: "... می‌شه …", defaultOn: false },
];

type Step = (text: string, count: { n: number }) => string;

const rep = (text: string, re: RegExp, to: string | ((...a: string[]) => string), count: { n: number }) =>
  text.replace(re, (...args) => {
    const out = typeof to === "string" ? to.replace(/\$(\d)/g, (_, i) => args[+i] ?? "") : to(...(args as string[]));
    if (out !== args[0]) count.n++;
    return out;
  });

export const toFaDigits = (s: string) => s.replace(/[0-9]/g, (d) => FA_DIGITS[+d]).replace(/[٠-٩]/g, (d) => FA_DIGITS[AR_DIGITS.indexOf(d)]);
export const toEnDigits = (s: string) =>
  s.replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d))).replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)));

const STEPS: Record<Exclude<RuleId, "digits">, Step> = {
  arabic: (t, c) => {
    t = rep(t, /[يى]/g, "ی", c);
    t = rep(t, /ك/g, "ک", c);
    t = rep(t, /[٠-٩]/g, (d) => FA_DIGITS[AR_DIGITS.indexOf(d)], c);
    return t;
  },
  kashida: (t, c) => rep(t, /ـ+/g, "", c),
  spaces: (t, c) => {
    t = rep(t, /‌{2,}/g, ZWNJ, c);
    t = rep(t, new RegExp(`([${L}]) *\\u200c *(?=[${L}])`, "g"), `$1${ZWNJ}`, c);
    // نیم‌فاصله‌ای که بین دو حرف نیست بی‌معنیه
    t = rep(t, new RegExp(`(?<![${L}])\\u200c|\\u200c(?![${L}])`, "g"), "", c);
    t = rep(t, /[ \t ]{2,}/g, " ", c);
    t = rep(t, /([(\[«]) +/g, "$1", c);
    t = rep(t, / +([)\]»])/g, "$1", c);
    t = rep(t, /[ \t]+$/gm, "", c);
    return t;
  },
  halfSpace: (t, c) => {
    // می‌روم، نمی‌دانم
    t = rep(t, new RegExp(`(^|[^${L}])(ن?می) +(?=[${L}]{2})`, "gm"), `$1$2${ZWNJ}`, c);
    // کتاب‌ها، بزرگ‌تر، بهترین
    t = rep(
      t,
      new RegExp(`([${L}]) +(ها|های|هایی|هایم|هایت|هایش|هایمان|هایتان|هایشان|تر|تری|ترین|ترها)(?![${L}])`, "g"),
      `$1${ZWNJ}$2`,
      c,
    );
    // خانه‌ای، نامه‌ام، گفته‌اند
    t = rep(t, new RegExp(`([${L}]ه) +(ای|ایم|اید|اند|ام|ات|اش)(?![${L}])`, "g"), `$1${ZWNJ}$2`, c);
    // خانه ی من ← خانه‌ی من
    t = rep(t, new RegExp(`([${L}]ه) +ی(?![${L}])`, "g"), `$1${ZWNJ}ی`, c);
    return t;
  },
  punctuation: (t, c) => {
    // علامت‌های لاتین کنار حرف فارسی
    t = rep(t, new RegExp(`([${L}]) *,(?!\\d)`, "g"), "$1،", c);
    t = rep(t, new RegExp(`([${L}]) *;`, "g"), "$1؛", c);
    t = rep(t, new RegExp(`([${L}]) *\\?`, "g"), "$1؟", c);
    // بدون فاصله قبل از علامت، با فاصله بعدش
    t = rep(t, / +([،؛؟!:.])/g, "$1", c);
    t = rep(t, new RegExp(`([،؛؟])(?=[${L}۰-۹])`, "g"), "$1 ", c);
    t = rep(t, new RegExp(`([${L}][!.:])(?=[${L}])`, "g"), "$1 ", c);
    return t;
  },
  quotes: (t, c) => rep(t, /"([^"\n]+)"/g, "«$1»", c),
  ellipsis: (t, c) => rep(t, /\.{3,}/g, "…", c),
};

const ORDER: RuleId[] = ["arabic", "kashida", "ellipsis", "quotes", "spaces", "halfSpace", "punctuation", "digits"];

export function fixText(input: string, on: Set<RuleId>, digitMode: DigitMode) {
  const stats: Partial<Record<RuleId, number>> = {};
  let text = input;
  for (const id of ORDER) {
    if (!on.has(id)) continue;
    const count = { n: 0 };
    if (id === "digits") {
      const before = text;
      text = digitMode === "fa" ? toFaDigits(text) : toEnDigits(text);
      for (let i = 0; i < text.length; i++) if (text[i] !== before[i]) count.n++;
    } else {
      text = STEPS[id](text, count);
    }
    stats[id] = count.n;
  }
  return { text, stats };
}

export const SAMPLE =
  "اين متن نمونه رو ببين : ما مي خواهيم طراحي هاي بهتري بسازيم ,چون كاربرها  دنبال تجربه اي ساده تر هستند ?\nنسخه ٣ اپ  ۲ هفته طول کشید و خيلي جالب تـــر شد!پروژه ي بعدی هم در راهه ...";

// ── عدد به حروف ──

const ONES = ["", "یک", "دو", "سه", "چهار", "پنج", "شش", "هفت", "هشت", "نه"];
const TEENS = ["ده", "یازده", "دوازده", "سیزده", "چهارده", "پانزده", "شانزده", "هفده", "هجده", "نوزده"];
const TENS = ["", "", "بیست", "سی", "چهل", "پنجاه", "شصت", "هفتاد", "هشتاد", "نود"];
const HUNDREDS = ["", "صد", "دویست", "سیصد", "چهارصد", "پانصد", "ششصد", "هفتصد", "هشتصد", "نهصد"];
const SCALES = ["", "هزار", "میلیون", "میلیارد", "تریلیون", "کوادریلیون"];

function below1000(n: number) {
  const parts: string[] = [];
  const h = Math.floor(n / 100);
  const rest = n % 100;
  if (h) parts.push(HUNDREDS[h]);
  if (rest >= 10 && rest < 20) parts.push(TEENS[rest - 10]);
  else {
    if (rest >= 20) parts.push(TENS[Math.floor(rest / 10)]);
    if (rest % 10) parts.push(ONES[rest % 10]);
  }
  return parts.join(" و ");
}

/** عدد صحیح (تا ۱۸ رقم، به‌صورت رشته که دقت از دست نره) به حروف فارسی */
export function numberToWords(digits: string): string {
  const clean = digits.replace(/^0+/, "");
  if (!clean) return "صفر";
  if (clean.length > 18) return "";
  const groups: number[] = [];
  for (let i = clean.length; i > 0; i -= 3) groups.unshift(+clean.slice(Math.max(0, i - 3), i));
  const words: string[] = [];
  groups.forEach((g, i) => {
    if (!g) return;
    const scale = SCALES[groups.length - 1 - i];
    words.push(scale ? `${below1000(g)} ${scale}` : below1000(g));
  });
  return words.join(" و ");
}

/** حروف عدد برای مبلغ: «یک هزار» رو «هزار» می‌نویسیم که طبیعی‌تر خونده بشه */
export const naturalWords = (digits: string) => numberToWords(digits).replace(/^یک هزار/, "هزار");
