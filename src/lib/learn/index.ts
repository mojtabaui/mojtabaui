import type { LearnTrack, LearnLesson, LearnChapter } from "./types";
import { uxTrack } from "./ux";
import { uiTrack } from "./ui";
import { promptTrack } from "./prompt";
import { personalBrandTrack } from "./personal-brand";

export type { LearnTrack, LearnLesson, LearnChapter, LearnBlock } from "./types";

/** ترتیب نمایش دوره‌ها در /learn */
export const LEARN_TRACKS: LearnTrack[] = [uxTrack, uiTrack, promptTrack, personalBrandTrack];

export function getTrack(slug: string): LearnTrack | undefined {
  return LEARN_TRACKS.find((t) => t.slug === slug);
}

/** همهٔ درس‌های یک دوره به ترتیب، با شمارهٔ فصل */
export function flatLessons(track: LearnTrack): { lesson: LearnLesson; chapter: LearnChapter; chapterIndex: number }[] {
  return track.chapters.flatMap((chapter, chapterIndex) =>
    chapter.lessons.map((lesson) => ({ lesson, chapter, chapterIndex })),
  );
}

export function getLesson(track: LearnTrack, slug: string) {
  const all = flatLessons(track);
  const i = all.findIndex((x) => x.lesson.slug === slug);
  if (i < 0) return undefined;
  return { ...all[i], prev: all[i - 1]?.lesson, next: all[i + 1]?.lesson, index: i, total: all.length };
}
