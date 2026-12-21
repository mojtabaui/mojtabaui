"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { campaignPhase, type CampaignInfo } from "@/lib/campaign";
import { isYalda, yaldaPeriod } from "@/lib/yalda-meta";
import { Pomegranate, PomegranateHalf, Seeds, YaldaRibbon } from "@/components/yalda/YaldaArt";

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
            yalda ? "bg-black/25 ring-1 ring-[#e8b04b]/35" : "bg-white/[0.08]"
          }`}
        >
          <span className="font-display font-bold text-[13px] sm:text-sm leading-4 tabular-nums">{num(parts[i])}</span>
          <span className={`font-body text-[9px] leading-3 ${yalda ? "text-[#f6cf7a]/80" : "text-white/45"}`}>{t.units[i]}</span>
        </div>
      ))}
    </div>
  );

  // نسخهٔ یلدا: زمینهٔ شرابی، ربان و انار. همون ارتفاع ثابتِ یک ردیف.
  if (yalda) {
    return (
      <div
        className="campaign-bar relative w-full h-[var(--campaign-h)] overflow-hidden text-[#fff3e3] border-b border-[#e8b04b]/40"
        style={{ background: "linear-gradient(90deg,#3b0a16 0%,#7a1230 50%,#3b0a16 100%)" }}
      >
        {/* انارهای کنج‌ها؛ فقط روی صفحهٔ پهن، و بیرون‌زده از لبه */}
        <PomegranateHalf size={74} className="pointer-events-none absolute -start-5 -top-4 hidden rotate-[-14deg] sm:block" />
        <Seeds size={44} className="pointer-events-none absolute start-14 top-1 hidden opacity-90 lg:block" />
        <Pomegranate size={60} className="pointer-events-none absolute -end-4 -top-3 hidden rotate-[14deg] sm:block" />
        <Seeds size={40} className="pointer-events-none absolute end-14 top-2 hidden rotate-45 opacity-90 lg:block" />

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 sm:ps-16">
            <YaldaRibbon tone="gold" className="hidden md:inline-flex shrink-0">
              {t.yaldaTitle}
            </YaldaRibbon>
            <Pomegranate size={26} leaf={false} className="shrink-0 md:hidden" />
            <div className="min-w-0">
              <p className="font-body font-extrabold text-[13px] sm:text-sm leading-5 truncate md:hidden">{t.yaldaTitle}</p>
              <p className="font-body text-[11px] sm:text-[13px] leading-4 sm:leading-5 text-[#fff3e3]/85 truncate">
                <span className="font-bold text-[#f6cf7a]">{t.yaldaPeriod}:</span> {yaldaPeriod(campaign, lang)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0 sm:pe-14">
            <span className="hidden lg:inline font-body text-xs text-[#fff3e3]/70">{live ? t.live : t.upcoming}</span>
            {timer}
            {live && (
              <Link
                href="/courses"
                className="hidden md:inline-flex font-body text-xs font-bold bg-[#e8b04b] text-[#3b0a16] rounded-full px-4 py-1.5 hover:bg-[#f6cf7a] transition-colors"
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
