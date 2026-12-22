import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Clock,
  Users,
  Layers,
  Check,
  ChevronLeft,
  Calendar,
  Star,
  Palette,
  Search,
  Award,
  ShieldCheck,
  Send,
  ExternalLink,
  User,
  GraduationCap,
  MessageSquareQuote,
  BadgeCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Breadcrumbs } from "@/components/PageHero";
import BuyButton from "@/components/BuyButton";
import WorkshopLanding from "@/components/WorkshopLanding";
import CourseHeroVisual from "@/components/CourseHeroVisual";
import FadeIn from "@/components/FadeIn";
import ParallaxY from "@/components/ParallaxY";
import { courses, formatPrice, formatStudents, courseTypeLabel, featuredProjects } from "@/lib/mock-data";
import { contentFor, disciplineOf, uiVsUxFor, guaranteesFor } from "@/lib/course-content";
import { langAlternates, resolveLang } from "@/lib/i18n";
import { COURSE } from "@/lib/i18n/dict/course";
import { localizeCourse, LEVEL_EN } from "@/lib/i18n/content/courses";
import { getCurrentCampaign } from "@/lib/campaign.server";
import { applyCampaignPrice } from "@/lib/campaign";
import { localizeProjects } from "@/lib/i18n/content/projects";
import type { Metadata } from "next";
import type { Course, FAQ } from "@/lib/mock-data";
import { JsonLd, ORG_ID, PERSON_ID, absoluteUrl } from "@/lib/seo";
import { getGraduates } from "@/lib/graduates";
import {
  formatOf,
  trackOf,
  markOf,
  weeklyPlanFor,
  planTaskCount,
  alternativeSlug,
  type Format,
} from "@/lib/course-detail";
import HowItRuns from "@/components/course-detail/HowItRuns";
import WeeklyPlan from "@/components/course-detail/WeeklyPlan";
import NotForYou from "@/components/course-detail/NotForYou";
import FormatTable, { type FormatColumn } from "@/components/course-detail/FormatTable";
import { COURSE_SEO } from "@/lib/course-seo";
import StickyBuyBar from "@/components/course-detail/StickyBuyBar";

/**
 * پرسش‌های تازه‌ی صفحه که از قالبِ دوره درمیان (پرداخت، منتور، برنامه).
 * پرسشی که خودِ دوره در mock-data داره تکرار نمی‌شه.
 */
function extraFaqs(course: Course, lang: "fa" | "en", format: Format): FAQ[] {
  const f = COURSE[lang].detail.faq;
  const n = (v: number) => (lang === "fa" ? String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : String(v));
  const out: FAQ[] = [];
  if (format === "mentor") {
    const weeks = weeklyPlanFor(course) ?? [];
    out.push(f.mentorWhat);
    if (weeks.length) out.push({ q: f.planWhat.q, a: f.planWhat.a(n(weeks.length), n(planTaskCount(weeks))) });
    out.push(f.binge);
  } else if (format === "infinity") {
    out.push(f.where, f.support, f.updates);
  } else {
    out.push(f.videoMentor, f.videoGroup, f.videoAccess);
  }
  if (!course.comingSoon) out.push(f.refund, f.payment);
  const have = new Set(course.faqs.map((x) => x.q));
  return out.filter((x) => !have.has(x.q)).map((x) => ({ q: x.q, a: x.a }));
}

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang: rawLang } = await params;
  const found = courses.find((c) => c.slug === slug);
  if (!found) return {};
  const lang = resolveLang(rawLang);
  const course = localizeCourse(found, lang);
  const brand = lang === "fa" ? "مدرسه دیزاین ملینا" : "Melina Design School";
  const seo = COURSE_SEO[slug]?.[lang];
  const title = seo?.title ?? `${course.title} | ${brand}`;
  const description = seo?.description ?? course.description;
  return {
    title,
    description,
    keywords: course.tags,
    alternates: langAlternates(`/courses/${slug}`, lang),
    openGraph: {
      title,
      description,
      type: "website",
      locale: lang === "fa" ? "fa_IR" : "en_US",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: course.title }],
    },
  };
}

/**
 * Course و FAQPage برای گوگل و موتورهای هوش مصنوعی. قیمت به ریال
 * (کد ISO ایران IRR) گزارش می‌شه چون «تومان» کد ارزی نداره.
 */
