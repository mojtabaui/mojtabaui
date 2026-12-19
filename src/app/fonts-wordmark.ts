import { Michroma, Space_Grotesk } from "next/font/google";

/**
 * فونتِ نشانِ واژه‌ایِ ROBOTYPE، فقط برای همان یک کلمه.
 *
 * تک‌وزنه و عریض و تکنو، با انتهای صافِ حروف و «O»ی تقریباً مربع. قبلاً
 * توی لِی‌اوت ریشه بود و روی همهٔ صفحه‌های سایت preload می‌شد؛ حالا فقط
 * صفحه‌هایی که Ai7Minimal رو نشون می‌دن این فایل رو import می‌کنن، پس
 * هزینه‌اش فقط روی همان صفحه‌هاست.
 */
export const michroma = Michroma({
  variable: "--font-wordmark",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/**
 * همان Space Grotesk ِ لِی‌اوت، ولی با preload: صفحهٔ ROBOTYPE برچسب‌های
 * لاتینِ زیادی بالای صفحه داره. فایلِ فونت یکیه، فقط این‌جا زودتر می‌رسه.
 */
export const spaceGroteskEager = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** روی قابِ دورِ صفحه می‌شینه تا var(--font-wordmark) تعریف بشه */
export const wordmarkVars = `${michroma.variable} ${spaceGroteskEager.variable}`;
