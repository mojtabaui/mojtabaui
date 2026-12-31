import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ChevronLeft, ExternalLink, Infinity as InfinityIcon, Layers, ListTree, PlayCircle, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RobotypeEnroll from "@/components/robotype/RobotypeEnroll";
import { MISSIONS, EPISODE_COUNT } from "@/lib/odyssey";
import {
  PROJECTS,
  ROBOTYPE_FAQ,
  ROBOTYPE_PRICE,
  ROBOTYPE_STUDENTS,
  SLIDES,
  TOOLS,
  topicCount,
} from "@/lib/ai7-curriculum";
import { getRobotypeOffer } from "@/lib/campaign.server";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";

/*
 * صفحهٔ تکیِ دورهٔ روبوتایپ، کنار بقیهٔ دوره‌ها در /courses.
 * صفحهٔ معرفیِ سینمایی (/robotype) سر جاشه؛ این یکی خلاصه و سرراسته:
 * قیمت، سرفصل کامل، پروژه، ابزارها و سؤال‌ها. همهٔ داده‌ها از همون
 * فایل‌های صفحهٔ معرفی میاد تا دو صفحه هیچ‌وقت با هم اختلاف پیدا نکنن.
 * پالت مثل صفحهٔ معرفی تک‌رنگه: مشکی، کرم، خاکستری.
 */

const URL = "/courses/robotype";
const TITLE = "دورهٔ روبوتایپ: طراحی محصول AI-Native";
const DESCRIPTION =
  "آموزش طراحی با هوش مصنوعی در دورهٔ روبوتایپ مدرسه دیزاین ملینا: هشت فصل از اولین پرامپت تا محصولی که خودت می‌سازی و منتشر می‌کنی. کار با Claude، ChatGPT، Codex و Figma AI روی یک پروژهٔ واقعی، با دسترسی همیشگی.";

// قیمت کمپین توی صفحه پخته می‌شه؛ با این بازه بعد از پایان کمپین خودش برمی‌گرده
export const revalidate = 1800;

export const metadata: Metadata = {
  title: `${TITLE} | مدرسه دیزاین ملینا`,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  keywords: ["دوره طراحی با هوش مصنوعی", "آموزش طراحی با هوش مصنوعی", "طراحی سایت با هوش مصنوعی", "طراحی محصول با هوش مصنوعی", "روبوتایپ", "ROBOTYPE", "AI Native Product Design", "آموزش Claude برای طراح", "Figma AI"],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "fa_IR",
    url: URL,
    images: [{ url: "/images/robotype-poster.webp", width: 900, height: 1350, alt: "دورهٔ روبوتایپ" }],
  },
};

const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f8a82]";

const NIGHT = "#0a0908";
const NIGHT_INK = "#f4efe8";

/** سه پرده روی هشت فصل، مثل صفحهٔ معرفی */
const ACTS = [
  { range: "فصل ۱ و ۲", t: "فهمیدن", d: "AI و ابزارهاش چطور کار می‌کنن، کجا خوب جواب می‌دن و کجا ممکنه گولت بزنن." },
  { range: "فصل ۳ تا ۶", t: "ساختن", d: "تجربه، ایجنت، رابط و تیمی از ایجنت‌ها؛ AI از دستیار ساده می‌شه بخشی از فرایند طراحی." },
  { range: "فصل ۷ و ۸", t: "منتشر کردن", d: "کد، انتشار و تموم کردن پروژه؛ چیزی که آدرس داره و می‌شه لینکش رو فرستاد. بعدش هم یک سایت سه‌بعدی." },
];

const STEPS = [
  { t: "کارت‌به‌کارت کن", d: "دکمهٔ ثبت‌نام رو بزن؛ مبلغ و شماره کارت همون‌جا نوشته شده." },
  { t: "مشخصاتت رو بفرست", d: "اسم، ایمیل، موبایل و تصویر رسید رو توی تلگرام برای پشتیبانی بفرست." },
  { t: "دسترسی باز می‌شه", d: "هر هشت فصل از همون لحظه در دسترسن." },
];

function SectionHead({ eyebrow, title, lede }: { eyebrow: string; title: string; lede?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#8f8a82] mb-3" dir="ltr">
        {eyebrow}
      </div>
      <h2 className="font-body font-black text-2xl md:text-[34px] text-[#1a1714] leading-snug mb-3">{title}</h2>
      {lede && <p className="font-body text-[#6b6560] leading-8">{lede}</p>}
    </div>
  );
}

