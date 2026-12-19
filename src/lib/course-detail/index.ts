import type { Course } from "@/lib/mock-data";
import { planners, type PlannerWeek } from "@/lib/planner";
import { HOME } from "@/lib/i18n/dict/home";
import type { Lang } from "@/lib/i18n";

/**
 * قالبِ فروشِ هر دوره، از روی داده‌ی خودِ دوره.
 *
 * سه قالب داریم و ادعاهای صفحه به همین وابسته‌ست:
 * - infinity: ۱۰ هفته، جلسه‌ی گروهی زنده‌ی هفتگی
 * - mentor:   فقط ui-offline و ux-offline؛ برنامه‌ی ۸ هفته‌ای و منتوری که تسک‌ها رو چک می‌کنه، بدون جلسه‌ی زنده
 * - video:    پرتفولیو و پروتوتایپ؛ فقط ویدیو، بدون منتور و بدون برنامه‌ی هفتگی
 *
 * همون قاعده‌ی courseTypeLabel در mock-data.
 */
export type Format = "infinity" | "mentor" | "video";

export function formatOf(course: Pick<Course, "slug" | "type">): Format {
  if (course.type === "infinity") return "infinity";
  if (course.type === "offline" && course.slug.endsWith("-offline")) return "mentor";
  return "video";
}

export function trackOf(slug: string): "ui" | "ux" | null {
  if (slug.startsWith("ui-")) return "ui";
  if (slug.startsWith("ux-")) return "ux";
  return null;
}

/** حرفِ درشتِ بنر؛ قبلاً هر دوره‌ای که UI/UX نبود «AI» می‌گرفت */
export function markOf(slug: string): string {
  const track = trackOf(slug);
  if (track) return track.toUpperCase();
  if (slug === "portfolio") return "PF";
  if (slug === "prototype") return "PT";
  return "AI";
}

/**
 * برنامه‌ی هفتگی — فقط برای دوره‌های ویدیویی + منتور. پلنر ۸ هفته‌ای مال همین
 * نسخه‌ست؛ برای بی‌نهایت (۱۰ هفته) ریتمِ howItWorks نشون داده می‌شه نه این.
 */
export function weeklyPlanFor(course: Pick<Course, "slug" | "type">): PlannerWeek[] | null {
  if (formatOf(course) !== "mentor") return null;
  const track = trackOf(course.slug);
  return track ? planners[track].weeks : null;
}

export function planTaskCount(weeks: PlannerWeek[]): number {
  // هفته‌ای که «یکی رو انتخاب کن» داره فقط یه تسک حساب می‌شه
  return weeks.reduce((n, w) => n + (w.either ? 1 : w.tasks.length), 0);
}

/** پنج قدمِ «از ثبت‌نام تا آخر دوره» از صفحه‌ی خانه، تا دو جا دو نسخه نداشته باشیم */
export function journeyFor(format: Format, lang: Lang) {
  if (format === "video") return null;
  const tracks = HOME[lang].howItWorks.tracks;
  const track = format === "infinity" ? tracks[0] : tracks[1];
  return { tag: track.tag, steps: [...track.steps] as string[], digits: HOME[lang].howItWorks.digits };
}

/** دوره‌ی جایگزینِ «به درد کی نمی‌خوره» */
export function alternativeSlug(course: Pick<Course, "slug" | "type">): string | null {
  const f = formatOf(course);
  if (f === "infinity") return course.slug.replace("-infinity", "-offline");
  if (f === "mentor") return course.slug.replace("-offline", "-infinity");
  return "ui-offline";
}
