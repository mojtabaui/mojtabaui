import Link from "next/link";
import Image from "next/image";
import { Play, ArrowLeft, ArrowRight, Mic, FileText, Send, Download, BookOpen, Lock } from "lucide-react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import ParallaxY from "@/components/ParallaxY";
import MarqueeBand from "@/components/MarqueeBand";
import { freeResources, type FreeResource } from "@/lib/mock-data";
import { getLang } from "@/lib/i18n/server";
import { PAGES } from "@/lib/i18n/dict/pages";
import { localizeFreeResources } from "@/lib/i18n/content/free";
import type { Lang } from "@/lib/i18n";

export async function generateMetadata() {
  const t = PAGES[await getLang()].free;
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function FreePage() {
  const lang = await getLang();
  // فایل‌ها فقط بعد از ورود دانلود می‌شن (نگهبانش توی proxy.ts هست)
  const loggedIn = !!(await getServerSession(authOptions))?.user;
  const t = PAGES[lang].free;
  const resources = localizeFreeResources(freeResources, lang);
  const Forward = lang === "fa" ? ArrowLeft : ArrowRight;

  const courses = resources.filter((r) => r.type === "course");
  const voices  = resources.filter((r) => r.type === "voice");
  const files   = resources.filter((r) => r.type === "file");

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">

        {/* Hero */}
        <section className="dot-bg-dark bg-[#1a1714] py-20 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-start pointer-events-none select-none overflow-hidden">
            <ParallaxY speed={50}>
              <span
                className="font-display font-black leading-none block text-white"
                style={{ fontSize: "clamp(8rem, 22vw, 17rem)", opacity: 0.04, marginRight: "-1.5rem" }}
              >
                FREE
              </span>
            </ParallaxY>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
            <div className="flex items-end justify-between gap-8 flex-wrap">
              <div className="max-w-xl">
                <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#7c5cfc] mb-4">
                  FREE
                </div>
                <h1 className="font-body font-black text-4xl md:text-5xl text-white leading-[1.25] mb-4">
                  {t.title}
                </h1>
                <p className="text-white/50 font-body text-lg leading-relaxed">
                  {t.body}
                </p>
              </div>
              <div className="font-display font-black text-white/[0.07] text-7xl leading-none select-none">
                {lang === "fa"
                  ? String(resources.length).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])
                  : resources.length}
              </div>
            </div>
          </div>
        </section>

        {/* Free Course */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-10 h-10 rounded-xl bg-[#7c5cfc]/10 text-[#7c5cfc] flex items-center justify-center flex-shrink-0"><Play size={18} /></span>
            <div>
              <h2 className="font-body font-bold text-xl text-[#1a1714]">{t.sections.courses.title}</h2>
              <p className="text-[#a09990] text-xs font-body">{t.sections.courses.desc}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((item, i) => (
              <FadeIn key={item.id} delay={i * 0.08} className="h-full">
                <ResourceCard item={item} lang={lang} loggedIn={loggedIn} />
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Free Voices */}
        <section className="py-16 bg-white border-y border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-10 h-10 rounded-xl bg-[#7c5cfc]/10 text-[#7c5cfc] flex items-center justify-center flex-shrink-0"><Mic size={18} /></span>
              <div>
                <h2 className="font-body font-bold text-xl text-[#1a1714]">{t.sections.voices.title}</h2>
                <p className="text-[#a09990] text-xs font-body">{t.sections.voices.desc}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {voices.map((item, i) => (
                <FadeIn key={item.id} delay={i * 0.08} className="h-full">
                  <ResourceCard item={item} lang={lang} loggedIn={loggedIn} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Free Files */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-10 h-10 rounded-xl bg-[#7c5cfc]/10 text-[#7c5cfc] flex items-center justify-center flex-shrink-0"><FileText size={18} /></span>
            <div>
              <h2 className="font-body font-bold text-xl text-[#1a1714]">{t.sections.files.title}</h2>
              <p className="text-[#a09990] text-xs font-body">{t.sections.files.desc}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {files.map((item, i) => (
              <FadeIn key={item.id} delay={i * 0.08} className="h-full">
                <ResourceCard item={item} lang={lang} loggedIn={loggedIn} />
              </FadeIn>
            ))}
          </div>
        </section>

        <MarqueeBand />

        {/* CTA */}
        <section className="py-16 bg-[#f7f4ef] border-t border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="font-body font-bold text-2xl text-[#1a1714] mb-3">
              {t.outro.title}
            </h2>
            <p className="text-[#a09990] font-body text-sm mb-6 max-w-md mx-auto">
              {t.outro.body}
            </p>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 bg-[#1a1714] hover:bg-[#2d2926] text-white font-body font-semibold px-7 py-3.5 rounded-2xl transition-all"
            >
              {t.outro.button}
              <Forward size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ResourceCard({ item, lang, loggedIn }: { item: FreeResource; lang: Lang; loggedIn: boolean }) {
  const t = PAGES[lang].free;
  const isVoice = item.type === "voice";
  const isCourse = item.type === "course";
  const isFile = item.type === "file";
  // فایل‌های واقعیِ روی سایت با / شروع می‌شن، بقیه لینک تلگرامن
  const isDirect = item.url?.startsWith("/") ?? false;
  // نوعِ منبع آیکون و متن دکمه رو تعیین می‌کنه، مگر اینکه خود منبع صریح گفته باشه
  const icon = item.icon ?? (isCourse ? "play" : isVoice ? "mic" : "file");

  return (
    <div
      className="rounded-2xl p-6 flex flex-col gap-4 h-full"
      style={{ backgroundColor: item.color }}
    >
      {item.image ? (
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-black/[0.06] bg-white -mt-1">
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 320px"
            className="object-cover"
          />
        </div>
      ) : (
        isFile && (
          // فایلی که هنوز کاور نداره: به‌جای اینکه ردیف بشکنه، یک قاب تزئینی
          // هم‌اندازه می‌شینه تا ریتم گرید حفظ بشه
          <div
            className="relative w-full aspect-square rounded-2xl overflow-hidden border border-black/[0.06] bg-white -mt-1 flex items-center justify-center"
            style={{ color: item.accent }}
          >
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
                backgroundSize: "14px 14px",
              }}
            />
            <BookOpen size={72} strokeWidth={1.1} className="relative opacity-30" />
          </div>
        )
      )}

      <div className="flex items-start justify-between gap-3">
        {/* آیکون برداری به‌جای ایموجی — ایموجی روی هر سیستم فرق می‌کنه و با توکن رنگی کنترل نمی‌شه */}
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: item.accent + "18", color: item.accent }}
        >
          {icon === "book" ? (
            <BookOpen size={18} />
          ) : icon === "mic" ? (
            <Mic size={18} />
          ) : icon === "play" ? (
            <Play size={18} />
          ) : (
            <FileText size={18} />
          )}
        </div>
        <span
          className="text-[10px] font-body px-2.5 py-1 rounded-full mt-1"
          style={{ backgroundColor: item.accent + "18", color: item.accent }}
        >
          {item.meta}
        </span>
      </div>

      <div className="flex-1">
        <h3 className="font-body font-bold text-[#1a1714] text-sm leading-snug mb-2">
          {item.title}
        </h3>
        <p className="text-[#6b6560] text-xs font-body leading-relaxed">
          {item.description}
        </p>
      </div>

      {/* فایل‌هایی که واقعاً روی سایت هستن مستقیم دانلود می‌شن؛ بقیه از طریق
          پشتیبانی تلگرام تحویل داده می‌شن و متن دکمه همون رو می‌گه */}
      <a
        href={isDirect && !loggedIn ? `/auth/register?callbackUrl=${encodeURIComponent(item.url ?? "/free")}` : item.url}
        {...(isDirect && !loggedIn
          ? {}
          : isDirect
          ? { download: "" }
          : { target: "_blank", rel: "noopener noreferrer" })}
        className="inline-flex items-center justify-center gap-2 text-white font-body font-semibold text-xs px-4 py-2.5 rounded-xl transition-all w-full hover:opacity-90"
        style={{ backgroundColor: item.accent }}
      >
        {isDirect && !loggedIn ? (
          <>
            <Lock size={12} />
            {lang === "fa" ? "ثبت‌نام رایگان و دانلود" : "Sign up free to download"}
          </>
        ) : isDirect ? (
          <>
            <Download size={12} />
            {t.download}
          </>
        ) : (
          <>
            <Send size={12} />
            {item.cta ??
              (isCourse ? t.cta.courseCta : isVoice ? t.cta.voiceCta : t.cta.fileCta)}
          </>
        )}
      </a>
    </div>
  );
}
