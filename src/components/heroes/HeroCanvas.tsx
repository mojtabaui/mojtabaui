import type { Lang } from "@/lib/i18n";
import { HERO_COPY } from "./copy";
import { HeroCtas, NameCursor, TrustLine } from "./shared";
import s from "./heroes.module.css";

const PURPLE = "#7c5cfc";

/** دستگیرهٔ گوشهٔ انتخاب */
function Handle({ className }: { className: string }) {
  return <span className={`absolute w-[9px] h-[9px] bg-white border-[1.5px] border-[#7c5cfc] ${className}`} aria-hidden />;
}

function FrameGlyph() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden className="flex-shrink-0">
      <path d="M3.5 0.5v11M8.5 0.5v11M0.5 3.5h11M0.5 8.5h11" stroke="currentColor" strokeWidth="1.1" fill="none" />
    </svg>
  );
}

function ComponentGlyph() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden className="flex-shrink-0">
      <path d="M6 0.8 8.2 3 6 5.2 3.8 3Z M6 6.8 8.2 9 6 11.2 3.8 9Z M3 3.8 5.2 6 3 8.2 0.8 6Z M9 3.8 11.2 6 9 8.2 6.8 6Z" fill="currentColor" />
    </svg>
  );
}

/**
 * هیروی «بوم»: کل هیرو یک بومِ فیگماست. تیتر داخل یک فریمِ انتخاب‌شده
 * نشسته، چند نشانگرِ هم‌کلاسی دورش می‌چرخن، پنلِ لایه‌ها اسمِ دوره‌ها رو
 * داره و یک کامنتِ فیدبک گوشهٔ بوم سنجاق شده.
 */
