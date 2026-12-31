import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CopyPrompt from "@/components/CopyPrompt";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CITIES, cityById } from "../cities";

/** مقصدِ QRِ پوسترهای چاپیِ کارگاه: پرامپتِ تصویرِ همون شهر، آمادهٔ کپی */

export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const c = cityById((await params).city);
  if (!c) return {};
  return {
    title: `پرامپت پوستر ${c.fa} | کارگاه تولید محتوا با هوش مصنوعی`,
    description: `پرامپت تصویر پوستر ${c.fa}؛ کپی کن و توی ChatGPT یا هر ابزار تصویرسازی بزن.`,
    robots: { index: false },
  };
}

export default async function CityPromptPage({ params }: { params: Promise<{ city: string }> }) {
  const c = cityById((await params).city);
  if (!c) notFound();

  return (
    <>
    <Navbar />
    <main className="flex-1 pt-[var(--nav-h)] min-h-screen dot-bg bg-[#FAF6F1] px-4 pb-12 sm:pb-20">
      <div className="h-12 sm:h-20" />
      <div className="mx-auto max-w-md space-y-6">
        <header className="space-y-2 text-center">
          <p className="text-sm text-neutral-500">کارگاه تولید محتوا با هوش مصنوعی</p>
          <h1 className="text-3xl font-black">پرامپت پوستر {c.fa}</h1>
          <p className="text-[15px] leading-7 text-neutral-600">
            پوستری که روی کارتت دیدی با همین متن ساخته شده. کپی کن و توی ChatGPT یا هر ابزار
            تصویرسازی بزن؛ بعد شهر رو عوض کن و ببین چی درمیاد.
          </p>
        </header>

        <CopyPrompt text={c.prompt} />

        <p className="rounded-2xl bg-white/60 p-4 text-[14px] leading-7 text-neutral-600">
          برای نتیجه‌ی نزدیک‌تر: از کارت عکس بگیر و همراه پرامپت بفرست و بنویس
          «با همین سبک و همین سه رنگ بساز». اگه چیزی فرق داشت، فقط همون یک مورد رو با یک جمله اصلاح کن.
        </p>

        <nav className="flex flex-wrap justify-center gap-2 pt-2">
          {CITIES.filter((x) => x.id !== c.id).map((x) => (
            <Link
              key={x.id}
              href={`/p/${x.id}`}
              className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold"
            >
              {x.fa}
            </Link>
          ))}
        </nav>

        <p className="pt-4 text-center text-xs text-neutral-500">
          مجتبا یزدان‌پناه · خانه هنر و اندیشه صریر
        </p>
      </div>
    </main>
    <Footer />
    </>
  );
}
