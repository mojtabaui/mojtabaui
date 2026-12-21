import type { MetadataRoute } from "next";
import { articles, courses } from "@/lib/mock-data";
import { SITE_URL, jalaliToIso } from "@/lib/seo";
import { PERSIAN_FONTS } from "@/lib/tools/fonts";
import { RESOURCE_CATEGORIES } from "@/lib/resources";
import { ENGLISH_FONTS } from "@/lib/tools/english-fonts";
import { UX_LAWS } from "@/lib/tools/ux-laws";
import { COMPONENTS } from "@/lib/ui-components";
import { LEARN_TRACKS, flatLessons } from "@/lib/learn";
import { TOOLS } from "@/lib/tools/registry";
import { caseStudies } from "@/lib/case-studies";

/**
 * نقشهٔ سایت: فقط صفحه‌هایی که می‌خوایم ایندکس بشن. صفحه‌های داخلی،
 * فرم‌ها و نسخه‌های آزمایشی (که noindex دارن) عمداً اینجا نیستن.
 *
 * صفحه‌های دوزبانه نسخهٔ انگلیسی‌شون رو با ?lang=en معرفی می‌کنن؛
 * مقاله‌ها و ابزارها فقط فارسی‌ان.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE_URL}${path}`;
  const bilingual = (path: string) => ({
    languages: { fa: url(path), en: `${url(path)}?lang=en` },
  });

  const pages: { path: string; priority: number; freq: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/courses", priority: 0.9, freq: "weekly" },
    { path: "/robotype", priority: 0.9, freq: "weekly" },
    { path: "/courses/robotype", priority: 0.9, freq: "weekly" },
    { path: "/articles", priority: 0.8, freq: "weekly" },
    { path: "/checklist", priority: 0.6, freq: "monthly" },
    { path: "/projects", priority: 0.6, freq: "monthly" },
    { path: "/certificates", priority: 0.4, freq: "monthly" },
  ];

  /** مسیرهایی که پایین دستی اومدن، تا تکراری نشن */
  const s_known = new Set([
    "/tools/persian-fonts", "/tools/english-fonts", "/tools/prompts", "/tools/brief-generator",
    "/tools/color-wheel", "/tools/persian-lorem", "/tools/type-scale", "/tools/contrast-checker",
    "/tools/social-sizes", "/tools/px-rem", "/tools/ux-laws",
  ]);

  return [
    ...pages.map((p) => ({
      url: url(p.path),
      changeFrequency: p.freq,
      priority: p.priority,
      alternates: bilingual(p.path),
    })),
    ...courses.map((c) => ({
      url: url(`/courses/${c.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: bilingual(`/courses/${c.slug}`),
    })),
    ...caseStudies.map((c) => ({
      url: url(`/projects/${c.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: bilingual(`/projects/${c.slug}`),
    })),
    // ابزارها فقط فارسی‌ان
    { url: url("/tools"), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: url("/tools/persian-fonts"), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: url("/tools/english-fonts"), changeFrequency: "monthly" as const, priority: 0.9 },
    ...ENGLISH_FONTS.map((f) => ({
      url: url(`/tools/english-fonts/${f.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: url("/tools/prompts"), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: url("/tools/brief-generator"), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: url("/quiz"), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: url("/tools/color-wheel"), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: url("/tools/persian-lorem"), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: url("/tools/type-scale"), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: url("/tools/contrast-checker"), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: url("/tools/social-sizes"), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: url("/tools/px-rem"), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: url("/tools/ux-laws"), changeFrequency: "monthly" as const, priority: 0.9 },
    ...UX_LAWS.map((l) => ({
      url: url(`/tools/ux-laws/${l.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    // ابزارهای تازه‌ای که فقط توی رجیستری ثبت شدن و بالا دستی نیومدن
    ...TOOLS.filter((t) => t.href.startsWith("/tools/") && !s_known.has(t.href)).map((t) => ({
      url: url(t.href),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: url("/learn"), changeFrequency: "weekly" as const, priority: 0.9 },
    ...LEARN_TRACKS.filter((t) => t.chapters.length).flatMap((t) => [
      { url: url(`/learn/${t.slug}`), changeFrequency: "monthly" as const, priority: 0.8 },
      ...flatLessons(t).map(({ lesson }) => ({
        url: url(`/learn/${t.slug}/${lesson.slug}`),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ]),
    { url: url("/components"), changeFrequency: "monthly" as const, priority: 0.9 },
    ...COMPONENTS.map((c) => ({
      url: url(`/components/${c.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: url("/resources"), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: url("/ai-for-designers"), changeFrequency: "weekly" as const, priority: 0.9 },
    ...RESOURCE_CATEGORIES.map((c) => ({
      url: url(`/resources/${c.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...PERSIAN_FONTS.map((f) => ({
      url: url(`/tools/persian-fonts/${f.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...articles.map((a) => {
      const published = jalaliToIso(a.updated ?? a.date);
      return {
        url: url(`/articles/${a.slug}`),
        ...(published && { lastModified: published }),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      };
    }),
  ];
}