function courseLd(course: Course, lang: "fa" | "en", faqs: FAQ[] = course.faqs) {
  const url = absoluteUrl(`/courses/${course.slug}`);
  const hours = course.durationHours ?? course.videoHours + course.mentoringHours;
  const format = formatOf(course);
  // هر دو قالبِ هدایت‌شده هفتگی‌ان: بی‌نهایت ۱۰ هفته، ویدیویی + منتور ۸ هفته (planner.ts)
  const weeks = format === "infinity" ? 10 : format === "mentor" ? weeklyPlanFor(course)?.length ?? 0 : 0;
  return {
    "@graph": [
      {
        "@type": "Course",
        "@id": `${url}#course`,
        name: COURSE_SEO[course.slug]?.[lang].h1 ?? course.title,
        alternateName: course.subtitle,
        description: course.longDescription || course.description,
        url,
        inLanguage: "fa",
        provider: { "@id": ORG_ID },
        instructor: { "@id": PERSON_ID },
        educationalLevel: course.level,
        keywords: course.tags.join(", "),
        teaches: course.learningOutcomes,
        ...(course.students > 0 && { totalHistoricalEnrollment: course.students }),
        // مالک تأیید کرد: همه‌ی دوره‌ها (ویدیویی‌ها هم) گواهی دارن
        ...(!course.comingSoon && {
          educationalCredentialAwarded: lang === "fa" ? "گواهی پایان دوره با کد استعلام" : "Certificate of completion with a verification code",
        }),
        ...(course.topics.length > 0 && {
          syllabusSections: course.topics.map((t) => ({
            "@type": "Syllabus",
            name: t.title,
            description: t.description,
          })),
        }),
        hasCourseInstance: {
          "@type": "CourseInstance",
          // «آفلاین» یعنی ویدیوی ضبط‌شده بدون منتورینگ، نه کلاس حضوری
          courseMode: "Online",
          ...(hours > 0 && { courseWorkload: `PT${hours}H` }),
          // دوره‌ی فقط‌ویدیویی برنامه‌ی زمانی نداره؛ courseWorkload بالا براش کافیه
          ...(weeks > 0 && {
            courseSchedule: { "@type": "Schedule", repeatFrequency: "Weekly", repeatCount: weeks },
          }),
          instructor: { "@id": PERSON_ID },
        },
        ...(!course.comingSoon && course.price > 0 && {
          offers: {
            "@type": "Offer",
            category: "Paid",
            price: course.price * 10,
            priceCurrency: "IRR",
            availability: "https://schema.org/InStock",
            url,
          },
        }),
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              inLanguage: lang,
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };
}

const colorMap: Record<string, { bg: string; badge: string; accent: string }> = {
  "ui-infinity": { bg: "#FFF0EE", badge: "#FECACA", accent: "#dc2626" },
  "ux-infinity": { bg: "#EEF3FF", badge: "#BFDBFE", accent: "#1d4ed8" },
  "ui-offline":  { bg: "#FFF5F5", badge: "#FEE2E2", accent: "#ef4444" },
  "ux-offline":  { bg: "#F0F4FF", badge: "#DBEAFE", accent: "#2563eb" },
  "prompt-to-product": { bg: "#FBF0EA", badge: "#F3D9C7", accent: "#C2410C" },
};

// بنرهای عکسی جای خودشون رو به <CourseHeroVisual> دادن (تصویر گرافیکیِ ساخته‌شده).
// فایل‌های banner-*.jpg هنوز در public/images هستن اگه خواستی برگردی.

export default async function CourseDetailPage({ params }: Props) {
  const { slug, lang: rawLang } = await params;
  // زبان از مسیر میاد نه از هدر، تا صفحه ایستا ساخته بشه
  const lang = resolveLang(rawLang);
  const t = COURSE[lang];
  const num = (n: number | string) =>
    lang === "fa" ? String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : String(n);

  const found = courses.find((c) => c.slug === slug);
  if (!found) notFound();
  const { campaign, now } = await getCurrentCampaign();
  const original = applyCampaignPrice(found, campaign, now);
  const course = localizeCourse(original, lang);

  // این دوره صفحهٔ فروشِ اختصاصی خودش را دارد؛ بقیه با قالب استاندارد می‌آیند
  if (slug === "prompt-to-product") {
    return (
      <>
        <Navbar />
        <JsonLd data={courseLd(course, lang)} />
        <WorkshopLanding course={course} />
        <Footer />
      </>
    );
  }

  const color = colorMap[slug] ?? colorMap["ui-infinity"];
  const discipline = markOf(slug);
  const format = formatOf(course);
  const track = trackOf(slug);
  const weeks = weeklyPlanFor(course);
  const faqs = [...course.faqs, ...extraFaqs(course, lang, format)];

  // نسخه‌ی دیگه‌ی همین رشته فقط برای UI و UX معنی داره. قبلاً پرتفولیو و
  // پروتوتایپ خودشون رو به‌عنوان «نسخه‌ی دیگه» لینک می‌دادن.
  const counterpartSlug = !track
    ? null
    : course.type === "infinity"
      ? slug.replace("-infinity", "-offline")
      : slug.replace("-offline", "-infinity");
  const counterpartRaw = counterpartSlug ? courses.find((c) => c.slug === counterpartSlug) : undefined;
  const counterpartFa = counterpartRaw && applyCampaignPrice(counterpartRaw, campaign, now);
  const counterpart = counterpartFa && localizeCourse(counterpartFa, lang);

  const discountPct = course.originalPrice
    ? Math.round((1 - course.price / course.originalPrice) * 100)
    : null;

  // محتوای معرفی رشته / پیش‌نیاز / مسیر یادگیری بر اساس رشته‌ی دوره
  const content = contentFor(slug, lang);
  const uiVsUx = uiVsUxFor(lang);
  const guarantees = guaranteesFor(lang);
  const focus = disciplineOf(slug); // UI | UX | SKILL — کارت مرتبط هایلایت می‌شه
  const projects = localizeProjects(featuredProjects, lang).slice(0, 3);

  // مالک تأیید کرد که خریدارهای پرتفولیو و پروتوتایپ هم گواهی می‌گیرن.
  // تعداد فارغ‌التحصیل‌ها (graduates) همچنان فقط برای UI و UX شمرده می‌شه.
  const showCertificate = true;
  const shownGuarantees = guarantees;
  // کش‌شده (یک ساعت)، نه per-request؛ صفحه ایستا می‌مونه
  const graduates = track
    ? (await getGraduates()).filter((g) => g.track === track.toUpperCase()).length
    : 0;

  const altSlug = alternativeSlug(course);
  const altRaw = altSlug ? courses.find((c) => c.slug === altSlug) : undefined;
  const alt = altRaw && { href: `/courses/${altRaw.slug}`, title: localizeCourse(altRaw, lang).title };

  // ستون‌های جدول قالب‌ها: هم‌رشته‌ی همین دوره اگه UI/UX باشه، وگرنه UI
  const priceOf = (s: string) => {
    const c = courses.find((x) => x.slug === s);
    return c ? applyCampaignPrice(c, campaign, now).price : undefined;
  };
  const base = track ?? "ui";
  const videoPrices = courses
    .filter((c) => formatOf(c) === "video" && !c.comingSoon)
    .map((c) => applyCampaignPrice(c, campaign, now).price);
  const formatColumns: FormatColumn[] = [
    { format: "infinity" as const, slug: `${base}-infinity`, price: priceOf(`${base}-infinity`) },
    { format: "mentor" as const, slug: `${base}-offline`, price: priceOf(`${base}-offline`) },
    {
      format: "video" as const,
      slug: format === "video" ? slug : "portfolio",
      price: videoPrices.length ? Math.min(...videoPrices) : undefined,
      from: format !== "video" || videoPrices.length > 1,
    },
  ]
    .filter((c) => c.price !== undefined)
    .map((c) => ({
      format: c.format,
      href: `/courses/${c.format === format ? slug : c.slug}`,
      price:
        c.format === format
          ? formatPrice(course.price, lang)
          : "from" in c && c.from
            ? t.detail.compare.from(formatPrice(c.price!, lang))
            : formatPrice(c.price!, lang),
    }));

  return (
    <>
      <Navbar />
      <JsonLd data={courseLd(course, lang, faqs)} />
      <main className="flex-1 pt-[var(--nav-h)]">

        {/* ── Hero ── */}
        <section style={{ backgroundColor: color.bg }} className="dot-bg py-20 relative overflow-hidden">
          {/* big decorative discipline word */}
          <div className="absolute inset-0 flex items-center justify-start pointer-events-none select-none overflow-hidden">
            <ParallaxY speed={55}>
              <span
                className="font-display font-black leading-none block"
                style={{
                  fontSize: "clamp(9rem, 26vw, 20rem)",
                  color: color.accent,
                  opacity: 0.05,
                  marginRight: "-1rem",
                }}
              >
                {discipline}
              </span>
            </ParallaxY>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
            <Breadcrumbs
              className="mb-10"
              crumbs={[{ href: "/courses", label: lang === "fa" ? "دوره‌ها" : "Courses" }, { label: course.title }]}
            />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              <div className="lg:col-span-3">
                {/* Banner — full square image, no crop */}
                <CourseHeroVisual
                  mark={discipline}
                  subtitle={course.subtitle}
                  color={color}
                  videoHours={course.videoHours}
                  tags={course.tags}
                  lang={lang}
                />

                {/* Eyebrow chips */}
                <div className="flex items-center gap-2.5 mb-5 flex-wrap">
                  <span
                    className="text-[11px] font-display font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                    style={{ backgroundColor: color.badge, color: color.accent }}
                  >
                    {courseTypeLabel(course, lang)}
                  </span>
                  <span className="text-[#c9c2b8] font-body text-xs select-none">·</span>
                  <span className="text-[#6b6560] font-body text-xs">
                    {lang === "fa" ? course.level : LEVEL_EN[course.level] ?? course.level}
                  </span>

                  {/* تعداد دانشجو، به‌جای اینکه لای ردیف آمار گم بشه، چیپ مستقل
                      خودش رو داره. دوره‌ی تازه هنوز دانشجو نداره پس چیپ نمیاد. */}
                  {course.students > 0 && (
                    <span
                      className="inline-flex items-center gap-1.5 text-[12px] font-body font-bold px-3 py-1 rounded-full border"
                      style={{
                        color: color.accent,
                        borderColor: color.accent + "33",
                        backgroundColor: color.accent + "0f",
                      }}
                    >
                      <User size={12} />
                      {formatStudents(course.students, lang)} {t.students}
                    </span>
                  )}
                </div>

                {/* Label */}
                <div
                  className="font-display text-[10px] font-bold tracking-[0.22em] uppercase mb-2"
                  style={{ color: color.accent }}
                >
                  {course.subtitle}
                </div>

                <h1 className="font-body font-black text-4xl md:text-5xl text-[#1a1714] leading-[1.25] mb-5">
                  {COURSE_SEO[slug]?.[lang].h1 ?? course.title}
                </h1>
                <p className="text-[#6b6560] font-body text-base leading-relaxed mb-8 max-w-lg">
                  {course.longDescription}
                </p>

                {/* Stats row */}
                <div className="flex flex-wrap items-center gap-y-2 mb-8">
                  {[
                    { label: t.videoHours(num(course.videoHours)), icon: <Clock size={13} /> },
                    course.type === "infinity"
                      ? { label: t.mentoringHours(num(course.mentoringHours)), icon: <Users size={13} /> }
                      : { label: t.support(num(course.supportMonths)), icon: <Calendar size={13} /> },
                    { label: t.projects(num(course.projects)), icon: <Layers size={13} /> },
                  ].map((s, i, arr) => (
                    <span key={i} className="flex items-center">
                      <span className="flex items-center gap-1.5 text-sm font-body text-[#6b6560]">
                        <span style={{ color: color.accent }}>{s.icon}</span>
                        {s.label}
                      </span>
                      {i < arr.length - 1 && (
                        <span className="mx-4 text-[#d4cdc5] select-none">·</span>
                      )}
                    </span>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-body px-2.5 py-1 rounded-full bg-white/70 border border-[#e8e2d9] text-[#6b6560]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* ── Purchase Card ── */}
              <div className="lg:col-span-2">
                <div id="buy-card" className="bg-white rounded-3xl border border-[#e8e2d9] p-7 sticky top-24 shadow-sm">
                  <div className="mb-5">
                    {course.originalPrice && (
                      <div className="font-body text-sm text-[#a09990] line-through mb-0.5">
                        {formatPrice(course.originalPrice, lang)}
                      </div>
                    )}
                    <div className="font-body font-black text-3xl text-[#1a1714]">
                      {formatPrice(course.price, lang)}
                    </div>
                    {discountPct && (
                      <span className="inline-flex items-center gap-1 mt-1.5 text-[11px] font-body font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600">
                        {t.discount(num(discountPct))}
                      </span>
                    )}
                  </div>

                  <BuyButton
                    slug={slug}
                    title={course.title}
                    price={course.price}
                    originalPrice={course.originalPrice}
                    comingSoon={course.comingSoon}
                    externalUrl={course.externalUrl}
                  />
                  {/* وقتی ثبت‌نام باز نیست، پیامِ «به پشتیبانی پیام بده» گمراه‌کننده‌ست
                      چون هنوز چیزی برای ثبت‌نام نیست؛ خودِ دکمه تاریخ رو توضیح می‌ده. */}
                  {!course.comingSoon && (
                    <p className="text-center text-[#a09990] text-xs font-body mb-6">
                      {t.supportNote}
                    </p>
                  )}
                  {course.comingSoon && <div className="mb-6" />}

                  {course.features.length > 0 && (
                    <div className="space-y-2.5 pt-5 border-t border-[#f0ebe4]">
                      {course.features.map((item) => (
                        <div key={item} className="flex items-start gap-2.5 text-sm font-body text-[#6b6560]">
                          <Check size={13} className="text-[#7c5cfc] flex-shrink-0 mt-0.5" />
                          {item}
                        </div>
                      ))}
                    </div>
                  )}

                  {counterpart && (
                    <div className="mt-6 pt-5 border-t border-[#f0ebe4]">
                      <p className="text-[#a09990] text-xs font-body mb-2">
                        {course.type === "infinity" ? t.counterpart.offline : t.counterpart.infinity}
                      </p>
                      <Link
                        href={`/courses/${counterpart.slug}`}
                        className="flex items-center justify-between bg-[#f7f4ef] hover:bg-[#f0ebe4] rounded-xl px-4 py-3 transition-colors group"
                      >
                        <span className="font-body text-sm text-[#1a1714] font-medium">{counterpart.title}</span>
                        <span className="font-body text-sm text-[#6b6560] group-hover:text-[#1a1714] transition-colors">
                          {formatPrice(counterpart.price, lang)}
                        </span>
                      </Link>
                    </div>
                  )}

                  {/* شواهدی که همین الان روی سایت هست: مدرک‌های صادرشده، نظرها، نمونه‌کار */}
                  <div className="mt-6 pt-5 border-t border-[#f0ebe4]">
                    <p className="text-[#a09990] text-xs font-body mb-2.5">{t.detail.trust.title}</p>
                    <ul className="space-y-1.5">
                      {[
                        graduates > 0 && { href: "/graduates", label: t.detail.trust.graduates(num(graduates)), Icon: GraduationCap },
                        course.testimonials.length > 0 && {
                          href: "#testimonials",
                          label: t.detail.trust.testimonials(num(course.testimonials.length)),
                          Icon: MessageSquareQuote,
                        },
                        showCertificate && { href: "/certificates", label: t.detail.trust.verify, Icon: BadgeCheck },
                        { href: "/projects", label: t.detail.trust.projects, Icon: Layers },
                      ]
                        .filter((x): x is { href: string; label: string; Icon: typeof Layers } => Boolean(x))
                        .map(({ href, label, Icon }) => (
                          <li key={href}>
                            <Link
                              href={href}
                              className="flex items-center gap-2.5 text-sm font-body text-[#6b6560] hover:text-[#1a1714] transition-colors"
                            >
                              <Icon size={14} className="flex-shrink-0" style={{ color: color.accent }} />
                              <span className="flex-1">{label}</span>
                              <ChevronLeft size={13} className="text-[#c8c2ba] ltr:rotate-180" />
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── این دوره چطوری جلو می‌ره + یه هفته‌ی معمولی ── */}
        <HowItRuns
          format={format}
          lang={lang}
          color={color}
          infinityHref={track ? `/courses/${track}-infinity` : undefined}
        />

        {/* ── برنامه‌ی هفته‌به‌هفته (فقط ویدیویی + منتور) ── */}
        {weeks && <WeeklyPlan weeks={weeks} lang={lang} color={color} />}

        {/* ── Basics: UI/UX چیست؟ ── */}
        <section className="py-20 bg-[#f7f4ef] border-t border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <FadeIn className="max-w-3xl mb-10">
              <div
                className="font-display text-[10px] font-bold tracking-[0.22em] uppercase mb-3"
                style={{ color: color.accent }}
              >
                BASICS
              </div>
              <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] leading-[1.4] mb-4">
                {t.basics.title}
              </h2>
              <p className="font-body text-[#6b6560] leading-relaxed">{content.intro}</p>
            </FadeIn>

            {/* دو کارت مقایسه — کارتِ مرتبط با این دوره هایلایت می‌شه */}
            <div className="grid md:grid-cols-2 gap-5 mb-12">
              {[
                { key: "UI", Icon: Palette, ...uiVsUx.ui },
                { key: "UX", Icon: Search, ...uiVsUx.ux },
              ].map(({ key, Icon, label, question, desc, items }) => {
                const active = focus === key;
                return (
                  <div
                    key={key}
                    className="rounded-3xl p-6 bg-white border transition-colors relative"
                    style={{
                      borderColor: active ? color.accent : "#e8e2d9",
                      boxShadow: active ? `0 18px 40px -22px ${color.accent}` : undefined,
                    }}
                  >
                    {active && (
                      <span
                        className="absolute -top-2.5 end-6 text-[10px] font-body font-bold px-2.5 py-1 rounded-full text-white"
                        style={{ backgroundColor: color.accent }}
                      >
                        {t.basics.focus}
                      </span>
                    )}
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: color.badge, color: color.accent }}
                      >
                        <Icon size={18} />
                      </span>
                      <div>
                        <div className="font-body font-bold text-sm text-[#1a1714]">{label}</div>
                        <div className="font-body text-xs text-[#a09990]">{question}</div>
                      </div>
                    </div>
                    <p className="font-body text-sm text-[#6b6560] leading-relaxed mb-4">{desc}</p>
                    <ul className="flex flex-wrap gap-2">
                      {items.map((it) => (
                        <li
                          key={it}
                          className="text-[11px] font-body text-[#6b6560] bg-[#f7f4ef] border border-[#e8e2d9] px-2.5 py-1 rounded-lg"
                        >
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* این دوره به درد کیا می‌خوره */}
            <div className="max-w-3xl">
              <h3 className="font-body font-bold text-lg text-[#1a1714] mb-5">
                {t.basics.goodFor}
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {content.goodFor.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 bg-white border border-[#e8e2d9] rounded-2xl px-4 py-3"
                  >
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: color.badge, color: color.accent }}
                    >
                      <Check size={12} />
                    </span>
                    <span className="font-body text-sm text-[#6b6560] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* و به درد کیا نمی‌خوره */}
            <NotForYou format={format} slug={slug} lang={lang} alt={alt || undefined} />
          </div>
        </section>

        {/* ── Overview ── (پرتفولیو و پروتوتایپ این سه فهرست رو ندارن؛ بخش خالی نمیاد) */}
        {course.learningOutcomes.length + course.targetAudience.length + course.afterCompletion.length > 0 && (
        <section className="py-20 bg-white border-t border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 max-w-5xl">
              {[
                { ...t.overview[0], items: course.learningOutcomes },
                { ...t.overview[1], items: course.targetAudience   },
                { ...t.overview[2], items: course.afterCompletion  },
              ].map((col, i, arr) => (
                <div
                  key={i}
                  className={[
                    "py-8 md:py-0 md:px-8",
                    i === 0 ? "md:ps-0" : "",
                    i === arr.length - 1 ? "md:pe-0" : "",
                    i < arr.length - 1 ? "border-b md:border-b-0 md:border-e border-[#e8e2d9]" : "",
                  ].join(" ")}
                >
                  {/* Big pale number */}
                  <div
                    className="font-display font-black text-6xl leading-none mb-2 select-none"
                    style={{ color: color.accent, opacity: 0.12 }}
                  >
                    {col.num}
                  </div>
                  <h3 className="font-body font-bold text-sm text-[#1a1714] mb-5 tracking-tight">
                    {col.label}
                  </h3>
                  <ul className="space-y-3">
                    {col.items.map((item, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2.5 text-sm font-body text-[#6b6560] leading-relaxed"
                      >
                        <span
                          className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                          style={{ backgroundColor: color.accent }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* ── Prerequisites ── */}
        <section className="py-16 border-t border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl">
              <div
                className="font-display text-[10px] font-bold tracking-[0.22em] uppercase mb-3"
                style={{ color: color.accent }}
              >
                PREREQUISITES
              </div>
              <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] leading-[1.4] mb-6">
                {t.prerequisites}
              </h2>
              <ul className="space-y-3">
                {content.prerequisites.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: color.badge, color: color.accent }}
                    >
                      <Check size={12} />
                    </span>
                    <span className="font-body text-[#6b6560] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Topics ── */}
        <section className="py-20 border-t border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">

            {/* Section header */}
            <div className="flex items-end justify-between mb-10 max-w-3xl">
              <div>
                <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990] mb-2">
                  CURRICULUM
                </div>
                <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714]">
                  {t.curriculum.title}
                </h2>
              </div>
              <span
                className="font-display font-bold text-sm px-3 py-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: color.badge, color: color.accent }}
              >
                {t.curriculum.chapters(num(course.topics.length))}
              </span>
            </div>

            <div className="max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {course.topics.map((topic, i) => {
                const isProject = topic.title.includes("(Project)");
                return (
                  <div
                    key={i}
                    className="rounded-2xl px-4 py-3.5 flex items-start gap-3 transition-all"
                    style={{
                      backgroundColor: isProject ? color.badge : "white",
                      border: `1px solid ${isProject ? color.accent + "28" : "#e8e2d9"}`,
                    }}
                  >
                    {/* Chapter number */}
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 text-[9px] font-display font-black mt-0.5"
                      style={{
                        backgroundColor: isProject ? color.accent : color.badge,
                        color: isProject ? "white" : color.accent,
                      }}
                    >
                      {i + 1}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-0.5">
                        <span className="font-body text-xs font-semibold text-[#1a1714] leading-snug">
                          {topic.title}
                        </span>
                        {isProject && (
                          <span
                            className="text-[8px] font-display font-black tracking-wider px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: color.accent, color: "white" }}
                          >
                            PROJECT
                          </span>
                        )}
                      </div>
                      <div className="font-body text-[11px] text-[#a09990] leading-relaxed">
                        {topic.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Roadmap ── */}
        <section className="py-20 bg-white border-t border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-10">
              <div
                className="font-display text-[10px] font-bold tracking-[0.22em] uppercase mb-3"
                style={{ color: color.accent }}
              >
                ROADMAP
              </div>
              <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] leading-[1.4] mb-3">
                {t.roadmap.title}
              </h2>
              <p className="font-body text-[#6b6560] leading-relaxed">
                {t.roadmap.body}
              </p>
            </div>

            <div className="relative">
              {/* خط عمودی مسیر */}
              <div className="absolute top-2 bottom-2 start-[19px] w-px bg-[#e8e2d9] hidden sm:block" />
              <div className="space-y-5">
                {content.roadmap.map((step, i) => (
                  <FadeIn key={step.title} delay={i * 0.07}>
                  <div className="flex items-start gap-5 relative">
                    <span
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-display font-black text-sm relative z-10 border-4 border-white"
                      style={{ backgroundColor: color.badge, color: color.accent }}
                    >
                      {num(i + 1)}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="font-body font-bold text-[#1a1714] mb-1">{step.title}</h3>
                      <p className="font-body text-sm text-[#6b6560] leading-relaxed max-w-2xl">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Mentoring (infinity only) ── */}
        {course.type === "infinity" && (
          <section className="py-20 bg-[#1a1714] border-t border-[#e8e2d9] relative overflow-hidden">
            {/* Big decorative 10 */}
            <div
              className="absolute -bottom-10 left-0 font-display font-black leading-none select-none pointer-events-none"
              style={{ fontSize: "clamp(10rem, 28vw, 22rem)", color: "white", opacity: 0.03 }}
            >
              10
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
              <div className="max-w-4xl">
                <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-white/25 mb-4">
                  MENTORING
                </div>

                <div className="flex flex-wrap items-end gap-x-6 gap-y-2 mb-3">
                  <h2 className="font-body font-black text-2xl md:text-3xl text-white">
                    {t.mentoring.title}
                  </h2>
                  <div className="flex items-baseline gap-1 mb-0.5">
                    <span className="font-display font-black text-5xl leading-none" style={{ color: color.accent }}>
                      {t.mentoring.weeksNum}
                    </span>
                    <span className="font-body text-sm text-white/30">{t.mentoring.weeks}</span>
                  </div>
                </div>

                <p className="text-white/40 font-body text-sm mb-10 max-w-lg leading-relaxed">
                  {t.mentoring.body}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {t.mentoring.items.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-2xl p-5 border border-white/8 bg-white/[0.04] hover:bg-white/[0.07] transition-colors"
                    >
                      <div
                        className="font-display font-black text-3xl leading-none mb-4"
                        style={{ color: color.accent, opacity: 0.55 }}
                      >
                        {item.num}
                      </div>
                      <div className="font-body font-bold text-white text-sm mb-1.5">{item.title}</div>
                      <div className="font-body text-xs text-white/35 leading-relaxed">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Testimonials ── */}
        {course.testimonials.length > 0 && (
          <section id="testimonials" className="py-20 bg-[#f7f4ef] border-t border-[#e8e2d9] scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990] mb-3">
                TESTIMONIALS
              </div>
              <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] mb-10">
                {t.testimonials}
              </h2>

              <div className="max-w-3xl space-y-3">
                {/* Featured */}
                <div className="bg-white rounded-3xl p-7 border border-[#e8e2d9] relative overflow-hidden">
                  {/* decorative big quote */}
                  <div
                    className="absolute -top-3 left-5 font-display font-black leading-none select-none pointer-events-none"
                    style={{ fontSize: "7rem", color: color.accent, opacity: 0.06 }}
                  >
                    &ldquo;
                  </div>
                  <div className="relative">
                    <p className="font-body text-base text-[#1a1714] leading-relaxed mb-6 font-medium">
                      {course.testimonials[0].text}
                    </p>
                    <div className="flex items-center justify-between flex-wrap gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-body font-bold flex-shrink-0"
                          style={{ backgroundColor: color.badge, color: color.accent }}
                        >
                          {course.testimonials[0].avatar}
                        </div>
                        <div>
                          <div className="font-body font-bold text-sm text-[#1a1714]">
                            {course.testimonials[0].name}
                          </div>
                          <div className="flex items-center gap-0.5 mt-0.5">
                            {[1,2,3,4,5].map((j) => (
                              <Star
                                key={j}
                                size={10}
                                fill={color.accent}
                                style={{ color: color.accent }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      {course.testimonials[0].outcome && (
                        <span className="text-[11px] font-body font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-600">
                          ✓ {course.testimonials[0].outcome}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Rest */}
                {course.testimonials.length > 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {course.testimonials.slice(1).map((t, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-2xl p-5 border border-[#e8e2d9] flex flex-col gap-4"
                      >
                        <p className="font-body text-sm text-[#6b6560] leading-relaxed flex-1">
                          {t.text}
                        </p>
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <div className="flex items-center gap-2.5">
                            <div
                              className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-body font-bold"
                              style={{ backgroundColor: color.badge, color: color.accent }}
                            >
                              {t.avatar}
                            </div>
                            <span className="font-body text-xs font-semibold text-[#1a1714]">
                              {t.name}
                            </span>
                          </div>
                          {t.outcome && (
                            <span className="text-[10px] font-body font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600">
                              ✓ {t.outcome}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ── Student work ── */}
        {projects.length > 0 && (
          <section className="py-20 bg-white border-t border-[#e8e2d9]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
                <div>
                  <div
                    className="font-display text-[10px] font-bold tracking-[0.22em] uppercase mb-3"
                    style={{ color: color.accent }}
                  >
                    STUDENT WORK
                  </div>
                  <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] leading-[1.4]">
                    {t.work.title}
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-sm font-body text-[#6b6560] hover:text-[#1a1714] border border-[#e8e2d9] hover:border-[#1a1714]/20 px-4 py-2.5 rounded-xl transition-colors"
                >
                  {t.work.all}
                  <ChevronLeft size={14} className="ltr:rotate-180" />
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {projects.map((p) => (
                  <a
                    key={p.id}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-[#f7f4ef] border border-[#e8e2d9] hover:border-[#1a1714]/20 rounded-3xl p-5 transition-all"
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-body font-bold text-[#1a1714] text-sm leading-snug">
                        {p.projectTitle}
                      </h3>
                      <ExternalLink
                        size={14}
                        className="text-[#c8c2ba] group-hover:text-[#1a1714] transition-colors flex-shrink-0 mt-0.5"
                      />
                    </div>
                    <p className="font-body text-xs text-[#a09990] mb-3">{p.studentName}</p>
                    <p className="font-body text-sm text-[#6b6560] leading-relaxed line-clamp-3">
                      {p.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── مقایسه‌ی سه قالب ── */}
        <FormatTable current={format} columns={formatColumns} lang={lang} color={color} />

        {/* ── FAQ ── */}
        <section className="py-20 border-t border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl">
              <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990] mb-3">
                FAQ
              </div>
              <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] mb-10">
                {t.faq}
              </h2>

              <div className="space-y-2">
                {faqs.map((faq, i) => (
                  <details
                    key={i}
                    className="group border border-[#e8e2d9] rounded-2xl overflow-hidden bg-white"
                  >
                    <summary className="flex items-center gap-4 px-5 py-4 cursor-pointer list-none">
                      <span
                        className="font-display font-black text-xs w-5 text-start flex-shrink-0"
                        style={{ color: color.accent, opacity: 0.4 }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-body font-semibold text-sm text-[#1a1714] flex-1">
                        {faq.q}
                      </span>
                      <span
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold transition-transform duration-200 group-open:rotate-45"
                        style={{ backgroundColor: color.badge, color: color.accent }}
                      >
                        +
                      </span>
                    </summary>
                    <div className="px-5 pb-5 pt-2 border-t border-[#f0ebe4]">
                      <p className="font-body text-sm text-[#6b6560] leading-relaxed ps-9">
                        {faq.a}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Certificate ── (دوره‌های فقط‌ویدیویی تا تأیید مالک ادعای گواهی ندارن) */}
        {showCertificate && (
        <section className="py-14 bg-[#1a1714] border-t border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex items-start gap-4 max-w-xl">
                <span className="w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center flex-shrink-0">
                  <Award size={20} />
                </span>
                <div>
                  <h2 className="font-body font-bold text-white text-lg mb-1.5">
                    {t.certificate.title}
                  </h2>
                  <p className="font-body text-white/50 text-sm leading-relaxed">
                    {t.certificate.body}
                  </p>
                </div>
              </div>
              <Link
                href="/certificates"
                className="inline-flex items-center gap-2 bg-white hover:bg-white/90 text-[#1a1714] font-body font-bold text-sm px-6 py-3.5 rounded-2xl transition-colors flex-shrink-0"
              >
                {t.certificate.cta}
                <ChevronLeft size={15} className="ltr:rotate-180" />
              </Link>
            </div>
          </div>
        </section>
        )}

        {/* ── Instructor ── */}
        <section className="py-16 bg-white border-t border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between flex-wrap gap-6 max-w-3xl">
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-body font-bold"
                  style={{ backgroundColor: color.badge, color: color.accent }}
                >
                  {t.instructor.avatar}
                </div>
                <div>
                  <div className="font-display text-[9px] font-bold tracking-[0.2em] uppercase text-[#a09990] mb-0.5">
                    INSTRUCTOR
                  </div>
                  <div className="font-body font-bold text-[#1a1714]">{course.instructor}</div>
                  <div className="text-[#a09990] text-xs font-body">{t.instructor.role}</div>
                </div>
              </div>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 bg-[#f7f4ef] hover:bg-[#f0ebe4] text-[#1a1714] font-body text-sm px-5 py-2.5 rounded-xl transition-colors"
              >
                <ChevronLeft size={14} className="rtl:rotate-180" />
                {t.instructor.all}
              </Link>
            </div>
          </div>
        </section>

        {/* ── Guarantees ── */}
        <section className="py-20 border-t border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-9">
              <div
                className="font-display text-[10px] font-bold tracking-[0.22em] uppercase mb-3"
                style={{ color: color.accent }}
              >
                WHY US
              </div>
              <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] leading-[1.4]">
                {t.guarantees}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {shownGuarantees.map((g, i) => (
                <FadeIn key={g.title} delay={i * 0.07}>
                <div
                  className="bg-white border border-[#e8e2d9] rounded-3xl p-6"
                >
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: color.badge, color: color.accent }}
                  >
                    <ShieldCheck size={18} />
                  </span>
                  <h3 className="font-body font-bold text-sm text-[#1a1714] mb-2">{g.title}</h3>
                  <p className="font-body text-sm text-[#6b6560] leading-relaxed">{g.desc}</p>
                </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="py-20 bg-[#1a1714] border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="font-body font-black text-3xl md:text-4xl text-white leading-[1.3] mb-4">
              {t.finalCta.title}
            </h2>
            <p className="font-body text-white/45 leading-relaxed mb-8 max-w-lg mx-auto">
              {t.finalCta.body}
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <a
                href="https://t.me/melina_support"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-white/90 text-[#1a1714] font-body font-bold px-8 py-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Send size={17} />
                {t.finalCta.telegram}
              </a>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white/70 hover:text-white font-body font-semibold px-7 py-4 rounded-2xl transition-all text-sm"
              >
                {t.finalCta.compare}
                <ChevronLeft size={15} className="ltr:rotate-180" />
              </Link>
            </div>
          </div>
        </section>

        {!course.comingSoon && (
          <StickyBuyBar
            title={course.title}
            price={course.price}
            originalPrice={course.originalPrice}
            watchId="buy-card"
          />
        )}
      </main>
      <Footer />
    </>
  );
}

export async function generateStaticParams() {
  // همه‌ی دوره‌ها پیش‌ساخت می‌شن. قبلاً دوره‌های دارای لینک بیرونی کنار گذاشته
  // می‌شدن، چون کارت‌شون اصلاً به این صفحه نمی‌رسید.
  return courses.map((c) => ({ slug: c.slug }));
}
