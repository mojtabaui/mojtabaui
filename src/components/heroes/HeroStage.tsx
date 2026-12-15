import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { HeroCtas } from "./shared";
import { NEW_HERO_COPY } from "./work";
import StageSpotlight from "./StageSpotlight";

/*
 * Stage (تیره): صحنهٔ خالی و یک نور. بالای صحنه سرتیتر و متن در دو ستون،
 * پایینش فقط یک پروژهٔ دانشجو، بزرگ و زیر نور، با بازتابش روی کف.
 * ردیف کوچکِ کنارش پروژه رو عوض می‌کنه. هیچ قاب نرم‌افزاری در کار نیست.
 */

const P = "/images/student_work/";
const PROJECTS = [
  "new.jpg",
  "photo_2026-07-05_13-34-51.jpg",
  "photo_2026-07-05_13-40-49.jpg",
  "photo_2026-07-05_13-38-48.jpg",
  "photo_2026-07-05_13-41-25.jpg",
].map((f) => P + f);

const T = {
  fa: { caption: "پروژهٔ پایان دوره، کار دانشجوهای مدرسه", pick: "نمایش پروژهٔ" },
  en: { caption: "Final course projects by our students", pick: "Show project" },
} as const;

export default function HeroStage({ lang }: { lang: Lang }) {
  const c = NEW_HERO_COPY[lang];
  const t = T[lang];

  return (
    <section data-nav-dark className="relative overflow-hidden bg-[#0a0908] pt-[var(--nav-h)] text-white">
      {/* کفِ صحنه: هالهٔ گرمِ خیلی کم‌رنگ پایین کادر */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
        style={{ background: "radial-gradient(60% 70% at 50% 100%, rgba(224,120,63,0.13), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:pb-16 lg:pt-14">
        <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <Link
              href="/robotype"
              className="inline-flex items-center gap-2 font-body text-[12.5px] text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#e0783f]" aria-hidden />
              {c.badge}
            </Link>
            <h1 className="mt-5 font-body text-[clamp(1.75rem,3.1vw,2.7rem)] font-black leading-[1.4] tracking-tight">
              {c.title[0]}
              <br />
              <span className="text-white/55">{c.title[1]}</span>
            </h1>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-xl font-body text-[15px] leading-8 text-white/65">{c.body}</p>
            <HeroCtas lang={lang} dark className="mt-6" />
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <StageSpotlight items={PROJECTS} caption={t.caption} pickLabel={t.pick} fa={lang === "fa"} />
        </div>
      </div>
    </section>
  );
}
