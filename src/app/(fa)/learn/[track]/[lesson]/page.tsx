import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronLeft, Clock, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import { mainCourse } from "@/lib/main-course";
import Footer from "@/components/Footer";
import { DetailCta } from "@/components/detail/Detail";
import LessonBlocks from "@/components/learn/LessonBlocks";
import LessonToc from "@/components/learn/LessonToc";
import { FOCUS, lessonHeadings, toFa } from "@/components/learn/format";
import ToolArt from "@/components/tools/ToolArt";
import { trackArt } from "@/lib/learn/art";
import { LEARN_TRACKS, flatLessons, getLesson, getTrack } from "@/lib/learn";
import { JsonLd, ORG_ID, PERSON_ID, absoluteUrl } from "@/lib/seo";

/** دورهٔ هم‌موضوعِ هر مسیر متنی، برای جعبهٔ پایانی */
const COURSE_FOR: Record<string, { href: string; eyebrow: string; title: string; body: string }> = {
  ux: {
    href: mainCourse("ux").href,
    eyebrow: mainCourse("ux").eyebrow,
    title: "این‌ها رو روی پروژهٔ واقعی تمرین کن",
    body: "توی دورهٔ طراحی تجربه کاربری از تحقیق تا تست روی پروژهٔ خودت کار می‌کنی و منتور هر هفته کارت رو می‌بینه و نظر می‌ده.",
  },
  ui: {
    href: mainCourse("ui").href,
    eyebrow: mainCourse("ui").eyebrow,
    title: "این‌ها رو روی پروژهٔ واقعی تمرین کن",
    body: "توی دورهٔ طراحی رابط کاربری از فیگما تا دیزاین سیستم پیش می‌ری و منتور هر هفته کارت رو می‌بینه و نظر می‌ده.",
  },
};
const COURSE_DEFAULT = {
  href: "/courses",
  eyebrow: "MELINA DESIGN SCHOOL",
  title: "یادگیری با بازخورد سریع‌تره",
  body: "توی دوره‌های ملینا هر هفته تمرین تحویل می‌دی و منتور روی فایل خودت نظر می‌ده؛ آخرش پروژهٔ واقعی برای پرتفولیو داری.",
};

interface Props {
  params: Promise<{ track: string; lesson: string }>;
}

export function generateStaticParams() {
  return LEARN_TRACKS.flatMap((t) => flatLessons(t).map(({ lesson }) => ({ track: t.slug, lesson: lesson.slug })));
}

export const dynamicParams = false;

async function load(params: Props["params"]) {
  const p = await params;
  const track = getTrack(p.track);
  const found = track && getLesson(track, p.lesson);
  return track && found ? { track, ...found } : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await load(params);
  if (!data) return {};
  const { track, lesson } = data;
  const url = `/learn/${track.slug}/${lesson.slug}`;
  return {
    title: `${lesson.title} | ${track.title} | مدرسه دیزاین ملینا`,
    description: lesson.summary,
    alternates: { canonical: url },
    openGraph: {
      title: lesson.title,
      description: lesson.summary,
      type: "article",
      locale: "fa_IR",
      url,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: lesson.title }],
    },
  };
}

