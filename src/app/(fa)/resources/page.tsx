import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen, Clock, Download, Lock, Send, Star } from "lucide-react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import AiGuideBanner from "@/components/resources/AiGuideBanner";
import ToolArt, { type ToolArtKey } from "@/components/tools/ToolArt";
import { RESOURCE_CATEGORIES, RESOURCE_COUNT } from "@/lib/resources";
import { LEARN_TRACKS } from "@/lib/learn";
import { trackArt } from "@/lib/learn/art";
import { freeResources, type FreeResource } from "@/lib/mock-data";
import { formatDuration, trackStats } from "@/components/learn/format";
import { JsonLd, absoluteUrl } from "@/lib/seo";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";
const CARD = `group flex flex-col rounded-3xl bg-white border border-[#e8e2d9] p-3 hover:border-[#1a1714] transition-colors ${FOCUS}`;

/** تصویر هر دستهٔ منابع بیرونی */
const CATEGORY_ART: Record<string, ToolArtKey> = {
  "persian-fonts": "fonts-fa",
  "english-fonts": "fonts-en",
  icons: "icons",
  "design-systems": "components",
  "ai-tools": "ai-tools",
  mockups: "mockups",
  illustrations: "illustrations",
  inspiration: "inspiration",
  color: "color",
  "blogs-podcasts": "blogs",
  "ux-learning": "ux-laws",
};

/** منابعی که عکس ندارن با تصویرسازیِ نوع‌شون نشون داده می‌شن */
const freeArt = (r: FreeResource): ToolArtKey =>
  r.icon === "book" ? "book" : r.type === "voice" || r.meta.includes("ویس") ? "voice" : r.type === "course" ? "video" : "book";

export const metadata: Metadata = {
  title: "منابع طراحی | آموزش رایگان، فونت، آیکون، دیزاین سیستم | مدرسه دیزاین ملینا",
  description:
    "همهٔ منابع یک‌جا: آموزش‌های متنی، ویدیو، ویس و فایل‌های رایگان خود مدرسه، به‌اضافهٔ فهرست دست‌چین سایت‌های فونت فارسی و انگلیسی، پک آیکون، دیزاین سیستم، هوش مصنوعی، موکاپ، رفرنس و رنگ.",
  alternates: { canonical: "/resources" },
  keywords: ["منابع طراحی", "منابع رایگان طراحی", "سایت دانلود فونت فارسی", "پک آیکون رایگان", "دیزاین سیستم", "منابع طراحی UI"],
  openGraph: {
    title: "منابع طراحی",
    description: "آموزش‌ها و فایل‌های رایگان مدرسه، و سایت‌هایی که هر طراح باید بشناسه.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "منابع طراحی" }],
  },
};

function SubHead({ title, note, href, link }: { title: string; note: string; href?: string; link?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-5">
      <div>
        <h3 className="font-body font-black text-xl text-[#1a1714]">{title}</h3>
        <p className="font-body text-sm text-[#8a837b] mt-1">{note}</p>
      </div>
      {href && (
        <Link href={href} className={`inline-flex items-center gap-1 font-body text-sm font-bold text-[#5b3fd4] hover:gap-2 transition-all rounded ${FOCUS}`}>
          {link} <ArrowLeft size={14} aria-hidden />
        </Link>
      )}
    </div>
  );
}

