import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Fragment } from "react";
import { ArrowLeft, Clock, Tag, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DetailCta, H2 } from "@/components/detail/Detail";
import PageHero from "@/components/PageHero";
import { articles, type ArticlePromo } from "@/lib/mock-data";
import type { Lang } from "@/lib/i18n";
import { PAGES } from "@/lib/i18n/dict/pages";
import type { Metadata } from "next";
import { JsonLd, ORG_ID, PERSON_ID, absoluteUrl, jalaliToIso, personLd } from "@/lib/seo";

/**
 * بدنهٔ مقاله رشته‌ی ساده‌ست. دو قرارداد کوچیک: پاراگرافی که با «## » شروع
 * بشه تیتر میانی می‌شه، و داخل متن [متن](/مسیر) لینک و **متن** پررنگ.
 */
// dir="auto" روی لینک‌ها: چند اسم لاتین پشت هم وگرنه توی متن راست‌به‌چپ برعکس چیده می‌شن
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const cls = "font-semibold text-[#1a1714] underline decoration-[#7c5cfc]/40 underline-offset-4 hover:decoration-[#7c5cfc]";
          return href.startsWith("/") ? (
            <Link key={i} href={href} dir="auto" className={cls}>{label}</Link>
          ) : (
            <a key={i} href={href} dir="auto" target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>
          );
        }
        const bold = p.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i} className="font-bold text-[#1a1714]">{bold[1]}</strong>;
        return p;
      })}
    </>
  );
}

/** جعبهٔ پیشنهاد وسط متن: ابزار، درس رایگان یا دورهٔ مرتبط */
function Promo({ promo, accent }: { promo: ArticlePromo; accent: string }) {
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";
  return (
    <aside
      className="my-10 rounded-3xl border border-[#e8e2d9] border-t-[3px] bg-white p-6 md:p-8"
      style={{ borderTopColor: accent }}
      aria-label={promo.title}
    >
      <p className="mb-2 font-body text-lg font-black leading-snug text-[#1a1714] md:text-xl">{promo.title}</p>
      <p className="mb-5 font-body leading-loose text-[#6b6560]">{promo.body}</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        {promo.links.map((l, i) =>
          i === 0 ? (
            <Link
              key={l.href}
              href={l.href}
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1a1714] px-5 py-3 font-body text-sm font-bold text-white transition-colors hover:bg-[#2e2a26] ${focus}`}
            >
              {l.label}
              <ArrowLeft size={16} aria-hidden />
            </Link>
          ) : (
            <Link
              key={l.href}
              href={l.href}
              className={`inline-flex min-h-11 items-center font-body text-sm font-bold text-[#1a1714] underline decoration-[#1a1714]/25 underline-offset-4 hover:decoration-[#1a1714] ${focus}`}
            >
              {l.label}
            </Link>
          ),
        )}
      </div>
    </aside>
  );
}

