import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { HeroCtas, TrustLine } from "./shared";
import { NEW_HERO_COPY, WORK_DARK, WORK_LIGHT } from "./work";
import s from "./heroes.module.css";

/*
 * Gallery (روشن): متن یک طرف، دو ستون از کارهای واقعی دانشجوها طرف دیگه
 * که آروم بالا و پایین می‌رن. اثبات اجتماعی جای تصویرسازی رو می‌گیره.
 * با «کاهش حرکت»، ستون‌ها ثابت می‌مونن و همه‌چیز دیده می‌شه.
 */

function Column({ items, className }: { items: string[]; className: string }) {
  // دو بار تکرار، تا حرکتِ ۵۰٪ بی‌درز تکرار بشه
  const list = [...items, ...items];
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {list.map((src, i) => (
        <div
          key={i}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#e8e2d9] bg-white shadow-[0_18px_40px_-24px_rgba(26,23,20,0.35)]"
        >
          <Image src={src} alt="" fill sizes="(min-width:1024px) 300px, 45vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

export default function HeroGallery({ lang }: { lang: Lang }) {
  const c = NEW_HERO_COPY[lang];
  const a = [WORK_LIGHT[0], WORK_DARK[0], WORK_LIGHT[3], WORK_DARK[5], WORK_LIGHT[6], WORK_LIGHT[9]];
  const b = [WORK_DARK[2], WORK_LIGHT[1], WORK_LIGHT[4], WORK_DARK[8], WORK_LIGHT[11], WORK_LIGHT[13]];

  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] pt-[var(--nav-h)]">
      {/* بافت نقطه‌ای خیلی کم‌رنگ */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.5]"
        style={{ backgroundImage: "radial-gradient(#e2dbd0 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="py-14 lg:py-24">
          <Link
            href="/robotype"
            className="inline-flex items-center gap-2 rounded-full border border-[#e0d6ff] bg-white px-3 py-1.5 font-body text-[12.5px] text-[#5b3fd4] hover:border-[#7c5cfc]/50 transition-colors"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#7c5cfc]" aria-hidden />
            {c.badge}
          </Link>
          <h1 className="mt-6 font-body font-black text-[#1a1714] text-[clamp(1.9rem,4vw,3.3rem)] leading-[1.35] tracking-tight">
            {c.title[0]}
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">{c.title[1]}</span>
              <span aria-hidden className="absolute inset-x-0 bottom-[0.12em] h-[0.32em] -z-0 rounded-sm bg-[#d9ccff]/70" />
            </span>
          </h1>
          <p className="mt-6 max-w-xl font-body text-[15.5px] leading-8 text-[#5d5852]">{c.body}</p>
          <HeroCtas lang={lang} className="mt-8" />
          <TrustLine lang={lang} className="mt-9" />
        </div>

        <div
          aria-label={c.workCaption}
          role="img"
          className={`relative -mx-4 grid h-[420px] grid-cols-2 gap-4 overflow-hidden px-4 sm:h-[520px] lg:mx-0 lg:h-[640px] lg:px-0 ${s.fadeY} ${s.pauseOnHover}`}
        >
          <Column items={a} className={s.colUp} />
          <Column items={b} className={`${s.colDown} pt-16`} />
        </div>
      </div>
    </section>
  );
}
