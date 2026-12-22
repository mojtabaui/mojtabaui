"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { campaignPhase, type CampaignInfo } from "@/lib/campaign";
import { isYalda, yaldaPeriod } from "@/lib/yalda-meta";
import { PomGlyph, YaldaArt, YaldaRibbon } from "@/components/yalda/YaldaArt";

const COPY = {
  fa: {
    upcomingTag: "به‌زودی",
    liveTag: "کمپین شروع شد",
    upcoming: "تا شروع کمپین",
    live: "تا پایان کمپین",
    units: ["روز", "ساعت", "دقیقه", "ثانیه"],
    cta: "دیدن دوره‌ها",
    yaldaTitle: "تخفیف یلدایی",
    yaldaPeriod: "ثبت‌نام",
  },
  en: {
    upcomingTag: "Coming soon",
    liveTag: "Live now",
    upcoming: "Starts in",
    live: "Ends in",
    units: ["days", "hrs", "min", "sec"],
    cta: "See courses",
    yaldaTitle: "Yalda sale",
    yaldaPeriod: "Enrol",
  },
} as const;

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

/**
 * بنر کمپین، بالای نوار ثابتِ همهٔ صفحه‌ها.
 *
 * قبل از شروع تا لحظهٔ شروع می‌شمره؛ همین که به صفر رسید خودش می‌ره روی
 * «تا پایان کمپین» و صفحه رو یک بار تازه می‌کنه تا قیمت‌های کمپینی از
 * سرور بیان. بعد از پایان هم یک تازه‌سازیِ دیگه و بنر کنار می‌ره.
 *
 * اولین رندر با ساعتِ سرور انجام می‌شه تا HTML سرور و کلاینت یکی باشن.
 */
export default function CampaignBanner({
  campaign,
  serverNow,
  lang,
}: {
  campaign: CampaignInfo;
  serverNow: number;
  lang: "fa" | "en";
}) {
  const t = COPY[lang];
  const router = useRouter();
  const [now, setNow] = useState(serverNow);
  const phase = campaignPhase(campaign, now);
  const lastPhase = useRef(phase);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (lastPhase.current !== phase) {
      lastPhase.current = phase;
      router.refresh();
    }
  }, [phase, router]);

  if (phase === "ended") return null;

  const target = Date.parse(phase === "upcoming" ? campaign.startsAt : campaign.endsAt);
  const parts = split(target - now);
  const num = (n: number) =>
    lang === "fa" ? n.toLocaleString("fa-IR", { minimumIntegerDigits: 2 }) : String(n).padStart(2, "0");
  const live = phase === "live";
  const yalda = isYalda(campaign);

  const timer = (
    <div role="timer" className="flex items-center gap-1" dir="ltr">
      {/* در چیدمان چپ‌به‌راست روز اول میاد؛ برای فارسی برعکسش می‌کنیم تا روز سمت راست باشه */}
      {(lang === "fa" ? [...parts.keys()].reverse() : [...parts.keys()]).map((i) => (
        <div
          key={i}
          className={`flex flex-col items-center min-w-[2.15rem] sm:min-w-[2.4rem] rounded-md px-1 py-0.5 ${
            yalda ? "bg-[#1a1714]" : "bg-white/[0.08]"
          }`}
        >
          <span className="font-display font-bold text-[13px] sm:text-sm leading-4 tabular-nums">{num(parts[i])}</span>
          <span className={`font-body text-[9px] leading-3 ${yalda ? "text-[#f6efe2]/70" : "text-white/45"}`}>{t.units[i]}</span>
        </div>
      ))}
    </div>
  );

  // نسخهٔ یلدا: زمینهٔ قرمزِ انار با ترامِ نقطه‌ای و تصویرهای ریسو. همون
  // ارتفاعِ ثابتِ یک ردیف (--campaign-h).
  if (yalda) {
    return (
      <div className="campaign-bar relative w-full h-[var(--campaign-h)] overflow-hidden bg-[#cf2347] text-[#f6efe2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{ backgroundImage: "radial-gradient(#4a0d33 1.4px, transparent 1.7px)", backgroundSize: "8px 8px" }}
        />
        {/* تصویرهای دو لبه؛ فقط روی صفحهٔ پهن و بیرون‌زده از لبه */}
        <div className="pointer-events-none absolute -start-6 -top-5 hidden rotate-[-14deg] sm:block">
          <YaldaArt kind="half" ground="red" size={92} grain={false} />
        </div>
        <div className="pointer-events-none absolute -end-2 -top-1 hidden sm:block">
          <YaldaArt kind="moon" ground="red" size={62} grain={false} />
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 sm:ps-16">
            {/* hidden روی خودِ روبان اثر نداره چون inline-flex خودش رو داره */}
            <div className="hidden shrink-0 md:block">
              <YaldaRibbon tone="paper">{t.yaldaTitle}</YaldaRibbon>
            </div>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 font-body font-black text-[13px] sm:text-sm leading-5 truncate md:hidden">
                <PomGlyph size={14} className="shrink-0" />
                {t.yaldaTitle}
              </p>
              <p className="font-body text-[11px] sm:text-[13px] font-semibold leading-4 sm:leading-5 truncate">
                <span className="font-extrabold text-[#ffd23f]">{t.yaldaPeriod}:</span> {yaldaPeriod(campaign, lang)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0 sm:pe-12">
            <span className="hidden lg:inline font-body text-xs font-semibold text-[#f6efe2]/90">{live ? t.live : t.upcoming}</span>
            {timer}
            {live && (
              <Link
                href="/courses"
                className="hidden md:inline-flex font-body text-xs font-extrabold bg-[#f6efe2] text-[#1a1714] rounded-full px-4 py-1.5 shadow-[2px_-2px_0_#1a1714] hover:bg-white transition-colors"
              >
                {t.cta}
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  // یک ردیف با ارتفاع ثابت (--campaign-h) چون بخشی از نوار ثابت بالاست و
  // ارتفاعش به فاصلهٔ بالای همهٔ صفحه‌ها اضافه می‌شه؛ اگه روی موبایل دو
  // ردیف می‌شد، سرِ محتوای صفحه می‌رفت زیرش.
  return (
    <div className="campaign-bar w-full h-[var(--campaign-h)] bg-[#1a1714] text-[#FAF6F1]">
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`hidden sm:inline-flex items-center gap-1.5 shrink-0 rounded-full px-2.5 py-1 font-body text-[11px] ${
              live ? "bg-[#7c5cfc] text-white" : "bg-white/10 text-white/75"
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${live ? "bg-white pulse-dot" : "bg-[#e8a33d]"}`} />
            {live ? t.liveTag : t.upcomingTag}
          </span>
          <div className="min-w-0">
            <p className="font-body font-bold text-[13px] sm:text-sm leading-5 truncate">{campaign.title}</p>
            {/* روی موبایل جای برچسبِ کنار شمارنده نیست، پس زیر عنوان میاد */}
            <p className="font-body text-[11px] text-white/55 leading-4 truncate">
              <span className="sm:hidden">{live ? t.live : t.upcoming}</span>
              {campaign.subtitle && <span className="hidden sm:inline">{campaign.subtitle}</span>}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <span className="hidden sm:inline font-body text-xs text-white/55">{live ? t.live : t.upcoming}</span>
          {timer}
          {live && (
            <Link
              href="/courses"
              className="hidden md:inline-flex font-body text-xs font-bold bg-[#FAF6F1] text-[#1a1714] rounded-full px-4 py-1.5 hover:bg-white transition-colors"
            >
              {t.cta}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
