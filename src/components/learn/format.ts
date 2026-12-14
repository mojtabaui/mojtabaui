import type { LearnBlock, LearnTrack } from "@/lib/learn";

/** عدد لاتین → فارسی */
export const toFa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";

export function trackStats(track: LearnTrack) {
  const lessons = track.chapters.flatMap((c) => c.lessons);
  return {
    chapters: track.chapters.length,
    lessons: lessons.length,
    minutes: lessons.reduce((sum, l) => sum + l.minutes, 0),
  };
}

/** «۹۵ دقیقه» یا «۲ ساعت و ۱۰ دقیقه» */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${toFa(minutes)} دقیقه`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${toFa(h)} ساعت و ${toFa(m)} دقیقه` : `${toFa(h)} ساعت`;
}

/** شناسهٔ لنگر هر زیرعنوان h2، بر اساس جایگاهش بین بلوک‌ها */
export const headingId = (index: number) => `part-${index + 1}`;

/** زیرعنوان‌های h2 برای فهرست «در این درس» */
export function lessonHeadings(blocks: LearnBlock[]) {
  return blocks.flatMap((b, i) => (b.type === "h2" ? [{ id: headingId(i), text: stripBold(b.text) }] : []));
}

export const stripBold = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1");
