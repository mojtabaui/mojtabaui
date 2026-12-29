import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import { mainCourse } from "@/lib/main-course";
import Footer from "@/components/Footer";
import { DetailCta, H2 } from "@/components/detail/Detail";
import ToolHero from "@/components/tools/ToolHero";
import CopyButton from "@/components/tools/CopyButton";
import { UiPreview } from "@/components/tools/FontTester";
import { PERSIAN_FONTS, CATEGORY_LABEL, fontBySlug, type PersianFont } from "@/lib/tools/fonts";
import { FONT_FAMILY } from "@/lib/tools/font-loaders";
import { ENGLISH_FONTS } from "@/lib/tools/english-fonts";
import { EN_FONT_FAMILY } from "@/lib/tools/english-font-loaders";
import { FONT_GUIDES } from "@/lib/tools/font-guides";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

const toFa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export function generateStaticParams() {
  return PERSIAN_FONTS.map((f) => ({ slug: f.slug }));
}

// فهرست ثابته؛ آدرس ناشناخته ۴۰۴ واقعی بگیره، نه ۲۰۰.
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const font = fontBySlug((await params).slug);
  if (!font) return {};
  const title = `فونت ${font.nameFa} (${font.family}) | تست آنلاین و دانلود رایگان`;
  return {
    title,
    description: `${font.summary} پیش‌نمایش فونت ${font.nameFa} با متن خودت، ${toFa(font.weights.length)} وزن، مجوز رایگان OFL و کد CSS آماده.`,
    keywords: [`فونت ${font.nameFa}`, `دانلود فونت ${font.nameFa}`, `${font.family} font`, "فونت فارسی رایگان"],
    openGraph: {
      title,
      description: font.summary,
      type: "website",
      locale: "fa_IR",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `فونت ${font.nameFa}` }],
    },
  };
}

/** کد آمادهٔ استفاده؛ برای فونت گوگل لینک CSS، برای بقیه @font-face */
function cssSnippet(font: PersianFont) {
  if (font.source === "google") {
    const axis = font.variable
      ? `:wght@${font.weights[0]}..${font.weights[font.weights.length - 1]}`
      : `:wght@${font.weights.join(";")}`;
    return `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${font.family.replace(/ /g, "+")}${axis}&display=swap">

body {
  font-family: "${font.family}", Tahoma, sans-serif;
}`;
  }
  return `@font-face {
  font-family: "${font.family}";
  src: url("/fonts/${font.family}.woff2") format("woff2");
  font-weight: ${font.variable ? `${font.weights[0]} ${font.weights[font.weights.length - 1]}` : "400"};
  font-display: swap;
}

body {
  font-family: "${font.family}", Tahoma, sans-serif;
}`;
}