export default async function RobotypeCoursePage() {
  const offer = await getRobotypeOffer("fa");
  const amount = offer?.amount ?? ROBOTYPE_PRICE;
  const topics = MISSIONS.reduce((n, m) => n + topicCount(m.no), 0);
  const project = PROJECTS.fa;
  const tools = TOOLS.fa;
  const slides = SLIDES.fa;
  const faq = ROBOTYPE_FAQ.fa;

  const facts = [
    { icon: Layers, v: fa(MISSIONS.length), l: "فصل" },
    { icon: PlayCircle, v: fa(EPISODE_COUNT), l: "درس" },
    { icon: ListTree, v: fa(topics), l: "زیرسرفصل" },
    { icon: Users, v: `${fa(ROBOTYPE_STUDENTS)}+`, l: "دانشجو" },
    { icon: InfinityIcon, v: "همیشگی", l: "دسترسی" },
  ];

  const priceBox = (
    <div className="rounded-3xl bg-[#fffcf6] border border-[#e8e2d9] p-6 sm:p-8">
      <div className="font-body text-sm text-[#6b6560] mb-2">{offer ? offer.title : "قیمت دوره"}</div>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
        <span className="font-display font-black text-4xl text-[#1a1714]">{offer?.price ?? ROBOTYPE_PRICE.toLocaleString("fa-IR")}</span>
        <span className="font-body text-[#6b6560]">تومان</span>
        {offer && (
          <>
            <span className="font-body text-[#a09990] line-through">{ROBOTYPE_PRICE.toLocaleString("fa-IR")}</span>
            <span className="rounded-full bg-[#1a1714] text-white font-body text-xs font-bold px-2.5 py-1">{offer.off}</span>
          </>
        )}
      </div>
      {offer?.seats && (
        <p className="font-body text-sm font-bold text-[#1a1714] leading-7">
          ظرفیت تخفیف: {fa(offer.seats.cap - offer.seats.taken)} از {fa(offer.seats.cap)}، تا آخر {offer.until}
        </p>
      )}
      <p className="font-body text-sm text-[#6b6560] leading-7 mb-6">
        یک‌بار پرداخت، دسترسی همیشگی. فصل‌هایی که بعداً اضافه بشن هم بدون پرداخت اضافه برات باز می‌شن.
      </p>
      <RobotypeEnroll lang="fa" amount={amount} tone="light" />
    </div>
  );

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@type": "Course",
          "@id": absoluteUrl(URL),
          name: "ROBOTYPE — AI Native Product Design",
          alternateName: "دورهٔ روبوتایپ",
          description: DESCRIPTION,
          url: absoluteUrl(URL),
          inLanguage: "fa",
          image: absoluteUrl("/images/robotype-poster.webp"),
          provider: { "@id": ORG_ID },
          offers: {
            "@type": "Offer",
            price: amount,
            priceCurrency: "IRR",
            availability: "https://schema.org/InStock",
            url: absoluteUrl(URL),
            category: "Paid",
          },
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Online",
            courseWorkload: `${MISSIONS.length} chapters`,
          },
          syllabusSections: MISSIONS.map((m) => ({
            "@type": "Syllabus",
            name: m.chapter.en,
            description: m.body.fa,
          })),
        }}
      />
      <main dir="rtl" lang="fa" className="flex-1 pt-[var(--nav-h)] bg-[#FAF6F1] font-body">
        {/* ── هیرو ── */}
        <section data-nav-dark className="relative overflow-hidden" style={{ backgroundColor: NIGHT, color: NIGHT_INK }}>
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.07]"
            style={{ backgroundImage: "radial-gradient(#f4efe8 1px, transparent 1px)", backgroundSize: "18px 18px" }}
            aria-hidden
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-16 lg:pb-20 grid lg:grid-cols-[1fr_340px] gap-12 items-center">
            <div>
              <nav aria-label="مسیر صفحه" className="mb-10">
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#f4efe8]/50">
                  <li>
                    <Link href="/courses" className={`hover:text-[#f4efe8] transition-colors rounded ${FOCUS}`}>
                      دوره‌ها
                    </Link>
                  </li>
                  <li aria-hidden>
                    <ChevronLeft size={14} />
                  </li>
                  <li aria-current="page" className="text-[#f4efe8]/80">
                    روبوتایپ
                  </li>
                </ol>
              </nav>
              <div className="font-display text-[11px] font-bold tracking-[0.26em] uppercase text-[#9b9086] mb-4">
                ROBOTYPE · AI NATIVE PRODUCT DESIGN
              </div>
              <h1 className="font-black text-3xl md:text-[52px] leading-[1.3] mb-5">دورهٔ روبوتایپ</h1>
              <p className="text-lg leading-9 text-[#f4efe8]/70 max-w-2xl mb-8">
                هشت فصل؛ از اولین پرامپت تا محصولی که خودت می‌سازی و منتشر می‌کنی. با Claude، ChatGPT، Codex و Figma AI،
                روی یک پروژهٔ واقعی که فصل‌به‌فصل جلو می‌ره.
              </p>

              <ul className="grid grid-cols-3 sm:grid-cols-5 gap-px rounded-2xl overflow-hidden bg-[#f4efe8]/10 mb-9 max-w-2xl">
                {facts.map((f) => (
                  <li key={f.l} className="bg-[#0a0908] px-3 py-4 text-center">
                    <f.icon size={16} className="mx-auto mb-2 text-[#9b9086]" aria-hidden />
                    <div className="font-black text-lg">{f.v}</div>
                    <div className="text-xs text-[#9b9086]">{f.l}</div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-black text-3xl">{offer?.price ?? ROBOTYPE_PRICE.toLocaleString("fa-IR")}</span>
                    <span className="text-sm text-[#9b9086]">تومان</span>
                  </div>
                  {offer && <div className="text-xs text-[#9b9086] line-through">{ROBOTYPE_PRICE.toLocaleString("fa-IR")}</div>}
                </div>
                <RobotypeEnroll lang="fa" amount={amount} tone="dark" />
              </div>
              <Link
                href="/robotype"
                className={`mt-8 inline-flex items-center gap-1.5 text-sm text-[#f4efe8]/60 hover:text-[#f4efe8] transition-colors rounded ${FOCUS}`}
              >
                صفحهٔ معرفی کامل دوره <ArrowLeft size={14} aria-hidden />
              </Link>
            </div>

            <div className="hidden lg:block">
              <div className="relative aspect-[2/3] rounded-[28px] overflow-hidden ring-1 ring-[#f4efe8]/10 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)] rotate-[2deg]">
                <Image
                  src="/images/robotype-poster.webp"
                  alt="پوستر دورهٔ روبوتایپ"
                  fill
                  priority
                  sizes="340px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── سه پرده ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <SectionHead
            eyebrow="THE ARC"
            title="هشت فصل جلو می‌ریم و آخرش یک محصول واقعی داری"
            lede="هر فصل با یک مسئلهٔ واقعی شروع می‌شه و آخرش یک خروجی داری که می‌شه نشونش داد. ترتیب فصل‌ها اتفاقی نیست؛ هر کدوم روی قبلی ساخته می‌شه."
          />
          <div className="grid md:grid-cols-3 gap-4">
            {ACTS.map((a, i) => (
              <div key={a.t} className="rounded-3xl bg-white border border-[#e8e2d9] p-7">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display font-black text-5xl text-[#1a1714]/10" dir="ltr">
                    0{i + 1}
                  </span>
                  <span className="text-xs text-[#6b6560] rounded-full border border-[#e8e2d9] px-3 py-1">{a.range}</span>
                </div>
                <h3 className="font-black text-xl text-[#1a1714] mb-2">{a.t}</h3>
                <p className="text-[#6b6560] leading-8 text-[15px]">{a.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── سرفصل‌ها ── */}
        <section className="bg-white border-y border-[#e8e2d9]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
            <SectionHead
              eyebrow="SYLLABUS"
              title="سرفصل‌ها"
              lede={`${fa(MISSIONS.length)} فصل، ${fa(EPISODE_COUNT)} درس و ${fa(topics)} زیرسرفصل. اسم درس‌ها انگلیسیه چون اصطلاح تخصصی‌ان؛ توضیح‌ها، ویدیوها و جزوه‌ها فارسی‌ان.`}
            />
            <div className="space-y-3">
              {MISSIONS.map((m, i) => (
                <details key={m.no} className="group rounded-2xl border border-[#e8e2d9] bg-[#FAF6F1] open:bg-white" open={i === 0}>
                  <summary className={`flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6 rounded-2xl ${FOCUS}`}>
                    <span className="font-display font-black text-2xl text-[#1a1714] w-10 shrink-0" dir="ltr">
                      {m.no}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-black text-[#1a1714] text-lg" dir="ltr" style={{ textAlign: "right" }}>
                        {m.chapter.en}
                      </span>
                      <span className="block text-sm text-[#6b6560] mt-0.5">
                        {m.action.fa} · {fa(m.episodes.length)} درس
                        {m.draft ? " · در حال نهایی شدن" : ""}
                      </span>
                    </span>
                    <ChevronLeft size={18} className="shrink-0 text-[#6b6560] transition-transform group-open:-rotate-90" aria-hidden />
                  </summary>
                  <div className="px-5 sm:px-6 pb-6 sm:ps-[4.5rem]">
                    <p className="text-[#4a4540] leading-8 mb-5">{m.body.fa}</p>
                    <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2" dir="ltr">
                      {m.episodes.map((e, j) => (
                        <li key={e.en} className="flex items-center gap-3 text-[14px] text-[#1a1714]">
                          <span className="font-display text-xs text-[#a09990] w-6">{String(j + 1).padStart(2, "0")}</span>
                          {e.en}
                        </li>
                      ))}
                    </ol>
                    {m.demos && (
                      <div className="mt-6">
                        <p className="text-sm font-bold text-[#1a1714] mb-3">نمونه‌های زندهٔ این فصل</p>
                        <ul className="grid sm:grid-cols-2 gap-2">
                          {m.demos.map((d) => (
                            <li key={d.href}>
                              <a
                                href={d.href}
                                target="_blank"
                                rel="noopener"
                                className={`flex h-full items-center gap-3 rounded-xl border border-[#e8e2d9] bg-white p-4 transition-colors hover:border-[#1a1714] ${FOCUS}`}
                              >
                                <span className="min-w-0 flex-1">
                                  <span className="block font-bold text-[#1a1714]">{d.name.fa}</span>
                                  <span className="block text-sm text-[#6b6560] leading-7">{d.what.fa}</span>
                                </span>
                                <ExternalLink size={16} className="shrink-0 text-[#6b6560]" aria-hidden />
                                <span className="sr-only">در تب جدید باز می‌شود</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── اسلایدها ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <SectionHead eyebrow="FROM THE DECK" title={slides.title} lede={slides.lede} />
          <div className="grid sm:grid-cols-2 gap-4">
            {slides.items.map((s) => (
              <figure key={s.src} className="rounded-3xl bg-white border border-[#e8e2d9] p-3">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#f3efe8]">
                  <Image src={s.src} alt={s.cap} fill sizes="(max-width: 640px) 100vw, 600px" className="object-cover" />
                </div>
                <figcaption className="px-2 pt-3 pb-1 text-sm text-[#6b6560]">{s.cap}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ── پروژه ── */}
        <section style={{ backgroundColor: NIGHT, color: NIGHT_INK }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20 grid lg:grid-cols-2 gap-12">
            <div>
              <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#9b9086] mb-3" dir="ltr">
                THE PROJECT
              </div>
              <h2 className="font-black text-2xl md:text-[34px] leading-snug mb-4">{project.title}</h2>
              <p className="text-[#f4efe8]/70 leading-8 mb-8">{project.lede}</p>
              <div className="rounded-3xl border border-[#f4efe8]/10 bg-[#f4efe8]/[0.04] p-6">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-black text-2xl">{project.name}</span>
                  <span className="text-sm text-[#9b9086]">{project.what}</span>
                </div>
                <p className="text-[#f4efe8]/70 leading-8 text-[15px]">{project.body}</p>
              </div>
            </div>
            <div>
              <p className="text-[#f4efe8]/70 leading-8 mb-6">{project.why}</p>
              <div className="text-sm text-[#9b9086] mb-3">چیزهایی که آخر دوره دستته:</div>
              <ul className="flex flex-wrap gap-2">
                {project.out.map((o) => (
                  <li key={o} className="inline-flex items-center gap-1.5 rounded-full border border-[#f4efe8]/15 px-3.5 py-2 text-sm">
                    <Check size={13} className="text-[#9b9086]" aria-hidden /> {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── ابزارها ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <SectionHead eyebrow="TOOLS" title={tools.title} lede={tools.lede} />
          <div className="grid md:grid-cols-3 gap-4">
            {tools.items.map((tool) => (
              <div key={tool.name} className="rounded-3xl bg-white border border-[#e8e2d9] p-7">
                <h3 className="font-black text-xl text-[#1a1714] mb-1">{tool.name}</h3>
                <p className="text-sm text-[#6b6560] mb-5">{tool.role}</p>
                <ul className="space-y-2">
                  {tool.parts.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-[14px] text-[#1a1714]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a1714]/30 shrink-0" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── قیمت، ثبت‌نام، سؤال‌ها ── */}
        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-12">
            <div className="space-y-8 lg:sticky lg:top-28 self-start">
              <SectionHead eyebrow="ENROL" title="ثبت‌نام" />
              {priceBox}
              <ol className="space-y-4">
                {STEPS.map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="w-8 h-8 rounded-full bg-[#1a1714] text-white text-sm font-bold flex items-center justify-center shrink-0">
                      {fa(i + 1)}
                    </span>
                    <span>
                      <span className="block font-bold text-[#1a1714]">{s.t}</span>
                      <span className="block text-sm text-[#6b6560] leading-7">{s.d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <SectionHead eyebrow="FAQ" title="سؤال‌هایی که معمولاً می‌پرسید" />
              <div className="divide-y divide-[#e8e2d9] border-y border-[#e8e2d9]">
                {faq.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#1a1714] rounded ${FOCUS}`}>
                      {f.q}
                      <span className="text-xl text-[#a09990] transition-transform group-open:rotate-45" aria-hidden>
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[#6b6560] leading-8 text-[15px]">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