const plain = (t: string) => t.replace(/^## /, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  const title = article.seoTitle ?? `${article.title} | مدرسه دیزاین ملینا`;
  const images = article.cover ? [{ url: article.cover, alt: article.title }] : undefined;
  return {
    title,
    description: article.excerpt,
    keywords: article.tags,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      locale: "fa_IR",
      publishedTime: jalaliToIso(article.date),
      modifiedTime: jalaliToIso(article.updated ?? article.date),
      authors: [personLd.name],
      tags: article.tags,
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      ...(article.cover && { images: [article.cover] }),
    },
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const lang: Lang = "fa";
  const t = PAGES[lang].articles;
  const num = (n: number | string) =>
    lang === "fa" ? String(n).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : String(n);
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  // اول مقاله‌های هم‌دسته، بعد بقیه
  const others = [
    ...articles.filter((a) => a.id !== article.id && a.category === article.category),
    ...articles.filter((a) => a.id !== article.id && a.category !== article.category),
  ].slice(0, 3);
  const [lead, ...paragraphs] = article.body;
  // پاراگراف‌های «**سؤال؟** جواب» برای اسکیمای FAQ
  const faq = article.body
    .map((p) => p.match(/^\*\*(.+?)\*\*\s+([\s\S]+)$/))
    .filter((m): m is RegExpMatchArray => !!m && m[1].trim().endsWith("؟"))
    .map((m) => ({ q: m[1].trim(), a: plain(m[2]) }));

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <JsonLd
          data={{
            "@graph": [
              {
                "@type": "Article",
                "@id": `${absoluteUrl(`/articles/${article.slug}`)}#article`,
                headline: article.title,
                description: article.excerpt,
                ...(article.cover && { image: absoluteUrl(article.cover) }),
                datePublished: jalaliToIso(article.date),
                dateModified: jalaliToIso(article.updated ?? article.date),
                inLanguage: "fa",
                keywords: article.tags.join(", "),
                articleSection: article.category,
                wordCount: article.body.map(plain).join(" ").split(/\s+/).length,
                author: { "@id": PERSON_ID },
                publisher: { "@id": ORG_ID },
                mainEntityOfPage: absoluteUrl(`/articles/${article.slug}`),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "خانه", item: absoluteUrl("/") },
                  { "@type": "ListItem", position: 2, name: "مقالات", item: absoluteUrl("/articles") },
                  { "@type": "ListItem", position: 3, name: article.title },
                ],
              },
              ...(faq.length
                ? [
                    {
                      "@type": "FAQPage",
                      mainEntity: faq.map((f) => ({
                        "@type": "Question",
                        name: f.q,
                        acceptedAnswer: { "@type": "Answer", text: f.a },
                      })),
                    },
                  ]
                : []),
            ],
          }}
        />

        <PageHero
          width="3xl"
          crumbs={[{ href: "/articles", label: lang === "fa" ? "مقالات" : "Articles" }, { label: article.title }]}
          eyebrow={article.category}
          title={article.title}
          body={article.excerpt}
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-body text-sm text-[#8a8279]">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} aria-hidden />
              {article.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} aria-hidden />
              {num(article.readTime)} {t.readTime}
            </span>
            <span className="text-[#6b6560]">{t.author}</span>
          </div>
        </PageHero>

        {/* کاور مقاله */}
        {article.cover && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-10">
            <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-[#e8e2d9] shadow-[0_28px_60px_-30px_rgba(26,23,20,0.45)] bg-[#f7f4ef]">
              <Image
                src={article.cover}
                alt=""
                fill
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          </div>
        )}

        {/* Body */}
        <section className="pt-14 pb-20 max-w-3xl mx-auto px-4 sm:px-6">
          {/* بدنهٔ مقاله ترجمه نشده. جهت و زبانش رو صریح روی خودش می‌ذاریم تا
              وقتی صفحه انگلیسیه، متن فارسی همچنان راست‌چین و درست رندر شه. */}
          <article dir="rtl" lang="fa">
            {/* پاراگراف اول به‌عنوان لید، درشت‌تر و پررنگ‌تر */}
            <p
              className="font-body text-[#1a1714] text-xl leading-[1.85] mb-8 pr-5 border-r-[3px]"
              style={{ borderColor: article.accent }}
            >
              <Inline text={lead} />
            </p>

            <div className="space-y-6">
              {paragraphs.map((paragraph, i) =>
                paragraph.startsWith("## ") ? (
                  <Fragment key={i}>
                    {article.promos
                      ?.filter((p) => p.before === paragraph.slice(3))
                      .map((p) => <Promo key={p.title} promo={p} accent={article.accent} />)}
                    <h2 className="font-body font-black text-xl md:text-2xl leading-snug text-[#1a1714] pt-6 text-balance">
                      {paragraph.slice(3)}
                    </h2>
                  </Fragment>
                ) : (
                  <p key={i} className="text-[#4a4540] font-body text-[1.0625rem] leading-[2]">
                    <Inline text={paragraph} />
                  </p>
                ),
              )}
            </div>
          </article>

          {/* برچسب‌ها */}
          <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-[#e8e2d9]">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-body px-3 py-1.5 rounded-full flex items-center gap-1.5 bg-white border border-[#e8e2d9] text-[#6b6560]"
              >
                <Tag size={9} style={{ color: article.accent }} />
                {tag}
              </span>
            ))}
          </div>

          {/* Related articles */}
          {others.length > 0 && (
            <div className="mt-16 pt-10 border-t border-[#e8e2d9]">
              <h2 className={`${H2} mb-6`}>{lang === "fa" ? "ادامه بده" : "Keep reading"}</h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {others.map((other) => (
                  <Link
                    key={other.id}
                    href={`/articles/${other.slug}`}
                    className="group bg-white border border-[#e8e2d9] rounded-2xl p-5 hover:border-[#1a1714]/20 hover:-translate-y-0.5 transition-all block relative overflow-hidden"
                  >
                    <span
                      className="absolute top-0 right-5 left-5 h-[3px] rounded-b-full"
                      style={{ backgroundColor: other.accent }}
                    />
                    <span
                      className="text-[10px] font-body font-semibold px-2.5 py-1 rounded-full mb-3 inline-block mt-1"
                      style={{ backgroundColor: other.color, color: other.accent }}
                    >
                      {other.category}
                    </span>
                    <h3 className="font-body font-bold text-[#1a1714] text-sm leading-snug mb-3 group-hover:opacity-70 transition-opacity">
                      {other.title}
                    </h3>
                    <span className="text-[10px] font-body text-[#a09990] flex items-center gap-1">
                      <Clock size={9} />
                      {num(other.readTime)} {t.minutes}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <DetailCta
            className="mt-16"
            title={t.cta.title}
            body={t.cta.body}
            primary={{ href: "/courses", label: t.cta.courses }}
            telegramLabel={t.cta.telegram}
          />
        </section>
      </main>
      <Footer />
    </>
  );
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

// فهرست ثابته؛ آدرس ناشناخته ۴۰۴ واقعی بگیره، نه ۲۰۰.
export const dynamicParams = false;
