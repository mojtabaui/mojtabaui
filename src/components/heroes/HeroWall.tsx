import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { HeroCtas, TrustLine } from "./shared";
import { PomGlyph } from "@/components/yalda/YaldaArt";
import { NEW_HERO_COPY, WORK_DARK, WORK_LIGHT } from "./work";
import { studentProjects } from "@/lib/mock-data";
import s from "./heroes.module.css";

/*
 * Wall (روشن): متن وسط با تیتر جمع‌وجور روی شبکهٔ کم‌رنگ، سربرگِ آمار و زیرش دیوارِ کار دانشجوها
 * در دو ردیف که خلاف هم حرکت می‌کنن و بی‌درز تکرار می‌شن.
 * با «کاهش حرکت» ردیف‌ها ثابت‌ان و چیزی پنهان نمی‌شه.
 */

const ALL = { fa: "همهٔ نمونه‌کارها", en: "All student work" } as const;

type Work = { src: string; title: string; url: string };

/** هر تصویرِ دیوار به پروژهٔ خودش وصله؛ تصویری که پروژه نداره کنار گذاشته می‌شه */
const PROJECT_BY_COVER = new Map(
  studentProjects.filter((p) => p.coverImage).map((p) => [p.coverImage as string, p]),
);
const toWork = (src: string): Work[] => {
  const p = PROJECT_BY_COVER.get(src);
  return p ? [{ src, title: p.projectTitle, url: p.url }] : [];
};

function Row({ items, className }: { items: Work[]; className: string }) {
  // دو نسخه پشت هم؛ حرکتِ ۵۰٪ دقیقاً یک دور کامله، پس حلقه درز نداره.
  // نسخهٔ دوم فقط برای حلقه‌ست: از صفحه‌خوان و تب پنهانه تا هر پروژه یک‌بار شنیده بشه.
  const list = [...items, ...items];
  return (
    <div className={`flex w-max ${className}`}>
      {list.map((w, i) => {
        const copy = i >= items.length;
        return (
          <a
            key={i}
            href={w.url}
            target="_blank"
            rel="noopener noreferrer"
            title={w.title}
            aria-label={copy ? undefined : w.title}
            aria-hidden={copy || undefined}
            tabIndex={copy ? -1 : undefined}
            className="group/card relative me-4 block h-[140px] w-[224px] shrink-0 overflow-hidden rounded-2xl bg-white p-1 shadow-[0_0_0_1px_rgba(26,23,20,0.06),0_22px_44px_-26px_rgba(26,23,20,0.35)] transition-shadow hover:shadow-[0_0_0_2px_#1a1714,0_22px_44px_-26px_rgba(26,23,20,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] sm:h-[184px] sm:w-[296px]"
          >
            <span className="relative block h-full w-full overflow-hidden rounded-xl">
              <Image src={w.src} alt="" fill sizes="296px" className="object-cover transition-transform duration-500 group-hover/card:scale-[1.04]" />
              {/* اسم پروژه با هاور/فوکوس؛ روی لمسی همیشه پنهانه ولی title و aria-label هست */}
              <span
                dir="auto"
                className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-[#1a1714]/85 to-transparent px-3 pb-2.5 pt-8 text-start font-body text-[12.5px] font-semibold text-white transition-transform duration-300 group-hover/card:translate-y-0 group-focus-visible/card:translate-y-0"
              >
                {w.title}
              </span>
            </span>
          </a>
        );
      })}
    </div>
  );
}

export default function HeroWall({ lang, badge }: { lang: Lang; badge?: { text: string; href: string } }) {
  const c = NEW_HERO_COPY[lang];
  // تیره و روشن یکی‌درمیون، تا دیوار یکنواخت نشه
  const mix = (a: string[], b: string[]) => a.flatMap((v, i) => (b[i] ? [v, b[i]] : [v])).flatMap(toWork);
  const rowA = mix(WORK_LIGHT.slice(0, 5), WORK_DARK.slice(0, 5));
  const rowB = mix(WORK_DARK.slice(5, 10), WORK_LIGHT.slice(5, 10));

  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] pt-[var(--nav-h)]">
      {/* شبکهٔ کم‌رنگِ بوم طراحی + دو نور ملایم */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[640px]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(26,23,20,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(26,23,20,0.045) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(70% 75% at 50% 30%, #000, transparent 75%)",
          WebkitMaskImage: "radial-gradient(70% 75% at 50% 30%, #000, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 0%, rgba(124,92,252,0.16), transparent 70%), radial-gradient(28% 40% at 88% 12%, rgba(224,120,63,0.10), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative mx-auto max-w-2xl pt-12 text-center lg:pt-16">
          {badge ? (
            <Link
              href={badge.href}
              className="inline-flex items-center gap-2 rounded-full border border-[#f3b9c6] bg-white px-3 py-1.5 font-body text-[12.5px] font-bold text-[#cf2347] transition-colors hover:border-[#cf2347]/60"
            >
              <PomGlyph size={13} />
              {badge.text}
            </Link>
          ) : (
            <Link
              href="/robotype"
              className="inline-flex items-center gap-2 rounded-full border border-[#e0d6ff] bg-white px-3 py-1.5 font-body text-[12.5px] text-[#5b3fd4] transition-colors hover:border-[#7c5cfc]/50"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#7c5cfc]" aria-hidden />
              {c.badge}
            </Link>
          )}
          <h1 className="mt-5 font-body font-black text-[#1a1714] text-[clamp(1.55rem,3vw,2.5rem)] leading-[1.45] tracking-tight">
            {c.title[0]}
            <br />
            <span className="text-[#6a48f0]">{c.title[1]}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl font-body text-[15px] leading-8 text-[#5d5852]">{c.body}</p>
          <HeroCtas lang={lang} className="mt-7 justify-center" />
        </div>

        {/* سربرگِ دیوار: عنوان، آمار، لینک */}
        <div className="relative mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 lg:mt-14">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#1a1714]/25" aria-hidden />
            <span className="font-body text-[13px] font-bold text-[#1a1714]">{c.workCaption}</span>
          </div>
          <TrustLine lang={lang} />
          <Link
            href="/projects"
            className="font-body text-[13px] font-semibold text-[#5b3fd4] underline-offset-4 hover:underline"
          >
            {ALL[lang]}
          </Link>
        </div>
      </div>

      {/* dir=ltr روی خودِ قاب: در صفحهٔ راست‌به‌چپ ردیف از چپ شروع می‌شه و حلقه خالی نمی‌مونه */}
      <div
        role="group"
        aria-label={c.workCaption}
        dir="ltr"
        className={`relative mt-5 space-y-4 overflow-hidden pb-16 pt-2 lg:pb-20 ${s.fadeX} ${s.pauseOnHover}`}
      >
        <Row items={rowA} className={s.rowA} />
        <Row items={rowB} className={s.rowB} />
      </div>
    </section>
  );
}
