import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import { mainCourse } from "@/lib/main-course";
import Footer from "@/components/Footer";
import { DetailCta, H2 } from "@/components/detail/Detail";
import ToolHero from "@/components/tools/ToolHero";
import CopyButton from "@/components/tools/CopyButton";
import { UiPreview } from "@/components/tools/FontTester";
import { ENGLISH_FONTS, EN_CATEGORY_LABEL, englishFontBySlug, type EnglishFont } from "@/lib/tools/english-fonts";
import { fontBySlug, type PersianFont } from "@/lib/tools/fonts";
import { EN_FONT_FAMILY } from "@/lib/tools/english-font-loaders";
import { FONT_GUIDES } from "@/lib/tools/font-guides";
import { FONT_FAMILY } from "@/lib/tools/font-loaders";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

const toFa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/** سریف‌هایی که در دستهٔ نمایشی‌ان؛ برای fallback درست در CSS */
const DISPLAY_SERIF = new Set(["playfair-display", "fraunces", "instrument-serif"]);
const generic = (f: EnglishFont) =>
  f.category === "mono" ? "monospace" : f.category === "text" || DISPLAY_SERIF.has(f.slug) ? "serif" : "sans-serif";

/** طراح‌هایی که شخص‌ان، نه استودیو یا شرکت */
const PERSON_DESIGNERS = new Set([
  "Rasmus Andersson",
  "Mikhail Sharanda",
  "Erik Kennedy",
  "Wei Huang",
  "Florian Karsten",
  "Claus Eggers Sørensen",
  "Mathieu Triay",
  "Julieta Ulanovsky",
]);

/**
 * فقط اسم اصلی فونت. next/font یک fallback محلی (Arial با size-adjust) هم
 * اضافه می‌کنه که حروف عربی داره و جلوی رسیدن به فونت فارسی رو می‌گیره.
 */
const primary = (ff: string) => ff.split(",")[0];

const pairsOf = (f: EnglishFont) => f.pairsWith.map(fontBySlug).filter((p): p is PersianFont => !!p);

export function generateStaticParams() {
  return ENGLISH_FONTS.map((f) => ({ slug: f.slug }));
}

// فهرست ثابته؛ آدرس ناشناخته ۴۰۴ واقعی بگیره، نه ۲۰۰.
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const font = englishFontBySlug((await params).slug);
  if (!font) return {};
  const pair = pairsOf(font)[0];
  const title = `فونت ${font.family} | تست آنلاین، ترکیب با فونت فارسی و دانلود رایگان`;
  return {
    title,
    description: `${font.summary} پیش‌نمایش ${font.family} با متن خودت، ${toFa(font.weights.length)} وزن${pair ? `، ترکیب پیشنهادی با ${pair.nameFa}` : ""}، مجوز رایگان OFL و کد CSS آماده.`,
    keywords: [
      `فونت ${font.family}`,
      `دانلود فونت ${font.family}`,
      `${font.family} font`,
      ...(pair ? [`ترکیب ${font.family} و ${pair.nameFa}`] : []),
      "فونت انگلیسی رایگان",
      "ترکیب فونت فارسی و انگلیسی",
    ],
    openGraph: {
      title,
      description: font.summary,
      type: "website",
      locale: "fa_IR",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `فونت ${font.family}` }],
    },
  };
}

const gfAxis = (weights: number[], variable: boolean) =>
  variable ? `:wght@${weights[0]}..${weights[weights.length - 1]}` : `:wght@${weights.join(";")}`;

/** لینک Google Fonts برای خود فونت و جفت فارسی‌اش (اگه اونم روی گوگل باشه) */
function cssSnippet(font: EnglishFont, pair?: PersianFont) {
  const families = [`family=${font.family.replace(/ /g, "+")}${gfAxis(font.weights, font.variable)}`];
  if (pair?.source === "google") families.push(`family=${pair.family.replace(/ /g, "+")}${gfAxis(pair.weights, pair.variable)}`);
  const stack = [`"${font.family}"`, ...(pair ? [`"${pair.family}"`] : []), generic(font)].join(", ");
  const selfHost = pair && pair.source !== "google" ? `\n/* ${pair.family}: self-host it with @font-face (not on Google Fonts) */\n` : "";
  return `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.join("&")}&display=swap">
${selfHost}
body {
  /* Latin glyphs from ${font.family}${pair ? `, Persian glyphs from ${pair.family}` : ""} */
  font-family: ${stack};
}`;
}

