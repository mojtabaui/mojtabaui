import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star, ChevronLeft, ChevronRight, Send, Plus, Gift, MonitorPlay, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CoursesClient from "@/components/CoursesClient";
import FadeIn from "@/components/FadeIn";
import AnimatedCounter from "@/components/AnimatedCounter";
import HeroImage from "@/components/HeroImage";
import ParallaxY from "@/components/ParallaxY";
import ArticleRow from "@/components/ArticleRow";
import DiscountNotifyForm from "@/components/DiscountNotifyForm";
import TestimonialsGrid from "@/components/TestimonialsGrid";
import RobotypePromo from "@/components/RobotypePromo";
import { HEROES } from "@/components/heroes";
import GraduatesSection from "@/components/graduates/GraduatesSection";
import ToolsSection from "@/components/tools/ToolsSection";
import { infinityCourses, videoCourses, formatPrice, articles } from "@/lib/mock-data";
import type { Lang } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/dict/home";
import { TESTIMONIALS } from "@/lib/i18n/dict/testimonials";
import { localizeCourses } from "@/lib/i18n/content/courses";
import { getCurrentCampaign } from "@/lib/campaign.server";
import { robotypeOffer } from "@/lib/ai7-curriculum";
import { applyCampaignPrices, campaignPhase } from "@/lib/campaign";
import { isYalda, yaldaPeriod } from "@/lib/yalda-meta";
import { YaldaArt, YaldaHangers } from "@/components/yalda/YaldaArt";
import YaldaBand from "@/components/yalda/YaldaBand";
import { MISSIONS, EPISODE_COUNT } from "@/lib/odyssey";
import { ROBOTYPE_PRICE } from "@/lib/ai7-curriculum";


/**
 * بدنهٔ صفحهٔ اصلی. خودش هیچ هدر، کوکی یا searchParams نمی‌خونه تا صفحهٔ
 * «/» ایستا ساخته بشه؛ زبان و کلید هیرو رو صفحه‌ای که صداش می‌زنه می‌ده:
 * - (pub)/[lang]/page.tsx: صفحهٔ اصلیِ واقعی، ایستا، هیروی پیش‌فرض
 * - (main)/home-preview/page.tsx: پیش‌نمایشِ داینامیک برای /?hero=<کلید>
 *
 * هیروی پیش‌فرض wall هست (دیوار متحرکِ پروژه‌های دانشجوها)؛ کلیدِ ناموجود
 * (مثل classic) هیروی قدیمی رو نشون می‌ده. فهرست کلیدها در /hero-lab.
 */
/**
 * موقتاً خاموش: دوره‌های بی‌نهایت ثبت‌نامشون بسته‌ست و دیدنشون کنارِ دوره‌های
 * ویدیویی توی صفحهٔ اصلی گیج‌کننده بود. با true شدنِ این، تبِ بی‌نهایت، ستونِ
 * بی‌نهایت در «روند دوره‌ها» و سؤال‌های رایجِ بی‌نهایت برمی‌گردن.
 */
const SHOW_INFINITY = false;

