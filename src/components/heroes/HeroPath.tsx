import type { Lang } from "@/lib/i18n";
import { HERO_COPY } from "./copy";
import { HeroCtas, TrustLine } from "./shared";
import s from "./heroes.module.css";

/*
 * چهار مرحله، یک صفحه: همون صفحهٔ «خانهٔ یک اپ» چهار بار کشیده شده؛ هر بار
 * با وفاداریِ بیشتر. جنسِ زمینه هم عوض می‌شه: کاغذ، کاغذِ شطرنجی، فریمِ
 * فیگما، پنجرهٔ مرورگر.
 */

const PENCIL = "#4a4540";

function SketchArt() {
  return (
    <svg viewBox="0 0 260 180" className="w-full h-auto" direction="ltr" aria-hidden>
      <g transform="rotate(-2.5 130 90)">
        <rect x="22" y="14" width="216" height="152" rx="3" fill="#fffdf8" stroke="#e3dcd2" />
        <rect x="108" y="6" width="44" height="14" rx="2" fill="#a48cff" opacity="0.35" />
        <g fill="none" stroke={PENCIL} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.85">
          <path d="M44 32 Q130 29 216 33 Q219 92 215 150 Q130 153 45 149 Q41 92 44 32Z" />
          <path d="M56 46 Q86 43 112 46" strokeWidth="3" />
          <circle cx="200" cy="45" r="6" />
          <path d="M56 60 Q130 58 204 61 Q206 82 203 100 Q130 102 57 100 Q55 80 56 60Z" />
          <path d="M58 62 L202 99 M202 62 L58 99" opacity="0.5" />
          <path d="M57 114 q9 -4 18 0 t18 0 t18 0 t18 0" />
          <path d="M57 125 q9 -4 18 0 t18 0 t18 0" />
          <path d="M150 116 Q178 114 204 117 Q206 128 203 137 Q177 139 151 136 Q148 126 150 116Z" />
          <path d="M162 127 q6 -3 12 0 t12 0" />
        </g>
        {/* حاشیه‌نویسیِ مداد */}
        <g fill="none" stroke="#7c5cfc" strokeWidth="1.4" strokeLinecap="round" opacity="0.9">
          <ellipse cx="177" cy="127" rx="36" ry="17" transform="rotate(-4 177 127)" />
          <path d="M120 150 Q135 160 150 143" />
          <path d="M144 143 L150 143 L149 149" />
        </g>
      </g>
    </svg>
  );
}

function WireArt() {
  const g = "#b9b0a4";
  return (
    <svg viewBox="0 0 260 180" className="w-full h-auto" direction="ltr" aria-hidden>
      <defs>
        <pattern id="hp-grid" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" fill="none" stroke="#1a1714" strokeOpacity="0.06" />
        </pattern>
      </defs>
      <rect x="10" y="8" width="240" height="164" rx="10" fill="#fff" stroke="#e8e2d9" />
      <rect x="10" y="8" width="240" height="164" rx="10" fill="url(#hp-grid)" />
      <g fill="none" stroke={g} strokeWidth="1.3">
        <rect x="40" y="26" width="180" height="128" rx="6" fill="#fff" />
        <rect x="52" y="60" width="156" height="40" rx="4" />
        <path d="M52 60 L208 100 M208 60 L52 100" strokeOpacity="0.6" />
        <rect x="160" y="112" width="48" height="18" rx="5" />
        <circle cx="198" cy="42" r="6" />
      </g>
      <g fill="#ddd6cc">
        <rect x="52" y="38" width="56" height="7" rx="3.5" />
        <rect x="52" y="112" width="76" height="5" rx="2.5" />
        <rect x="52" y="122" width="54" height="5" rx="2.5" />
        <rect x="172" y="119" width="24" height="4" rx="2" />
      </g>
      {/* خط‌کشی فاصله‌ها، مثل redline */}
      <g stroke="#7c5cfc" strokeWidth="1">
        <path d="M40 140 H52 M40 137 V143 M52 137 V143" />
        <path d="M184 100 V112 M181 100 H187 M181 112 H187" />
      </g>
      <g fill="#7c5cfc" fontFamily="ui-monospace, monospace" fontSize="7">
        <text x="41" y="150">12</text>
        <text x="189" y="109">12</text>
      </g>
    </svg>
  );
}

