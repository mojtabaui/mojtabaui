import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
        <section className="dot-bg-dark bg-[#1a1714] pt-14 pb-16 relative overflow-hidden">
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none font-display font-black text-white leading-none"
            style={{ fontSize: "clamp(6rem, 18vw, 14rem)", opacity: 0.03 }}
            aria-hidden
          >
            GRADUATES
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
            <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a48cff] mb-4">GRADUATES</div>
            <h1 className="font-body font-black text-3xl md:text-5xl text-white leading-[1.3] mb-4">فارغ‌التحصیل‌های ملینا</h1>
            <p className="text-white/60 font-body text-lg leading-relaxed max-w-2xl mb-10">
              {toFaDigits(all.length)} نفر تا امروز یک دورهٔ ملینا رو تموم کردن و پروژهٔ نهایی‌شون رو تحویل دادن. جدیدترین مدرک‌ها اول
              می‌آن؛ روی هر کارت بزن تا سند اصلی و قابل استعلامش رو ببینی.
            </p>
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden bg-white/10 max-w-3xl">
              {GRAD_TRACKS.map((t) => (
                <div key={t} className="bg-[#1a1714] px-5 py-4">
                  <dt className="font-body text-sm text-white/50 mb-1">{TRACK_INFO[t].fa}</dt>
                  <dd className="font-display font-black text-3xl text-white">{toFaDigits(all.filter((g) => g.track === t).length)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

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
