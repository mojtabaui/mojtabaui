import "server-only";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { isDistinction } from "@/lib/certificate-levels";

import { GRAD_TRACKS, type GradTrack, type Graduate } from "@/lib/graduates-shared";

export * from "@/lib/graduates-shared";

/**
 * مدرک‌های صادرشده، از جدیدترین. مدرک منتورها اینجا نمی‌آد، چون سند کادر
 * مدرسه‌ست نه فارغ‌التحصیلی. کش یک‌ساعته: هر بازدید صفحهٔ اصلی کوئری نمی‌زنه
 * و مدرک تازه حداکثر یک ساعت بعد دیده می‌شه.
 */
export const getGraduates = unstable_cache(
  async (): Promise<Graduate[]> => {
    try {
      const rows = await prisma.certificate.findMany({
        where: { track: { in: GRAD_TRACKS } },
        orderBy: [{ createdAt: "desc" }, { code: "desc" }],
        select: { code: true, studentName: true, track: true, year: true, startDate: true, endDate: true, createdAt: true },
      });
      return rows.map((r) => ({
        code: r.code,
        name: r.studentName.trim(),
        track: r.track as GradTrack,
        year: r.year?.trim() || null,
        issued: r.createdAt.toISOString(),
        startDate: r.startDate,
        endDate: r.endDate,
        distinction: isDistinction(r.code),
      }));
    } catch (err) {
      // دیتابیس در دسترس نیست: صفحه نباید بخوابه، بخش فقط خالی می‌مونه
      console.error("[graduates] load failed", err);
      return [];
    }
  },
  ["graduates-v2"],
  { tags: ["graduates"], revalidate: 3600 },
);
