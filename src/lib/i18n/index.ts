/**
 * پایهٔ دوزبانگی سایت.
 *
 * زبان از سه جا خونده می‌شه، به همین ترتیب: پارامتر ?lang توی آدرس،
 * کوکی، و آخرش فارسی. پارامتر برای وقتیه که لینک انگلیسی رو مستقیم برای
 * کسی می‌فرستیم؛ کوکی کاریه که باعث می‌شه بعد از اون، کاربر با کلیک روی
 * لینک‌های داخلی از انگلیسی نیفته بیرون. برای همین لینک‌های سایت لازم
 * نیست ?lang رو با خودشون حمل کنن.
 *
 * عمداً از روی زبان مرورگر تصمیم نمی‌گیریم — خیلی از هنرجوهای ایرانی هم
 * مرورگرشون انگلیسیه و بی‌دلیل سایت براشون انگلیسی می‌شد.
 */

export type Lang = "fa" | "en";

export const LANGS: Lang[] = ["fa", "en"];

export const DEFAULT_LANG: Lang = "fa";

/** کوکی‌ای که انتخاب زبان رو بین صفحه‌ها نگه می‌داره */
export const LANG_COOKIE = "lang";

/** پروکسی زبانِ حل‌شده رو با این هدر به رندر می‌رسونه */
export const LANG_HEADER = "x-lang";

/** پروکسی مسیرِ صفحه رو هم می‌فرسته تا لِی‌اوت آدرس canonical و hreflang بسازه */
export const PATH_HEADER = "x-path";

/** یک سال — انتخاب زبان چیزی نیست که هر هفته عوض بشه */
export const LANG_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const DIR: Record<Lang, "rtl" | "ltr"> = {
  fa: "rtl",
  en: "ltr",
};

/** اسم هر زبان به خط خودش، برای دکمهٔ تعویض */
export const LANG_LABEL: Record<Lang, string> = {
  fa: "فارسی",
  en: "English",
};

/** ورودی ناشناخته رو به زبان معتبر تبدیل می‌کنه، وگرنه null */
export function toLang(value: string | null | undefined): Lang | null {
  return value === "fa" || value === "en" ? value : null;
}

/** مثل toLang ولی همیشه یک زبان می‌ده */
export function resolveLang(value: string | null | undefined): Lang {
  return toLang(value) ?? DEFAULT_LANG;
}

/** پارامترِ مسیرِ صفحه‌های ایستای دوزبانه (گروه (pub)/[lang]) */
export type LangParams = { params: Promise<{ lang: string }> };

/** زبان از روی مسیر، نه هدر؛ برای همین صفحه ایستا می‌مونه */
export async function langOf(params: Promise<{ lang: string }>): Promise<Lang> {
  return resolveLang((await params).lang);
}

/** یک جفت متن رو به زبان جاری می‌رسونه */
export function pick<T>(pair: Record<Lang, T>, lang: Lang): T {
  return pair[lang];
}

/**
 * canonical و hreflang یک صفحهٔ دوزبانه. نسخهٔ فارسی آدرسِ اصلیه و نسخهٔ
 * انگلیسی با ?lang=en؛ گوگل کوکی نداره و بدون این برچسب‌ها فقط فارسی رو
 * می‌دید. صفحه‌های ایستا (گروه (pub)) این رو خودشون صدا می‌زنن، چون
 * لِی‌اوتشون هدر نمی‌خونه و مسیر صفحه رو نمی‌دونه.
 */
export function langAlternates(path: string, lang: Lang) {
  const enPath = `${path}?lang=en`;
  return {
    canonical: lang === "en" ? enPath : path,
    languages: { fa: path, en: enPath, "x-default": path },
  };
}
