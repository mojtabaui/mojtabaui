import {
  Bell,
  Check,
  ChevronDown,
  CircleCheck,
  CircleX,
  FolderOpen,
  Heart,
  Inbox,
  Info,
  Pencil,
  Plus,
  SearchX,
  Share2,
  TriangleAlert,
  X,
} from "lucide-react";
import type { StateKey } from "@/lib/ui-components/types";
import { Cursor, RING, Spinner, cx, type Specimen } from "./kit";

/** فوکوس داخل ظرف‌هایی که overflow-hidden دارن */
const RING_IN = "outline outline-2 -outline-offset-2 outline-[#7c5cfc]";

const ALERT_TONE: Record<string, { box: string; icon: string; title: string; text: string; Icon: typeof Info }> = {
  info: { box: "bg-[#efeaff] border-[#d9cffe]", icon: "text-[#7c5cfc]", title: "نسخهٔ تازه آماده‌ست", text: "برای دیدن امکانات جدید صفحه رو تازه کن.", Icon: Info },
  success: { box: "bg-[#eaf6f0] border-[#bfe3cf]", icon: "text-[#2f9e6a]", title: "حساب تأیید شد", text: "حالا می‌تونی سفارش ثبت کنی.", Icon: CircleCheck },
  warning: { box: "bg-[#fbf3e2] border-[#efd9a8]", icon: "text-[#c98a1b]", title: "اشتراک رو به پایانه", text: "سه روز دیگه اشتراکت تموم می‌شه.", Icon: TriangleAlert },
  error: { box: "bg-[#fbecec] border-[#f0c4c4]", icon: "text-[#d64545]", title: "پرداخت انجام نشد", text: "موجودی کارت رو چک کن و دوباره امتحان کن.", Icon: CircleX },
};

function Bar({ value, tone = "bg-[#7c5cfc]" }: { value: number; tone?: string }) {
  return (
    <span className="relative block h-2 rounded-full bg-[#e8e2d9] overflow-hidden">
      {/* پر شدن از راست؛ جهت خوندن فارسی */}
      <span className={cx("absolute inset-y-0 right-0 rounded-full", tone)} style={{ width: `${value}%` }} />
    </span>
  );
}

function SheetPhone({ s }: { s: StateKey }) {
  const height = s === "default" ? "h-10" : s === "dragging" ? "h-36" : "h-28";
  const scrim = s !== "default";
  return (
    <span className="relative block w-36 h-48 rounded-[22px] border border-[#cfc7bc] bg-white overflow-hidden">
      <span className="absolute inset-x-3 top-4 space-y-2">
        <span className="block h-3 rounded bg-[#f3ede5]" />
        <span className="block h-1.5 w-3/4 mr-0 rounded bg-[#e8e2d9]" />
        <span className="block h-1.5 w-1/2 rounded bg-[#e8e2d9]" />
        <span className="block h-8 rounded bg-[#f3ede5]" />
      </span>
      {scrim && <span className="absolute inset-0 bg-[#1a1714]/40" />}
      <span
        className={cx(
          "absolute inset-x-0 bottom-0 rounded-t-2xl bg-white px-3 pt-2 shadow-[0_-4px_16px_rgba(26,23,20,0.12)]",
          height,
        )}
      >
        <span
          className={cx(
            "block mx-auto w-7 h-1 rounded-full mb-2",
            s === "dragging" ? "bg-[#7c5cfc]" : "bg-[#cfc7bc]",
          )}
        />
        <span className="block text-[10px] font-bold text-[#1a1714] mb-1.5">اشتراک‌گذاری</span>
        {s !== "default" && (
          <span className="block space-y-0.5 text-[10px] text-[#4a4540]">
            <span className={cx("flex items-center gap-1.5 rounded-md px-1 py-1", s === "focus" && RING_IN)}>
              <Share2 size={11} /> ارسال لینک
            </span>
            <span className="flex items-center gap-1.5 rounded-md px-1 py-1">
              <Pencil size={11} /> ویرایش
            </span>
            {s === "dragging" && (
              <span className="flex items-center gap-1.5 rounded-md px-1 py-1 text-[#d64545]">
                <X size={11} /> حذف
              </span>
            )}
          </span>
        )}
      </span>
    </span>
  );
}

