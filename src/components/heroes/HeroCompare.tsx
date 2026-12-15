import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, Mail } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { HeroCtas, TrustLine } from "./shared";
import { NEW_HERO_COPY } from "./work";
import CompareSlider from "./CompareSlider";

/*
 * Compare (روشن): بررسی منتور رو می‌شه لمس کرد. یک تمرینِ نمونه (فرم ساخت حساب)
 * در دو حالت: همون‌طور که تحویل داده شده و بعد از اعمال نظر منتور. کاربر خط رو
 * می‌کشه و فرق رو می‌بینه: تراز، فاصله، سلسله‌مراتب، کنتراست.
 * این یک نمونهٔ آموزشیه و زیرش هم همین نوشته شده؛ کار دانشجوی خاصی نیست.
 */

const T = {
  fa: {
    before: "قبل از بررسی",
    after: "بعد از بررسی",
    aria: "مقایسهٔ تمرین، قبل و بعد از بررسی منتور",
    note: "نمونهٔ آموزشی: یک تمرین، قبل و بعد از نظر منتور.",
    hint: "خط وسط را بکش",
    title: "ساخت حساب",
    sub: "برای شروع دوره، ایمیل و رمز عبور بساز.",
    email: "ایمیل",
    pass: "رمز عبور",
    passPh: "حداقل ۸ نویسه",
    cta: "ادامه",
    foot: "حساب داری؟",
    signin: "وارد شو",
    step: "گام ۱ از ۲",
    gap: "۱۶",
  },
  en: {
    before: "Before review",
    after: "After review",
    aria: "Compare the exercise before and after mentor review",
    note: "Teaching sample: one exercise, before and after mentor notes.",
    hint: "Drag the line",
    title: "Create account",
    sub: "Set an email and password to start the course.",
    email: "Email",
    pass: "Password",
    passPh: "At least 8 characters",
    cta: "Continue",
    foot: "Have an account?",
    signin: "Sign in",
    step: "Step 1 of 2",
    gap: "16",
  },
} as const;

type Copy = (typeof T)[Lang];

