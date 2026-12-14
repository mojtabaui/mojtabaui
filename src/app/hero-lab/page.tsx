import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HEROES } from "@/components/heroes";

export const metadata: Metadata = {
  title: "آزمایشگاه هیرو",
  robots: { index: false, follow: false },
};

/** توضیحِ کوتاهِ هر ایده، برای انتخاب */
const NOTES: Record<string, string> = {
  canvas:
    "کلِ هیرو یک بومِ فیگماست: تیتر داخل یک فریمِ انتخاب‌شده، نشانگرِ هم‌کلاسی‌ها دورش، پنلِ لایه‌ها با اسمِ دوره‌ها و یک کامنتِ فیدبکِ هفتگی. «کار گروهی و فیدبک» رو نشون می‌ده، بدون عکسِ آدم.",
  editorial:
    "تیترِ بزرگِ سه‌کلمه‌ای مثل جلدِ مجله (یاد بگیر. بساز. نشون بده.)، کنارش گریدِ سوئیسی از کاشی‌های UI که خروجیِ دوره‌ها رو تداعی می‌کنه، و پایینش فهرستِ شماره‌دارِ چهار دوره.",
  path:
    "تیتر وسط، زیرش مسیرِ یادگیری در چهار مرحله: اسکچ روی کاغذ، وایرفریم روی کاغذِ شطرنجی، رابط در فریمِ فیگما، و محصولِ زنده در مرورگر؛ روی یک خطِ زمانی.",
  dark:
    "زمینهٔ تیره با لهجهٔ بنفش؛ یک داشبورد و یک موبایل که از روی یک پرامپت دارن سرهم می‌شن. زاویهٔ AI-native و ROBOTYPE، دکمهٔ دوم هم به ROBOTYPE می‌ره.",
  hands:
    "نسخهٔ قبلی: تیترِ وسط‌چین با لهجهٔ قرمز و مدارها. تصویرِ دست‌ها هنوز ساخته نشده.",
};

export default function HeroLab() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[var(--nav-h)]" style={{ backgroundColor: "#FAF6F1" }}>
        <div className="max-w-4xl mx-auto px-5 sm:px-6 py-16">
          <div className="font-display text-[10px] tracking-[0.22em] uppercase text-[#a09990] mb-3">Hero lab</div>
          <h1 className="font-body font-black text-3xl md:text-4xl text-[#1a1714] mb-4">نمونه‌های هیروی صفحهٔ اول</h1>
          <p className="font-body text-[#4a4540] leading-[1.9] mb-10 max-w-2xl">
            هر نمونه رو می‌تونی تنها ببینی، یا روی صفحهٔ اصلی و کنارِ بقیهٔ سکشن‌ها. برای نسخهٔ انگلیسی، زبان رو از نوار بالا عوض کن.
          </p>

          <ol className="space-y-4">
            {Object.entries(HEROES).map(([key, h], i) => (
              <li key={key} className="rounded-3xl border border-[#e8e2d9] bg-white p-6 sm:p-7">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="font-display text-xs text-[#a09990]" dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display font-bold text-xl text-[#1a1714]" dir="ltr">
                    {h.name}
                  </h2>
                  <code className="font-display text-xs text-[#7c5cfc]" dir="ltr">
                    ?hero={key}
                  </code>
                </div>
                <p className="font-body text-sm text-[#4a4540] leading-[1.9] mb-5">{NOTES[key]}</p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/?hero=${key}`}
                    className="inline-flex items-center gap-2 bg-[#1a1714] hover:bg-[#2d2926] text-white font-body text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                  >
                    روی صفحهٔ اصلی
                    <ArrowLeft size={14} aria-hidden />
                  </Link>
                  <Link
                    href={`/hero-lab/${key}`}
                    className="inline-flex items-center gap-2 border border-[#e8e2d9] hover:border-[#1a1714]/25 text-[#4a4540] hover:text-[#1a1714] font-body text-sm px-5 py-2.5 rounded-xl transition-colors"
                  >
                    فقط هیرو
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <Footer />
    </>
  );
}
