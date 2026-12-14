import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronLeft, ChevronRight, Eye, ExternalLink, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ComponentArt from "@/components/ui-encyclopedia/ComponentArt";
import Keys from "@/components/ui-encyclopedia/Keys";
import { SPECIMENS } from "@/components/ui-encyclopedia/registry";
import { COMPONENTS, categoryOf, getComponent, type SystemRef, type UIComponent } from "@/lib/ui-components";
import { normalizeQuery } from "@/lib/ui-components/search";
import { JsonLd, ORG_ID, PERSON_ID, absoluteUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const COURSE = { href: "/courses/ui-infinity", title: "طراحی رابط کاربری بی‌نهایت" };

export function generateStaticParams() {
  return COMPONENTS.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

const pageTitle = (c: UIComponent) => `کامپوننت ${c.nameFa} (${c.nameEn}) چیست؟ کاربرد، آناتومی و نکته‌های طراحی`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getComponent((await params).slug);
  if (!c) return {};
  return {
    title: pageTitle(c),
    description: `${c.definition.split(/(?<=[.؟])\s/)[0]} کی ازش استفاده کنیم، آناتومی، حالت‌ها، دسترس‌پذیری و نکته‌های رابط فارسی.`,
    keywords: [c.nameFa, c.nameEn, ...c.aliases, `کامپوننت ${c.nameFa}`, `طراحی ${c.nameFa}`],
    openGraph: {
      title: `${c.nameFa} (${c.nameEn}) | دانشنامهٔ کامپوننت‌ها`,
      description: c.summary,
      type: "article",
      locale: "fa_IR",
      url: `/components/${c.slug}`,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: c.nameFa }],
    },
  };
}

const SECTIONS = [
  { id: "anatomy", label: "آناتومی" },
  { id: "usage", label: "کی استفاده کنیم" },
  { id: "states", label: "حالت‌ها" },
  { id: "variants", label: "انواع" },
  { id: "behavior", label: "رفتار" },
  { id: "a11y", label: "دسترس‌پذیری" },
  { id: "writing", label: "متن و نگارش" },
  { id: "rtl", label: "نکته‌های راست‌به‌چپ" },
  { id: "mistakes", label: "اشتباه‌های رایج" },
  { id: "ideas", label: "ایده‌ها" },
  { id: "systems", label: "در Material و Fluent" },
  { id: "related", label: "کامپوننت‌های مرتبط" },
] as const;