function UiArt() {
  return (
    <svg viewBox="0 0 260 180" className="w-full h-auto" direction="ltr" aria-hidden>
      <text x="40" y="20" fill="#7c5cfc" fontSize="8" fontFamily="ui-sans-serif, system-ui">Home</text>
      <rect x="40" y="26" width="180" height="128" rx="8" fill="#fff" />
      <rect x="40" y="26" width="180" height="128" rx="8" fill="none" stroke="#7c5cfc" strokeWidth="1.4" />
      {[
        [40, 26],
        [220, 26],
        [40, 154],
        [220, 154],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 3.5} y={y - 3.5} width="7" height="7" fill="#fff" stroke="#7c5cfc" strokeWidth="1.2" />
      ))}
      <rect x="52" y="38" width="56" height="7" rx="3.5" fill="#1a1714" />
      <circle cx="198" cy="42" r="6" fill="#e8e2d9" />
      <rect x="52" y="60" width="156" height="40" rx="7" fill="#efeaff" />
      <circle cx="186" cy="72" r="6" fill="#a48cff" />
      <path d="M52 100 L96 72 L124 90 L144 78 L176 100Z" fill="#7c5cfc" opacity="0.55" />
      <path d="M52 100 L96 72 L124 90 L144 78 L176 100" fill="none" />
      <rect x="52" y="112" width="76" height="5" rx="2.5" fill="#1a1714" opacity="0.85" />
      <rect x="52" y="122" width="54" height="5" rx="2.5" fill="#a09990" />
      <rect x="160" y="112" width="48" height="18" rx="6" fill="#7c5cfc" />
      <rect x="172" y="119" width="24" height="4" rx="2" fill="#fff" />
      <rect x="111" y="158" width="38" height="11" rx="3" fill="#7c5cfc" />
      <text x="130" y="166" textAnchor="middle" fill="#fff" fontSize="6.5" fontFamily="ui-sans-serif, system-ui">360 × 256</text>
    </svg>
  );
}

function ProductArt() {
  return (
    <svg viewBox="0 0 260 180" className="w-full h-auto" direction="ltr" aria-hidden>
      <rect x="18" y="10" width="224" height="160" rx="12" fill="#1a1714" />
      <circle cx="34" cy="24" r="3" fill="#fff" opacity="0.25" />
      <circle cx="44" cy="24" r="3" fill="#fff" opacity="0.25" />
      <circle cx="54" cy="24" r="3" fill="#fff" opacity="0.25" />
      <rect x="86" y="18" width="88" height="12" rx="6" fill="#fff" opacity="0.1" />
      <rect x="96" y="22.5" width="50" height="3" rx="1.5" fill="#fff" opacity="0.35" />
      <rect x="24" y="36" width="212" height="128" rx="7" fill="#fff" />
      <rect x="40" y="46" width="56" height="7" rx="3.5" fill="#1a1714" />
      <circle cx="208" cy="50" r="6" fill="#e8e2d9" />
      <rect x="40" y="64" width="180" height="40" rx="7" fill="#efeaff" />
      <circle cx="198" cy="76" r="6" fill="#a48cff" />
      <path d="M40 104 L88 76 L118 94 L140 82 L176 104Z" fill="#7c5cfc" opacity="0.55" />
      <rect x="40" y="116" width="84" height="5" rx="2.5" fill="#1a1714" opacity="0.85" />
      <rect x="40" y="126" width="60" height="5" rx="2.5" fill="#a09990" />
      <rect x="40" y="140" width="64" height="5" rx="2.5" fill="#e8e2d9" />
      <rect x="164" y="118" width="56" height="20" rx="6" fill="#7c5cfc" />
      <rect x="178" y="126" width="28" height="4" rx="2" fill="#fff" />
      {/* نشانگرِ کاربر روی دکمه */}
      <path d="M201 131 L213 137.5 L207.4 138.7 L204.8 144.6 Z" fill="#1a1714" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
      {/* زنده */}
      <rect x="190" y="17" width="42" height="14" rx="7" fill="#34d399" opacity="0.16" />
      <circle cx="199" cy="24" r="2.6" fill="#34d399" />
      <text x="205" y="27" fill="#34d399" fontSize="7.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">LIVE</text>
    </svg>
  );
}

