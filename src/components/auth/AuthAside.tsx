"use client";

import Image from "next/image";
import { BookOpenText, Download, Wrench, GraduationCap } from "lucide-react";
import { useLang } from "@/components/Providers";
import { HOME } from "@/lib/i18n/dict/home";
import { WORK_DARK, WORK_LIGHT } from "@/components/heroes/work";
import s from "@/components/heroes/heroes.module.css";

/**
 * نیمهٔ تیرهٔ صفحهٔ ورود و ثبت‌نام (فقط در دسکتاپ).
 * می‌گه حساب رایگان چی باز می‌کنه، و کار واقعی دانشجوها رو پشتش نشون می‌ده.
 */

const COPY = {
  fa: {
    kicker: "حساب رایگان",
    login: "خوش برگشتی؛ از همون‌جا که موندی ادامه بده.",
    register: "با یک حساب رایگان، همهٔ این‌ها برات باز می‌شه:",
    items: [
      { icon: BookOpenText, t: "۷۲ درس متنی", d: "مبانی UX، UI، پرامپت‌نویسی و برند شخصی" },
      { icon: Download, t: "دانلود فایل‌ها", d: "جزوه‌ها و مجموعه‌های پرامپت" },
      { icon: Wrench, t: "ابزارهای طراحی", d: "پالت، کنتراست، فونت، بریف‌ساز و بیشتر" },
      { icon: GraduationCap, t: "دوره‌ها و گواهی", d: "لایسنس دوره‌ها و پیشرفتت یک‌جا" },
    ],
  },
  en: {
    kicker: "Free account",
    login: "Welcome back. Pick up where you left off.",
    register: "A free account unlocks all of this:",
    items: [
      { icon: BookOpenText, t: "72 text lessons", d: "UX, UI, prompting and personal brand basics" },
      { icon: Download, t: "Downloads", d: "Handbooks and prompt packs" },
      { icon: Wrench, t: "Design tools", d: "Palettes, contrast, fonts, briefs and more" },
      { icon: GraduationCap, t: "Courses & certificate", d: "Your licences and progress in one place" },
    ],
  },
} as const;

function Column({ items, className }: { items: string[]; className: string }) {
  const list = [...items, ...items];
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {list.map((src, i) => (
        <div key={i} className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10">
          <Image src={src} alt="" fill sizes="220px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

export default function AuthAside({ mode }: { mode: "login" | "register" }) {
  const lang = useLang();
  const c = COPY[lang];
  const stats = HOME[lang].stats.slice(0, 3);

  return (
    <aside className="relative hidden min-h-screen overflow-hidden bg-[#0c0b0a] text-white lg:block">
      {/* دیوار کارها در پس‌زمینه */}
      <div aria-hidden className={`absolute inset-y-0 end-[-4%] grid w-[46%] grid-cols-2 gap-3 opacity-60 ${s.fadeY}`}>
        <Column items={WORK_DARK.slice(0, 6)} className={s.colUp} />
        <Column items={[...WORK_LIGHT.slice(2, 5), ...WORK_DARK.slice(6, 9)]} className={`${s.colDown} pt-20`} />
      </div>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            `linear-gradient(to ${lang === "fa" ? "right" : "left"}, rgba(12,11,10,0) 0%, rgba(12,11,10,0.6) 30%, #0c0b0a 52%), radial-gradient(50% 45% at 20% 15%, rgba(124,92,252,0.35), transparent 70%)`,
        }}
      />

      <div className="relative flex h-full max-w-[460px] flex-col justify-center px-12 xl:px-16">
        <span className="font-body text-[12px] font-semibold tracking-wide text-[#b9a6ff]">{c.kicker}</span>
        <p className="mt-3 font-body text-[26px] font-black leading-[1.5]">
          {mode === "login" ? c.login : c.register}
        </p>
        <ul className="mt-8 space-y-4">
          {c.items.map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex items-start gap-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.06]">
                <Icon size={18} className="text-[#c9b8ff]" aria-hidden />
              </span>
              <span>
                <span className="block font-body text-[14.5px] font-semibold">{t}</span>
                <span className="block font-body text-[13px] leading-6 text-white/55">{d}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex gap-6 border-t border-white/10 pt-6">
          {stats.map((st) => (
            <div key={st.label}>
              <div className="font-body text-[20px] font-black">{st.value}</div>
              <div className="font-body text-[12px] text-white/50">{st.label}</div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