export default async function FontPage({ params }: Props) {
  const font = fontBySlug((await params).slug);
  if (!font) notFound();
  const ff = FONT_FAMILY[font.slug];
  const url = `/tools/persian-fonts/${font.slug}`;
  // فونت‌های انگلیسی‌ای که همین فونت رو پیشنهاد کردن؛ اول اون‌هایی که پیشنهاد اصلی‌شونه
  const pairs = ENGLISH_FONTS.filter((f) => f.pairsWith.includes(font.slug))
    .sort((a, b) => a.pairsWith.indexOf(font.slug) - b.pairsWith.indexOf(font.slug))
    .slice(0, 3);
  const similar = PERSIAN_FONTS.filter((f) => f.category === font.category && f.slug !== font.slug).slice(0, 6);

  const facts: [string, string][] = [
    ["نام فنی", font.family],
    ["کاربرد", CATEGORY_LABEL[font.category]],
    ...(font.designer ? [["طراح", font.designer] as [string, string]] : []),
    ["وزن‌ها", `${toFa(font.weights.length)} وزن (${toFa(font.weights[0])} تا ${toFa(font.weights[font.weights.length - 1])})`],
    ["فونت متغیر", font.variable ? "دارد" : "ندارد"],
    ["مجوز", "SIL Open Font License 1.1، رایگان برای استفادهٔ تجاری"],
    ["منبع", font.source === "google" ? "Google Fonts" : "GitHub"],
  ];

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "WebPage",
              name: `فونت ${font.nameFa}`,
              url: absoluteUrl(url),
              inLanguage: "fa",
              description: font.summary,
              publisher: { "@id": ORG_ID },
              about: {
                "@type": "CreativeWork",
                name: font.family,
                alternateName: font.nameFa,
                ...(font.designer && { creator: { "@type": "Person", name: font.designer } }),
                license: "https://openfontlicense.org/open-font-license-official-text/",
                url: font.url,
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "ابزارها", item: absoluteUrl("/tools") },
                { "@type": "ListItem", position: 2, name: "تست فونت فارسی", item: absoluteUrl("/tools/persian-fonts") },
                { "@type": "ListItem", position: 3, name: `فونت ${font.nameFa}` },
              ],
            },
          ],
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero
          path="/tools/persian-fonts"
          eyebrow={`PERSIAN FONTS · ${font.family.toUpperCase()}`}
          title={`فونت ${font.nameFa}`}
          body={font.summary}
          back={{ href: "/tools/persian-fonts", label: "همهٔ فونت‌ها" }}
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-20 font-body text-[#1a1714]">
          {/* نمونهٔ بزرگ با خودِ فونت */}
          <section className="rounded-3xl bg-white border border-[#e8e2d9] p-8 md:p-12 mb-10" style={{ fontFamily: ff }}>
            <p className="text-5xl md:text-7xl leading-[1.5] mb-6" style={{ fontWeight: font.weights[Math.floor(font.weights.length / 2)] }}>
              {font.nameFa}
            </p>
            <p className="text-xl leading-loose text-[#4a4540]">
              ا ب پ ت ث ج چ ح خ د ذ ر ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ه ی
            </p>
            <p className="text-xl leading-loose text-[#4a4540]">۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹</p>
            <p className="text-xl leading-loose text-[#4a4540]">۱۲۰٬۰۰۰ تومان، ۱۴۰۵/۰۹/۲۳، ۴۸٪</p>
          </section>

          <div className="grid md:grid-cols-[1fr_320px] gap-10 mb-14">
            {/* وزن‌ها */}
            <section>
              <h2 className={`${H2} mb-6`}>همهٔ وزن‌ها</h2>
              <ul className="space-y-4" style={{ fontFamily: ff }}>
                {font.weights.map((w) => (
                  <li key={w} className="flex items-baseline gap-4 border-b border-[#efe9e0] pb-3">
                    <span className="font-display text-xs text-[#a09990] w-10 shrink-0" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                      {w}
                    </span>
                    <span className="text-2xl leading-relaxed" style={{ fontWeight: w }}>
                      طراحی رابط کاربری فارسی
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
                {font.source === "google" ? <ExternalLink size={16} /> : <Download size={16} />}
                دانلود از {font.source === "google" ? "Google Fonts" : "GitHub"}
              </a>
            </aside>
          </div>

          {/* در رابط کاربری */}
          <section className="mb-14">
            <h2 className={`${H2} mb-6`}>{`${font.nameFa} در رابط کاربری`}</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6">
                <UiPreview font={{ ...font, ff }} dark={false} />
              </div>
              <div className="rounded-3xl bg-[#1a1714] p-6">
                <UiPreview font={{ ...font, ff }} dark />
              </div>
            </div>
          </section>

          {/* نکته‌ها */}
          <section className="mb-14">
            <h2 className={`${H2} mb-4`}>{`کِی از ${font.nameFa} استفاده کنیم؟`}</h2>
            <ul className="space-y-3 list-disc ps-5 text-[#4a4540] leading-loose">
              {font.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </section>

          {/* ترکیب با انگلیسی */}
          {pairs.length > 0 && (
            <section className="mb-14">
              <h2 className={`${H2} mb-3`}>{`فونت انگلیسی مناسب کنار ${font.nameFa}`}</h2>
              <p className="text-[#4a4540] leading-loose mb-6">
                حروف لاتین هر نمونه با فونت پیشنهادی نوشته شده و حروف فارسی با {font.nameFa}.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pairs.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/tools/english-fonts/${p.slug}`}
                    className="group rounded-3xl bg-white border border-[#e8e2d9] p-6 hover:border-[#1a1714] transition-colors"
                  >
                    <span className="block mb-5 text-xs text-[#6b6560]">
                      {font.nameFa} + <span dir="ltr">{p.family}</span>
                    </span>
                    <span className="block" style={{ fontFamily: `${EN_FONT_FAMILY[p.slug].split(",")[0]}, ${ff}` }}>
                      <span className="block text-2xl leading-[1.6] mb-2" style={{ fontWeight: 700 }}>
                        داشبورد Analytics نسخهٔ 2.4
                      </span>
                      <span className="block text-base leading-loose text-[#4a4540]">
                        ورود با Google یا Email، و خروجی گرفتن به PDF در کمتر از ۳۰ ثانیه.
                      </span>
                    </span>
                    <span className="block mt-4 text-xs font-bold text-[#5B3FD9] group-hover:underline underline-offset-4">
                      فونت <span dir="ltr">{p.family}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* کد */}
          <section className="mb-14">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className={`${H2}`}>استفاده در سایت</h2>
              <CopyButton text={cssSnippet(font)} label="کپی کد" />
            </div>
            <pre dir="ltr" className="rounded-2xl bg-[#1a1714] text-[#e8e2d9] text-sm p-6 overflow-x-auto leading-relaxed">
              <code>{cssSnippet(font)}</code>
            </pre>
            {font.source === "github" && (
              <p className="text-sm text-[#6b6560] mt-3 leading-loose">
                فایل woff2 رو از گیت‌هاب بگیر، در پوشهٔ fonts سایتت بذار و مسیر بالا رو با اسم فایل خودت عوض کن.
              </p>
            )}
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
                    href={`/tools/persian-fonts/${f.slug}`}
                    className="rounded-2xl bg-white border border-[#e8e2d9] p-5 hover:border-[#1a1714] transition-colors"
                    style={{ contentVisibility: "auto", containIntrinsicSize: "auto 110px" }}
                  >
                    <span className="block text-2xl mb-1" style={{ fontFamily: FONT_FAMILY[f.slug] }}>
                      {f.nameFa}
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
            title={`${font.nameFa} رو توی یک رابط واقعی امتحان کن`}
            body="تایپوگرافی رابط فارسی یکی از فصل‌های دورهٔ طراحی رابط کاربریه: از انتخاب فونت تا مقیاس تایپ و ترکیب فارسی و انگلیسی، روی پروژهٔ واقعی."
            primary={{ href: mainCourse("ui").href, label: "دربارهٔ دوره" }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
