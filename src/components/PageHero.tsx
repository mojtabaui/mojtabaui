import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";
import ToolArt, { type ToolArtKey } from "@/components/tools/ToolArt";

/*
 * سربرگِ مشترکِ همهٔ صفحه‌های داخلی: یک ارتفاع، یک چیدمان، یک زبان بصری.
 * متن سمتِ شروع، یک قابِ تصویر با اندازهٔ ثابت سمتِ پایان. روی موبایل
 * تصویر کنار می‌ره و ارتفاع با متن تنظیم می‌شه.
 */

export type Crumb = { href?: string; label: string };
export type HeroStat = { num: ReactNode; label: string };

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";
const FRAME = "bg-white shadow-[0_0_0_1px_rgba(26,23,20,0.06),0_40px_70px_-36px_rgba(26,23,20,0.45)]";
const LATIN = /^[\u0000-\u007F·۰-۹\s]+$/;

export default function PageHero({
  eyebrow,
  title,
  sub,
  body,
  crumbs,
  stats,
  aside,
  children,
  width = "7xl",
}: {
  eyebrow?: string;
  title: ReactNode;
  /** زیرتیترِ لاتین، مثل اسم انگلیسیِ یک کامپوننت */
  sub?: string;
  body?: ReactNode;
  crumbs?: Crumb[];
  stats?: HeroStat[];
  /** تصویرِ کنار متن: یکی از HeroArt / HeroArtStack / HeroPhoto / HeroPhotoStack */
  aside?: ReactNode;
  /** هرچی زیرِ متن می‌آد: دکمه، یادداشت، برچسب */
  children?: ReactNode;
  width?: "7xl" | "5xl" | "3xl";
}) {
  return (
    <section className="relative overflow-hidden border-b border-[#ece5db] bg-[linear-gradient(180deg,#ffffff_0%,#FAF6F1_100%)]">
      {/* شبکهٔ کم‌رنگ، همون زبانِ هیروی صفحهٔ اصلی */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(26,23,20,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(26,23,20,0.05) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(75% 90% at 50% 0%, #000, transparent 80%)",
          WebkitMaskImage: "radial-gradient(75% 90% at 50% 0%, #000, transparent 80%)",
        }}
        aria-hidden
      />
      {aside && (
        <div
          className="pointer-events-none absolute top-1/2 end-[4%] hidden h-[520px] w-[520px] -translate-y-1/2 rounded-full md:block"
          style={{ background: "radial-gradient(circle, rgba(124,92,252,0.16), transparent 65%)" }}
          aria-hidden
        />
      )}

      <div
        className={`relative mx-auto grid items-center gap-10 px-4 py-10 sm:px-6 md:py-14 ${aside ? "md:min-h-[392px] md:grid-cols-[minmax(0,1fr)_auto]" : ""} ${
          width === "5xl" ? "max-w-5xl" : width === "3xl" ? "max-w-3xl" : "max-w-7xl"
        }`}
      >
        <div className="min-w-0">
          {crumbs && crumbs.length > 0 && <Breadcrumbs crumbs={crumbs} className="mb-6" />}

          {eyebrow && (
            <div className="mb-4 flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#7c5cfc]" aria-hidden />
              {LATIN.test(eyebrow) ? (
                <span dir="ltr" className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-[#7c5cfc]">
                  {eyebrow}
                </span>
              ) : (
                <span className="font-body text-sm font-bold text-[#7c5cfc]">{eyebrow}</span>
              )}
            </div>
          )}

          <h1 className="max-w-3xl text-balance font-body text-[1.9rem] font-black leading-[1.3] text-[#1a1714] md:text-[2.6rem]">
            {title}
          </h1>
          {sub && (
            <p dir="ltr" className="mt-1.5 font-display text-lg text-[#a09990] rtl:text-right md:text-xl">
              {sub}
            </p>
          )}
          {body && <p className="mt-4 max-w-2xl font-body text-base leading-loose text-[#6b6560] md:text-lg md:leading-loose">{body}</p>}

          {stats && stats.length > 0 && (
            <ul className="mt-7 flex flex-wrap items-center gap-y-3">
              {stats.map((s, i) => (
                <li
                  key={s.label}
                  className={`me-6 flex items-baseline gap-2 sm:me-0 ${i > 0 ? "sm:ms-6 sm:border-s sm:border-[#e3dbcf] sm:ps-6" : ""}`}
                >
                  <span className="font-display text-2xl font-black text-[#1a1714]">{s.num}</span>
                  <span className="font-body text-sm text-[#8a8279]">{s.label}</span>
                </li>
              ))}
            </ul>
          )}

          {children && <div className="mt-7">{children}</div>}
        </div>

        {aside && (
          <div className="hidden h-[280px] w-[320px] shrink-0 items-center justify-center md:flex lg:w-[420px]">{aside}</div>
        )}
      </div>
    </section>
  );
}

/** مسیر صفحه؛ آخرین تکه صفحهٔ فعلیه و لینک نداره */
export function Breadcrumbs({ crumbs, className = "" }: { crumbs: Crumb[]; className?: string }) {
  return (
    <nav aria-label="مسیر صفحه" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 font-body text-sm text-[#a09990]">
        {crumbs.map((c, i) => (
          <li key={i} className="flex items-center gap-1.5" aria-current={c.href ? undefined : "page"}>
            {i > 0 && <ChevronLeft size={14} className="ltr:rotate-180" aria-hidden />}
            {c.href ? (
              <Link href={c.href} className={`rounded transition-colors hover:text-[#1a1714] ${FOCUS}`}>
                {c.label}
              </Link>
            ) : (
              <span className="max-w-[15rem] truncate text-[#6b6560]">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** یک تصویرسازی، کمی کج توی قاب سفید */
export function HeroArt({ art }: { art: ToolArtKey }) {
  return (
    <div className={`w-full rotate-[-2deg] rounded-[28px] p-2 ${FRAME}`} aria-hidden>
      <ToolArt art={art} className="rounded-[22px]" />
    </div>
  );
}

/** قابِ سفیدِ ساده برای هر محتوای دلخواه (مثلاً پیش‌نمایش یک کامپوننت) */
export function HeroFrame({ children }: { children: ReactNode }) {
  return <div className={`w-full rounded-[28px] p-2.5 ${FRAME}`}>{children}</div>;
}

const STACK = [
  [
    { x: 21, y: 16, r: 0 },
  ],
  [
    { x: 4, y: 26, r: -6 },
    { x: 38, y: 8, r: 4 },
  ],
  [
    { x: 0, y: 22, r: -7 },
    { x: 21, y: 4, r: 3 },
    { x: 42, y: 34, r: -2 },
  ],
  [
    { x: 0, y: 24, r: -8 },
    { x: 15, y: 4, r: 4 },
    { x: 30, y: 36, r: -3 },
    { x: 45, y: 14, r: 6 },
  ],
] as const;

function Stack({ items }: { items: ReactNode[] }) {
  const list = items.slice(0, 4);
  const pos = STACK[list.length - 1] ?? STACK[0];
  return (
    <div className="relative h-full w-full" aria-hidden>
      {list.map((node, i) => (
        <div
          key={i}
          className={`absolute w-[56%] rounded-2xl p-1.5 ${FRAME}`}
          style={{ insetInlineStart: `${pos[i].x}%`, top: `${pos[i].y}%`, transform: `rotate(${pos[i].r}deg)`, zIndex: i + 1 }}
        >
          {node}
        </div>
      ))}
    </div>
  );
}

/** چند تصویرسازی روی هم، مثل دسته‌کارت */
export function HeroArtStack({ arts }: { arts: ToolArtKey[] }) {
  return <Stack items={arts.map((a) => <ToolArt key={a} art={a} className="rounded-xl" />)} />;
}

/** چند عکس روی هم (مثلاً کاور پروژه‌ها) */
export function HeroPhotoStack({ srcs }: { srcs: string[] }) {
  return (
    <Stack
      items={srcs.map((src) => (
        <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#F3EEE6]">
          <Image src={src} alt="" fill sizes="240px" className="object-cover" />
        </div>
      ))}
    />
  );
}

/** یک عکس توی قاب، با زیرنویسِ اختیاری */
export function HeroPhoto({
  src,
  alt = "",
  ratio = "3/2",
  caption,
  position = "center",
}: {
  src: string;
  alt?: string;
  ratio?: "3/2" | "4/5";
  caption?: { kicker?: string; title: string; note?: string };
  position?: "center" | "top";
}) {
  const portrait = ratio === "4/5";
  return (
    <div className="flex h-full w-full items-center justify-center gap-5">
      {caption && (
        <div className="min-w-0 text-end">
          {caption.kicker && (
            <div dir="ltr" className="mb-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#a09990] rtl:text-left">
              {caption.kicker}
            </div>
          )}
          <div className="font-body text-sm font-bold text-[#1a1714]">{caption.title}</div>
          {caption.note && <div className="mt-0.5 font-body text-xs text-[#a09990]">{caption.note}</div>}
        </div>
      )}
      <div className={`shrink-0 rotate-[2deg] rounded-[28px] p-2 ${FRAME} ${portrait ? "h-full" : "w-full"}`}>
        <div className={`relative overflow-hidden rounded-[22px] bg-[#F3EEE6] ${portrait ? "h-full aspect-[4/5]" : "aspect-[3/2]"}`}>
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="420px"
            className={`object-cover ${position === "top" ? "object-top" : ""}`}
          />
        </div>
      </div>
    </div>
  );
}
