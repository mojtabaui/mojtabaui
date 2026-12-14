/** نوع‌ها و برچسب‌های مدرک؛ جدا از graduates.ts تا کامپوننت کلاینت هم بتونه import کنه */

export type GradTrack = "UI" | "UX" | "QC" | "RT";

export type Graduate = {
  code: string;
  name: string;
  track: GradTrack;
  /** سال دوره برای UI و UX (مثل ۱۴۰۴)؛ کوادکمپ و روبوتایپ سال ندارن */
  year: string | null;
  /** ISO؛ زمان صدور مدرک */
  issued: string;
  startDate: string;
  endDate: string;
  distinction: boolean;
};

export const GRAD_TRACKS: GradTrack[] = ["UI", "UX", "QC", "RT"];

export const TRACK_INFO: Record<GradTrack, { fa: string; en: string; dark: boolean }> = {
  UI: { fa: "طراحی رابط کاربری", en: "UI Design", dark: false },
  UX: { fa: "طراحی تجربه کاربری", en: "UX Design", dark: false },
  QC: { fa: "بوت‌کمپ کوادکمپ", en: "Quad Camp bootcamp", dark: true },
  RT: { fa: "ROBOTYPE", en: "ROBOTYPE", dark: true },
};

export const toFaDigits = (v: string | number) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