const ART = [SketchArt, WireArt, UiArt, ProductArt];

/**
 * هیروی «مسیر»: تیتر بالا، زیرش چهار مرحلهٔ یادگیری از اسکچ تا محصول، که
 * روی یک خطِ زمانی به هم وصل شدن.
 */
export default function HeroPath({ lang }: { lang: Lang }) {
  const c = HERO_COPY[lang].path;

  return (
    <section
      className="dot-bg relative overflow-hidden flex flex-col pt-[var(--nav-h)] text-[#1a1714]"
      style={{ backgroundColor: "#FAF6F1", minHeight: "clamp(620px, 92vh, 900px)" }}
    >
      <div className="relative z-10 flex-1 flex flex-col justify-center w-full max-w-7xl mx-auto px-5 sm:px-6 pt-10 pb-10 lg:pt-12 lg:pb-12">
        {/* ── متن ── */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3 mb-6 fade-in-up">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7c5cfc]" aria-hidden />
            <span className="font-body text-[13px] text-[#4a4540]">{c.eyebrow}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#7c5cfc]" aria-hidden />
          </div>
          <h1
            className="max-w-4xl font-body font-black tracking-tight leading-[1.3] text-[clamp(2.2rem,4.6vw,4rem)] fade-in-up"
            style={{ animationDelay: "80ms" }}
          >
            {c.title}
          </h1>
          <p
            className="mt-5 max-w-xl text-[#4a4540] font-body text-base sm:text-lg leading-[1.9] fade-in-up"
            style={{ animationDelay: "160ms" }}
          >
            {c.body}
          </p>
          <HeroCtas lang={lang} className="justify-center mt-8 fade-in-up" />
        </div>

        {/* ── چهار مرحله ── */}
        <div className="relative mt-10 lg:mt-14 fade-in-up" style={{ animationDelay: "240ms" }}>
          <ol className="grid grid-cols-4 gap-x-2 sm:gap-x-6 lg:gap-x-8">
            {c.stages.map((st, i) => {
              const Art = ART[i];
              return (
                <li key={st.n} className="flex flex-col items-center">
                  <div className="w-full max-w-[260px] flex-1 flex items-end">
                    <Art />
                  </div>

                  {/* گره و برچسب */}
                  <div className="relative w-full flex flex-col items-center mt-4">
                    {/* خطِ اتصال بین گره‌ها */}
                    {i < c.stages.length - 1 && (
                      <svg
                        className="absolute top-[11px] start-1/2 w-[calc(100%+0.5rem)] sm:w-[calc(100%+1.5rem)] lg:w-[calc(100%+2rem)] h-[2px] overflow-visible"
                        preserveAspectRatio="none"
                        viewBox="0 0 100 2"
                        aria-hidden
                      >
                        <line
                          x1="0"
                          y1="1"
                          x2="100"
                          y2="1"
                          stroke="#7c5cfc"
                          strokeWidth="1.5"
                          strokeDasharray="5 5"
                          vectorEffect="non-scaling-stroke"
                          className={s.dash}
                        />
                      </svg>
                    )}
                    <span
                      className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center font-display text-[10px] font-bold ${
                        i === 3 ? "bg-[#7c5cfc] text-white" : "bg-[#1a1714] text-white"
                      }`}
                    >
                      {st.n}
                    </span>
                    <span className="mt-2.5 font-body font-black text-[12px] sm:text-[15px] text-center">{st.name}</span>
                    <span className="hidden sm:block font-body text-[12.5px] text-[#6b6560] text-center">{st.desc}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <TrustLine lang={lang} className="justify-center mt-10" />
      </div>
    </section>
  );
}
