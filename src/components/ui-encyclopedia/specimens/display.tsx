import { Check, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Cursor, RING, cx, type Specimen } from "./kit";

/** نمونهٔ حالت‌های دستهٔ نمایش محتوا */

const bar = (w: string, tone = "bg-[#e8e2d9]") => <span className={cx("block h-1.5 rounded-full", w, tone)} />;

export const DISPLAY_SPECIMENS: Record<string, Specimen> = {
  card: (s) => (
    <span
      className={cx(
        "relative flex flex-col w-40 rounded-2xl border bg-white p-2 text-right font-body",
        s === "default" && "border-[#e8e2d9]",
        s === "hover" && "border-[#1a1714] shadow-[0_6px_18px_-8px_rgba(26,23,20,0.35)]",
        s === "focus" && cx("border-[#e8e2d9]", RING),
        s === "selected" && "border-[#7c5cfc] ring-1 ring-[#7c5cfc]",
        s === "loading" && "border-[#e8e2d9]",
      )}
    >
      {s === "loading" ? (
        <>
          <span className="block h-16 rounded-xl bg-[#f0ebe3]" />
          <span className="block h-2.5 w-24 rounded-full bg-[#f0ebe3] mt-3" />
          <span className="block h-2 w-28 rounded-full bg-[#f0ebe3] mt-2 mb-1" />
        </>
      ) : (
        <>
          <span className="block h-16 rounded-xl bg-[#f3ede5]" />
          <span className="block text-[12px] font-bold text-[#1a1714] mt-2">طراحی رابط کاربری</span>
          <span className="block text-[11px] text-[#a09990] mt-0.5 mb-1">۵۵ ساعت ویدیو</span>
        </>
      )}
      {s === "selected" && (
        <span className="absolute top-3 right-3 grid place-items-center w-5 h-5 rounded-full bg-[#7c5cfc] text-white">
          <Check size={12} strokeWidth={3} />
        </span>
      )}
      {s === "hover" && <Cursor className="bottom-6 left-8" />}
    </span>
  ),

  list: (s) => (
    <span
      className={cx(
        "relative flex items-center gap-2.5 w-52 h-14 px-3 rounded-xl font-body text-right",
        s === "default" && "bg-white",
        s === "hover" && "bg-[#f3ede5]",
        s === "focus" && cx("bg-white", RING),
        s === "selected" && "bg-[#efeaff]",
        s === "disabled" && "bg-white opacity-45",
      )}
    >
      <span
        className={cx(
          "grid place-items-center w-8 h-8 rounded-full text-[12px] font-bold shrink-0",
          s === "selected" ? "bg-[#7c5cfc] text-white" : "bg-[#f3ede5] text-[#4a4540]",
        )}
      >
        {s === "selected" ? <Check size={14} strokeWidth={3} /> : "س"}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-[12px] font-bold text-[#1a1714] truncate">سارا محمدی</span>
        <span className="block text-[11px] text-[#a09990] truncate">فایل‌ها رو فرستادم</span>
      </span>
      <ChevronLeft size={14} className="text-[#a09990] shrink-0" />
      {s === "hover" && <Cursor className="bottom-1 left-16" />}
    </span>
  ),

  "data-table": (s) => (
    <span className="block w-60 rounded-xl border border-[#e8e2d9] bg-white overflow-hidden font-body text-[11px]">
      <span className="flex items-center gap-2 h-8 px-2.5 bg-[#f3ede5] font-bold text-[#1a1714]">
        <span className="w-3 h-3 rounded-[3px] border border-[#cfc7bc] bg-white shrink-0" />
        <span className="flex-1">سفارش</span>
        <span className="w-16 text-left">مبلغ</span>
      </span>
      {s === "empty" ? (
        <span className="flex flex-col items-center justify-center h-[72px] text-center">
          <span className="text-[#1a1714] font-bold">هنوز سفارشی نیست</span>
          <span className="text-[#7c5cfc] mt-1">ساخت سفارش</span>
        </span>
      ) : (
        [0, 1].map((i) => {
          const hl = (s === "hover" && i === 0) || (s === "selected" && i === 0);
          return (
            <span
              key={i}
              className={cx(
                "relative flex items-center gap-2 h-9 px-2.5 border-t border-[#e8e2d9]",
                s === "hover" && i === 0 && "bg-[#faf6f1]",
                s === "selected" && i === 0 && "bg-[#efeaff]",
              )}
            >
              <span
                className={cx(
                  "grid place-items-center w-3 h-3 rounded-[3px] border shrink-0",
                  s === "selected" && hl ? "bg-[#7c5cfc] border-[#7c5cfc] text-white" : "bg-white border-[#cfc7bc]",
                )}
              >
                {s === "selected" && hl && <Check size={9} strokeWidth={3.5} />}
              </span>
              {s === "loading" ? (
                <>
                  <span className="flex-1">{bar("w-16", "bg-[#f0ebe3]")}</span>
                  <span className="w-16 flex justify-end">{bar("w-10", "bg-[#f0ebe3]")}</span>
                </>
              ) : (
                <>
                  <span className="flex-1 text-[#1a1714]">{i === 0 ? "#۱۰۲۴" : "#۱۰۲۳"}</span>
                  <span className="w-16 text-left tabular-nums text-[#1a1714]">{i === 0 ? "۴۲۰٬۰۰۰" : "۱٬۲۵۰٬۰۰۰"}</span>
                </>
              )}
              {s === "hover" && i === 0 && <Cursor className="-bottom-1.5 left-24" />}
            </span>
          );
        })
      )}
    </span>
  ),

  accordion: (s) => {
    const open = s === "open";
    return (
      <span className="block w-52 rounded-xl border border-[#e8e2d9] bg-white font-body text-right">
        <span
          className={cx(
            "relative flex items-center justify-between h-11 px-3 rounded-xl text-[12px] font-bold",
            s === "hover" && "bg-[#f3ede5]",
            s === "focus" && RING,
            s === "disabled" ? "text-[#a09990]" : "text-[#1a1714]",
          )}
        >
          روش‌های پرداخت
          <ChevronDown
            size={15}
            className={cx("shrink-0", open ? "rotate-180 text-[#7c5cfc]" : "text-[#a09990]")}
          />
          {s === "hover" && <Cursor className="bottom-0 left-20" />}
        </span>
        {open && (
          <span className="block px-3 pb-3 text-[11px] leading-relaxed text-[#4a4540]">
            کارت بانکی، درگاه آنلاین یا کارت‌به‌کارت.
          </span>
        )}
      </span>
    );
  },

  chip: (s) => (
    <span
      className={cx(
        "relative inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full border font-body text-[12px] font-bold",
        s === "default" && "bg-white border-[#cfc7bc] text-[#1a1714]",
        s === "hover" && "bg-[#f3ede5] border-[#cfc7bc] text-[#1a1714]",
        s === "focus" && cx("bg-white border-[#cfc7bc] text-[#1a1714]", RING),
        s === "selected" && "bg-[#efeaff] border-[#7c5cfc] text-[#1a1714]",
        s === "disabled" && "bg-white border-[#e8e2d9] text-[#cfc7bc]",
      )}
    >
      {s === "selected" && <Check size={14} strokeWidth={3} className="text-[#7c5cfc]" />}
      ارسال رایگان
      {s === "selected" && <X size={13} className="text-[#4a4540]" />}
      {s === "hover" && <Cursor className="-bottom-2 left-6" />}
    </span>
  ),

  avatar: (s) => (
    <span className={cx("relative inline-grid place-items-center w-14 h-14 rounded-full", s === "focus" && RING)}>
      {s === "loading" ? (
        <span className="w-14 h-14 rounded-full bg-[#f0ebe3]" />
      ) : s === "empty" ? (
        <span className="grid place-items-center w-14 h-14 rounded-full bg-[#1a1714] text-white font-body font-bold text-xl">
          م
        </span>
      ) : (
        <span className="relative w-14 h-14 rounded-full bg-[#efeaff] overflow-hidden">
          <span className="absolute left-1/2 top-3 -translate-x-1/2 w-5 h-5 rounded-full bg-[#a48cff]" />
          <span className="absolute left-1/2 top-9 -translate-x-1/2 w-11 h-8 rounded-full bg-[#a48cff]" />
        </span>
      )}
      {s === "success" && (
        <span className="absolute bottom-0 left-0 w-4 h-4 rounded-full bg-[#2f9e6a] border-[3px] border-white" />
      )}
    </span>
  ),

  carousel: (s) => (
    <span className="relative block w-56 font-body">
      <span className="relative flex gap-1.5 h-24 overflow-hidden rounded-xl border border-[#e8e2d9] bg-white p-1.5">
        <span className="w-4 shrink-0 rounded-lg bg-[#e8e2d9]" />
        <span
          className={cx(
            "flex-1 rounded-lg bg-[#f3ede5]",
            s === "dragging" && "translate-x-6 shadow-[0_6px_16px_-8px_rgba(26,23,20,0.4)]",
          )}
        />
        <span className="w-4 shrink-0 rounded-lg bg-[#e8e2d9]" />
        <span
          className={cx(
            "absolute left-2.5 top-1/2 -translate-y-1/2 grid place-items-center w-7 h-7 rounded-full bg-white border",
            s === "hover" ? "border-[#1a1714] text-[#1a1714]" : "border-[#cfc7bc] text-[#4a4540]",
            s === "focus" && RING,
            s === "dragging" && "opacity-0",
          )}
        >
          <ChevronLeft size={14} />
        </span>
        <span
          className={cx(
            "absolute right-2.5 top-1/2 -translate-y-1/2 grid place-items-center w-7 h-7 rounded-full bg-white border border-[#cfc7bc] text-[#4a4540]",
            s === "dragging" && "opacity-0",
          )}
        >
          <ChevronRight size={14} />
        </span>
        {s === "hover" && <Cursor className="top-[52px] left-7" />}
        {s === "dragging" && (
          <span className="absolute top-1/2 left-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#1a1714]/15 border border-[#1a1714]/25" />
        )}
      </span>
      <span className="flex justify-center items-center gap-1.5 mt-2" dir="rtl">
        <span className="w-4 h-1.5 rounded-full bg-[#7c5cfc]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#cfc7bc]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#cfc7bc]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#cfc7bc]" />
      </span>
    </span>
  ),

  divider: () => (
    <span className="block w-52 rounded-xl border border-[#e8e2d9] bg-white font-body text-right text-[12px]">
      <span className="block px-3 py-2.5 text-[#1a1714]">اعلان‌ها</span>
      <span className="block h-px bg-[#e8e2d9]" />
      <span className="block px-3 py-2.5 text-[#1a1714]">حریم خصوصی</span>
      <span className="flex items-center gap-2 px-3 pb-2.5 text-[11px] text-[#a09990]">
        <span className="flex-1 h-px bg-[#e8e2d9]" />
        یا
        <span className="flex-1 h-px bg-[#e8e2d9]" />
      </span>
    </span>
  ),
};