function FreeCard({ item, loggedIn }: { item: FreeResource; loggedIn: boolean }) {
  // فایل‌های واقعیِ روی سایت با / شروع می‌شن و ورود می‌خوان (نگهبانش توی proxy.ts هست)؛ بقیه لینک تلگرامن
  const isDirect = item.url?.startsWith("/") ?? false;
  const locked = isDirect && !loggedIn;
  const href = locked ? `/auth/register?callbackUrl=${encodeURIComponent(item.url ?? "/resources")}` : item.url;
  const cta =
    item.cta ?? (item.type === "voice" ? "گوش بده در تلگرام" : item.type === "course" ? "شروع در تلگرام" : "دریافت در تلگرام");

  return (
    <a
      href={href}
      {...(locked ? {} : isDirect ? { download: "" } : { target: "_blank", rel: "noopener noreferrer" })}
      className={CARD}
    >
      {item.image ? (
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F3EEE6]">
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 300px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
      ) : (
        <ToolArt art={freeArt(item)} />
      )}
      <div className="flex flex-col flex-1 px-3 pt-4 pb-3">
        <span className="font-body text-xs text-[#8a837b] mb-2">{item.meta}</span>
        <h4 className="font-body font-black text-[17px] text-[#1a1714] leading-snug mb-2">{item.title}</h4>
        <p className="font-body text-sm text-[#6b6560] leading-7 line-clamp-3 flex-1">{item.description}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-body text-sm font-bold text-[#1a1714]">
          {locked ? (
            <>
              <Lock size={14} aria-hidden /> ثبت‌نام رایگان و دانلود
            </>
          ) : isDirect ? (
            <>
              <Download size={14} aria-hidden /> دانلود رایگان
            </>
          ) : (
            <>
              <Send size={14} aria-hidden /> {cta}
            </>
          )}
        </span>
      </div>
    </a>
  );
}

