import { Bell, Check, ChevronLeft, ChevronRight, Home, Pencil } from "lucide-react";
import { Cursor, RING, cx, type Specimen } from "./kit";

/** نمونهٔ حالت‌های دستهٔ ناوبری */
export const NAVIGATION_SPECIMENS: Record<string, Specimen> = {
  "app-bar": (s) => (
    <span className="inline-flex items-center gap-5 h-12 px-4 rounded-2xl bg-white border border-[#e8e2d9] font-body text-sm">
      <span className="w-5 h-5 rounded-md bg-[#1a1714]" />
      <span
        className={cx(
          "relative py-1 rounded",
          s === "default" && "text-[#4a4540]",
          s === "hover" && "text-[#1a1714] font-bold",
          s === "focus" && cx("text-[#4a4540]", RING),
          s === "selected" && "text-[#1a1714] font-bold",
        )}
      >
        مقاله‌ها
        {s === "selected" && <span className="absolute -bottom-1 inset-x-0 h-0.5 rounded-full bg-[#7c5cfc]" />}
        {s === "hover" && <Cursor className="-bottom-3 left-1" />}
      </span>
      <span className="text-[#a09990]">ابزارها</span>
    </span>
  ),

  tabs: (s) => (
    <span className="inline-flex border-b-2 border-[#e8e2d9] font-body text-sm">
      <span
        className={cx(
          "relative -mb-0.5 px-4 h-10 inline-flex items-center rounded-t-lg",
          s === "default" && "text-[#4a4540]",
          s === "hover" && "text-[#1a1714] bg-[#f3ede5]",
          s === "focus" && cx("text-[#4a4540]", RING),
          s === "selected" && "text-[#1a1714] font-black border-b-2 border-[#7c5cfc]",
          s === "disabled" && "text-[#cfc7bc]",
        )}
      >
        مشخصات
        {s === "hover" && <Cursor className="-bottom-1 left-3" />}
      </span>
      <span className="px-4 h-10 inline-flex items-center text-[#a09990]">نظرها</span>
    </span>
  ),

  breadcrumb: (s) => (
    <span className="inline-flex items-center gap-1.5 font-body text-sm text-[#4a4540]">
      <span>خانه</span>
      <ChevronLeft size={14} className="text-[#a09990]" />
      <span
        className={cx(
          "relative rounded px-0.5",
          s === "hover" && "text-[#1a1714] underline underline-offset-4",
          s === "focus" && RING,
        )}
      >
        دوره‌ها
        {s === "hover" && <Cursor className="-bottom-3 left-2" />}
      </span>
      <ChevronLeft size={14} className="text-[#a09990]" />
      <span className="font-bold text-[#1a1714]">طراحی UI</span>
    </span>
  ),

  pagination: (s) =>
    s === "disabled" ? (
      <span className="inline-flex items-center gap-1 h-10 px-3 rounded-xl border border-[#ece7e0] bg-[#f6f2ec] text-[#cfc7bc] font-body text-sm">
        <ChevronRight size={15} />
        قبلی
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 font-body text-sm">
        <span className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-[#e8e2d9] bg-white">۲</span>
        <span
          className={cx(
            "relative w-10 h-10 inline-flex items-center justify-center rounded-xl border",
            s === "default" && "bg-white border-[#e8e2d9]",
            s === "hover" && "bg-[#f3ede5] border-[#cfc7bc]",
            s === "focus" && cx("bg-white border-[#e8e2d9]", RING),
            s === "selected" && "bg-[#1a1714] border-[#1a1714] text-white font-black",
          )}
        >
          ۳{s === "hover" && <Cursor className="-bottom-2 left-4" />}
        </span>
        <span className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-[#e8e2d9] bg-white">۴</span>
      </span>
    ),

  "navigation-drawer": (s) =>
    s === "open" ? (
      <span className="relative inline-block w-36 h-24 rounded-xl overflow-hidden border border-[#e8e2d9] bg-white">
        <span className="absolute inset-0 bg-[#1a1714]/35" />
        <span className="absolute inset-y-0 right-0 w-24 bg-white shadow-[-6px_0_16px_rgba(26,23,20,0.15)] p-2 space-y-1.5">
          <span className="block h-4 rounded-full bg-[#efeaff]" />
          <span className="block h-2 w-14 rounded-full bg-[#e8e2d9] mr-1" />
          <span className="block h-2 w-12 rounded-full bg-[#e8e2d9] mr-1" />
          <span className="block h-2 w-16 rounded-full bg-[#e8e2d9] mr-1" />
        </span>
      </span>
    ) : (
      <span
        className={cx(
          "relative inline-flex items-center gap-2.5 w-48 h-10 px-3 rounded-full font-body text-sm",
          s === "default" && "text-[#4a4540]",
          s === "hover" && "text-[#1a1714] bg-[#f3ede5]",
          s === "focus" && cx("text-[#4a4540]", RING),
          s === "selected" && "text-[#1a1714] bg-[#efeaff] font-bold",
        )}
      >
        <Home size={16} className={s === "selected" ? "text-[#7c5cfc]" : ""} />
        خانه
        {s === "hover" && <Cursor className="-bottom-2 left-16" />}
      </span>
    ),

  "bottom-navigation": (s) => (
    <span className="inline-flex flex-col items-center gap-1 w-20 py-2 rounded-2xl font-body text-xs">
      <span
        className={cx(
          "inline-flex items-center justify-center w-14 h-8 rounded-full",
          s === "default" && "text-[#4a4540]",
          s === "pressed" && "text-[#1a1714] bg-[#e8e2d9]",
          s === "focus" && cx("text-[#4a4540]", RING),
          s === "selected" && "text-[#7c5cfc] bg-[#efeaff]",
        )}
      >
        <Bell size={18} strokeWidth={s === "selected" ? 2.4 : 1.8} />
      </span>
      <span className={s === "selected" ? "font-black text-[#1a1714]" : "text-[#4a4540]"}>اعلان‌ها</span>
    </span>
  ),

  stepper: (s) => (
    <span className="inline-flex flex-col items-center gap-1.5 font-body text-xs">
      <span
        className={cx(
          "w-9 h-9 inline-flex items-center justify-center rounded-full text-sm",
          s === "default" && "bg-white border border-[#cfc7bc] text-[#a09990]",
          s === "selected" && "bg-[#1a1714] text-white font-black ring-4 ring-[#efeaff]",
          s === "checked" && "bg-[#7c5cfc] text-white",
          s === "error" && "bg-white border-2 border-[#d64545] text-[#d64545] font-black",
        )}
      >
        {s === "checked" ? <Check size={16} strokeWidth={3} /> : s === "error" ? "!" : "۲"}
      </span>
      <span
        className={cx(
          s === "default" && "text-[#a09990]",
          s === "selected" && "text-[#1a1714] font-bold",
          s === "checked" && "text-[#4a4540]",
          s === "error" && "text-[#d64545] font-bold",
        )}
      >
        آدرس
      </span>
    </span>
  ),

  menu: (s) => (
    <span className="inline-block w-48 p-1.5 rounded-xl bg-white border border-[#e8e2d9] shadow-[0_6px_18px_rgba(26,23,20,0.08)] font-body text-sm">
      <span
        className={cx(
          "relative flex items-center gap-2.5 h-9 px-2.5 rounded-lg",
          s === "default" && "text-[#1a1714]",
          s === "hover" && "text-[#1a1714] bg-[#f3ede5]",
          s === "focus" && "text-[#1a1714] bg-[#efeaff] outline outline-2 outline-[#7c5cfc]",
          s === "checked" && "text-[#1a1714] font-bold",
          s === "disabled" && "text-[#cfc7bc]",
        )}
      >
        {s === "checked" ? <Check size={15} className="text-[#7c5cfc]" /> : <span className="w-[15px]" />}
        نمایش خط‌کش
        {s === "hover" && <Cursor className="-bottom-2 left-10" />}
      </span>
      <span className="flex items-center gap-2.5 h-9 px-2.5 text-[#4a4540]">
        <Pencil size={15} />
        ویرایش
      </span>
    </span>
  ),
};
