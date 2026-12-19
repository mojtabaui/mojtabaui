import { Space_Grotesk } from "next/font/google";
import localFont from "next/font/local";

/**
 * فونت‌های مشترکِ هر سه لِی‌اوت ریشه ((fa)، (main) و (pub)).
 *
 * مِم فونتِ متن فارسیه و روی اولین صفحهٔ هر بازدید دیده می‌شه، پس
 * preload می‌شه. نسخهٔ woff2 حدود یک‌سومِ ttf حجم داره؛ فایل‌های ttf فقط
 * برای نامهٔ خوش‌آمد (welcome-letter) توی public موندن.
 *
 * Space Grotesk فقط برای متن لاتین و نسخهٔ انگلیسیه. روی صفحه‌های فارسی
 * بالای صفحه استفاده نمی‌شه، پس preload نمی‌شه تا پهنای باندِ اولِ بارگذاری
 * به CSS و مِم برسه؛ هر جا لازم بشه مرورگر خودش می‌گیردش (display: swap).
 */
export const meem = localFont({
  src: [
    { path: "../../public/fonts/Meem-Light.woff2", weight: "300", style: "normal" },
    { path: "../../public/fonts/Meem-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-meem",
  display: "swap",
});

export const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

/** کلاس‌هایی که متغیرهای فونت رو روی <html> تعریف می‌کنن */
export const fontVars = `${spaceGrotesk.variable} ${meem.variable}`;
