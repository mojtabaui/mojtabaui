import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { HeroCtas, TrustLine } from "./shared";
import { NEW_HERO_COPY, WORK_DARK, WORK_LIGHT } from "./work";
import s from "./heroes.module.css";

/*
 * Wall (روشن): متن وسط، زیرش دیوارِ کار دانشجوها در دو ردیف که خلاف هم
 * حرکت می‌کنن و بی‌درز تکرار می‌شن. با «کاهش حرکت» ردیف‌ها ثابت‌ان.
 */

function Row({ items, className }: { items: string[]; className: string }) {
  // دو نسخه پشت هم؛ حرکتِ ۵۰٪ دقیقاً یک دور کامله، پس حلقه درز نداره
  const list = [...items, ...items];
  return (
    <div className={`flex w-max ${className}`}>
      {list.map((src, i) => (
        <div
          key={i}
          className="relative me-5 h-[150px] w-[240px] shrink-0 overflow-hidden rounded-2xl border border-white bg-white shadow-[0_1px_0_rgba(26,23,20,0.04),0_22px_44px_-26px_rgba(26,23,20,0.35)] sm:h-[200px] sm:w-[320px]"
        >
          <Image src={src} alt="" fill sizes="320px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

export default function HeroWall({ lang }: { lang: Lang }) {
  const c = NEW_HERO_COPY[lang];
  // تیره و روشن یکی‌درمیون، تا دیوار یکنواخت نشه
  const mix = (a: string[], b: string[]) => a.flatMap((x, i) => (b[i] ? [x, b[i]] : [x]));
  const rowA = mix(WORK_LIGHT.slice(0, 5), WORK_DARK.slice(0, 5));
  const rowB = mix(WORK_DARK.slice(5, 10), WORK_LIGHT.slice(5, 10));

  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] pt-[var(--nav-h)]">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(55% 65% at 50% 0%, rgba(124,92,252,0.16), transparent 70%), radial-gradient(30% 40% at 85% 10%, rgba(224,120,63,0.10), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-4 pt-14 text-center sm:px-6 lg:pt-20">
        <Link
          href="/robotype"
          className="inline-flex items-center gap-2 rounded-full border border-[#e0d6ff] bg-white px-3 py-1.5 font-body text-[12.5px] text-[#5b3fd4] transition-colors hover:border-[#7c5cfc]/50"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#7c5cfc]" aria-hidden />
          {c.badge}
        </Link>
        <h1 className="mt-6 font-body font-black text-[#1a1714] text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.38] tracking-tight">
          {c.title[0]}
          <br />
          <span className="text-[#6a48f0]">{c.title[1]}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl font-body text-[15.5px] leading-8 text-[#5d5852]">{c.body}</p>
        <HeroCtas lang={lang} className="mt-8 justify-center" />
        <TrustLine lang={lang} className="mt-8 justify-center" />
      </div>

      {/* dir=ltr روی خودِ قاب: در صفحهٔ راست‌به‌چپ ردیف از چپ شروع می‌شه و حلقه خالی نمی‌مونه */}
      <div
        role="img"
        aria-label={c.workCaption}
        dir="ltr"
        className={`relative mt-14 space-y-5 overflow-hidden pb-16 pt-2 lg:mt-16 lg:pb-20 ${s.fadeX} ${s.pauseOnHover}`}
      >
        <Row items={rowA} className={s.rowA} />
        <Row items={rowB} className={s.rowB} />
      </div>
    </section>
  );
}
