import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LEARN_TRACKS } from "@/lib/learn";
import { JsonLd, ORG_ID, WEBSITE_ID, absoluteUrl } from "@/lib/seo";
import { FOCUS, formatDuration, toFa, trackStats } from "@/components/learn/format";
import ToolArt from "@/components/tools/ToolArt";
import { trackArt } from "@/lib/learn/art";

const URL = "/learn";
const TITLE = "آموزش متنی رایگان طراحی محصول، UX و UI";
const DESCRIPTION =
  "آموزش متنی و رایگان به زبان فارسی: مبانی تجربه کاربری، رابط کاربری، پرامپت‌نویسی برای طراح‌ها و برند شخصی. فصل‌به‌فصل، با مثال، اشتباه‌های رایج و تمرین آخر هر درس.";

export const metadata: Metadata = {
  title: `${TITLE} | مدرسه دیزاین ملینا`,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  keywords: ["آموزش UX", "آموزش تجربه کاربری", "آموزش UI رایگان", "آموزش طراحی محصول", "یادگیری دیزاین", "پرامپت نویسی"],
  openGraph: {
    title: "آموزش متنی | مدرسه دیزاین ملینا",
    description: DESCRIPTION,
    type: "website",
    locale: "fa_IR",
    url: URL,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "آموزش متنی مدرسه دیزاین ملینا" }],
  },
};

export default function LearnHub() {
  const ready = LEARN_TRACKS.filter((t) => t.chapters.length > 0);

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@type": "CollectionPage",
          "@id": absoluteUrl(URL),
          name: "آموزش متنی",
          description: DESCRIPTION,
          url: absoluteUrl(URL),
          inLanguage: "fa",
          isPartOf: { "@id": WEBSITE_ID },
          publisher: { "@id": ORG_ID },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: ready.length,
            itemListElement: ready.map((t, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: t.title,
              url: absoluteUrl(`/learn/${t.slug}`),
            })),
          },
        }}
      />
      <main dir="rtl" lang="fa" className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1] font-body">
        <section className="dot-bg-dark bg-[#1a1714] pt-14 pb-16 relative overflow-hidden">
          <div
            className="hidden md:block absolute top-1/2 end-[6%] -translate-y-1/2 w-[560px] h-[560px] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(124,92,252,0.22), transparent 65%)" }}
            aria-hidden
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative grid md:grid-cols-[1fr_auto] gap-10 items-center">
            <div>
            <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a48cff] mb-4" dir="ltr">
              LEARN · {toFa(LEARN_TRACKS.length)} TRACKS
            </div>
            <h1 className="font-black text-3xl md:text-5xl text-white leading-[1.3] mb-4">آموزش متنی</h1>
            <p className="text-white/65 text-lg leading-loose max-w-2xl">
              هر دوره چند فصل کوتاه داره و هر درس رو می‌شه توی یک نشست خوند: تعریف‌ها، مثال‌های واقعی، اشتباه‌های رایج
              و یک تمرین کوچیک آخرش. رایگانه و ثبت‌نام نمی‌خواد؛ از هر درسی خواستی شروع کن.
            </p>
            </div>
            {/* چهار دوره، روی هم مثل دسته‌کارت */}
            <div className="hidden md:block relative w-[340px] lg:w-[460px] h-[240px] lg:h-[300px]" aria-hidden>
              {LEARN_TRACKS.map((t, i) => (
                <div
                  key={t.slug}
                  className="absolute w-[54%] rounded-2xl p-1.5 bg-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)]"
                  style={{
                    insetInlineStart: `${i * 15}%`,
                    top: `${[22, 2, 34, 12][i]}%`,
                    transform: `rotate(${[-8, 4, -3, 6][i]}deg)`,
                    zIndex: i + 1,
                  }}
                >
                  <ToolArt art={trackArt(t.slug)} className="rounded-xl" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-2 gap-5">
          {LEARN_TRACKS.map((track, i) => {
            const s = trackStats(track);
            const soon = s.lessons === 0;
            const body = (
              <>
                <ToolArt art={trackArt(track.slug)} className="-mx-3.5 -mt-3.5 sm:-mx-4 sm:-mt-4 mb-6" />
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span
                    className="w-11 h-11 rounded-2xl inline-flex items-center justify-center text-white font-black"
                    style={{ background: track.accent }}
                    aria-hidden
                  >
                    {toFa(i + 1)}
                  </span>
                  <span className="text-xs rounded-full border border-[#e8e2d9] px-3 py-1 text-[#6b6560]">
                    {soon ? "به‌زودی" : track.level}
                  </span>
                </div>
                <h2 className="font-black text-2xl text-[#1a1714] mb-2 leading-snug">{track.title}</h2>
                <p className="text-[#6b6560] leading-loose mb-6">
                  {track.summary || "محتوای این دوره در حال نوشته شدنه و به‌زودی منتشر می‌شه."}
                </p>
                {!soon && (
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#6b6560]">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers size={15} aria-hidden /> {toFa(s.chapters)} فصل
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen size={15} aria-hidden /> {toFa(s.lessons)} درس
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={15} aria-hidden /> {formatDuration(s.minutes)}
                    </span>
                    <span className="ms-auto inline-flex items-center gap-1 font-bold" style={{ color: track.accent }}>
                      شروع
                      <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" aria-hidden />
                    </span>
                  </div>
                )}
              </>
            );
            const cls = "group flex flex-col rounded-3xl border border-[#e8e2d9] bg-white p-6 sm:p-7 relative overflow-hidden";
            const bar = (
              <span className="absolute top-0 inset-x-0 h-1" style={{ background: track.accent, opacity: soon ? 0.35 : 1 }} aria-hidden />
            );
            return soon ? (
              <div key={track.slug} className={`${cls} opacity-80`}>
                {bar}
                {body}
              </div>
            ) : (
              <Link key={track.slug} href={`/learn/${track.slug}`} className={`${cls} hover:border-[#1a1714] transition-colors ${FOCUS}`}>
                {bar}
                {body}
              </Link>
            );
          })}
        </section>

        <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-20 text-[#4a4540] leading-loose">
          <h2 className="font-black text-xl text-[#1a1714] mb-3">این آموزش‌ها برای کیه؟</h2>
          <p>
            برای کسی که تازه می‌خواد طراح محصول بشه، یا طراحیه که می‌خواد پایه‌هاش رو محکم کنه. متن‌ها با نگاه به منابع
            معتبر مثل Nielsen Norman Group، Interaction Design Foundation و Laws of UX نوشته شده‌ن و آخر هر درس لینک
            منبع‌ها هست. اگه بعدش خواستی با پروژهٔ واقعی و بازخورد مدرس جلو بری، سری به{" "}
            <Link href="/courses" className={`font-bold text-[#7c5cfc] hover:text-[#1a1714] rounded ${FOCUS}`}>
              دوره‌ها
            </Link>{" "}
            بزن.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
