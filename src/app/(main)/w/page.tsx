import type { Metadata } from "next";
import { cookies } from "next/headers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Guide, { type Chapter } from "@/components/workshop/Guide";
import { WORKSHOP_COOKIE, isValidCode } from "@/lib/workshop/access";
import deck from "@/lib/workshop/deck.json";
import { enterWorkshop } from "./actions";

/**
 * راهنمای کارگاه «تولید محتوا با هوش مصنوعی» — پشتِ کد دوره.
 *
 * محتوا از فایل‌های خودِ اسلایدها ساخته می‌شه (deck/export-web.js) و فقط
 * بعد از درست‌بودنِ کوکی، سمت سرور رندر می‌شه؛ بدون کد چیزی به مرورگر نمی‌رسه.
 */

export const metadata: Metadata = {
  title: "پرامپت‌های کارگاه تولید محتوا با هوش مصنوعی",
  description: "پرامپت‌های آماده‌ی کپی، مخصوص شرکت‌کننده‌های کارگاه.",
  robots: { index: false, follow: false },
};

const chapters = deck as unknown as Chapter[];
const FA = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export default async function WorkshopPage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const ok = isValidCode((await cookies()).get(WORKSHOP_COOKIE)?.value);
  const wrong = !!(await searchParams).e;

  return (
    <>
      <Navbar />
      <main className="flex-1 min-h-screen dot-bg bg-[#FAF6F1] px-4 pt-[var(--nav-h)] pb-20">
        {!ok ? (
          <div className="mx-auto max-w-sm pt-16 text-center sm:pt-24">
            <p className="text-sm text-neutral-500">خانه هنر و اندیشه صریر</p>
            <h1 className="mt-2 text-3xl font-black leading-[1.4]">پرامپت‌های کارگاه تولید محتوا با هوش مصنوعی</h1>
            <p className="mt-3 leading-7 text-neutral-600">پرامپت‌های آماده‌ی کپی کارگاه. کدی که سر کارگاه گرفتی رو وارد کن.</p>
            <form action={enterWorkshop} className="mt-8 space-y-3">
              <input
                name="code"
                required
                autoComplete="off"
                autoCapitalize="characters"
                dir="ltr"
                placeholder="کد کارگاه"
                className="w-full rounded-2xl border-2 border-neutral-900 bg-white px-5 py-3.5 text-center text-lg font-bold tracking-widest outline-none placeholder:font-normal placeholder:tracking-normal"
              />
              {wrong && <p className="text-sm font-semibold text-[#d63a2a]">کد درست نیست. دوباره امتحان کن؛ بزرگ و کوچیک بودن حروف مهم نیست.</p>}
              <button type="submit" className="w-full rounded-2xl bg-neutral-900 px-5 py-3.5 font-bold text-white transition active:scale-[.98]">ورود</button>
            </form>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl pt-10 sm:pt-14">
            <header className="mb-6 text-center">
              <p className="text-sm text-neutral-500">مجتبا یزدان‌پناه · خانه هنر و اندیشه صریر</p>
              <h1 className="mt-2 text-3xl font-black leading-[1.4] sm:text-4xl">پرامپت‌های کارگاه</h1>
              <p className="mx-auto mt-3 max-w-xl leading-7 text-neutral-600">همه‌ی پرامپت‌ها و قالب‌هایی که سر کارگاه دیدی، آماده‌ی کپی.</p>
            </header>
            <section className="mb-10 rounded-2xl border-2 border-neutral-900 bg-white p-5">
              <h2 className="mb-3 text-lg font-black">راهنمای استفاده</h2>
              <ol className="list-decimal space-y-2 pr-5 text-[15px] leading-7 text-neutral-800">
                <li>پرامپت رو با دکمه‌ی «کپی» بردار و توی ChatGPT بچسبون؛ بهتره داخل Project پیجت.</li>
                <li>
                  جاهای خالی
                  <span className="mx-1 rounded border-b-2 border-dashed border-[#d63a2a] bg-[#d63a2a]/5 px-1 text-[#b02a1d]">این‌شکلی</span>
                  رو با اطلاعات واقعی کسب‌وکارت پر کن: اسم، شهر، قیمت، مخاطب. هر چی دقیق‌تر، جواب بهتر.
                </li>
                <li>جواب اول رو قبول نکن؛ با یه جمله اصلاحش کن: «کوتاه‌تر»، «صمیمی‌تر»، «فقط خط اول رو عوض کن».</li>
                <li>برای عکس: اگه محصول واقعی داری، عکسش رو هم بفرست و بگو «خود محصول عوض نشه».</li>
                <li>قیمت، تاریخ و ادعاها رو قبل از انتشار خودت چک کن.</li>
              </ol>
            </section>
            <nav className="sticky top-[var(--nav-h)] z-10 -mx-4 mb-10 flex gap-2 overflow-x-auto bg-[#FAF6F1]/95 px-4 py-3 backdrop-blur">
              {chapters.map((c) => (
                <a key={c.n} href={`#ch${c.n}`} className="shrink-0 rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-sm font-semibold">
                  {c.n ? `${FA(c.n)}. ` : ""}{c.title}
                </a>
              ))}
            </nav>
            <Guide chapters={chapters} />
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
