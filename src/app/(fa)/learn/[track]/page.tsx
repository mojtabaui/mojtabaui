import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import { mainCourse } from "@/lib/main-course";
import Footer from "@/components/Footer";
import { DetailCta } from "@/components/detail/Detail";
import { LEARN_TRACKS, flatLessons, getTrack } from "@/lib/learn";
import { JsonLd, ORG_ID, PERSON_ID, absoluteUrl } from "@/lib/seo";
import { FOCUS, formatDuration, toFa, trackStats } from "@/components/learn/format";
import PageHero, { HeroArt } from "@/components/PageHero";
import { trackArt } from "@/lib/learn/art";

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
  params: Promise<{ track: string }>;
}

export function generateStaticParams() {
  return LEARN_TRACKS.map((t) => ({ track: t.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const track = getTrack((await params).track);
  if (!track) return {};
  const url = `/learn/${track.slug}`;
  const description = track.summary || `دورهٔ متنی ${track.title}، به‌زودی در مدرسه دیزاین ملینا.`;
  return {
    title: `آموزش ${track.title} | آموزش متنی رایگان | مدرسه دیزاین ملینا`,
    description,
    alternates: { canonical: url },
    robots: track.chapters.length ? undefined : { index: false, follow: true },
    openGraph: {
      title: track.title,
      description,
      type: "website",
      locale: "fa_IR",
      url,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: track.title }],
    },
  };
}

export default async function TrackPage({ params }: Props) {
  const track = getTrack((await params).track);
  if (!track) notFound();

  const s = trackStats(track);
  const lessons = flatLessons(track);
  const first = lessons[0]?.lesson;
  const url = absoluteUrl(`/learn/${track.slug}`);
  let n = 0;

  return (
    <>
      <Navbar />
      {first && (
        <JsonLd
          data={{
            "@graph": [
              {
                "@type": "Course",
                "@id": `${url}#course`,
                name: track.title,
                description: track.summary,
                url,
                inLanguage: "fa",
                isAccessibleForFree: true,
                educationalLevel: track.level,
                provider: { "@id": ORG_ID },
                author: { "@id": PERSON_ID },
                offers: { "@type": "Offer", price: 0, priceCurrency: "IRR", category: "Free" },
                hasCourseInstance: {
                  "@type": "CourseInstance",
                  courseMode: "Online",
                  courseWorkload: `PT${s.minutes}M`,
                },
                syllabusSections: track.chapters.map((c) => ({
                  "@type": "Syllabus",
                  name: c.title,
                  description: c.lessons.map((l) => l.title).join("، "),
                })),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "آموزش متنی", item: absoluteUrl("/learn") },
                  { "@type": "ListItem", position: 2, name: track.title, item: url },
                ],
              },
            ],
          }}
        />
      )}
      <main dir="rtl" lang="fa" className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1] font-body">
        <PageHero
          width="5xl"
          crumbs={[{ href: "/learn", label: "آموزش متنی" }, { label: track.title }]}
          eyebrow={`دورهٔ متنی · ${track.level}`}
          title={track.title}
          body={track.intro || track.summary || "محتوای این دوره در حال نوشته شدنه و به‌زودی منتشر می‌شه."}
          aside={<HeroArt art={trackArt(track.slug)} />}
        >
          {first && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href={`/learn/${track.slug}/${first.slug}`}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-white transition-opacity hover:opacity-90 ${FOCUS}`}
                style={{ background: track.accent }}
              >
                شروع از درس اول
                <ArrowLeft size={18} aria-hidden />
              </Link>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#6b6560]">
                <span className="inline-flex items-center gap-1.5">
                  <Layers size={15} aria-hidden /> {toFa(s.chapters)} فصل
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen size={15} aria-hidden /> {toFa(s.lessons)} درس
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={15} aria-hidden /> {formatDuration(s.minutes)} مطالعه
                </span>
              </div>
            </div>
          )}
        </PageHero>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
          {track.chapters.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#d9d2c7] bg-white/60 p-10 text-center">
              <p className="font-black text-2xl text-[#1a1714] mb-2">به‌زودی</p>
              <p className="text-[#6b6560] leading-loose mb-6">درس‌های این دوره هنوز منتشر نشده‌ن.</p>
              <Link href="/learn" className={`font-bold text-[#7c5cfc] hover:text-[#1a1714] rounded ${FOCUS}`}>
                دوره‌های دیگه رو ببین
              </Link>
            </div>
          ) : (
            <ol className="space-y-6">
              {track.chapters.map((chapter, ci) => (
                <li key={ci} className="rounded-3xl border border-[#e8e2d9] bg-white overflow-hidden">
                  <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-[#f0ebe3]">
                    <p className="text-sm font-bold mb-1" style={{ color: track.accent }}>
                      فصل {toFa(ci + 1)}
                    </p>
                    <h2 className="font-black text-xl md:text-2xl text-[#1a1714]">{chapter.title}</h2>
                  </div>
                  <ol className="divide-y divide-[#f0ebe3]">
                    {chapter.lessons.map((lesson) => {
                      const i = n++;
                      return (
                        <li key={lesson.slug}>
                          <Link
                            href={`/learn/${track.slug}/${lesson.slug}`}
                            className={`group flex gap-4 px-6 sm:px-8 py-5 hover:bg-[#FAF6F1] transition-colors ${FOCUS}`}
                          >
                            <span className="font-display text-[#a09990] w-6 shrink-0 pt-0.5">{toFa(i + 1)}</span>
                            <span className="flex-1 min-w-0">
                              <span className="block font-bold text-[#1a1714] mb-1 group-hover:text-[#7c5cfc] transition-colors">
                                {lesson.title}
                              </span>
                              <span className="block text-sm text-[#6b6560] leading-relaxed">{lesson.summary}</span>
                            </span>
                            <span className="text-xs text-[#a09990] shrink-0 pt-1 whitespace-nowrap">
                              {toFa(lesson.minutes)} دقیقه
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </li>
              ))}
            </ol>
          )}

          <DetailCta
            className="mt-16"
            eyebrow={(COURSE_FOR[track.slug] ?? COURSE_DEFAULT).eyebrow}
            title={(COURSE_FOR[track.slug] ?? COURSE_DEFAULT).title}
            body={(COURSE_FOR[track.slug] ?? COURSE_DEFAULT).body}
            primary={{ href: (COURSE_FOR[track.slug] ?? COURSE_DEFAULT).href, label: "دیدن دوره" }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
