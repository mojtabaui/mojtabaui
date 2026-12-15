import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { HeroCtas, TrustLine } from "./shared";
import { NEW_HERO_COPY } from "./work";
import s from "./heroes.module.css";

/*
 * Review (تیره): فرقِ اصلی مدرسه، یعنی بررسی هفتگی، رو نشون می‌ده نه تعریف می‌کنه.
 * یک کار واقعی دانشجو، با سه نقطهٔ شماره‌دار و یادداشت‌های منتور کنارش.
 */

const WORK = "/images/student_work/photo_2026-07-05_13-37-18.jpg";

const NOTES = {
  fa: {
    head: "بررسی هفتهٔ ۶ · پروژهٔ پلتفرم فیلم",
    mentor: "منتور",
    status: "تأیید شد، با سه اصلاح",
    pins: [
      { x: "22%", y: "30%", text: "تیتر و دکمه رو هم‌تراز کن؛ الان دو خط شروع داری." },
      { x: "66%", y: "56%", text: "کارت‌ها فاصلهٔ یکسان ندارن؛ همه رو روی ۱۶ بذار." },
      { x: "40%", y: "80%", text: "کنتراست متن خاکستری کمه؛ حداقل ۴٫۵ به ۱ بشه." },
    ],
  },
  en: {
    head: "Week 6 review · Film platform project",
    mentor: "Mentor",
    status: "Approved, three fixes",
    pins: [
      { x: "22%", y: "30%", text: "Align the title with the button; you have two start lines." },
      { x: "66%", y: "56%", text: "Card gaps differ; set them all to 16." },
      { x: "40%", y: "80%", text: "Grey text contrast is low; aim for at least 4.5:1." },
    ],
  },
} as const;

export default function HeroReview({ lang }: { lang: Lang }) {
  const c = NEW_HERO_COPY[lang];
  const n = NOTES[lang];
  const nums = lang === "fa" ? ["۱", "۲", "۳"] : ["1", "2", "3"];

  return (
    <section data-nav-dark className="relative overflow-hidden bg-[#0c0b0a] pt-[var(--nav-h)] text-white">
      <div
        aria-hidden
        className="absolute -top-40 end-[-10%] h-[620px] w-[620px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(124,92,252,0.35), transparent)" }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:py-24">
        <div>
          <Link
            href="/robotype"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-body text-[12.5px] text-white/75 hover:text-white transition-colors"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#a48cff]" aria-hidden />
            {c.badge}
          </Link>
          <h1 className="mt-6 font-body font-black text-[clamp(1.8rem,3.2vw,2.75rem)] leading-[1.38] tracking-tight">
            {c.title[0]}
            <br />
            <span className="text-[#b9a6ff]">{c.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl font-body text-[15.5px] leading-8 text-white/60">{c.body}</p>
          <HeroCtas lang={lang} dark className="mt-8" />
          <TrustLine lang={lang} dark className="mt-9" />
        </div>

        {/* پنجرهٔ بررسی */}
        <figure className="relative">
          <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#151311] shadow-[0_40px_90px_-40px_rgba(124,92,252,0.45)]">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Image
                  src="/images/instructor-portrait.jpg"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <div className="truncate font-body text-[12.5px] text-white/85">{n.head}</div>
                  <div className="font-body text-[11px] text-white/40">{n.mentor}</div>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 font-body text-[11.5px] text-emerald-300">
                <CheckCircle2 size={13} aria-hidden />
                {n.status}
              </span>
            </div>
            <div className="relative aspect-[1280/653]">
              <Image src={WORK} alt={c.workCaption} fill sizes="(min-width:1024px) 640px, 100vw" className="object-cover" priority />
              <div className="absolute inset-0 bg-black/15" aria-hidden />
              {n.pins.map((p, i) => (
                <span
                  key={i}
                  aria-hidden
                  className={`absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#7c5cfc] font-body text-[12px] font-bold text-white ring-4 ring-[#7c5cfc]/30 ${s.pin}`}
                  style={{ left: p.x, top: p.y, animationDelay: `${0.4 + i * 0.25}s` }}
                >
                  {nums[i]}
                </span>
              ))}
            </div>
          </div>

          {/* یادداشت‌ها */}
          <ol className="mt-4 grid gap-2.5 sm:grid-cols-3">
            {n.pins.map((p, i) => (
              <li key={i} className="flex gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-3.5">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#7c5cfc] font-body text-[11px] font-bold">
                  {nums[i]}
                </span>
                <p className="font-body text-[12.5px] leading-6 text-white/70">{p.text}</p>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  );
}
