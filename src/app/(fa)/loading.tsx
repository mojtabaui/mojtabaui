import Navbar from "@/components/Navbar";

/*
 * حالتِ بارگذاریِ مشترکِ همهٔ صفحه‌ها. همهٔ مسیرها پویا هستن (زبان از درخواست
 * خونده می‌شه)، پس بدون این فایل کلیک روی هر لینک تا رسیدنِ جواب سرور هیچ
 * تغییری نشون نمی‌داد. با این فایل Next همین قاب رو از قبل prefetch می‌کنه و
 * صفحه فوراً عوض می‌شه؛ محتوای واقعی که رسید جاش می‌شینه.
 * شکلش همون سربرگ PageHero‌ـه تا جابه‌جایی کم باشه.
 */
function Bar({ className }: { className: string }) {
  return <div className={`rounded-full bg-[#1a1714]/[0.07] motion-safe:animate-pulse ${className}`} />;
}

export default function Loading() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]" aria-busy="true">
        <span className="sr-only" role="status">
          در حال بارگذاری…
        </span>
        <section className="relative overflow-hidden border-b border-[#ece5db] bg-[linear-gradient(180deg,#ffffff_0%,#FAF6F1_100%)]">
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 md:min-h-[392px] md:grid-cols-[minmax(0,1fr)_auto] md:py-14">
            <div aria-hidden>
              <Bar className="mb-5 h-3 w-28" />
              <Bar className="mb-4 h-9 w-3/4 max-w-xl" />
              <Bar className="mb-3 h-4 w-full max-w-2xl" />
              <Bar className="h-4 w-2/3 max-w-lg" />
            </div>
            <div
              className="hidden h-[240px] w-[320px] rounded-[28px] bg-white shadow-[0_0_0_1px_rgba(26,23,20,0.06)] md:block lg:w-[420px]"
              aria-hidden
            />
          </div>
        </section>
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-48 rounded-3xl border border-[#e8e2d9] bg-white" />
          ))}
        </div>
      </main>
    </>
  );
}