export default async function EnglishFontPage({ params }: Props) {
  const font = englishFontBySlug((await params).slug);
  if (!font) notFound();
  const ff = EN_FONT_FAMILY[font.slug];
  const url = `/tools/english-fonts/${font.slug}`;
  const pairs = pairsOf(font);
  const similar = ENGLISH_FONTS.filter((f) => f.category === font.category && f.slug !== font.slug).slice(0, 6);
  const tester = { ...font, nameFa: font.family, ff };
  const snippet = cssSnippet(font, pairs[0]);

  const facts: [string, string][] = [
    ["نام فنی", font.family],
    ["کاربرد", EN_CATEGORY_LABEL[font.category]],
    ...(font.designer ? [["طراح", font.designer] as [string, string]] : []),
    ["وزن‌ها", font.weights.length === 1 ? `یک وزن (${toFa(font.weights[0])})` : `${toFa(font.weights.length)} وزن (${toFa(font.weights[0])} تا ${toFa(font.weights[font.weights.length - 1])})`],
    ["فونت متغیر", font.variable ? "دارد" : "ندارد"],
    ["مجوز", "SIL Open Font License، رایگان برای استفادهٔ تجاری"],
    ["منبع", "Google Fonts"],
  ];

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "WebPage",
              name: `فونت ${font.family}`,
              url: absoluteUrl(url),
              inLanguage: "fa",
              description: font.summary,
              publisher: { "@id": ORG_ID },
              about: {
                "@type": "CreativeWork",
                name: font.family,
                ...(font.designer && { creator: { "@type": PERSON_DESIGNERS.has(font.designer) ? "Person" : "Organization", name: font.designer } }),
                license: "https://openfontlicense.org/open-font-license-official-text/",
                url: font.url,
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "ابزارها", item: absoluteUrl("/tools") },
                { "@type": "ListItem", position: 2, name: "تست فونت انگلیسی", item: absoluteUrl("/tools/english-fonts") },
                { "@type": "ListItem", position: 3, name: `فونت ${font.family}` },
              ],
            },
          ],
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero
          path="/tools/english-fonts"
          eyebrow={`ENGLISH FONTS · ${font.family.toUpperCase()}`}
          title={`فونت ${font.family}`}
          body={font.summary}
          back={{ href: "/tools/english-fonts", label: "همهٔ فونت‌های انگلیسی" }}
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-20 font-body text-[#1a1714]">
          {/* نمونهٔ بزرگ با خودِ فونت */}
          <section dir="ltr" className="rounded-3xl bg-white border border-[#e8e2d9] p-8 md:p-12 mb-10 overflow-hidden" style={{ fontFamily: ff }}>
            <p className="text-5xl md:text-7xl leading-[1.1] mb-8 break-words" style={{ fontWeight: font.weights[Math.floor(font.weights.length / 2)] }}>
              {font.family}
            </p>
            <p className="text-xl leading-relaxed text-[#4a4540] break-words">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
            <p className="text-xl leading-relaxed text-[#4a4540] break-words">abcdefghijklmnopqrstuvwxyz</p>
            <p className="text-xl leading-relaxed text-[#4a4540]">0123456789 &amp; @ # $ % ? ! ( ) →</p>
          </section>

          <div className="grid md:grid-cols-[1fr_320px] gap-10 mb-14">
            {/* وزن‌ها */}
            <section>
              <h2 className={`${H2} mb-6`}>همهٔ وزن‌ها</h2>
              <ul className="space-y-4" dir="ltr" style={{ fontFamily: ff }}>
                {font.weights.map((w) => (
                  <li key={w} className="flex items-baseline gap-4 border-b border-[#efe9e0] pb-3">
                    <span className="text-xs text-[#a09990] w-10 shrink-0" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                      {w}
                    </span>
                    <span className="text-2xl leading-snug" style={{ fontWeight: w }}>
                      Clear type, calm interface
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* مشخصات */}
            <aside>
              <h2 className={`${H2} mb-6`}>مشخصات</h2>
              <dl className="rounded-2xl bg-white border border-[#e8e2d9] divide-y divide-[#efe9e0]">
                {facts.map(([k, v]) => (
                  <div key={k} className="px-5 py-3">
                    <dt className="text-xs text-[#a09990] mb-0.5">{k}</dt>
                    <dd className="text-sm">{v}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={font.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#1a1714] text-white font-bold px-5 py-3 hover:bg-[#2e2a26] transition-colors"
              >
                <ExternalLink size={16} />
                دانلود از Google Fonts
              </a>
            </aside>
          </div>

          {/* در رابط کاربری */}
          <section className="mb-14">
            <h2 className={`${H2} mb-6`}>{`${font.family} در رابط کاربری`}</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6">
                <UiPreview font={tester} dark={false} lang="en" />
              </div>
              <div className="rounded-3xl bg-[#1a1714] p-6">
                <UiPreview font={tester} dark lang="en" />
              </div>
            </div>
          </section>

          {/* ترکیب با فارسی */}
          {pairs.length > 0 && (
            <section className="mb-14">
              <h2 className={`${H2} mb-3`}>{`ترکیب ${font.family} با فونت فارسی`}</h2>
              <p className="text-[#4a4540] leading-loose mb-6">
                در هر نمونه حروف لاتین با {font.family} و حروف فارسی با فونت پیشنهادی نوشته شده؛ همون چیزی که در محصول
                دوزبانه می‌بینی.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pairs.map((p, i) => {
                  const mix = `${primary(ff)}, ${FONT_FAMILY[p.slug]}`;
                  return (
                    <Link
                      key={p.slug}
                      href={`/tools/persian-fonts/${p.slug}`}
                      className="group rounded-3xl bg-white border border-[#e8e2d9] p-6 hover:border-[#1a1714] transition-colors"
                      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 220px" }}
                    >
                      <span className="flex items-center justify-between gap-3 mb-5 text-xs text-[#a09990]">
                        <span>
                          <span dir="ltr">{font.family}</span> + {p.nameFa}
                        </span>
                        {i === 0 && <span className="rounded-full bg-[#f3efff] text-[#7c5cfc] px-2.5 py-1">پیشنهاد اصلی</span>}
                      </span>
                      <span className="block" style={{ fontFamily: mix }}>
                        <span className="block text-2xl leading-[1.6] mb-2" style={{ fontWeight: 700 }}>
                          داشبورد Analytics نسخهٔ 2.4
                        </span>
                        <span className="block text-base leading-loose text-[#4a4540]">
                          ورود با Google یا Email، و خروجی گرفتن به PDF در کمتر از ۳۰ ثانیه.
                        </span>
                      </span>
                      <span className="block mt-4 text-xs font-bold text-[#7c5cfc] group-hover:underline underline-offset-4">
                        فونت {p.nameFa}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* نکته‌ها */}
          <section className="mb-14">
            <h2 className={`${H2} mb-4`}>{`کِی از ${font.family} استفاده کنیم؟`}</h2>
            <ul className="space-y-3 list-disc ps-5 text-[#4a4540] leading-loose">
              {font.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </section>

          {/* کد */}
          <section className="mb-14">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className={`${H2}`}>استفاده در سایت</h2>
              <CopyButton text={snippet} label="کپی کد" />
            </div>
            <pre dir="ltr" className="rounded-2xl bg-[#1a1714] text-[#e8e2d9] text-sm p-6 overflow-x-auto leading-relaxed">
              <code>{snippet}</code>
            </pre>
            <p className="text-sm text-[#6b6560] mt-3 leading-loose">
              اول فونت انگلیسی، بعد فارسی: فونت‌های انگلیسی حروف فارسی ندارن، پس مرورگر هر حرف رو از فونتی می‌گیره که
              داردش. برای سایتی که مخاطب ایرانی داره، بهتره فایل‌ها رو دانلود کنی و روی سرور خودت بذاری.
            </p>
          </section>

          {/* راهنماهای مرتبط */}
          <section className="mb-14">
            <h2 className={`${H2} mb-5`}>راهنمای انتخاب و استفاده</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {FONT_GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/articles/${g.slug}`}
                    className="block h-full rounded-2xl bg-white border border-[#e8e2d9] p-5 hover:border-[#1a1714] transition-colors"
                  >
                    <span className="block font-bold mb-1 leading-relaxed">{g.title}</span>
                    <span className="block text-xs text-[#6b6560] leading-relaxed">{g.body}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* فونت‌های مشابه */}
          {similar.length > 0 && (
            <section>
              <h2 className={`${H2} mb-6`}>فونت‌های هم‌دسته</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {similar.map((f) => (
                  <Link
                    key={f.slug}
                    href={`/tools/english-fonts/${f.slug}`}
                    className="rounded-2xl bg-white border border-[#e8e2d9] p-5 hover:border-[#1a1714] transition-colors"
                    style={{ contentVisibility: "auto", containIntrinsicSize: "auto 110px" }}
                  >
                    <span className="block text-2xl mb-1" dir="ltr" style={{ fontFamily: EN_FONT_FAMILY[f.slug] }}>
                      {f.family}
                    </span>
                    <span className="block text-xs text-[#6b6560] line-clamp-2 leading-relaxed">{f.summary}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <DetailCta
            className="mt-16"
            eyebrow={mainCourse("ui").eyebrow}
            title={`${font.family} رو توی یک رابط واقعی امتحان کن`}
            body="تایپوگرافی رابط فارسی یکی از فصل‌های دورهٔ طراحی رابط کاربریه: از انتخاب فونت تا مقیاس تایپ و ترکیب فارسی و انگلیسی، روی پروژهٔ واقعی."
            primary={{ href: mainCourse("ui").href, label: "دربارهٔ دوره" }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
