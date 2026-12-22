/**
 * ثبت رویدادهای مهم فروش برای گوگل آنالیتیکس و کلریتی.
 *
 * بدون شناسه (NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_CLARITY_ID) هیچ اسکریپتی بار
 * نمی‌شه و این تابع هیچ کاری نمی‌کنه. نام، شماره یا ایمیل کاربر هرگز
 * نباید توی پارامترها بیاد.
 */
export type TrackEvent =
  | "enroll_open"
  | "enroll_copy_card"
  | "telegram_click"
  | "download_click"
  | "waitlist_join"
  | "discount_notify_join";

type Win = Window & {
  gtag?: (cmd: "event", name: string, params?: Record<string, string | number>) => void;
  clarity?: (cmd: "event", name: string) => void;
};

export function track(name: TrackEvent, params?: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const w = window as Win;
  w.gtag?.("event", name, params);
  w.clarity?.("event", name);
}