export default function HeroCanvas({ lang }: { lang: Lang }) {
  const c = HERO_COPY[lang].canvas;

  return (
    <section
      className="dot-bg relative overflow-hidden flex flex-col pt-[var(--nav-h)] text-[#1a1714]"
      style={{ backgroundColor: "#FAF6F1", minHeight: "clamp(620px, 92vh, 900px)" }}
    >
      {/* ── پنل لایه‌ها، فقط دسکتاپ پهن ── */}
      <div
        className="hidden xl:block absolute start-8 2xl:start-14 top-[calc(var(--nav-h)+4.5rem)] w-60 rounded-2xl border border-[#e8e2d9] bg-white/95 shadow-[0_1px_0_rgba(26,23,20,0.03)] z-10"
        aria-hidden
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#efe9e1]">
          <span className="font-display text-[10px] tracking-[0.22em] uppercase text-[#a09990]">Layers</span>
          <span className="font-body text-[11px] text-[#6b6560]">{c.layersTitle}</span>
        </div>
        <ul className="p-2 font-body text-[12px] text-[#4a4540]">
          <li className="flex items-center gap-2 px-2 py-1.5 text-[#1a1714] font-semibold">
            <FrameGlyph />
            <span dir="ltr">{c.frameLabel}</span>
          </li>
          {c.layers.map((l, i) => (
            <li
              key={l}
              className={`flex items-center gap-2 ps-6 pe-2 py-1.5 rounded-lg ${i === 0 ? "bg-[#7c5cfc]/10 text-[#5b3fd9]" : ""}`}
            >
              <span className={i === 0 ? "text-[#7c5cfc]" : "text-[#a48cff]"}>
                <ComponentGlyph />
              </span>
              <span className="truncate">{l}</span>
            </li>
          ))}
        </ul>
        <div className="mx-4 mb-4 mt-1 pt-3 border-t border-[#efe9e1] flex items-center justify-between font-display text-[10px] text-[#a09990]" dir="ltr">
          <span>Auto layout</span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block rounded border border-[#e8e2d9] px-1.5 py-0.5 text-[#4a4540]">↕ 24</span>
            <span className="inline-block rounded border border-[#e8e2d9] px-1.5 py-0.5 text-[#4a4540]">▢ 48</span>
          </span>
        </div>
      </div>

      {/* ── کامنتِ فیدبک و کامپوننت، طرفِ دیگه ── */}
      <div className="hidden xl:block absolute end-8 2xl:end-14 top-[calc(var(--nav-h)+5.5rem)] w-64 z-10" aria-hidden>
        <div className="flex items-start gap-2.5">
          <span className="flex-shrink-0 w-9 h-9 rounded-full rounded-bl-none bg-[#7c5cfc] text-white flex items-center justify-center border-2 border-white shadow-sm">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M3 4.5h10M3 8h7" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </span>
          <div className="rounded-2xl border border-[#e8e2d9] bg-white p-3.5 shadow-[0_8px_24px_-16px_rgba(26,23,20,0.25)]">
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7c5cfc]" />
              <span className="font-body text-[11px] font-semibold text-[#7c5cfc]">{c.commentBy}</span>
            </div>
            <p className="font-body text-[12.5px] leading-[1.8] text-[#4a4540]">{c.comment}</p>
          </div>
        </div>
      </div>

      <div className="hidden xl:block absolute end-10 2xl:end-16 bottom-14 w-56 z-10" aria-hidden>
        <div className="font-display text-[10px] text-[#7c5cfc] mb-1.5 flex items-center gap-1.5" dir="ltr">
          <ComponentGlyph /> Button
        </div>
        <div className="rounded-xl border border-dashed border-[#a48cff] p-3 flex items-center gap-2 bg-white/80" dir="ltr">
          <span className="flex-1 rounded-lg bg-[#1a1714] h-8 flex items-center justify-center">
            <span className="h-1.5 w-10 rounded-full bg-white/80" />
          </span>
          <span className="flex-1 rounded-lg border border-[#e8e2d9] bg-white h-8 flex items-center justify-center">
            <span className="h-1.5 w-10 rounded-full bg-[#1a1714]/30" />
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between font-display text-[10px] text-[#a09990]" dir="ltr">
          <span>Variant</span>
          <span className="rounded-md border border-[#e8e2d9] bg-white px-2 py-0.5 text-[#4a4540]">Primary ▾</span>
        </div>
      </div>

      {/* ── وسط بوم ── */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center w-full max-w-7xl mx-auto px-5 sm:px-6 pt-12 pb-12 lg:pt-10 lg:pb-14">
        <div className="inline-flex items-center gap-2 bg-white border border-[#e8e2d9] rounded-full px-4 py-1.5 mb-12 fade-in-up">
          <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
          <span className="font-body text-xs text-[#6b6560]">{c.eyebrow}</span>
        </div>

        {/* فریمِ انتخاب‌شده دورِ تیتر */}
        <div className="relative fade-in-up" style={{ animationDelay: "80ms" }}>
          <span
            className="absolute -top-6 left-0 flex items-center gap-1.5 font-display text-[11px] text-[#7c5cfc]"
            dir="ltr"
            aria-hidden
          >
            <FrameGlyph />
            {c.frameLabel}
          </span>

          <div className="relative border-[1.5px] border-[#7c5cfc] px-5 py-5 sm:px-10 sm:py-7 lg:px-14">
            <Handle className="-top-[5px] -start-[5px]" />
            <Handle className="-top-[5px] -end-[5px]" />
            <Handle className="-bottom-[5px] -start-[5px]" />
            <Handle className="-bottom-[5px] -end-[5px]" />

            <h1 className="font-body font-black leading-[1.35] tracking-tight text-[clamp(2.3rem,4.9vw,4.25rem)]">
              <span className="block">{c.titleTop}</span>
              <span className="block">
                <span className="bg-[#7c5cfc]/[0.13] [box-decoration-break:clone] px-1">{c.titleBottom}</span>
                <span className={`inline-block align-middle w-[3px] h-[0.9em] ms-1 bg-[#7c5cfc] ${s.blink}`} aria-hidden />
              </span>
            </h1>

            {/* اندازهٔ فریم، مثل برچسبِ ابعادِ فیگما */}
            <span
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-md bg-[#7c5cfc] px-2 py-0.5 font-display text-[10px] font-semibold text-white whitespace-nowrap"
              dir="ltr"
              aria-hidden
            >
              Fill × Hug
            </span>
          </div>

          {/* نشانگرهای هم‌کلاسی‌ها */}
          <NameCursor name={c.cursors[0]} color={PURPLE} className={`absolute -top-3 -right-6 sm:-right-10 ${s.drift}`} />
          <NameCursor name={c.cursors[1]} color="#1a1714" className={`absolute -bottom-12 left-3 sm:-left-14 ${s.driftAlt}`} />
        </div>

        <p className="mt-14 max-w-[34rem] text-[#4a4540] font-body text-base sm:text-lg leading-[1.9] fade-in-up" style={{ animationDelay: "160ms" }}>
          {c.body}
        </p>

        <div className="relative mt-8 fade-in-up" style={{ animationDelay: "240ms" }}>
          <HeroCtas lang={lang} className="justify-center" />
          <NameCursor name={c.cursors[2]} color="#e0783f" className={`hidden sm:block absolute top-9 ${lang === "fa" ? "right-24" : "left-24"} ${s.drift}`} />
        </div>

        <TrustLine lang={lang} className="justify-center mt-8" />
      </div>
    </section>
  );
}
