import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { HeroCtas, TrustLine } from "./shared";
import { NEW_HERO_COPY, WORK_DARK, WORK_LIGHT } from "./work";
import s from "./heroes.module.css";

/*
 * Wall (تیره): متن وسط، زیرش دیوارِ کار دانشجوها در دو ردیف که خلاف هم
 * حرکت می‌کنن. نور بنفش ملایمی از پشت. با «کاهش حرکت» ردیف‌ها ثابت‌ان.
 */

function Row({ items, className }: { items: string[]; className: string }) {
  const list = [...items, ...items];
  return (
    <div className={`flex w-max gap-4 ${className}`} dir="ltr">
      {list.map((src, i) => (
        <div
          key={i}
          className="relative h-[150px] w-[240px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:h-[190px] sm:w-[300px]"
        >
          <Image src={src} alt="" fill sizes="300px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

export default function HeroWall({ lang }: { lang: Lang }) {
  const c = NEW_HERO_COPY[lang];
  const rowA = [...WORK_DARK.slice(0, 6), ...WORK_LIGHT.slice(0, 3)];
  const rowB = [...WORK_LIGHT.slice(5, 11), ...WORK_DARK.slice(6, 11)];

  return (
    <section data-nav-dark className="relative overflow-hidden bg-[#09080a] pt-[var(--nav-h)] text-white">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[560px]"
        style={{
          background:
            "radial-gradient(60% 70% at 50% 0%, rgba(124,92,252,0.38), transparent 70%), radial-gradient(35% 40% at 82% 20%, rgba(224,120,63,0.16), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-4 pt-16 text-center sm:px-6 lg:pt-24">
        <Link
          href="/robotype"
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 font-body text-[12.5px] text-white/75 hover:text-white transition-colors"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#a48cff]" aria-hidden />
          {c.badge}
        </Link>
        <h1 className="mt-6 font-body font-black text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.38] tracking-tight">
          {c.title[0]}
          <br />
          <span className="bg-gradient-to-l from-white to-[#b9a6ff] bg-clip-text text-transparent">{c.title[1]}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl font-body text-[15.5px] leading-8 text-white/60">{c.body}</p>
        <HeroCtas lang={lang} dark className="mt-8 justify-center" />
        <TrustLine lang={lang} dark className="mt-8 justify-center" />
      </div>

      <div
        role="img"
        aria-label={c.workCaption}
        className={`relative mt-16 space-y-4 pb-16 lg:mt-20 lg:pb-20 ${s.fadeX} ${s.pauseOnHover}`}
        style={{ transform: "perspective(1400px) rotateX(10deg)", transformOrigin: "top" }}
      >
        <Row items={rowA} className={s.rowA} />
        <Row items={rowB} className={s.rowB} />
      </div>
    </section>
  );
}
