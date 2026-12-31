import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero, { HeroArt } from "@/components/PageHero";
import GraduatesBrowser from "@/components/graduates/GraduatesBrowser";
import { GRAD_TRACKS, TRACK_INFO, getGraduates, toFaDigits } from "@/lib/graduates";

export const metadata: Metadata = {
  title: "فارغ‌التحصیل‌های مدرسه دیزاین ملینا | مدرک‌های صادرشده",
  description: "فهرست مدرک‌های صادرشدهٔ دوره‌های طراحی رابط کاربری، تجربه کاربری، کوادکمپ و ROBOTYPE؛ هر مدرک با کد یکتا قابل استعلامه.",
  // اسم دانشجوها در جست‌وجوی گوگل نمی‌ره، مثل خودِ صفحه‌های مدرک
  robots: { index: false, follow: true },
};

export default async function GraduatesPage() {
  const all = await getGraduates();

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <PageHero
          eyebrow="GRADUATES"
          title="فارغ‌التحصیل‌های ملینا"
          body={`${toFaDigits(all.length)} نفر تا امروز یک دورهٔ ملینا رو تموم کردن و پروژهٔ نهایی‌شون رو تحویل دادن. جدیدترین مدرک‌ها اول می‌آن؛ روی هر کارت بزن تا سند اصلی و قابل استعلامش رو ببینی.`}
          stats={GRAD_TRACKS.map((t) => ({
            num: toFaDigits(all.filter((g) => g.track === t).length),
            label: TRACK_INFO[t].fa,
          }))}
          aside={<HeroArt art="graduates" />}
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 pb-20">
          <GraduatesBrowser all={all} />
          <p className="mt-14 font-body text-sm text-[#a09990] leading-loose text-center">
            مدرکی دستت رسیده و می‌خوای اعتبارش رو بسنجی؟{" "}
            <Link href="/certificates" className="font-bold text-[#1a1714] underline underline-offset-4">
              استعلام با کد
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
