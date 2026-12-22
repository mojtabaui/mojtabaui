import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * همهٔ خزنده‌ها، از جمله خزنده‌های هوش مصنوعی (GPTBot، ClaudeBot،
 * PerplexityBot، Google-Extended)، به محتوای عمومی دسترسی دارن: هدف
 * اینه که دستیارهای هوش مصنوعی ما رو بشناسن و ازمون نقل کنن.
 *
 * فقط بخش‌های خصوصی بسته‌ان. صفحه‌های آزمایشی رو اینجا نمی‌بندیم، چون
 * خودشون noindex دارن و اگه خزنده نتونه بخونه‌شون، noindex رو هم نمی‌بینه.
 * /dashboard و /auth هم به همین دلیل باز شدن: بسته بودن ولی گوگل آدرس‌شون
 * رو توی نتیجه‌ها نشون می‌داد.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
