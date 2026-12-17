import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero, { HeroArtStack } from "@/components/PageHero";
import { DetailCta, H2 } from "@/components/detail/Detail";
import ResourceCard from "@/components/resources/ResourceCard";
import CopyButton from "@/components/tools/CopyButton";
import { AI_FAQ, AI_GUIDES, AI_PROMPT_COUNT, AI_STAGES, AI_TOOL_COUNT } from "@/lib/ai-resources";
import { articles } from "@/lib/mock-data";
import { JsonLd, absoluteUrl } from "@/lib/seo";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";
const PATH = "/ai-for-designers";

export const metadata: Metadata = {
  title: "طراحی با هوش مصنوعی | ابزار و پرامپت AI برای طراحی سایت و رابط کاربری",
  description: `طراحی با هوش مصنوعی، مرحله‌به‌مرحله: بهترین ابزارهای AI برای طراحی سایت و رابط کاربری، دسته‌بندی‌شده بر اساس کار: تحقیق کاربر، ساختن رابط، پروتوتایپ، تصویر و ویدیو. ${toFa(AI_TOOL_COUNT)} ابزار، ${toFa(AI_PROMPT_COUNT)} پرامپت آماده و راهنمای طراحی محصول‌های هوش مصنوعی.`,
  alternates: { canonical: PATH },
  keywords: [
    "هوش مصنوعی برای طراحان",
    "هوش مصنوعی در طراحی UI",
    "ابزار هوش مصنوعی طراحی رابط کاربری",
    "هوش مصنوعی برای طراحی سایت",
    "پرامپت طراحی UI",
    "AI برای طراح UX",
    "طراحی با هوش مصنوعی",
    "طراحی سایت با هوش مصنوعی",
    "ساخت سایت با هوش مصنوعی",
    "طراحی رابط کاربری با هوش مصنوعی",
    "بهترین هوش مصنوعی برای طراحی سایت",
    "آموزش طراحی با هوش مصنوعی",
  ],
  openGraph: {
    title: "طراحی با هوش مصنوعی؛ راهنمای طراح‌ها",
    description: "ابزار، پرامپت و منابع AI برای هر مرحله از کار طراح، از تحقیق تا محصول منتشرشده.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "هوش مصنوعی برای طراح‌ها" }],
  },
};

const aiArticles = articles.filter((a) => a.category === "هوش مصنوعی");