export default async function LessonPage({ params }: Props) {
  const data = await load(params);
  if (!data) notFound();
  const { track, lesson, chapter, chapterIndex, prev, next, index, total } = data;

  const url = absoluteUrl(`/learn/${track.slug}/${lesson.slug}`);
  const trackUrl = absoluteUrl(`/learn/${track.slug}`);
  const headings = lessonHeadings(lesson.blocks);

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "Article",
              "@id": `${url}#article`,
              headline: lesson.title,
              description: lesson.summary,
              inLanguage: "fa",
              url,
              mainEntityOfPage: url,
              image: absoluteUrl("/og.jpg"),
              datePublished: "2026-12-15",
              dateModified: "2026-12-15",
              timeRequired: `PT${lesson.minutes}M`,
              isAccessibleForFree: true,
              author: { "@id": PERSON_ID },
              publisher: { "@id": ORG_ID },
              isPartOf: { "@type": "Course", "@id": `${trackUrl}#course`, name: track.title, url: trackUrl },
              ...(lesson.sources?.length ? { citation: lesson.sources.map((s) => s.url) } : {}),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "آموزش متنی", item: absoluteUrl("/learn") },
                { "@type": "ListItem", position: 2, name: track.title, item: trackUrl },
                { "@type": "ListItem", position: 3, name: lesson.title, item: url },
              ],
            },
          ],
        }}
      />
      <main dir="rtl" lang="fa" className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1] font-body">
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12 lg:grid lg:gap-12 lg:grid-cols-[260px_minmax(0,1fr)] ${
            headings.length > 1 ? "xl:grid-cols-[260px_minmax(0,1fr)_190px]" : ""
          }`}
        >
          <aside>
            <LessonToc track={track} current={lesson.slug} index={index} total={total} />
          </aside>

          <article className="min-w-0 max-w-[720px]">
            <nav aria-label="مسیر صفحه" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#8a837b]">
                <li>
                  <Link href="/learn" className={`hover:text-[#1a1714] transition-colors rounded ${FOCUS}`}>
                    آموزش متنی
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronLeft size={14} />
                </li>
                <li>
                  <Link href={`/learn/${track.slug}`} className={`hover:text-[#1a1714] transition-colors rounded ${FOCUS}`}>
                    {track.title}
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronLeft size={14} />
                </li>
                <li aria-current="page" className="text-[#4a4540] line-clamp-1">
                  {lesson.title}
                </li>
              </ol>
            </nav>

            <header className="mb-10 pb-8 border-b border-[#e8e2d9]">
              <ToolArt art={trackArt(track.slug)} className="mb-8 aspect-[16/6] sm:aspect-[16/5]" />
              <p className="text-sm font-bold mb-3" style={{ color: track.accent }}>
                فصل {toFa(chapterIndex + 1)} · {chapter.title}
              </p>
              <h1 className="font-black text-3xl md:text-[42px] text-[#1a1714] leading-[1.35] mb-4">{lesson.title}</h1>
              <p className="text-[#6b6560] text-lg leading-loose mb-4">{lesson.summary}</p>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#8a837b]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={15} aria-hidden /> {toFa(lesson.minutes)} دقیقه مطالعه
                </span>
                <span>
                  درس {toFa(index + 1)} از {toFa(total)}
                </span>
              </p>
            </header>

            <LessonBlocks blocks={lesson.blocks} />

            {lesson.sources && lesson.sources.length > 0 && (
              <section aria-labelledby="sources-h" className="mt-14 pt-8 border-t border-[#e8e2d9]">
                <h2 id="sources-h" className="font-black text-xl text-[#1a1714] mb-4">
                  منابع بیشتر
                </h2>
                <ul className="space-y-2.5">
                  {lesson.sources.map((s) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-start gap-2 text-[#4a4540] hover:text-[#7c5cfc] transition-colors rounded ${FOCUS}`}
                      >
                        <ExternalLink size={15} className="mt-1.5 shrink-0 text-[#a09990]" aria-hidden />
                        <bdi>{s.title}</bdi>
                        <span className="sr-only">(در زبانهٔ جدید باز می‌شه)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <nav aria-label="درس قبلی و بعدی" className="mt-14 grid sm:grid-cols-2 gap-3">
              {prev ? (
                <Link
                  href={`/learn/${track.slug}/${prev.slug}`}
                  className={`group rounded-2xl border border-[#e8e2d9] bg-white px-5 py-4 hover:border-[#1a1714] transition-colors ${FOCUS}`}
                >
                  <span className="flex items-center gap-1.5 text-xs text-[#8a837b] mb-1">
                    <ArrowRight size={14} aria-hidden /> درس قبلی
                  </span>
                  <span className="font-bold text-[#1a1714]">{prev.title}</span>
                </Link>
              ) : (
                <span className="hidden sm:block" />
              )}
              {next ? (
                <Link
                  href={`/learn/${track.slug}/${next.slug}`}
                  className={`group rounded-2xl border px-5 py-4 text-end hover:opacity-90 transition-opacity ${FOCUS}`}
                  style={{ background: track.accent, borderColor: track.accent }}
                >
                  <span className="flex items-center justify-end gap-1.5 text-xs text-white/75 mb-1">
                    درس بعدی <ArrowLeft size={14} aria-hidden />
                  </span>
                  <span className="font-bold text-white">{next.title}</span>
                </Link>
              ) : (
                <Link
                  href={`/learn/${track.slug}`}
                  className={`rounded-2xl border border-[#e8e2d9] bg-white px-5 py-4 text-end hover:border-[#1a1714] transition-colors ${FOCUS}`}
                >
                  <span className="block text-xs text-[#8a837b] mb-1">پایان دوره</span>
                  <span className="font-bold text-[#1a1714]">برگشت به فهرست {track.title}</span>
                </Link>
              )}
            </nav>

            <DetailCta
              className="mt-16"
              eyebrow={(COURSE_FOR[track.slug] ?? COURSE_DEFAULT).eyebrow}
              title={(COURSE_FOR[track.slug] ?? COURSE_DEFAULT).title}
              body={(COURSE_FOR[track.slug] ?? COURSE_DEFAULT).body}
              primary={{ href: (COURSE_FOR[track.slug] ?? COURSE_DEFAULT).href, label: "دیدن دوره" }}
            />
          </article>

          {headings.length > 1 && (
            <aside className="hidden xl:block">
              <nav aria-label="در این درس" className="sticky top-[calc(var(--nav-h)+24px)]">
                <p className="text-xs font-bold text-[#8a837b] mb-3">در این درس</p>
                <ol className="space-y-1 border-s border-[#e8e2d9]">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className={`block -ms-px border-s border-transparent ps-3 py-1 text-[13px] leading-relaxed text-[#6b6560] hover:text-[#1a1714] hover:border-[#1a1714] transition-colors ${FOCUS}`}
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