export default async function HomeView({ lang, heroKey = "wall" }: { lang: Lang; heroKey?: string }) {
  const heroEntry = HEROES[heroKey];
  const Hero = heroEntry?.Component;
  const robotypeNext = heroEntry?.robotypeNext;
  const robotypeFirst = !!robotypeNext;
  const t = HOME[lang];
  const rtl = lang === "fa";
  // پیکانِ «جلو» توی خط انگلیسی سمت راسته و توی فارسی سمت چپ
  const Forward = rtl ? ArrowLeft : ArrowRight;
  const Next = rtl ? ChevronLeft : ChevronRight;

  // قیمت کمپینی (اگه کمپینی در جریانه) قبل از ترجمه روی دوره‌ها می‌شینه
  const { campaign, now } = await getCurrentCampaign();
  const infinity = localizeCourses(applyCampaignPrices(infinityCourses, campaign, now), lang);
  const videos = localizeCourses(applyCampaignPrices(videoCourses, campaign, now), lang);
  const faqs = ((SHOW_INFINITY ? infinity : videos)[0]?.faqs ?? infinity[0]?.faqs ?? [])
    .filter((f) => SHOW_INFINITY || !/بی‌نهایت|infinity/i.test(f.q))
    .slice(0, 6);
  const tracks = SHOW_INFINITY ? t.howItWorks.tracks : t.howItWorks.tracks.slice(1);
  // نکتهٔ دوم («جلسات آنلاین بی‌نهایت») فقط به بی‌نهایت مربوطه
  const notes = t.howItWorks.notes.map((n, i) => ({ ...n, i })).filter((n) => SHOW_INFINITY || n.i !== 1);
  // کارت روبوتایپ توی شبکهٔ دوره‌ها
  const rOffer = robotypeOffer(campaign, now, lang);
  const rFull = ROBOTYPE_PRICE.toLocaleString(lang === "fa" ? "fa-IR" : "en-US");
  const robotypeCard = {
    price: rOffer?.price ?? rFull,
    original: rOffer ? rFull : undefined,
    chapters: MISSIONS.length,
    lessons: EPISODE_COUNT,
    yalda: !!rOffer && isYalda(campaign),
  };
  // المان‌های یلدایی فقط تا پایان کمپین نشون داده می‌شن
  const yalda = !!campaign && isYalda(campaign) && campaignPhase(campaign, now) !== "ended";

  return (
    <>
      <Navbar />
      <main className="flex-1">

        {/* ─── Hero ─── */}
        {/* ارتفاع با clamp بسته شده. بدون سقف، روی نمایشگر بلند (مثلاً ۱۴۴۰) هیرو
            بیش از ۱۲۰۰ پیکسل می‌شد و چون محتوا ته‌چینه، بالای صفحه خالی می‌موند. */}
        {/* نوار بالا ثابته و روی صفحه شناوره، پس هیرو باید به اندازه‌ی ارتفاعش
            از بالا فاصله بگیره. قبلاً این فاصله فقط روی موبایل بود و روی
            نمایشگرِ کوتاه، بلوکِ ته‌چینِ دسکتاپ از بالا می‌زد بیرون و
            نوتِ «+۶٬۵۰۰ نفر» می‌رفت زیر منو. */}
        {Hero ? (
          <Hero
            lang={lang}
            badge={
              yalda
                ? { text: rtl ? "تخفیف یلدایی تمدید شد، تا سه‌شنبه ۸ دی!" : "Yalda sale extended to Tuesday, 29 December!", href: "/courses" }
                : undefined
            }
          />
        ) : (
        <section
          className="dot-bg overflow-hidden relative flex flex-col pt-[var(--nav-h)]"
          style={{ backgroundColor: "#FAF6F1", minHeight: "clamp(560px, 86vh, 860px)" }}
        >

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

            {/* Text — top on mobile, right on desktop.
                فاصله‌ی زیرِ منو رو حالا خودِ سکشن می‌ده، پس این‌جا فقط یک
                نفَسِ کوچیک لازمه نه جبرانِ ارتفاع نوار. */}
            <div className="flex-shrink-0 max-w-xl 2xl:max-w-2xl pt-10 pb-2 lg:pt-0 lg:pb-20">

                {/* Eyebrow */}
                <div
                  className="inline-flex items-center gap-2 bg-white border border-[#e8e2d9] rounded-full px-4 py-1.5 mb-7 fade-in-up"
                  style={{ animationDelay: "0ms" }}
                >
                  <div className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
                  <span className="font-body text-xs text-[#6b6560]">
                    {t.hero.badge}
                  </span>
                </div>

                <h1
                  className="font-body font-extrabold text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.45] text-[#1a1714] mb-6 fade-in-up"
                  style={{ animationDelay: "80ms" }}
                >
                  {t.hero.title}
                </h1>

                <p
                  className="text-[#6b6560] font-body text-lg leading-relaxed mb-10 max-w-lg fade-in-up"
                  style={{ animationDelay: "160ms" }}
                >
                  {t.hero.body}
                </p>

                <div
                  className="flex items-center gap-4 flex-wrap fade-in-up"
                  style={{ animationDelay: "240ms" }}
                >
                  <Link
                    href="/courses"
                    className="inline-flex items-center gap-2 bg-[#1a1714] hover:bg-[#2d2926] text-white font-body font-semibold px-7 py-3.5 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {t.hero.primary}
                    <Forward size={16} />
                  </Link>
                  {/* دکمه‌ی ثانویه به‌جای اینستاگرام: چیزی که واقعاً قدم بعدی کاربره */}
                  <Link
                    href="/checklist"
                    className="inline-flex items-center gap-2 text-[#6b6560] hover:text-[#1a1714] font-body text-sm transition-colors border border-[#e8e2d9] hover:border-[#1a1714]/20 px-5 py-3.5 rounded-2xl bg-white hover:bg-[#faf8f5]"
                  >
                    {t.hero.secondary}
                    <Next size={15} />
                  </Link>
                </div>

                {/* Social proof */}
                <div
                  className="flex items-center gap-4 mt-10 fade-in-up"
                  style={{ animationDelay: "320ms" }}
                >
                  <div className="flex -space-x-2 space-x-reverse">
                    {t.hero.avatars.map((c, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-[#e8e2d9] border-2 border-[#f7f4ef] flex items-center justify-center text-[10px] font-body text-[#6b6560]"
                      >
                        {c}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-0.5 mb-0.5">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} size={11} className="text-amber-400" fill="#fbbf24" />
                      ))}
                    </div>
                    <span className="text-[#a09990] text-xs font-body">{t.hero.proof}</span>
                  </div>
                </div>

            </div>

            {/* Mobile image — bottom, touches black bar */}
            <div className="lg:hidden relative flex-1 min-h-[40vh]">
              <Image
                src="/images/hero.png"
                alt={t.hero.portraitAlt}
                fill
                className="object-contain object-bottom"
                style={{ transform: "scaleX(-1)" }}
                priority
              />
            </div>

            {/* Desktop image */}
            <HeroImage />

          </div>
        </section>
        )}

        {yalda && campaign && (
          <YaldaBand
            lang={lang}
            period={yaldaPeriod(campaign, lang)}
          />
        )}

        {robotypeFirst && <RobotypePromo lang={lang} offer={robotypeOffer(campaign, now, lang)} variant={robotypeNext} />}

        {/* ─── Stats band ─── */}
        <section className="bg-[#1a1714] border-b border-[#2a2520]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-x-reverse divide-[#2d2926]">
              {t.stats.map((s) => (
                <div key={s.label} className="py-7 px-6 text-center">
                  <AnimatedCounter value={s.value} label={s.label} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── دورهٔ ROBOTYPE ───
            سومین چیزی که دیده می‌شود: بعد از هیرو و عددها، قبل از اینکه
            صفحه وارد توضیحِ مدرسه شود. */}
        {!robotypeFirst && <RobotypePromo lang={lang} offer={robotypeOffer(campaign, now, lang)} />}

        {/* ─── Why Us ─── */}
        <section style={{ backgroundColor: "#E4DAD5" }} className="py-24 border-b border-[#d4c8c2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

              {/* GIF — right side in RTL (first in DOM) */}
              <FadeIn className="flex justify-center">
                {/* WebP متحرکِ بدون افت (۳۷۴ کیلوبایت) به‌جای GIF (۹۶۰ کیلوبایت)؛ رنگ‌ها عیناً همونه
                    پس زمینه‌اش با رنگ سکشن یکی می‌مونه. width/height جای تصویر رو از قبل نگه می‌داره. */}
                {/* eslint-disable-next-line @next/next/no-img-element -- WebP متحرک؛ next/image بهینه‌اش نمی‌کنه */}
                <img
                  src="/images/why_us.webp"
                  alt={t.whyUs.gifAlt}
                  width={400}
                  height={300}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-w-[560px] h-auto"
                />
              </FadeIn>

              {/* Text — left side in RTL (second in DOM) */}
              <FadeIn delay={0.12}>
                <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#8a7b74] mb-4">
                  {t.whyUs.kicker}
                </div>
                <h2 className="font-body font-black text-3xl md:text-4xl text-[#1a1714] leading-tight mb-6">
                  {t.whyUs.titleTop}
                  <br />
                  {t.whyUs.titleBottom}
                </h2>
                <p className="text-[#6b6560] font-body leading-relaxed mb-10 text-base">
                  {t.whyUs.body}
                </p>

                <div className="space-y-5">
                  {t.whyUs.points.map((item, i) => (
                    <div key={i} className="flex items-center gap-5">
                      <div
                        className="font-display font-black text-2xl flex-shrink-0 w-20 text-start"
                        style={{ color: "#1a1714" }}
                      >
                        {item.num}
                      </div>
                      <div className="w-px h-6 bg-[#c4b8b0] flex-shrink-0" />
                      <div className="font-body text-sm text-[#6b6560]">{item.label}</div>
                    </div>
                  ))}
                </div>
              </FadeIn>

            </div>
          </div>
        </section>

        {/* ─── دوره‌ها (تب‌دار) ─── */}
        {/* دو سکشنِ جدا (بی‌نهایت و ویدیویی) شدن یک سکشنِ تب‌دار تا صفحه کوتاه‌تر
            بشه. تبِ کارگاه چون workshopCourses خالیه اصلاً نشون داده نمی‌شه. */}
        <section className="relative overflow-hidden">
        {yalda && <YaldaHangers ground="paper" items={[["melon", 14, 58], ["pom", 30, 50], ["moon", 8, 54], ["seeds", 26, 40]]} />}
        <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990] mb-2">
                  {t.courses.kicker}
                </div>
                <h2 className="font-body font-extrabold text-3xl md:text-4xl text-[#1a1714]">
                  {t.courses.title}
                </h2>
                <p className="text-[#a09990] text-sm font-body mt-1">
                  {SHOW_INFINITY
                    ? t.courses.subtitle
                    : rtl
                      ? "ویدیویی، با برنامهٔ هفتگی و بررسیِ منتور"
                      : "Video courses with a weekly plan and mentor review"}
                </p>
              </div>
              <Link
                href="/courses"
                className="hidden md:flex items-center gap-1.5 text-[#6b6560] hover:text-[#1a1714] text-sm font-body transition-colors"
              >
                {t.courses.all}
                <Next size={14} />
              </Link>
            </div>
          </FadeIn>
          <CoursesClient infinityCourses={SHOW_INFINITY ? infinity : []} videoCourses={videos} workshopCourses={[]} robotype={robotypeCard} />
        </div>
        </section>

        {/* ─── روند دوره‌ها ─── */}
        {/* دو مسیر واقعی: بی‌نهایت ۱۰ هفته با منتورینگ گروهی، آفلاین ۸ هفته با
            بررسی منتور. متن‌ها از همون اسلایدهای روند دوره اومدن. */}
        <section className="py-24 bg-[#1a1714] relative overflow-hidden">
          {yalda && <YaldaHangers ground="dark" items={[["moon", 22, 56], ["pom", 6, 52], ["book", 30, 54], ["half", 12, 48]]} />}
          <div className="grain-static absolute inset-0 pointer-events-none mix-blend-overlay" style={{ opacity: 0.1 }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
            <FadeIn>
              <div className="max-w-2xl mb-14">
                <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a78bfa] mb-3">
                  {t.howItWorks.kicker}
                </div>
                <h2 className="font-body font-extrabold text-3xl md:text-4xl text-white leading-[1.3] mb-4">
                  {t.howItWorks.title}
                </h2>
                <p className="text-white/50 font-body leading-relaxed">
                  {t.howItWorks.body}
                </p>
              </div>
            </FadeIn>

            <div className={`grid gap-6 ${tracks.length > 1 ? "lg:grid-cols-2" : ""}`}>
              {tracks.map((track, ti) => (
                <FadeIn key={track.name} delay={ti === 0 ? 0 : 0.1}>
                  <div
                    className={`h-full rounded-3xl p-8 border ${
                      ti === 0
                        ? "bg-white/[0.05] border-[#7c5cfc]/30"
                        : "bg-white/[0.02] border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-8">
                      <h3 className="font-body font-black text-xl text-white">{track.name}</h3>
                      <span className="text-[11px] font-body font-bold px-3 py-1 rounded-full bg-[#7c5cfc]/15 text-[#a78bfa] whitespace-nowrap">
                        {track.tag}
                      </span>
                    </div>

                    <ol className="space-y-5">
                      {track.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-4">
                          <span
                            className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 font-display font-black text-sm ${
                              ti === 0
                                ? "bg-[#7c5cfc] text-white"
                                : "bg-white/[0.06] text-white/60"
                            }`}
                          >
                            {t.howItWorks.digits[i]}
                          </span>
                          <span className="font-body text-sm leading-[1.9] text-white/70 pt-1">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* نوارِ نکته‌ها: چیزهایی که فارغ از نسخه، برای همه صادقه */}
            <FadeIn delay={0.15}>
              <div className={`grid gap-4 mt-6 ${notes.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                {notes.map(({ title, desc, i }) => {
                  const Icon = [Gift, MonitorPlay, MessageCircle][i] ?? Gift;
                  return (
                  <div key={title} className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
                    <span className="w-10 h-10 rounded-xl bg-[#7c5cfc]/15 text-[#a78bfa] flex items-center justify-center mb-4">
                      <Icon size={18} />
                    </span>
                    <div className="font-body font-bold text-white text-sm mb-1.5">{title}</div>
                    <p className="font-body text-white/45 text-xs leading-relaxed">{desc}</p>
                  </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ─── Testimonials ─── */}
        <section className="py-24 bg-[#1a1714] dot-bg-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <FadeIn>
              <div className="text-center mb-16">
                <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-white/20 mb-3">
                  {t.testimonialsSection.kicker}
                </div>
                <h2 className="font-body font-extrabold text-3xl md:text-4xl text-white mb-2">
                  {t.testimonialsSection.title}
                </h2>
                <p className="text-white/30 font-body text-sm">
                  {t.testimonialsSection.subtitle}
                </p>
              </div>
            </FadeIn>

            <TestimonialsGrid testimonials={TESTIMONIALS[lang]} />
          </div>
        </section>

        {/* ─── فارغ‌التحصیل‌ها: آخرین مدرک‌های صادرشده ─── */}
        <GraduatesSection lang={lang} />

        {/* ─── Articles ───
            مقاله‌ها فقط فارسی‌ان. توی نسخهٔ انگلیسی کل سکشن برداشته می‌شه، چون
            تیترِ انگلیسی روی فهرستی از مقاله‌های فارسی، بدقولیه نه ترجمه. */}
        {rtl && (
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="border-t-2 border-[#1a1714] pt-6 mb-2">
              <div className="flex items-end justify-between">
                <div>
                  <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990] mb-2">
                    {t.articles.kicker}
                  </div>
                  <h2 className="font-body font-extrabold text-3xl text-[#1a1714]">{t.articles.title}</h2>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <p className="text-[11px] font-body text-[#a09990]">{t.articles.note}</p>
                  <Link
                    href="/articles"
                    className="flex items-center gap-1 text-[#1a1714] text-sm font-body font-semibold hover:opacity-50 transition-opacity"
                  >
                    <Next size={13} />
                    {t.articles.all}
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
          <div>
            {articles.slice(0, 4).map((article, i) => (
              <FadeIn key={article.id} delay={i * 0.07}>
                <ArticleRow article={article} index={i} />
              </FadeIn>
            ))}
          </div>
        </section>
        )}

        {/* ─── About ─── */}
        <section id="about" className="py-24" style={{ backgroundColor: "#FAF6F1" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">

            <FadeIn>
              <div className="border-t-2 border-[#1a1714] pt-6 mb-12">
                <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990] mb-2">
                  {t.about.kicker}
                </div>
                <h2 className="font-body font-extrabold text-3xl text-[#1a1714]">{t.about.heading}</h2>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12 items-start">

              {/* Text — DOM first = RIGHT in RTL */}
              <FadeIn>
                <div>
                  {/* Name + role */}
                  <div className="flex items-baseline gap-4 flex-wrap mb-6">
                    <h3 className="font-body font-black text-3xl md:text-4xl text-[#1a1714] leading-tight">
                      {t.about.name}
                    </h3>
                    <span className="font-body text-sm font-semibold" style={{ color: "#7c5cfc" }}>
                      {t.about.role}
                    </span>
                  </div>

                  {/* Bio */}
                  <p className="font-body text-[#6b6560] leading-[1.9] mb-8 text-[15px]">
                    {t.about.bio}
                  </p>

                  {/* Stats */}
                  <div className="flex gap-8 mb-8 border-y border-[#e8e2d9] py-6">
                    {t.about.stats.map(({ num, label }) => (
                      <div key={label}>
                        <div className="font-display font-black text-2xl text-[#1a1714]">{num}</div>
                        <div className="text-[11px] font-body text-[#a09990] mt-0.5">{label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Expertise areas */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                    {t.about.expertise.map(({ title, desc }) => (
                      <div key={title} className="rounded-2xl p-4 border border-[#e8e2d9]" style={{ backgroundColor: "#f7f3ee" }}>
                        <div className="font-display text-[11px] font-bold tracking-wide text-[#1a1714] mb-1.5">{title}</div>
                        <div className="text-[12px] font-body text-[#a09990] leading-relaxed">{desc}</div>
                      </div>
                    ))}
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {["Trust UX", "Legal Tech", "e-Commerce", "Information Architecture", "Luxury Brands"].map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-body font-medium px-3 py-1.5 rounded-full"
                        style={{ backgroundColor: "#f0ebe4", color: "#6b6560" }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Photo — DOM second = LEFT in RTL, narrow column */}
              <FadeIn delay={0.12}>
                <div className="relative lg:sticky lg:top-24">
                  <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
                    <Image
                      src="/images/about_me.PNG"
                      alt={t.about.photoAlt}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div
                    className="absolute -bottom-3 -left-3 w-16 h-16 rounded-xl -z-10"
                    style={{ backgroundColor: "#7c5cfc18" }}
                  />
                </div>
              </FadeIn>

            </div>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="mb-12 max-w-xl">
              <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990] mb-2">
                {t.faq.kicker}
              </div>
              <h2 className="font-body font-extrabold text-3xl md:text-4xl text-[#1a1714] mb-3">
                {t.faq.title}
              </h2>
              <p className="text-[#6b6560] font-body leading-relaxed">
                {t.faq.body}
              </p>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-[1fr_440px] gap-10 lg:gap-14 items-center">
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FadeIn key={faq.q} delay={i * 0.05}>
                <details className="group bg-white border border-[#e8e2d9] rounded-2xl overflow-hidden hover:border-[#1a1714]/20 transition-colors">
                  <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none">
                    <span className="font-body font-semibold text-[#1a1714] text-sm leading-relaxed">
                      {faq.q}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-[#f7f4ef] text-[#6b6560] flex items-center justify-center flex-shrink-0 transition-transform group-open:rotate-45">
                      <Plus size={14} />
                    </span>
                  </summary>
                  <div className="px-6 pb-5 -mt-1">
                    <p className="font-body text-sm text-[#6b6560] leading-[1.9]">{faq.a}</p>
                  </div>
                </details>
              </FadeIn>
            ))}
          </div>

            {/* تصویر سکشن */}
            <FadeIn delay={0.1} className="hidden lg:block">
              <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden border border-[#e8e2d9] bg-white shadow-[0_28px_60px_-34px_rgba(26,23,20,0.4)]">
                <Image
                  src="/images/faq.jpg"
                  alt=""
                  fill
                  sizes="440px"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </section>

        {/* یادداشت شخصی نزدیک انتها می‌شینه: بعد از اینکه کاربر همه‌چیز رو دید،
            درست قبل از دعوت نهایی، دلیلِ وجودِ مدرسه و معنیِ اسم ملینا رو می‌خونه. */}

        {/* ─── CTA ─── */}
        <section className="py-28 md:py-32 bg-[#1a1714] relative overflow-hidden">
          {yalda && (
            <>
              {/* globals.css به svg می‌گه display: block و کلاسِ hidden رو خنثی می‌کنه؛
                  پس پنهان‌کردنِ واکنش‌گرا روی یک div دورِ تصویر انجام می‌شه. */}
              <div className="pointer-events-none absolute -bottom-16 -start-14 hidden lg:block">
                <YaldaArt kind="half" ground="dark" size={260} className="yalda-float" />
              </div>
              <div className="pointer-events-none absolute -end-6 top-10 hidden rotate-12 lg:block">
                <YaldaArt kind="book" ground="dark" size={190} />
              </div>
              <div className="pointer-events-none absolute end-6 top-4 lg:hidden">
                <YaldaArt kind="moon" ground="dark" size={84} />
              </div>
            </>
          )}
          {/* Violet glow */}
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[680px] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, #7c5cfc26 0%, transparent 62%)" }}
          />
          {/* Big decorative word — parallax upward */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <ParallaxY speed={60}>
              <span
                className="font-display font-black leading-none text-white block"
                style={{ fontSize: "clamp(7rem, 20vw, 16rem)", opacity: 0.025 }}
              >
                START
              </span>
            </ParallaxY>
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
            <FadeIn>
              <div
                className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 rounded-full px-4 py-1.5 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
                <span className="font-body text-xs text-white/60">
                  {t.cta.badge}
                </span>
              </div>

              <h2 className="font-body font-black text-4xl md:text-6xl text-white mb-5 leading-[1.08]">
                {t.cta.title}
              </h2>
              <p className="text-white/40 font-body max-w-lg mx-auto mb-10 leading-relaxed">
                {t.cta.body}
              </p>

              {/* Trust stats */}
              <div className="flex items-stretch justify-center divide-x divide-x-reverse divide-white/10 mb-11">
                {t.cta.stats.map((s) => (
                  <div key={s.label} className="px-6 sm:px-8">
                    <div className="font-display font-black text-2xl md:text-3xl text-white">
                      {s.num}
                    </div>
                    <div className="font-body text-white/40 text-xs mt-1">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="flex items-center justify-center gap-3 flex-wrap mb-12">
                <a
                  href="https://t.me/melina_support"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#1a1714] font-body font-bold px-8 py-4 rounded-2xl hover:bg-white/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Send size={17} />
                  {t.cta.telegram}
                </a>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white/70 hover:text-white font-body font-semibold px-7 py-4 rounded-2xl transition-all text-sm hover:scale-[1.02] active:scale-[0.98]"
                >
                  {t.cta.allCourses}
                  <Forward size={15} />
                </Link>
              </div>

              {/* Infinity course quick cards */}
              <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto text-start">
                {videos.slice(0, 2).map((c) => (
                  <Link
                    key={c.id}
                    href={`/courses/${c.slug}`}
                    className="group bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-[#7c5cfc]/40 rounded-2xl p-5 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="font-body font-bold text-white text-sm">{c.title}</span>
                      <Next
                        size={16}
                        className="text-white/30 group-hover:text-white/70 transition-colors flex-shrink-0"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-[#a78bfa]">
                        {formatPrice(c.price, lang)}
                      </span>
                      {c.originalPrice && (
                        <span className="text-white/30 text-xs line-through font-body">
                          {formatPrice(c.originalPrice, lang)}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ─── Contact ─── */}
        <section id="contact" className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#8b5cf6] mb-3">
                {t.notify.kicker}
              </div>
              <h2 className="font-body font-black text-3xl md:text-4xl text-[#1a1714] leading-[1.3] mb-3">
                {t.notify.title}
              </h2>
              <p className="text-[#6b6560] font-body leading-relaxed max-w-md mx-auto">
                {t.notify.body}
              </p>
            </div>
          </FadeIn>

          {/* فرم خبرِ تخفیف؛ مدل سه‌بعدیِ کنارش برداشته شد چون سنگین‌ترین اسکریپتِ صفحه بود */}
          <div className="max-w-xl mx-auto">
            <DiscountNotifyForm />
          </div>
        </section>

        {/* ─── ابزارهای رایگان ─── */}
        <ToolsSection lang={lang} />

      </main>
      <Footer />
    </>
  );
}