type SectionItem = (typeof SECTIONS)[number];

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-[calc(var(--nav-h)+24px)] pt-14 first:pt-0">
      <h2 id={`${id}-h`} className="font-black text-2xl md:text-[28px] text-[#1a1714] mb-6 leading-snug">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[#4a4540] leading-loose">
          <span className="mt-[0.8em] w-1.5 h-1.5 rounded-full bg-[#7c5cfc] shrink-0" aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function SystemCard({ system, label, color }: { system: SystemRef; label: string; color: string }) {
  return (
    <div className="rounded-3xl border border-[#e8e2d9] bg-white p-6 flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} aria-hidden />
        <span className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990]" dir="ltr">
          {label}
        </span>
      </div>
      <p className={`font-bold text-lg mb-2 ${system.url ? "text-[#1a1714]" : "text-[#a09990]"}`}>
        <bdi>{system.name}</bdi>
      </p>
      {system.note && <p className="text-sm text-[#4a4540] leading-loose mb-4">{system.note}</p>}
      {system.url ? (
        <a
          href={system.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-auto inline-flex items-center gap-1.5 self-start text-sm font-bold text-[#7c5cfc] hover:text-[#1a1714] transition-colors rounded ${FOCUS}`}
        >
          صفحهٔ رسمی در {label}
          <ExternalLink size={14} aria-hidden />
          <span className="sr-only">(در زبانهٔ جدید باز می‌شه)</span>
        </a>
      ) : (
        <p className="mt-auto text-sm text-[#a09990]">صفحهٔ مستقلی برای این کامپوننت نداره.</p>
      )}
    </div>
  );
}

function Toc({ sections }: { sections: readonly SectionItem[] }) {
  return (
    <ol className="space-y-0.5">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className={`flex gap-2.5 rounded-xl px-3 py-2 text-sm text-[#4a4540] hover:bg-white hover:text-[#1a1714] transition-colors ${FOCUS}`}
          >
            <span className="font-display text-[#a09990] w-4 shrink-0">{toFa(i + 1)}</span>
            {s.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default async function ComponentPage({ params }: Props) {
  const c = getComponent((await params).slug);
  if (!c) notFound();

  const cat = categoryOf(c.category);
  const idx = COMPONENTS.findIndex((x) => x.slug === c.slug);
  const prev = COMPONENTS[idx - 1];
  const next = COMPONENTS[idx + 1];
  const related = c.related.map(getComponent).filter((x): x is UIComponent => !!x);
  const specimen = SPECIMENS[c.slug];
  const ideas = c.ideas ?? [];
  const sections = SECTIONS.filter((s) => s.id !== "ideas" || ideas.length > 0);
  const url = absoluteUrl(`/components/${c.slug}`);
  const seen = new Set([normalizeQuery(c.nameFa), normalizeQuery(c.nameEn)]);
  const aliases = c.aliases.filter((a) => {
    const k = normalizeQuery(a);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "Article",
              "@id": `${url}#article`,
              headline: pageTitle(c),
              description: c.definition,
              inLanguage: "fa",
              url,
              mainEntityOfPage: url,
              image: absoluteUrl("/og.jpg"),
              datePublished: "2026-12-14",
              dateModified: "2026-12-14",
              author: { "@id": PERSON_ID },
              publisher: { "@id": ORG_ID },
              about: { "@id": `${url}#term` },
            },
            {
              "@type": "DefinedTerm",
              "@id": `${url}#term`,
              name: c.nameFa,
              alternateName: [c.nameEn, ...aliases],
              description: c.definition,
              url,
              inDefinedTermSet: {
                "@type": "DefinedTermSet",
                name: "دانشنامهٔ کامپوننت‌های رابط کاربری",
                url: absoluteUrl("/components"),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "دانشنامهٔ کامپوننت‌ها", item: absoluteUrl("/components") },
                { "@type": "ListItem", position: 2, name: cat.title, item: absoluteUrl(`/components#${cat.id}`) },
                { "@type": "ListItem", position: 3, name: c.nameFa, item: url },
              ],
            },
          ],
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1] font-body">
        {/* هیرو */}
        <section className="dot-bg-dark bg-[#1a1714] pt-10 pb-14 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative grid lg:grid-cols-[minmax(0,1fr)_420px] gap-10 items-center">
            <div>
              <nav aria-label="مسیر صفحه" className="mb-8">
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/50">
                  <li>
                    <Link href="/components" className={`hover:text-white transition-colors rounded ${FOCUS}`}>
                      دانشنامهٔ کامپوننت‌ها
                    </Link>
                  </li>
                  <li aria-hidden>
                    <ChevronLeft size={14} />
                  </li>
                  <li>
                    <Link href={`/components#${cat.id}`} className={`hover:text-white transition-colors rounded ${FOCUS}`}>
                      {cat.title}
                    </Link>
                  </li>
                  <li aria-hidden>
                    <ChevronLeft size={14} />
                  </li>
                  <li aria-current="page" className="text-white/80">
                    {c.nameFa}
                  </li>
                </ol>
              </nav>
              <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a48cff] mb-4" dir="ltr">
                COMPONENTS · {cat.en}
              </div>
              <h1 className="font-black text-4xl md:text-6xl text-white leading-[1.2] mb-3">{c.nameFa}</h1>
              <p className="font-display text-xl md:text-2xl text-white/40 mb-6" dir="ltr">
                {c.nameEn}
              </p>
              <p className="text-white/70 text-lg leading-loose max-w-2xl mb-6">{c.definition}</p>
              {aliases.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-white/40">اسم‌های دیگه:</span>
                  {aliases.map((a) => (
                    <bdi key={a} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/70">
                      {a}
                    </bdi>
                  ))}
                </div>
              )}
            </div>
            <div className="rounded-3xl bg-[#FAF6F1] p-3 hidden sm:block">
              <ComponentArt slug={c.slug} />
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
          {/* فهرست مطالب */}
          <aside className="mb-10 lg:mb-0">
            <details className="lg:hidden rounded-2xl border border-[#e8e2d9] bg-white group">
              <summary className={`list-none flex items-center justify-between px-5 py-4 font-bold text-[#1a1714] cursor-pointer rounded-2xl ${FOCUS}`}>
                در این صفحه
                <ChevronLeft size={18} className="text-[#a09990] -rotate-90 group-open:rotate-90 transition-transform" aria-hidden />
              </summary>
              <nav aria-label="در این صفحه" className="px-2 pb-3">
                <Toc sections={sections} />
              </nav>
            </details>
            <nav aria-label="در این صفحه" className="hidden lg:block sticky top-[calc(var(--nav-h)+24px)]">
              <p className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990] px-3 mb-3" dir="ltr">
                On this page
              </p>
              <Toc sections={sections} />
            </nav>
          </aside>

          <article className="min-w-0 max-w-3xl">
            <Section id="anatomy" title="آناتومی">
              <div className="rounded-3xl border border-[#e8e2d9] bg-white p-1.5 sm:p-3 mb-6 -mx-2 sm:mx-0">
                <div className="rounded-2xl bg-[#FAF6F1]">
                  <ComponentArt slug={c.slug} callouts title={`آناتومی ${c.nameFa} با شمارهٔ بخش‌ها`} />
                </div>
              </div>
              <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                {c.anatomy.map((p, i) => (
                  <li key={p.name} className="flex gap-3">
                    <span
                      className="w-6 h-6 rounded-full bg-[#7c5cfc] text-white text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5"
                      aria-hidden
                    >
                      {toFa(i + 1)}
                    </span>
                    <div>
                      <p className="font-bold text-[#1a1714]">
                        <span className="sr-only">{toFa(i + 1)}. </span>
                        {p.name}
                      </p>
                      {p.note && <p className="text-sm text-[#4a4540] leading-relaxed mt-1">{p.note}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </Section>

            <Section id="usage" title="کی استفاده کنیم، کی نه">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="rounded-3xl border border-[#e8e2d9] bg-white p-6">
                  <h3 className="flex items-center gap-2 font-bold text-[#1a1714] mb-4">
                    <span className="w-7 h-7 rounded-full bg-[#e6f4ec] text-[#2f9e6a] inline-flex items-center justify-center">
                      <Check size={16} aria-hidden />
                    </span>
                    استفاده کن
                  </h3>
                  <ul className="space-y-3">
                    {c.whenToUse.map((t) => (
                      <li key={t} className="text-[#4a4540] leading-loose text-[15px]">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl border border-[#e8e2d9] bg-white p-6">
                  <h3 className="flex items-center gap-2 font-bold text-[#1a1714] mb-4">
                    <span className="w-7 h-7 rounded-full bg-[#fbe9e9] text-[#d64545] inline-flex items-center justify-center">
                      <X size={16} aria-hidden />
                    </span>
                    استفاده نکن
                  </h3>
                  <ul className="space-y-4">
                    {c.whenNotToUse.map((w) => {
                      const alt = w.alt ? getComponent(w.alt) : undefined;
                      return (
                        <li key={w.text} className="text-[#4a4540] leading-loose text-[15px]">
                          {w.text}
                          {alt && (
                            <Link
                              href={`/components/${alt.slug}`}
                              className={`mt-1.5 flex w-fit items-center gap-1 text-sm font-bold text-[#7c5cfc] hover:text-[#1a1714] transition-colors rounded ${FOCUS}`}
                            >
                              به‌جاش: {alt.nameFa}
                              <ChevronLeft size={14} aria-hidden />
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </Section>

            <Section id="states" title="حالت‌ها">
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,158px),1fr))] gap-3">
                {c.states.map((s) => (
                  <li key={s.key} className="min-w-0 rounded-3xl border border-[#e8e2d9] bg-white p-2.5 flex flex-col">
                    {specimen && (
                      <div
                        className="rounded-2xl bg-[#FAF6F1] min-h-32 px-2 py-6 flex items-center justify-center overflow-hidden"
                        aria-hidden
                      >
                        {specimen(s.key)}
                      </div>
                    )}
                    <div className="px-2.5 pt-3 pb-1.5">
                      <p className="font-bold text-[#1a1714] mb-1">{s.name}</p>
                      <p className="text-sm text-[#4a4540] leading-relaxed">{s.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="variants" title="انواع">
              <dl className="divide-y divide-[#e8e2d9] border-y border-[#e8e2d9]">
                {c.variants.map((v) => (
                  <div key={v.name} className="py-4 sm:grid sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6">
                    <dt className="font-bold text-[#1a1714] mb-1 sm:mb-0">{v.name}</dt>
                    <dd className="text-[#4a4540] leading-loose">{v.when}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section id="behavior" title="رفتار">
              <Bullets items={c.behavior} />
            </Section>

            <Section id="a11y" title="دسترس‌پذیری">
              <p className="mb-5 flex flex-wrap items-center gap-2 text-[#4a4540]">
                <span className="font-bold text-[#1a1714]">نقش:</span>
                <bdi className="rounded-lg bg-[#efeaff] text-[#5b3fd9] px-2.5 py-1 text-sm">{c.a11y.role}</bdi>
              </p>
              {c.a11y.keyboard.length > 0 && (
                <div className="rounded-3xl border border-[#e8e2d9] bg-white overflow-hidden mb-6">
                  <table className="w-full text-right text-[15px]">
                    <caption className="sr-only">کلیدهای صفحه‌کلید برای {c.nameFa}</caption>
                    <thead>
                      <tr className="bg-[#FAF6F1] text-[#a09990] text-sm">
                        <th scope="col" className="font-normal px-5 py-3 w-[40%]">
                          کلید
                        </th>
                        <th scope="col" className="font-normal px-5 py-3">
                          کار
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e8e2d9]">
                      {c.a11y.keyboard.map((k) => (
                        <tr key={k.keys + k.action}>
                          <td className="px-5 py-3 align-top">
                            <Keys value={k.keys} />
                          </td>
                          <td className="px-5 py-3 text-[#4a4540] leading-relaxed align-top">{k.action}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <Bullets items={c.a11y.notes} />
            </Section>

            <Section id="writing" title="متن و نگارش">
              <Bullets items={c.writing} />
            </Section>

            <Section id="rtl" title="نکته‌های راست‌به‌چپ">
              <Bullets items={c.rtl} />
            </Section>

            <Section id="mistakes" title="اشتباه‌های رایج">
              <ol className="space-y-3">
                {c.mistakes.map((m, i) => (
                  <li key={m} className="flex gap-4 rounded-2xl border border-[#e8e2d9] bg-white p-5">
                    <span className="font-display font-black text-2xl text-[#d64545]/70 leading-none mt-1" aria-hidden>
                      {toFa(i + 1)}
                    </span>
                    <p className="text-[#4a4540] leading-loose">{m}</p>
                  </li>
                ))}
              </ol>
            </Section>

            {ideas.length > 0 && (
              <Section id="ideas" title="ایده‌ها">
                <p className="text-[#4a4540] leading-loose mb-5">
                  چند ایدهٔ عملی برای اینکه {c.nameFa} رو توی یک محصول فارسی بهتر طراحی کنی؛ از ریزتعامل‌ها تا جزئیات
                  مخصوص رابط راست‌به‌چپ.
                </p>
                <ol className="grid sm:grid-cols-2 gap-3">
                  {ideas.map((idea, i) => (
                    <li key={idea.title} className="flex flex-col rounded-3xl border border-[#e8e2d9] bg-white p-5 sm:p-6">
                      <div className="flex items-start gap-3 mb-3">
                        <span
                          className="w-8 h-8 rounded-xl bg-[#efeaff] text-[#5b3fd9] font-display font-black text-sm inline-flex items-center justify-center shrink-0"
                          aria-hidden
                        >
                          {toFa(i + 1)}
                        </span>
                        <h3 className="font-bold text-[#1a1714] leading-relaxed pt-1">
                          <span className="sr-only">{toFa(i + 1)}. </span>
                          {idea.title}
                        </h3>
                      </div>
                      <p className="text-[15px] text-[#4a4540] leading-loose">{idea.text}</p>
                      {idea.copy && (
                        <p className="mt-4 self-start max-w-full rounded-xl border border-dashed border-[#d9cffd] bg-[#f7f4ff] px-3 py-2 text-sm text-[#1a1714] leading-relaxed">
                          <span className="sr-only">نمونهٔ متن: </span>
                          <bdi dir="auto">«{idea.copy}»</bdi>
                        </p>
                      )}
                      {idea.seen && (
                        <p className="mt-auto pt-4 flex items-start gap-1.5 text-xs text-[#a09990] leading-relaxed">
                          <Eye size={14} className="shrink-0 mt-0.5" aria-hidden />
                          <span>
                            <span className="sr-only">کجا دیده می‌شه: </span>
                            {idea.seen}
                          </span>
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              </Section>
            )}

            <Section id="systems" title="در Material 3 و Fluent 2">
              <p className="text-[#4a4540] leading-loose mb-5">
                اسمی که دو دیزاین سیستم بزرگ برای {c.nameFa} استفاده می‌کنن، با لینک مستقیم به راهنمای رسمی‌شون.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <SystemCard system={c.material} label="Material 3" color="#4285f4" />
                <SystemCard system={c.fluent} label="Fluent 2" color="#0f6cbd" />
              </div>
            </Section>

            <Section id="related" title="کامپوننت‌های مرتبط">
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/components/${r.slug}`}
                      className={`group flex flex-col h-full rounded-2xl border border-[#e8e2d9] bg-white p-2 hover:border-[#1a1714] transition-colors ${FOCUS}`}
                    >
                      <div className="rounded-xl bg-[#FAF6F1] overflow-hidden">
                        <ComponentArt slug={r.slug} />
                      </div>
                      <span className="px-1.5 pt-2.5 pb-1 font-bold text-[#1a1714]">{r.nameFa}</span>
                      <span className="px-1.5 pb-1 font-display text-xs text-[#a09990]" dir="ltr">
                        {r.nameEn}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>

            {/* قبلی و بعدی */}
            <nav aria-label="کامپوننت قبلی و بعدی" className="grid grid-cols-2 gap-3 mt-14">
              {prev ? (
                <Link
                  href={`/components/${prev.slug}`}
                  className={`flex items-center gap-3 rounded-2xl border border-[#e8e2d9] bg-white p-4 hover:border-[#1a1714] transition-colors ${FOCUS}`}
                >
                  <ChevronRight size={18} className="text-[#a09990] shrink-0" aria-hidden />
                  <span className="min-w-0">
                    <span className="block text-xs text-[#a09990] mb-0.5">قبلی</span>
                    <span className="block font-bold text-[#1a1714] truncate">{prev.nameFa}</span>
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  href={`/components/${next.slug}`}
                  className={`flex items-center justify-end gap-3 rounded-2xl border border-[#e8e2d9] bg-white p-4 hover:border-[#1a1714] transition-colors text-left ${FOCUS}`}
                >
                  <span className="min-w-0">
                    <span className="block text-xs text-[#a09990] mb-0.5">بعدی</span>
                    <span className="block font-bold text-[#1a1714] truncate">{next.nameFa}</span>
                  </span>
                  <ChevronLeft size={18} className="text-[#a09990] shrink-0" aria-hidden />
                </Link>
              )}
            </nav>

            <div className="rounded-3xl bg-[#1a1714] text-white p-8 mt-10">
              <p className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a48cff] mb-3" dir="ltr">
                UI DESIGN INFINITY
              </p>
              <p className="font-black text-xl md:text-2xl mb-3 leading-snug">کامپوننت‌ها رو توی پروژهٔ واقعی بساز</p>
              <p className="text-white/60 leading-loose mb-6">
                توی دورهٔ «{COURSE.title}» از فیگما تا دیزاین سیستم پیش می‌ری و همین کامپوننت‌ها رو با حالت‌ها و
                متغیرهاشون، روی پروژه‌های واقعی طراحی می‌کنی.
              </p>
              <Link
                href={COURSE.href}
                className={`inline-flex rounded-xl bg-white text-[#1a1714] font-bold px-5 py-3 hover:bg-[#f0ebe3] transition-colors ${FOCUS}`}
              >
                دربارهٔ دوره
              </Link>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
