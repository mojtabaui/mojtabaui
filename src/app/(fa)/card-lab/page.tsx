import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { courses } from "@/lib/mock-data";
import { CardBlueprint, CardOrbit, CardPoster } from "@/components/course-cards/CardVariants";

export const metadata: Metadata = {
  title: "آزمایشگاه کارت دوره",
  robots: { index: false, follow: false },
};

const list = courses.filter((c) => c.type !== "workshop");

const VARIANTS = [
  {
    key: "A",
    name: "پوستری",
    note: "ترکیب هندسیِ تخت با رنگ هر دوره. تصویر به لبهٔ کارت چسبیده.",
    Card: CardPoster,
    dark: false,
  },
  {
    key: "B",
    name: "مدار",
    note: "کارت تیره با حلقه‌های هیروی سایت و نورِ رنگ هر دوره.",
    Card: CardOrbit,
    dark: true,
  },
  {
    key: "C",
    name: "بلوپرینت",
    note: "طرح خطی روی کاغذ شطرنجی، مثل وایرفریم با خط‌اندازه. قابِ تصویر توکاره.",
    Card: CardBlueprint,
    dark: false,
  },
] as const;

export default function CardLab() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#f7f4ef] pt-[var(--nav-h)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="font-display text-[10px] uppercase tracking-[0.22em] text-[#a09990]">Card lab</div>
          <h1 className="mt-3 font-body text-3xl font-black text-[#1a1714] md:text-4xl">حالت‌های آزمایشیِ کارت دوره</h1>
          <p className="mt-4 max-w-2xl font-body leading-[1.9] text-[#4a4540]">
            سه حالتِ کارت افقی با دادهٔ واقعیِ دوره‌ها. تصویرها با کد کشیده شدن، فایل عکس ندارن و در هیچ اندازه‌ای برش نمی‌خورن. هر کدوم رو پسندیدی بگو تا جای کارت فعلی بشینه.
          </p>
        </div>

        {VARIANTS.map(({ key, name, note, Card, dark }) => (
          <section key={key} className={dark ? "bg-[#0a0908]" : undefined}>
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
              <div className="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span dir="ltr" className={`font-display text-sm font-bold ${dark ? "text-[#a48cff]" : "text-[#7c5cfc]"}`}>
                  {key}
                </span>
                <h2 className={`font-body text-2xl font-black ${dark ? "text-white" : "text-[#1a1714]"}`}>{name}</h2>
                <p className={`font-body text-sm ${dark ? "text-white/60" : "text-[#6b6560]"}`}>{note}</p>
              </div>
              <ul className="grid gap-5 lg:grid-cols-2">
                {list.map((course) => (
                  <li key={course.slug}>
                    <Card course={course} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
