/**
 * بخش سبک کمپین یلدا که کلاینت هم می‌تونه بخونه. خودِ کمپین و قیمت‌ها توی
 * yalda.ts هستن که ai7-curriculum رو میاره و به باندل کلاینت نباید برسه.
 */
export const YALDA_ID = "yalda";

export const isYalda = (c: { id: string } | null | undefined) => c?.id === YALDA_ID;

/** «۳۰ آذر تا ۳ دی» / «Dec 21 – Dec 24» */
export function yaldaPeriod(c: { startsAt: string; endsAt: string }, lang: "fa" | "en") {
  const day = (iso: string) =>
    new Intl.DateTimeFormat(lang === "fa" ? "fa-IR-u-ca-persian" : "en-US", {
      timeZone: "Asia/Tehran",
      day: "numeric",
      month: lang === "fa" ? "long" : "short",
    }).format(new Date(iso));
  return lang === "fa" ? `${day(c.startsAt)} تا ${day(c.endsAt)}` : `${day(c.startsAt)} – ${day(c.endsAt)}`;
}
