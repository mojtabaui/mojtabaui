import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { YaldaRibbon } from "@/components/yalda/YaldaArt";

/**
 * کارت روبوتایپ داخلِ شبکهٔ دوره‌ها (صفحهٔ اصلی و /courses). همون قالبِ
 * کارتِ دوره‌های دیگه‌ست، ولی کاورش مشکیه با پوسترِ خودِ دوره. روبوتایپ
 * توی mock-data نیست، پس داده‌هاش از سرور به‌صورت prop میان.
 */
export interface RobotypeCardData {
  /** قیمتِ فعلی، قالب‌بندی‌شده و بدون واحد */
  price: string;
  /** قیمتِ قبل از تخفیف؛ فقط وقتی تخفیف هست */
  original?: string;
  chapters: number;
  lessons: number;
  yalda?: boolean;
}

export default function RobotypeGridCard({ lang, data }: { lang: "fa" | "en"; data: RobotypeCardData }) {
  const fa = lang === "fa";
  const n = (v: number) => (fa ? v.toLocaleString("fa-IR") : String(v));
  const Forward = fa ? ArrowLeft : ArrowRight;
  const unit = fa ? "تومان" : "toman";
  const chips = fa
    ? [`${n(data.chapters)} فصل`, `${n(data.lessons)} درس`, "یک پروژهٔ واقعی", "دسترسی همیشگی"]
    : [`${data.chapters} chapters`, `${data.lessons} lessons`, "One real project", "Lifetime access"];

  return (
    <Link
      href="/courses/robotype"
      className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-[#fbf7f0] shadow-[0_0_0_1px_rgba(26,23,20,0.09)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(26,23,20,0.12),0_28px_50px_-30px_rgba(26,23,20,0.45)] lg:flex-row focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5cfc]"
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-[#0a0908] lg:aspect-auto lg:min-h-[272px] lg:w-[34%]">
        <Image
          src="/images/robotype-poster.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 420px, 100vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute end-3 top-3 rounded-full bg-[#f4efe8] px-3 py-1 font-body text-[11.5px] font-bold text-[#1a1714]">
          {fa ? "جدید" : "New"}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#1a1714] px-2.5 py-1 font-body text-[11px] font-bold text-white">
            {fa ? "ویدیویی" : "Video"}
          </span>
          <span className="font-display text-[10px] font-bold tracking-[0.2em] text-[#8a837a]">AI NATIVE PRODUCT DESIGN</span>
        </div>
        <h3 className="mt-3 font-body text-[20px] font-black leading-[1.5] text-[#1a1714]">{fa ? "دورهٔ روبوتایپ" : "ROBOTYPE"}</h3>
        <p className="mt-1.5 line-clamp-2 max-w-2xl font-body text-[13px] leading-7 text-[#6b6560]">
          {fa
            ? "هفت فصل؛ از اولین پرامپت تا محصولی که خودت می‌سازی و منتشر می‌کنی. با Claude، ChatGPT، Codex و Figma AI روی یک پروژهٔ واقعی."
            : "Seven chapters, from your first prompt to a product you build and ship yourself, with Claude, ChatGPT, Codex and Figma AI."}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5 font-body text-[11.5px] font-semibold text-[#4a4540]">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-dashed border-[#1a1714]/25 px-2.5 py-0.5">
              {c}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1.5">
            {data.yalda && <YaldaRibbon className="basis-full">{fa ? "تخفیف یلدایی" : "Yalda sale"}</YaldaRibbon>}
            <span className="font-body text-[17px] font-black text-[#1a1714]">
              {data.price} {unit}
            </span>
            {data.original && (
              <span className="font-body text-[12.5px] text-[#a09990] line-through">
                {data.original} {unit}
              </span>
            )}
          </div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1714] px-4 py-2 font-body text-[12.5px] font-bold text-white transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            style={{ boxShadow: "2px -2px 0 #9b9086" }}
          >
            {fa ? "مشاهده دوره" : "See the course"}
            <Forward size={14} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