export const FEEDBACK_SPECIMENS: Record<string, Specimen> = {
  alert: (s) => {
    const t = ALERT_TONE[s] ?? ALERT_TONE.info;
    const I = t.Icon;
    return (
      <span aria-hidden className={cx("flex w-60 gap-2 rounded-xl border px-3 py-2.5 font-body text-right", t.box)}>
        <I size={16} className={cx("shrink-0 mt-0.5", t.icon)} />
        <span className="flex-1 min-w-0">
          <span className="block text-xs font-bold text-[#1a1714] mb-0.5">{t.title}</span>
          <span className="block text-[11px] leading-5 text-[#4a4540]">{t.text}</span>
        </span>
        <X size={13} className="shrink-0 mt-0.5 text-[#4a4540]" />
      </span>
    );
  },

  snackbar: (s) => (
    <span
      aria-hidden
      className="flex w-60 items-center justify-between gap-3 rounded-lg bg-[#1a1714] px-3 py-2.5 font-body text-xs text-white shadow-[0_6px_18px_rgba(26,23,20,0.25)]"
    >
      <span className="flex items-center gap-2">
        {s === "success" && <Check size={14} className="text-[#6fd3a2]" />}
        {s === "error" && <CircleX size={14} className="text-[#ff8a8a]" />}
        {s === "success" ? "لینک کپی شد" : s === "error" ? "پیام ارسال نشد" : "پیام آرشیو شد"}
      </span>
      {s === "info" && <span className="font-bold text-[#a48cff]">برگرداندن</span>}
      {s === "error" && <span className="font-bold text-[#a48cff]">تلاش دوباره</span>}
    </span>
  ),

  dialog: (s) => (
    <span aria-hidden className="block w-60 rounded-xl bg-[#1a1714]/40 p-3 font-body">
      <span className="block rounded-xl bg-white p-3 text-right shadow-lg">
        <span className="flex items-center justify-between mb-1">
          <span className="text-xs font-bold text-[#1a1714]">حذف پروژه؟</span>
          <X size={12} className="text-[#4a4540]" />
        </span>
        <span className="block text-[10.5px] leading-5 text-[#4a4540] mb-2">همهٔ فایل‌هاش هم پاک می‌شن.</span>
        {s === "error" && (
          <span className="flex items-center gap-1 text-[10.5px] text-[#d64545] mb-2">
            <CircleX size={11} /> حذف انجام نشد؛ دوباره امتحان کن.
          </span>
        )}
        <span className="flex justify-end gap-1.5">
          <span
            className={cx(
              "rounded-lg border border-[#cfc7bc] px-2.5 py-1 text-[10.5px] font-bold",
              s === "loading" ? "text-[#a09990]" : "text-[#1a1714]",
              s === "focus" && RING,
            )}
          >
            انصراف
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#1a1714] px-2.5 py-1 text-[10.5px] font-bold text-white">
            {s === "loading" && <Spinner className="!w-3 !h-3 motion-safe:animate-spin" />}
            {s === "loading" ? "در حال حذف" : "حذف پروژه"}
          </span>
        </span>
      </span>
    </span>
  ),

  "bottom-sheet": (s) => (
    <span aria-hidden className="block font-body">
      <SheetPhone s={s} />
    </span>
  ),

  tooltip: (s) => (
    <span aria-hidden className="relative inline-flex flex-col items-center gap-2 font-body">
      <span
        className={cx(
          "relative rounded-md bg-[#1a1714] px-2.5 py-1.5 text-[11px] text-white",
          s === "default" && "invisible",
        )}
      >
        افزودن به علاقه‌مندی‌ها
        <span className="absolute left-1/2 -bottom-1 w-2 h-2 -translate-x-1/2 rotate-45 bg-[#1a1714]" />
      </span>
      <span
        className={cx(
          "relative inline-flex w-11 h-11 items-center justify-center rounded-full border border-[#cfc7bc] bg-white text-[#1a1714]",
          s === "hover" && "bg-[#f3ede5]",
          s === "focus" && RING,
        )}
      >
        <Heart size={18} />
        {s === "hover" && <Cursor className="-bottom-2 left-6" />}
      </span>
    </span>
  ),

  popover: (s) => (
    <span aria-hidden className="relative inline-flex flex-col items-end gap-2 font-body">
      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#cfc7bc] bg-white px-3 py-1.5 text-xs font-bold text-[#1a1714]">
        مرتب‌سازی
        <ChevronDown size={13} className={cx(s !== "default" && "rotate-180")} />
      </span>
      {s === "default" ? (
        <span className="block w-48 h-[120px]" />
      ) : (
        <span className="relative block w-48 rounded-xl border border-[#e8e2d9] bg-white p-3 text-right shadow-[0_8px_24px_rgba(26,23,20,0.12)]">
          <span className="absolute -top-1.5 right-6 w-3 h-3 rotate-45 border-t border-l border-[#e8e2d9] bg-white" />
          <span className="block text-xs font-bold text-[#1a1714] mb-2">ترتیب نمایش</span>
          <span className={cx("flex items-center gap-2 rounded-md px-1 py-1 text-[11px] text-[#1a1714]", s === "focus" && RING)}>
            <span className="w-3 h-3 rounded-full border-[3.5px] border-[#7c5cfc]" />
            جدیدترین
          </span>
          <span className="flex items-center gap-2 rounded-md px-1 py-1 text-[11px] text-[#4a4540] mb-2">
            <span className="w-3 h-3 rounded-full border-[1.5px] border-[#cfc7bc]" />
            محبوب‌ترین
          </span>
          <span className="inline-flex rounded-lg bg-[#1a1714] px-3 py-1 text-[10.5px] font-bold text-white">اعمال</span>
        </span>
      )}
    </span>
  ),

  progress: (s) => {
    const label =
      s === "loading" ? "در حال بارگذاری" : s === "success" ? "آپلود شد" : s === "error" ? "آپلود متوقف شد" : "در حال آپلود فایل";
    const value = s === "success" ? "۱۰۰٪" : s === "error" ? "۴۰٪" : s === "default" ? "۶۲٪" : "";
    return (
      <span aria-hidden className="block w-52 font-body">
        <span className="flex items-center justify-between mb-2 text-[11px]">
          <span
            className={cx(
              "flex items-center gap-1 font-bold",
              s === "error" ? "text-[#d64545]" : s === "success" ? "text-[#2f9e6a]" : "text-[#1a1714]",
            )}
          >
            {s === "success" && <CircleCheck size={13} />}
            {s === "error" && <CircleX size={13} />}
            {label}
          </span>
          {s === "loading" ? (
            <Spinner className="text-[#7c5cfc] motion-safe:animate-spin" />
          ) : (
            <span className="text-[#4a4540]">{value}</span>
          )}
        </span>
        {s === "loading" ? (
          <span className="relative block h-2 rounded-full bg-[#e8e2d9] overflow-hidden">
            <span className="absolute inset-y-0 right-[30%] w-[35%] rounded-full bg-[#7c5cfc]" />
          </span>
        ) : (
          <Bar
            value={s === "success" ? 100 : s === "error" ? 40 : 62}
            tone={s === "success" ? "bg-[#2f9e6a]" : s === "error" ? "bg-[#d64545]" : "bg-[#7c5cfc]"}
          />
        )}
        {s === "error" && <span className="block mt-1.5 text-[10.5px] text-[#7c5cfc] font-bold">تلاش دوباره</span>}
      </span>
    );
  },

  skeleton: (s) =>
    s === "loading" ? (
      <span aria-hidden className="block w-52 rounded-2xl border border-[#e8e2d9] bg-white p-3 motion-safe:animate-pulse">
        <span className="flex items-center gap-2.5 mb-3">
          <span className="w-9 h-9 shrink-0 rounded-full bg-[#e8e2d9]" />
          <span className="flex-1 space-y-1.5">
            <span className="block h-2.5 w-24 rounded-full bg-[#ddd5ca]" />
            <span className="block h-2 w-16 rounded-full bg-[#e8e2d9]" />
          </span>
        </span>
        <span className="block space-y-1.5">
          <span className="block h-2 w-full rounded-full bg-[#e8e2d9]" />
          <span className="block h-2 w-11/12 rounded-full bg-[#e8e2d9]" />
          <span className="block h-2 w-2/3 rounded-full bg-[#e8e2d9]" />
        </span>
      </span>
    ) : (
      <span aria-hidden className="block w-52 rounded-2xl border border-[#e8e2d9] bg-white p-3 font-body text-right">
        <span className="flex items-center gap-2.5 mb-2">
          <span className="w-9 h-9 shrink-0 rounded-full bg-[#7c5cfc] text-white text-xs font-bold flex items-center justify-center">
            س
          </span>
          <span className="flex-1">
            <span className="block text-xs font-bold text-[#1a1714]">سارا محمدی</span>
            <span className="block text-[10px] text-[#a09990]">طراح محصول</span>
          </span>
        </span>
        <span className="block text-[10.5px] leading-5 text-[#4a4540]">
          نسخهٔ دوم صفحهٔ پرداخت رو فرستادم؛ نظرت رو بگو.
        </span>
      </span>
    ),

  badge: (s) =>
    s === "success" ? (
      <span aria-hidden className="inline-flex items-center gap-2 font-body text-sm font-bold text-[#1a1714]">
        پروژه‌ها
        <span className="rounded-full bg-[#eaf6f0] px-2 py-0.5 text-[10.5px] font-bold text-[#2f9e6a]">فعال</span>
      </span>
    ) : (
      <span
        aria-hidden
        className="relative inline-flex w-12 h-12 items-center justify-center rounded-full border border-[#cfc7bc] bg-white text-[#1a1714] font-body"
      >
        <Bell size={20} />
        {s === "info" ? (
          <span className="absolute top-1.5 left-2 w-2.5 h-2.5 rounded-full bg-[#d64545] ring-2 ring-white" />
        ) : (
          <span className="absolute -top-1.5 -left-2 min-w-5 h-5 px-1.5 rounded-full bg-[#d64545] ring-2 ring-white text-[10.5px] font-bold leading-5 text-center text-white">
            <bdi>{s === "warning" ? "۹۹+" : "۳"}</bdi>
          </span>
        )}
      </span>
    ),

  "empty-state": (s) => {
    const c = {
      empty: { I: FolderOpen, tone: "text-[#a09990]", title: "هنوز پروژه‌ای نساختی", text: "پروژه‌هات اینجا جمع می‌شن.", act: "ساخت پروژه", primary: true },
      default: { I: SearchX, tone: "text-[#a09990]", title: "برای «دکمهٔ گرد» نتیجه‌ای نبود", text: "عبارت کوتاه‌تری امتحان کن.", act: "پاک کردن فیلترها", primary: false },
      success: { I: Inbox, tone: "text-[#2f9e6a]", title: "همهٔ اعلان‌ها رو دیدی", text: "چیز تازه‌ای نیست.", act: "", primary: false },
      error: { I: CircleX, tone: "text-[#d64545]", title: "فهرست بارگذاری نشد", text: "اتصال رو چک کن.", act: "تلاش دوباره", primary: false },
    }[s as "empty" | "default" | "success" | "error"] ?? {
      I: FolderOpen, tone: "text-[#a09990]", title: "هنوز پروژه‌ای نساختی", text: "پروژه‌هات اینجا جمع می‌شن.", act: "ساخت پروژه", primary: true,
    };
    const I = c.I;
    return (
      <span aria-hidden className="flex w-52 flex-col items-center text-center font-body">
        <span className="mb-2 flex w-11 h-11 items-center justify-center rounded-full bg-[#f3ede5]">
          <I size={20} className={c.tone} />
        </span>
        <span className="block text-xs font-bold text-[#1a1714] mb-0.5">{c.title}</span>
        <span className="block text-[10.5px] text-[#4a4540] mb-2.5">{c.text}</span>
        {c.act && (
          <span
            className={cx(
              "inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[10.5px] font-bold",
              c.primary ? "bg-[#1a1714] text-white" : "border border-[#cfc7bc] text-[#1a1714]",
            )}
          >
            {c.primary && <Plus size={12} />}
            {c.act}
          </span>
        )}
      </span>
    );
  },
};
