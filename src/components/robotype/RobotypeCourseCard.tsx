import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MISSIONS, EPISODE_COUNT } from "@/lib/odyssey";
import type { Lang } from "@/lib/i18n";

/**
 * کارت ویژهٔ روبوتایپ بالای فهرست دوره‌ها. روبوتایپ توی mock-data نیست
 * (صفحه و قیمت‌گذاری خودش رو داره)، پس کارتش هم جداست و به
 * /courses/robotype می‌ره. پالت تک‌رنگِ خودِ دوره.
 */
export default function RobotypeCourseCard({
  lang,
  price,
  original,
  off,
}: {
  lang: Lang;
  price: string;
  original?: string;
  off?: string;
}) {
  const fa = lang === "fa";
  const n = (v: number) => (fa ? v.toLocaleString("fa-IR") : String(v));
  const Forward = fa ? ArrowLeft : ArrowRight;

  return (
    <Link
      href="/courses/robotype"
      className="group relative grid md:grid-cols-[1fr_260px] overflow-hidden rounded-3xl bg-[#0a0908] text-[#f4efe8] mb-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f8a82]"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(#f4efe8 1px, transparent 1px)", backgroundSize: "18px 18px" }}
        aria-hidden
      />
      <div className="relative p-7 sm:p-9 flex flex-col">
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="rounded-full bg-[#f4efe8] text-[#1a1714] font-body text-xs font-bold px-3 py-1">
            {fa ? "ثبت‌نام باز است" : "Enrolment open"}
          </span>
          <span className="rounded-full border border-[#f4efe8]/15 font-body text-xs px-3 py-1 text-[#f4efe8]/70">
            {fa ? "ویدیویی · دسترسی همیشگی" : "Video · lifetime access"}
          </span>
        </div>
        <div className="font-display text-[11px] font-bold tracking-[0.26em] text-[#9b9086] mb-3">
          ROBOTYPE · AI NATIVE PRODUCT DESIGN
        </div>
        <h2 className="font-body font-black text-2xl sm:text-3xl leading-snug mb-3">
          {fa ? "دورهٔ روبوتایپ" : "ROBOTYPE"}
        </h2>
        <p className="font-body text-[#f4efe8]/65 leading-8 max-w-xl mb-6">
          {fa
            ? "هفت فصل؛ از اولین پرامپت تا محصولی که خودت می‌سازی و منتشر می‌کنی. با Claude، ChatGPT، Codex و Figma AI روی یک پروژهٔ واقعی."
            : "Seven chapters, from your first prompt to a product you build and ship yourself, with Claude, ChatGPT, Codex and Figma AI."}
        </p>
        <div className="font-body text-sm text-[#9b9086] mb-7">
          {fa
            ? `${n(MISSIONS.length)} فصل · ${n(EPISODE_COUNT)} درس · یک پروژهٔ واقعی`
            : `${MISSIONS.length} chapters · ${EPISODE_COUNT} lessons · one real project`}
        </div>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-black text-2xl">{price}</span>
              <span className="font-body text-sm text-[#9b9086]">{fa ? "تومان" : "toman"}</span>
              {off && <span className="font-body text-xs rounded-full bg-[#f4efe8]/10 px-2 py-0.5">{off}</span>}
            </div>
            {original && <div className="font-body text-xs text-[#9b9086] line-through">{original}</div>}
          </div>
          <span className="inline-flex items-center gap-2 rounded-2xl bg-[#f4efe8] text-[#1a1714] font-body font-semibold text-sm px-5 py-3 transition-[gap] group-hover:gap-3">
            {fa ? "مشاهده دوره" : "See the course"}
            <Forward size={15} aria-hidden />
          </span>
        </div>
      </div>
      <div className="relative hidden md:block">
        <Image
          src="/images/robotype-poster.webp"
          alt=""
          fill
          sizes="260px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
    </Link>
  );
}
