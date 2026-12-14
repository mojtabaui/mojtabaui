import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import type { LearnTrack } from "@/lib/learn";
import { FOCUS, toFa } from "./format";

/** فهرست فصل‌ها و درس‌های یک دوره؛ درس فعلی پررنگ می‌شه و درس‌های قبلی تیک می‌خورن */
function TocList({ track, current }: { track: LearnTrack; current: string }) {
  let n = 0;
  const all = track.chapters.flatMap((c) => c.lessons.map((l) => l.slug));
  const currentIndex = all.indexOf(current);

  return (
    <ol className="space-y-6">
      {track.chapters.map((chapter, ci) => (
        <li key={ci}>
          <p className="px-3 mb-2 text-xs font-bold text-[#8a837b]">
            فصل {toFa(ci + 1)} · <span className="text-[#1a1714]">{chapter.title}</span>
          </p>
          <ol className="space-y-0.5">
            {chapter.lessons.map((lesson) => {
              const i = n++;
              const active = lesson.slug === current;
              const done = i < currentIndex;
              return (
                <li key={lesson.slug}>
                  <Link
                    href={`/learn/${track.slug}/${lesson.slug}`}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-start gap-2.5 rounded-xl px-3 py-2 text-sm leading-relaxed transition-colors ${FOCUS} ${
                      active ? "bg-white text-[#1a1714] font-bold shadow-[0_1px_0_#e8e2d9]" : "text-[#4a4540] hover:bg-white/70 hover:text-[#1a1714]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-full text-[10px] font-bold inline-flex items-center justify-center shrink-0 ${
                        active ? "text-white" : done ? "bg-[#e8e2d9] text-[#6b6560]" : "border border-[#d9d2c7] text-[#8a837b]"
                      }`}
                      style={active ? { background: track.accent } : undefined}
                      aria-hidden
                    >
                      {done ? <Check size={11} /> : toFa(i + 1)}
                    </span>
                    {lesson.title}
                  </Link>
                </li>
              );
            })}
          </ol>
        </li>
      ))}
    </ol>
  );
}

/**
 * سایدبار درس‌ها. روی دسکتاپ چسبان سمت راست؛ روی موبایل یک «فهرست درس‌ها»ی
 * تاشونده بالای متن. با details کار می‌کنه تا بدون جاوااسکریپت هم باز بشه.
 */
export default function LessonToc({
  track,
  current,
  index,
  total,
}: {
  track: LearnTrack;
  current: string;
  index: number;
  total: number;
}) {
  const progress = `درس ${toFa(index + 1)} از ${toFa(total)}`;
  const pct = Math.round(((index + 1) / total) * 100);

  const header = (
    <div className="px-3 mb-5">
      <Link href={`/learn/${track.slug}`} className={`font-black text-[#1a1714] hover:text-[#7c5cfc] transition-colors rounded ${FOCUS}`}>
        {track.title}
      </Link>
      <p className="text-xs text-[#8a837b] mt-1.5 mb-2">{progress}</p>
      <div
        className="h-1.5 rounded-full bg-[#e8e2d9] overflow-hidden"
        role="progressbar"
        aria-valuenow={index + 1}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-label={progress}
      >
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: track.accent }} />
      </div>
    </div>
  );

  return (
    <>
      <details className="lg:hidden rounded-2xl border border-[#e8e2d9] bg-[#f7f4ef] group mb-8">
        <summary className={`list-none flex items-center justify-between gap-3 px-5 py-4 cursor-pointer rounded-2xl ${FOCUS}`}>
          <span>
            <span className="block font-bold text-[#1a1714]">فهرست درس‌ها</span>
            <span className="block text-xs text-[#8a837b] mt-0.5">{progress}</span>
          </span>
          <ChevronDown size={18} className="text-[#a09990] group-open:rotate-180 transition-transform" aria-hidden />
        </summary>
        <nav aria-label="فهرست درس‌ها" className="px-2 pb-4 pt-1">
          {header}
          <TocList track={track} current={current} />
        </nav>
      </details>

      <nav
        aria-label="فهرست درس‌ها"
        className="hidden lg:block sticky top-[calc(var(--nav-h)+24px)] max-h-[calc(100vh-var(--nav-h)-48px)] overflow-y-auto overscroll-contain pb-6 -mx-1 px-1"
      >
        {header}
        <TocList track={track} current={current} />
      </nav>
    </>
  );
}