export default async function ResourcesPage() {
  const loggedIn = !!(await getServerSession(authOptions))?.user;
  const tracks = LEARN_TRACKS.filter((t) => t.chapters.length > 0);
  // فایل‌های دانلودی اول، بعد دوره‌ها و ویس‌ها
  const ours = [...freeResources].sort((a, b) => Number(!!b.image) - Number(!!a.image));

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@type": "CollectionPage",
          name: "منابع طراحی",
          url: absoluteUrl("/resources"),
          inLanguage: "fa",
          hasPart: [
            ...tracks.map((t) => ({ "@type": "Course", name: t.title, url: absoluteUrl(`/learn/${t.slug}`) })),
            ...RESOURCE_CATEGORIES.map((c) => ({
              "@type": "CollectionPage",
              name: c.title,
              url: absoluteUrl(`/resources/${c.slug}`),
            })),
          ],
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero
          path="/resources"
          eyebrow="RESOURCES"
          title="منابع"
          body={`هرچی برای یادگیری و کار لازم داری، یک‌جا: آموزش‌ها و فایل‌های رایگان خود مدرسه، و ${toFa(RESOURCE_COUNT)} سایتی که خودمون استفاده می‌کنیم در ${toFa(RESOURCE_CATEGORIES.length)} دسته.`}
          art="resources"
        />

        {/* ویژه: منابع آموزشی خودِ مدرسه */}
        <section id="ours" className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 relative scroll-mt-24">
          <div className="rounded-[32px] bg-[#f3efff] border border-[#e0d6ff] p-5 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1714] text-white font-body text-xs font-bold px-3 py-1.5">
                <Star size={12} className="fill-[#F2B134] text-[#F2B134]" aria-hidden /> ویژه
              </span>
              <span className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#5b3fd4]">MADE BY MELINA</span>
            </div>
            <h2 className="font-body font-black text-2xl md:text-4xl text-[#1a1714] leading-snug mb-3">منابع آموزشی ما</h2>
            <p className="font-body text-[#4a4540] leading-8 max-w-2xl mb-10">
              چیزهایی که خودمون نوشتیم و ضبط کردیم: دوره‌های متنی فصل‌به‌فصل، ویدیو و ویس، و فایل‌های آماده. همه رایگان.
            </p>

            <SubHead title="آموزش متنی" note="فصل‌به‌فصل، با مثال و تمرین آخر هر درس" href="/learn" link="همهٔ آموزش‌های متنی" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              {tracks.map((t) => {
                const st = trackStats(t);
                return (
                  <Link key={t.slug} href={`/learn/${t.slug}`} className={CARD}>
                    <ToolArt art={trackArt(t.slug)} />
                    <div className="flex flex-col flex-1 px-3 pt-4 pb-3">
                      <span className="font-body text-xs font-bold mb-2" style={{ color: t.accent }}>
                        {t.level}
                      </span>
                      <h4 className="font-body font-black text-[17px] text-[#1a1714] leading-snug mb-2">{t.title}</h4>
                      <p className="font-body text-sm text-[#6b6560] leading-7 line-clamp-2 flex-1">{t.summary}</p>
                      <div className="mt-4 flex items-center gap-4 font-body text-xs text-[#6b6560]">
                        <span className="inline-flex items-center gap-1">
                          <BookOpen size={13} aria-hidden /> {toFa(st.lessons)} درس
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={13} aria-hidden /> {formatDuration(st.minutes)}
                        </span>
                        <ArrowLeft size={15} className="ms-auto text-[#1a1714] group-hover:-translate-x-1 transition-transform" aria-hidden />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            <SubHead title="ویدیو، ویس و فایل" note="فایل‌ها با حساب رایگان دانلود می‌شن؛ بقیه روی کانال تلگرامه" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ours.map((item) => (
                <FreeCard key={item.id} item={item} loggedIn={loggedIn} />
              ))}
              <Link href="/checklist" className={CARD}>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F3EEE6]">
                  <Image
                    src="/images/checklist-hero.jpg"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 300px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col flex-1 px-3 pt-4 pb-3">
                  <span className="font-body text-xs text-[#8a837b] mb-2">چک‌لیست · روی سایت</span>
                  <h4 className="font-body font-black text-[17px] text-[#1a1714] leading-snug mb-2">چک‌لیست یادگیری از صفر</h4>
                  <p className="font-body text-sm text-[#6b6560] leading-7 line-clamp-3 flex-1">
                    نقشهٔ راه یادگیری طراحی محصول، قدم‌به‌قدم. ببین چی در انتظارته و کجای مسیری.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-body text-sm font-bold text-[#1a1714]">
                    ببین <ArrowLeft size={14} aria-hidden />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* منابع بیرونی، دسته‌بندی‌شده */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-20">
          <AiGuideBanner className="mb-14" />
          <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#7c5cfc] mb-3">FROM THE WEB</div>
          <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] mb-3">منابع دست‌چین از وب</h2>
          <p className="font-body text-[#4a4540] leading-8 max-w-2xl mb-8">
            سایت‌هایی که هر طراح باید بشناسه. برای هر کدوم نوشتیم به چه دردی می‌خوره.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RESOURCE_CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/resources/${c.slug}`} className={CARD}>
                <ToolArt art={CATEGORY_ART[c.slug] ?? "resources"} />
                <div className="flex flex-col flex-1 px-3 pt-4 pb-3">
                  <span className="font-body text-xs text-[#8a837b] mb-2">{toFa(c.items.length)} منبع</span>
                  <h3 className="font-body font-black text-[17px] text-[#1a1714] leading-snug mb-2">{c.title}</h3>
                  <p className="font-body text-sm text-[#6b6560] leading-7 flex-1">{c.short}</p>
                  <p className="font-display text-xs text-[#a09990] leading-relaxed mt-3 line-clamp-1" dir="auto">
                    {c.items.map((i) => i.name).join("، ")}
                  </p>
                </div>
              </Link>
            ))}
            <div className="flex flex-col justify-between rounded-3xl bg-[#1a1714] p-7 text-white">
              <div>
                <h3 className="font-body font-black text-[17px] mb-3">منبع خوبی می‌شناسی؟</h3>
                <p className="font-body text-sm text-white/65 leading-7">
                  اگه جاش این‌جاست، بهمون بگو. سایت‌هایی که فونت تجاری رو بدون مجوز پخش می‌کنن عمداً در این فهرست نیستن.
                </p>
              </div>
              <a
                href="https://t.me/melina_support"
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-flex items-center gap-1.5 self-start rounded-xl bg-white text-[#1a1714] font-body text-sm font-bold px-4 py-2.5 hover:bg-[#f1ece5] transition-colors ${FOCUS}`}
              >
                <Send size={14} aria-hidden /> پیام در تلگرام
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
