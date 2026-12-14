import { Check, ChevronDown, ChevronUp, Heart, Pencil } from "lucide-react";
import { Cursor, RING, Spinner, cx, type Specimen } from "./kit";

/** نمونهٔ حالت‌های دستهٔ اکشن‌ها */
export const ACTION_SPECIMENS: Record<string, Specimen> = {
  button: (s) => (
    <span
      className={cx(
        "relative inline-flex items-center gap-2 h-11 px-5 rounded-xl font-body font-bold text-sm transition-none",
        s === "disabled" ? "bg-[#ece7e0] text-[#a09990]" : "text-white",
        s === "default" && "bg-[#1a1714]",
        s === "focus" && cx("bg-[#1a1714]", RING),
        s === "hover" && "bg-[#3a342e]",
        s === "pressed" && "bg-[#000] scale-[0.97]",
        s === "loading" && "bg-[#1a1714]",
      )}
    >
      {s === "loading" ? <Spinner /> : null}
      {s === "loading" ? "در حال ذخیره" : "ذخیرهٔ تغییرات"}
      {s === "hover" && <Cursor className="-bottom-2 left-6" />}
    </span>
  ),
  "icon-button": (s) => (
    <span
      className={cx(
        "relative inline-flex items-center justify-center w-11 h-11 rounded-full",
        s === "hover" && "bg-[#f3ede5]",
        s === "pressed" && "bg-[#e8e2d9]",
        s === "selected" && "bg-[#efeaff] text-[#7c5cfc]",
        s === "focus" && RING,
        s === "disabled" ? "text-[#cfc7bc]" : s !== "selected" && "text-[#1a1714]",
      )}
    >
      <Heart size={20} fill={s === "selected" ? "currentColor" : "none"} strokeWidth={1.8} />
      {s === "hover" && <Cursor className="-bottom-1 left-6" />}
    </span>
  ),
  fab: (s) => (
    <span
      className={cx(
        "relative inline-flex items-center gap-2 h-14 px-5 rounded-2xl font-body font-bold text-sm text-white shadow-[0_6px_16px_rgba(26,23,20,0.25)]",
        s === "hover" ? "bg-[#3a342e] shadow-[0_8px_22px_rgba(26,23,20,0.3)]" : s === "pressed" ? "bg-black scale-[0.97]" : "bg-[#1a1714]",
        s === "focus" && RING,
      )}
    >
      <Pencil size={18} strokeWidth={1.8} />
      پیام جدید
      {s === "hover" && <Cursor className="-bottom-2 left-8" />}
    </span>
  ),
  link: (s) => (
    <span
      className={cx(
        "relative font-body text-sm font-bold underline underline-offset-[6px] rounded-sm",
        s === "default" && "text-[#7c5cfc] decoration-[#7c5cfc]/50",
        s === "hover" && "text-[#5b3fd9] decoration-2",
        s === "focus" && cx("text-[#7c5cfc]", RING),
        s === "pressed" && "text-[#4329b0] decoration-2",
        s === "selected" && "text-[#7a5a9e] decoration-[#7a5a9e]/50",
      )}
    >
      راهنمای انتخاب فونت
      {s === "hover" && <Cursor className="-bottom-3 left-10" />}
    </span>
  ),
  "split-button": (s) => {
    const off = s === "disabled";
    return (
      <span className="inline-flex flex-col items-start gap-1.5">
        <span
          className={cx(
            "relative inline-flex h-10 rounded-xl font-body font-bold text-sm",
            off ? "bg-[#ece7e0] text-[#a09990]" : "bg-[#1a1714] text-white",
          )}
        >
          <span className={cx("inline-flex items-center px-4 rounded-s-xl", s === "focus" && RING)}>ذخیره</span>
          <span
            className={cx(
              "relative inline-flex items-center justify-center w-10 rounded-e-xl border-s",
              off ? "border-[#d9d2c8]" : "border-white/25",
              (s === "hover" || s === "open") && "bg-[#3a342e]",
            )}
          >
            {s === "open" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {s === "hover" && <Cursor className="-bottom-2 left-4" />}
          </span>
        </span>
        {s === "open" && (
          <span className="flex flex-col w-40 rounded-xl border border-[#e8e2d9] bg-white p-1 text-xs font-body shadow-sm">
            <span className="px-2.5 py-1.5 rounded-lg bg-[#f3ede5]">ذخیره به‌عنوان…</span>
            <span className="px-2.5 py-1.5">ذخیره به‌عنوان قالب</span>
          </span>
        )}
      </span>
    );
  },
  "segmented-button": (s) => {
    const sel = s === "selected" ? 1 : 0;
    const off = s === "disabled";
    return (
      <span
        className={cx(
          "inline-flex p-0.5 rounded-xl border font-body text-xs",
          off ? "border-[#e8e2d9] bg-[#f3ede5] text-[#a09990]" : "border-[#cfc7bc] bg-white text-[#1a1714]",
        )}
      >
        {["روز", "هفته", "ماه"].map((t, i) => (
          <span
            key={t}
            className={cx(
              "relative inline-flex items-center justify-center gap-1 h-8 w-14 rounded-[9px]",
              i === sel && !off && "bg-[#1a1714] text-white font-bold",
              i === sel && off && "bg-[#e3ddd4] font-bold",
              i === sel && s === "focus" && RING,
              s === "hover" && i === 1 && "bg-[#f3ede5]",
            )}
          >
            {i === sel && <Check size={12} strokeWidth={2.5} />}
            {t}
            {s === "hover" && i === 1 && <Cursor className="-bottom-2 left-5" />}
          </span>
        ))}
      </span>
    );
  },
};