/** نسخهٔ تحویلی: پنج اندازهٔ قلم، سه جور گردی، تراز قاطی، متن کم‌رنگ */
function FormBefore({ t, dir }: { t: Copy; dir: "rtl" | "ltr" }) {
  const Go = dir === "rtl" ? ArrowLeft : ArrowRight;
  return (
    <div className="grid h-full place-items-center bg-[#eceae6]">
      <div dir={dir} className="w-[272px] rounded-md border-2 border-[#d3d3d3] bg-white px-3 pb-4 pt-3 font-body sm:w-[300px]">
        <div className="flex items-start justify-between">
          <div className="text-[15px] text-[#3a3a3a]">{t.title}</div>
          <div className="mt-2 rounded-sm bg-[#ffd9c2] px-3 py-1.5 text-[9px] text-[#e9a07a]">{t.step}</div>
        </div>
        <div className="text-[10px] leading-4 text-[#b5b5b5]">{t.sub}</div>
        <div className="mt-7 text-[11px] text-[#bdbdbd]">{t.email}</div>
        <div className="mt-0.5 flex h-8 items-center justify-between border border-[#e6e6e6] px-1.5 text-[11px] text-[#cfcfcf]">
          <span dir="ltr">name@mail.com</span>
          <Mail size={22} strokeWidth={1.2} />
        </div>
        <div className="mt-2 text-center text-[12.5px] text-[#bdbdbd]">{t.pass}</div>
        <div className="mt-2 flex h-12 w-[90%] items-center justify-between rounded-full border border-[#e6e6e6] px-4 text-[10px] text-[#cfcfcf]">
          {t.passPh}
          <Eye size={12} />
        </div>
        <div className="ms-2 mt-10 flex h-9 w-[92%] items-center justify-between rounded-[5px] bg-[#c3b5ff] px-2 text-[11px] text-white">
          {t.cta}
          <Go size={20} strokeWidth={1.2} />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-[#c6c6c6]">
          <span>{t.foot}</span>
          <span className="pe-5 underline">{t.signin}</span>
        </div>
      </div>
    </div>
  );
}

/** همون فرم بعد از بررسی: یک تراز، فاصله‌های ۸ و ۱۶ و ۲۴، کنتراست کافی */
function FormAfter({ t, dir }: { t: Copy; dir: "rtl" | "ltr" }) {
  const Go = dir === "rtl" ? ArrowLeft : ArrowRight;
  const label = "text-[12.5px] font-semibold text-[#1a1714]";
  const field =
    "mt-2 flex h-11 items-center justify-between rounded-xl border border-[#d9d2c7] bg-white px-3.5 text-[13px] text-[#6b6560]";
  return (
    <div
      className="grid h-full place-items-center bg-[#f1ecff]"
      style={{ backgroundImage: "radial-gradient(#d9ccff 1px, transparent 1px)", backgroundSize: "20px 20px" }}
    >
      <div
        dir={dir}
        className="relative w-[272px] rounded-[20px] bg-white p-6 font-body shadow-[0_30px_60px_-30px_rgba(60,35,160,0.45),0_0_0_1px_rgba(26,23,20,0.06)] sm:w-[300px]"
      >
        <div className="flex items-center justify-between">
          <div className="text-[20px] font-black leading-7 text-[#1a1714]">{t.title}</div>
          <div className="rounded-full bg-[#f1ecff] px-2.5 py-1 text-[11.5px] font-semibold text-[#5b3fd4]">{t.step}</div>
        </div>
        <div className="mt-2 text-[13px] leading-6 text-[#6b6560]">{t.sub}</div>

        <div className="mt-6">
          <div className={label}>{t.email}</div>
          <div className={field}>
            <span dir="ltr">name@mail.com</span>
            <Mail size={16} />
          </div>
        </div>

        {/* خط‌کشِ فاصلهٔ بین دو فیلد */}
        <div className="relative h-4">
          <span className="absolute inset-y-0 end-[-14px] flex w-[7px] flex-col items-center">
            <span className="h-px w-full bg-[#ad4a17]" />
            <span className="w-px flex-1 bg-[#ad4a17]" />
            <span className="h-px w-full bg-[#ad4a17]" />
          </span>
          <span className="absolute end-[-34px] top-1/2 -translate-y-1/2 text-[10.5px] font-bold leading-none text-[#ad4a17]">{t.gap}</span>
        </div>

        <div>
          <div className={label}>{t.pass}</div>
          <div className={field}>
            {t.passPh}
            <Eye size={16} />
          </div>
        </div>

        <div className="mt-6 flex h-11 items-center justify-between rounded-xl bg-[#6a48f0] px-4 text-[14px] font-semibold text-white">
          {t.cta}
          <Go size={16} />
        </div>
        <div className="mt-4 flex justify-between text-[12.5px] text-[#6b6560]">
          <span>{t.foot}</span>
          <span className="font-semibold text-[#5b3fd4]">{t.signin}</span>
        </div>
      </div>
    </div>
  );
}

export default function HeroCompare({ lang }: { lang: Lang }) {
  const c = NEW_HERO_COPY[lang];
  const t = T[lang];
  const dir = lang === "fa" ? "rtl" : "ltr";

  return (
    <section className="relative overflow-hidden bg-[#FAF6F1] pt-[var(--nav-h)]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.02fr] lg:gap-16 lg:py-20">
        <div>
          <Link
            href="/robotype"
            className="inline-flex items-center gap-2 rounded-full border border-[#1a1714]/15 bg-white px-3 py-1.5 font-body text-[12.5px] text-[#1a1714] transition-colors hover:border-[#1a1714]/40"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#e0783f]" aria-hidden />
            {c.badge}
          </Link>
          <h1 className="mt-6 font-body text-[clamp(1.9rem,3.7vw,3.1rem)] font-black leading-[1.36] tracking-tight text-[#1a1714]">
            {c.title[0]}
            <br />
            <span className="text-[#5b3fd4]">{c.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl font-body text-[15.5px] leading-8 text-[#5d5852]">{c.body}</p>
          <HeroCtas lang={lang} className="mt-8" />
          <TrustLine lang={lang} className="mt-9" />
        </div>

        <figure>
          <CompareSlider
            before={<FormBefore t={t} dir={dir} />}
            after={<FormAfter t={t} dir={dir} />}
            beforeLabel={t.before}
            afterLabel={t.after}
            ariaLabel={t.aria}
            afterOnLeft={lang === "fa"}
          />
          <figcaption className="mt-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 font-body text-[12.5px] text-[#6b6560]">
            <span>{t.note}</span>
            <span className="font-semibold text-[#1a1714]">{t.hint}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
