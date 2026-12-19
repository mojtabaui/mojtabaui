"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/Providers";
import EnrollModal from "@/components/EnrollModal";
import { COURSE } from "@/lib/i18n/dict/course";

// همون شکلِ formatPrice در mock-data، بدون کشیدنِ کل اون فایل به باندل کلاینت
const formatPrice = (n: number, lang: "fa" | "en") =>
  lang === "fa" ? n.toLocaleString("fa-IR") + " تومان" : n.toLocaleString("en-US") + " Toman";

interface Props {
  title: string;
  /** تومان، با قیمتِ کمپین اگه در جریانه */
  price: number;
  originalPrice?: number;
  /** id کارتِ خرید؛ تا وقتی اون دیده می‌شه نوار لازم نیست */
  watchId: string;
}

/**
 * نوارِ ثبت‌نامِ چسبیده به پایین، فقط روی موبایل و تبلت (lg:hidden).
 *
 * وقتی کارتِ خریدِ بالای صفحه توی دیده، نوار نیست تا دو دکمه کنار هم نباشن.
 * ظاهر و غیب شدنش بدون حرکت و transform است (Reduce Motion). همون مودال
 * کارت‌به‌کارتِ BuyButton رو باز می‌کنه.
 */
export default function StickyBuyBar({ title, price, originalPrice, watchId }: Props) {
  const lang = useLang();
  const t = COURSE[lang].detail.buyBar;
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = document.getElementById(watchId);
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [watchId]);

  return (
    <>
      {/* فضای خالی تا نوار روی فوتر نیفته */}
      <div aria-hidden className="h-20 lg:hidden" />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 lg:hidden ${show ? "" : "hidden"}`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="mx-3 mb-3 flex items-center gap-3 rounded-3xl bg-white/95 backdrop-blur border border-[#e8e2d9] shadow-[0_12px_40px_-12px_rgba(26,23,20,0.35)] px-4 py-3">
          <div className="flex-1 min-w-0">
            <div className="font-body text-[11px] text-[#a09990] truncate">{title}</div>
            <div className="flex items-baseline gap-2">
              <span className="font-body font-black text-base text-[#1a1714] whitespace-nowrap">
                {formatPrice(price, lang)}
              </span>
              {originalPrice && (
                <span className="font-body text-xs text-[#a09990] line-through whitespace-nowrap">
                  {formatPrice(originalPrice, lang)}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            className="flex-shrink-0 bg-[#1a1714] hover:bg-[#2d2926] text-white font-body font-bold text-sm px-6 py-3 rounded-2xl transition-colors"
          >
            {t.enroll}
          </button>
        </div>
      </div>
      {open && (
        <EnrollModal
          lang={lang}
          course={title}
          amount={price}
          original={originalPrice}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
