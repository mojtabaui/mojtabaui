import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero, { HeroPhoto } from "@/components/PageHero";
import { DetailCta, H2 } from "@/components/detail/Detail";
import { caseStudies, caseStudyCover } from "@/lib/case-studies";
import { langAlternates, langOf } from "@/lib/i18n";
import { PAGES } from "@/lib/i18n/dict/pages";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

/** فقط اسلاگ‌های موجود معتبرن؛ بقیه صفحهٔ ۴۰۴ رو می‌بینن */
export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

const LABELS = {
  fa: {
    team: "تیم طراحی",
    mentors: "استاد و منتور",
    duration: "مدت",
    screens: "حجم کار",
    year: "سال",
    full: "کیس استادی کامل",
    hint: "روی هر تصویر بزن تا با اندازه‌ی کامل باز بشه.",
    part: (n: number, of: number) => `بخش ${n.toLocaleString("fa-IR")} از ${of.toLocaleString("fa-IR")}`,
    ctaTitle: "می‌خوای کیس استادی بعدی مال تو باشه؟",
    ctaBody: "این پروژه رو دانشجوها کنار منتور جلو بردن، از تحقیق کاربر تا رابط نهایی. دوره‌ها رو ببین و از همون‌جا شروع کن.",
    ctaButton: "دیدن دوره‌ها",
    telegram: "پرسیدن در تلگرام",
    brand: "مدرسه دیزاین ملینا",
  },
  en: {
    team: "Design team",
    mentors: "Instructor and mentors",
    duration: "Duration",
    screens: "Scope",
    year: "Year",
    full: "The full case study",
    hint: "The original is in Persian. Select any image to open it full size.",
    part: (n: number, of: number) => `part ${n} of ${of}`,
    ctaTitle: "Want the next case study to be yours?",
    ctaBody: "Students took this project from user research to final UI alongside a mentor. Have a look at the courses.",
    ctaButton: "Browse courses",
    telegram: "Ask on Telegram",
    brand: "Melina Design School",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lang = await langOf(params);
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  const title = study.title[lang];
  const description = study.summary[lang];
  const images = [{ url: caseStudyCover(slug), alt: title }];
  return {
    title: `${title} | ${LABELS[lang].brand}`,
    description,
    alternates: langAlternates(`/projects/${slug}`, lang),
    openGraph: { title, description, type: "article", images },
    twitter: { card: "summary_large_image", title, description, images: [caseStudyCover(slug)] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const lang = await langOf(params);
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const t = LABELS[lang];
  const title = study.title[lang];
  const total = study.imageHeights.length;

  return (
    <>
      <JsonLd
        data={{
          "@type": "CreativeWork",
          name: title,
          description: study.summary[lang],
          image: absoluteUrl(caseStudyCover(slug)),
          url: absoluteUrl(`/projects/${slug}`),
          inLanguage: "fa",
          creator: study.team.map((m) => ({ "@type": "Person", name: m[lang] })),
          publisher: { "@id": ORG_ID },
        }}
      />
      <Navbar />
      <main className="min-h-screen flex-1 bg-[#FAF6F1] pt-[var(--nav-h)]">
        <PageHero
          crumbs={[{ href: "/projects", label: PAGES[lang].projects.title }, { label: title }]}
          title={title}
          body={study.summary[lang]}
          aside={<HeroPhoto src={caseStudyCover(slug)} />}
        >
          <a
            href={study.figmaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1a1714] px-5 py-3 font-body text-sm font-bold text-white transition-colors hover:bg-[#332e29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
          >
            {PAGES[lang].projects.openFigma}
            <ExternalLink size={15} aria-hidden />
          </a>
        </PageHero>

        <section className="mx-auto grid max-w-5xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[minmax(0,1fr)_260px] md:gap-16">
          <div className="space-y-10">
            {study.sections.map((s) => (
              <div key={s.title.fa}>
                <h2 className={`${H2} mb-3`}>{s.title[lang]}</h2>
                <p className="font-body text-base leading-loose text-[#4d4741] md:text-[17px]">{s.body[lang]}</p>
              </div>
            ))}
          </div>

          <dl className="h-fit space-y-6 border-t-2 pt-6 font-body text-sm" style={{ borderColor: study.accent }}>
            <div>
              <dt className="mb-2 text-[#756d65]">{t.team}</dt>
              {study.team.map((m) => (
                <dd key={m.fa} className="font-bold leading-loose text-[#1a1714]">{m[lang]}</dd>
              ))}
            </div>
            <div>
              <dt className="mb-2 text-[#756d65]">{t.mentors}</dt>
              {study.mentors.map((m) => (
                <dd key={m.name.fa} className="leading-loose text-[#1a1714]">
                  <span className="font-bold">{m.name[lang]}</span>
                  <span className="text-[#756d65]"> ({m.role[lang]})</span>
                </dd>
              ))}
            </div>
            {[
              [t.duration, study.duration[lang]],
              [t.screens, study.screens?.[lang]],
              [t.year, study.year?.[lang]],
            ]
              .filter(([, value]) => value)
              .map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-[#756d65]">{label}</dt>
                <dd className="font-bold text-[#1a1714]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mx-auto max-w-6xl sm:px-6" aria-labelledby="full-case">
          <div className="mb-6 px-4 sm:px-0">
            <h2 id="full-case" className={H2}>{t.full}</h2>
            <p className="mt-2 font-body text-[15px] leading-relaxed text-[#756d65]">{t.hint}</p>
          </div>
          {/* برش‌ها باید بی‌درز زیر هم بشینن؛ از قبل WebP و سبکن، پس بهینه‌ساز لازم نیست */}
          <div className="overflow-hidden bg-white sm:rounded-3xl sm:border sm:border-[#e8e2d9]">
            {study.imageHeights.map((height, i) => {
              const src = `/images/case-studies/${slug}/${String(i + 1).padStart(2, "0")}.webp`;
              return (
                <a
                  key={src}
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#7c5cfc]"
                >
                  <Image
                    src={src}
                    alt={`${title}، ${t.part(i + 1, total)}`}
                    width={study.imageWidth}
                    height={height}
                    unoptimized
                    className="block h-auto w-full"
                  />
                </a>
              );
            })}
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <DetailCta
            title={t.ctaTitle}
            body={t.ctaBody}
            primary={{ href: "/courses", label: t.ctaButton }}
            telegramLabel={t.telegram}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