export default function AiForDesignersPage() {
  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${absoluteUrl(PATH)}#page`,
              name: "هوش مصنوعی برای طراح‌ها",
              url: absoluteUrl(PATH),
              inLanguage: "fa",
              hasPart: AI_STAGES.map((s) => ({
                "@type": "ItemList",
                name: s.title,
                itemListElement: s.tools.map((t, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: t.name,
                  url: t.internal ? absoluteUrl(t.url) : t.url,
                })),
              })),
            },
            {
              "@type": "FAQPage",
              mainEntity: AI_FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "خانه", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "منابع", item: absoluteUrl("/resources") },
                { "@type": "ListItem", position: 3, name: "هوش مصنوعی برای طراح‌ها" },
              ],
            },
          ],
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1] font-body">
        <PageHero
          crumbs={[{ href: "/resources", label: "منابع" }, { label: "هوش مصنوعی برای طراح‌ها" }]}
          eyebrow="AI FOR DESIGNERS"
          title="هوش مصنوعی برای طراح‌ها"
          body="راهنمای طراحی با هوش مصنوعی، از طراحی سایت تا رابط اپ. ابزارها رو بر اساس کاری که برات انجام می‌دن چیدیم، از تحقیق کاربر تا محصول منتشرشده. کنار هر مرحله پرامپت آماده هست که روی پروژهٔ خودت امتحانش کنی."
          stats={[
            { num: toFa(AI_TOOL_COUNT), label: "ابزار" },
            { num: toFa(AI_PROMPT_COUNT), label: "پرامپت آماده" },
            { num: toFa(AI_GUIDES.length), label: "راهنمای طراحی AI" },
          ]}
          aside={<HeroArtStack arts={["ai-tools", "prompts", "brief"]} />}
        />

        {/* نقشهٔ مراحل: یک ردیف لینک لنگری که روی موبایل اسکرول افقی می‌خوره */}
        <nav aria-label="مرحله‌های کار" className="sticky top-[var(--nav-h)] z-20 border-b border-[#ece5db] bg-[#FAF6F1]/90 backdrop-blur">
          <ol className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 [scrollbar-width:none]">
            {AI_STAGES.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border border-[#e3dbcf] bg-white px-4 text-sm text-[#4a4540] transition-colors hover:border-[#1a1714] hover:text-[#1a1714] ${FOCUS}`}
                >
                  <span className="font-display text-xs font-bold text-[#7c5cfc]">{s.step}</span>
                  {s.title}
                </a>
              </li>
            ))}
            <li className="shrink-0">
              <a
                href="#guides"
                className={`inline-flex min-h-10 items-center rounded-full border border-[#e3dbcf] bg-white px-4 text-sm text-[#4a4540] transition-colors hover:border-[#1a1714] hover:text-[#1a1714] ${FOCUS}`}
              >
                طراحی محصول AI
              </a>
            </li>
          </ol>
        </nav>

        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          {AI_STAGES.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-[calc(var(--nav-h)+80px)] pt-16">
              <div className="mb-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">
                <div>
                  <p className="mb-3 flex items-center gap-2.5">
                    <span className="font-display text-3xl font-black text-[#7c5cfc]/25">{s.step}</span>
                    <span dir="ltr" className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-[#7c5cfc]">
                      {s.kicker}
                    </span>
                  </p>
                  <h2 id={`${s.id}-h`} className={`${H2} mb-3`}>
                    {s.title}
                  </h2>
                  <p className="max-w-2xl leading-loose text-[#6b6560]">{s.lead}</p>
                </div>
                <ul className="rounded-2xl border border-[#e8e2d9] bg-white p-5 text-sm text-[#4a4540]">
                  <li className="mb-2 text-xs font-bold text-[#a09990]">به کارت میاد برای</li>
                  {s.useFor.map((u) => (
                    <li key={u} className="flex gap-2 py-1 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7c5cfc]" aria-hidden />
                      {u}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {s.tools.map((t) => (
                  <ResourceCard key={t.name} item={t} />
                ))}
              </div>

              {/* پرامپت‌های آمادهٔ همین مرحله */}
              <div className="mt-6 grid gap-4 lg:grid-cols-2">
                {s.prompts.map((p) => (
                  <div key={p.title} className="flex flex-col rounded-3xl bg-[#1a1714] p-5 text-white sm:p-6">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <p className="text-sm font-bold">
                        <span className="me-2 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-bold text-[#c9b8ff]">پرامپت</span>
                        {p.title}
                      </p>
                      <CopyButton
                        text={p.text}
                        tone="dark"
                        className="shrink-0"
                      />
                    </div>
                    <p className="whitespace-pre-line text-[14px] leading-loose text-white/70">{p.text}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* یاد گرفتنِ طراحی برای محصول‌های هوش مصنوعی */}
          <section id="guides" aria-labelledby="guides-h" className="scroll-mt-[calc(var(--nav-h)+80px)] pt-20">
            <h2 id="guides-h" className={`${H2} mb-3`}>
              طراحی برای محصول‌های هوش مصنوعی
            </h2>
            <p className="mb-8 max-w-2xl leading-loose text-[#6b6560]">
              رابط چت‌بات و دستیار هوشمند الگوهای خودش رو داره: نشون دادن منبع، حالت انتظار، اصلاح خروجی و جلب اعتماد. این
              راهنماها رو شرکت‌هایی نوشتن که خودشون این محصول‌ها رو می‌سازن.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {AI_GUIDES.map((g) => (
                <ResourceCard key={g.name} item={g} />
              ))}
            </div>
          </section>

          {/* آموزش‌های رایگان خود مدرسه */}
          <section aria-labelledby="ours-h" className="pt-20">
            <h2 id="ours-h" className={`${H2} mb-8`}>
              از خود ملینا، رایگان
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              <Link
                href="/learn/prompt"
                className={`group rounded-3xl border border-[#e8e2d9] bg-white p-6 transition-colors hover:border-[#1a1714] ${FOCUS}`}
              >
                <p className="mb-1 text-xs font-bold text-[#7c5cfc]">دورهٔ متنی</p>
                <p className="mb-2 text-lg font-black text-[#1a1714]">پرامپت‌نویسی برای طراح‌ها</p>
                <p className="text-sm leading-loose text-[#6b6560]">از اینکه مدل زبانی چطور کار می‌کنه تا نوشتن پرامپتی که خروجی قابل اعتماد بده.</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#1a1714] transition-all group-hover:gap-2">
                  شروع کن <ArrowLeft size={14} aria-hidden />
                </span>
              </Link>
              {aiArticles.slice(0, 2).map((a) => (
                <Link
                  key={a.slug}
                  href={`/articles/${a.slug}`}
                  className={`group rounded-3xl border border-[#e8e2d9] bg-white p-6 transition-colors hover:border-[#1a1714] ${FOCUS}`}
                >
                  <p className="mb-1 text-xs font-bold text-[#7c5cfc]">مقاله · {toFa(a.readTime)} دقیقه</p>
                  <p className="mb-2 text-lg font-black leading-snug text-[#1a1714]">{a.title}</p>
                  <p className="line-clamp-2 text-sm leading-loose text-[#6b6560]">{a.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#1a1714] transition-all group-hover:gap-2">
                    بخون <ArrowLeft size={14} aria-hidden />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* پرسش‌های رایج */}
          <section aria-labelledby="faq-h" className="mx-auto max-w-3xl pt-20">
            <h2 id="faq-h" className={`${H2} mb-6`}>
              پرسش‌های رایج
            </h2>
            <div className="divide-y divide-[#e8e2d9] rounded-3xl border border-[#e8e2d9] bg-white">
              {AI_FAQ.map((f) => (
                <details key={f.q} className="group px-6">
                  <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold text-[#1a1714] ${FOCUS}`}>
                    {f.q}
                    <ChevronDown size={18} className="shrink-0 text-[#a09990] transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="pb-5 leading-loose text-[#4a4540]">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <DetailCta
            className="mt-20"
            eyebrow="ROBOTYPE · AI NATIVE PRODUCT DESIGN"
            title="این ابزارها رو روی یک پروژهٔ واقعی یاد بگیر"
            body="دورهٔ ROBOTYPE از اولین پرامپت تا محصولی که خودت می‌سازی و منتشر می‌کنی پیش می‌ره. هر فصل یک تکه از یک پروژهٔ واقعی رو جلو می‌بره."
            primary={{ href: "/courses/robotype", label: "دربارهٔ دوره" }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
