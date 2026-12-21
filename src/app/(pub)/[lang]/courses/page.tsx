import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CoursesClient from "@/components/CoursesClient";
import PageHero, { HeroPhoto } from "@/components/PageHero";
import MarqueeBand from "@/components/MarqueeBand";
import FormatCompare from "@/components/FormatCompare";
import { infinityCourses, videoCourses, workshopCourses, courses } from "@/lib/mock-data";
import { langAlternates, resolveLang } from "@/lib/i18n";
import { PAGES } from "@/lib/i18n/dict/pages";
import { getCurrentCampaign, getRobotypeOffer } from "@/lib/campaign.server";
import { applyCampaignPrices } from "@/lib/campaign";
import { MISSIONS, EPISODE_COUNT } from "@/lib/odyssey";
import { isYalda } from "@/lib/yalda-meta";
import { ROBOTYPE_PRICE } from "@/lib/ai7-curriculum";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = resolveLang((await params).lang);
  const t = PAGES[lang].courses;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: langAlternates("/courses", lang),
  };
}

const fa = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export default async function CoursesPage({ params }: Props) {
  // زبان از مسیر میاد نه از هدر، تا صفحه ایستا ساخته بشه
  const lang = resolveLang((await params).lang);
  const t = PAGES[lang].courses;
  const num = (n: number | string) => (lang === "fa" ? fa(n) : String(n));
  const { campaign, now } = await getCurrentCampaign();
  const robotypeOffer = await getRobotypeOffer(lang);
  const robotypeFull = ROBOTYPE_PRICE.toLocaleString(lang === "fa" ? "fa-IR" : "en-US");

  const visible = courses.filter((c) => !c.hidden);
  const totalHours = visible.reduce((sum, c) => sum + (c.videoHours ?? 0), 0);
  const totalProjects = visible.reduce((sum, c) => sum + (c.projects ?? 0), 0);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[var(--nav-h)] bg-[#FAF6F1]">

        {/* Header */}
        <PageHero
          eyebrow="COURSES"
          title={t.title}
          body={t.body}
          stats={[
            { num: num(visible.length), label: t.stats.courses },
            { num: `${num(totalHours)}+`, label: t.stats.hours },
            { num: `${num(totalProjects)}+`, label: t.stats.projects },
          ]}
          aside={
            <HeroPhoto
              src="/images/instructor-portrait.jpg"
              alt={t.portraitAlt}
              ratio="4/5"
              position="top"
              caption={{ kicker: "INSTRUCTOR", title: t.instructor, note: t.experience }}
            />
          }
        />

        <MarqueeBand />

        {/* Grid */}
        <section className="pb-24 pt-16 max-w-7xl mx-auto px-4 sm:px-6">
          <CoursesClient
            infinityCourses={applyCampaignPrices(infinityCourses, campaign, now)}
            videoCourses={applyCampaignPrices(videoCourses, campaign, now)}
            workshopCourses={applyCampaignPrices(workshopCourses, campaign, now)}
            robotype={{
              price: robotypeOffer?.price ?? robotypeFull,
              original: robotypeOffer ? robotypeFull : undefined,
              chapters: MISSIONS.length,
              lessons: EPISODE_COUNT,
              yalda: !!robotypeOffer && isYalda(campaign),
            }}
          />
        </section>

        {/* مقایسه‌ی نسخه‌ها — از صفحه‌ی اصلی به این‌جا منتقل شد */}
        <FormatCompare lang={lang} />

      </main>
      <Footer />
    </>
  );
}
