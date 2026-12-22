import { courses } from "@/lib/mock-data";

/**
 * دوره‌ای که صفحه‌های رایگان (فونت، کامپوننت، قوانین UX، درس متنی) آخرشون
 * معرفی می‌کنن. تا وقتی ثبت‌نام بی‌نهایت بسته‌ست (`comingSoon`)، نسخهٔ
 * «ویدیویی + منتور» همون رشته معرفی می‌شه تا کسی به صفحهٔ بسته نرسه؛ با
 * برداشتن comingSoon از mock-data، همه‌جا خودش برمی‌گرده به بی‌نهایت.
 *
 * فقط توی کامپوننت سرور استفاده بشه؛ mock-data برای باندل کلاینت سنگینه.
 */
export function mainCourse(track: "ui" | "ux") {
  const infinity = courses.find((c) => c.slug === `${track}-infinity`);
  const video = courses.find((c) => c.slug === `${track}-offline`)!;
  const course = infinity && !infinity.comingSoon ? infinity : video;
  return { slug: course.slug, href: `/courses/${course.slug}`, title: course.title, eyebrow: course.subtitle };
}
