import type { ReactNode } from "react";
import { Calendar, Check, ChevronDown, CircleAlert, CircleCheck, FileText, Minus, Search, Upload, X } from "lucide-react";
import type { StateKey } from "@/lib/ui-components/types";
import { Cursor, RING, Spinner, cx, type Specimen } from "./kit";

/** نمونهٔ حالت‌های دستهٔ ورودی‌ها؛ همه تصویرن، نه کنترل واقعی */

const LABEL = "block text-[11px] font-bold text-[#4a4540] mb-1.5";

/** قاب مشترک فیلدهای متنی و انتخابی */
function fieldBox(s: StateKey, extra = "") {
  return cx(
    "relative flex items-center gap-2 h-10 px-3 rounded-xl border bg-white text-sm",
    s === "disabled" && "bg-[#f3ede5] border-[#e8e2d9] text-[#a09990]",
    s === "error" && "border-[#d64545] border-[1.5px]",
    (s === "focus" || s === "open") && "border-[#7c5cfc] border-[1.5px] shadow-[0_0_0_3px_rgba(124,92,252,0.15)]",
    s === "hover" && "border-[#a09990]",
    !["disabled", "error", "focus", "open", "hover"].includes(s) && "border-[#cfc7bc]",
    extra,
  );
}

const CaretMark = () => <span className="inline-block w-px h-4 bg-[#7c5cfc]" />;

function ErrorMsg({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center gap-1 mt-1.5 text-[11px] text-[#d64545]">
      <CircleAlert size={12} strokeWidth={2} />
      {children}
    </span>
  );
}

/** فهرست کوچک زیر فیلد، برای حالت باز */
function Pop({ children }: { children: ReactNode }) {
  return (
    <span className="block mt-1 rounded-xl border border-[#e8e2d9] bg-white p-1 shadow-[0_6px_16px_rgba(26,23,20,0.08)] text-[13px]">
      {children}
    </span>
  );
}

function Opt({ children, active, check }: { children: ReactNode; active?: boolean; check?: boolean }) {
  return (
    <span
      className={cx(
        "flex items-center justify-between h-7 px-2 rounded-lg",
        active ? "bg-[#efeaff] font-bold text-[#1a1714]" : "text-[#4a4540]",
      )}
    >
      {children}
      {check && <Check size={13} className="text-[#7c5cfc]" strokeWidth={2.5} />}
    </span>
  );
}

function Box({ s, children }: { s: StateKey; children: ReactNode }) {
  return <span className="block w-44 font-body text-right">{children}</span>;
}

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const INPUTS_SPECIMENS: Record<string, Specimen> = {
  "text-field": (s) => (
    <Box s={s}>
      <span className={LABEL}>نام</span>
      <span className={fieldBox(s)}>
        {s === "default" || s === "hover" ? (
          <span className="text-[#a09990]">مثلاً مینا</span>
        ) : s === "focus" ? (
          <>
            <span className="text-[#1a1714]">مینا</span>
            <CaretMark />
          </>
        ) : s === "error" ? (
          <span className="text-[#1a1714]">م</span>
        ) : (
          <span className={s === "disabled" ? "" : "text-[#1a1714]"}>مینا رضایی</span>
        )}
        {s === "hover" && <Cursor className="-bottom-2 left-8" />}
      </span>
      {s === "error" && <ErrorMsg>اسم حداقل دو حرفه</ErrorMsg>}
    </Box>
  ),

  textarea: (s) => (
    <Box s={s}>
      <span className={LABEL}>دربارهٔ پروژه</span>
      <span className={fieldBox(s, "!h-20 !items-start pt-2.5 leading-relaxed text-[13px]")}>
        {s === "default" ? (
          <span className="text-[#a09990]">چی ساختی و چرا؟</span>
        ) : s === "focus" ? (
          <span className="text-[#1a1714]">
            یک اپ نوبت‌دهی <CaretMark />
          </span>
        ) : (
          <span className={s === "disabled" ? "" : "text-[#1a1714]"}>یک اپ نوبت‌دهی برای آرایشگاه‌های محله</span>
        )}
      </span>
      <span className="flex justify-between mt-1.5 text-[11px]">
        {s === "error" ? (
          <ErrorMsg>از سقف رد شده</ErrorMsg>
        ) : (
          <span className="text-[#a09990]">حداقل دو جمله</span>
        )}
        <span className={cx(s === "error" ? "text-[#d64545] font-bold mt-1.5" : "text-[#a09990]")}>
          {s === "error" ? "۵۱۲ از ۵۰۰" : s === "default" ? "۰ از ۵۰۰" : "۳۸ از ۵۰۰"}
        </span>
      </span>
    </Box>
  ),

  select: (s) => (
    <Box s={s}>
      <span className={LABEL}>استان</span>
      <span className={cx(fieldBox(s), s === "focus" && cx(RING, "!shadow-none"))}>
        <span className={cx("flex-1", s === "default" || s === "hover" || s === "error" ? "text-[#a09990]" : "")}>
          {s === "default" || s === "hover" || s === "error" ? "انتخاب کن" : "تهران"}
        </span>
        <ChevronDown size={16} className={cx(s === "open" && "rotate-180", "text-[#4a4540]")} />
        {s === "hover" && <Cursor className="-bottom-2 left-8" />}
      </span>
      {s === "open" && (
        <Pop>
          <Opt>البرز</Opt>
          <Opt active check>
            تهران
          </Opt>
          <Opt>فارس</Opt>
        </Pop>
      )}
      {s === "error" && <ErrorMsg>یک استان انتخاب کن</ErrorMsg>}
    </Box>
  ),

  combobox: (s) => (
    <Box s={s}>
      <span className={LABEL}>شهر</span>
      <span className={fieldBox(s === "loading" || s === "empty" ? "open" : s)}>
        <span className="flex-1 flex items-center gap-0.5">
          {s === "default" ? (
            <span className="text-[#a09990]">اسم شهر رو بنویس</span>
          ) : s === "focus" ? (
            <CaretMark />
          ) : s === "filled" ? (
            <span className="text-[#1a1714]">شیراز</span>
          ) : (
            <>
              <span className="text-[#1a1714]">{s === "empty" ? "شیرزاد" : "شیر"}</span>
              <CaretMark />
            </>
          )}
        </span>
        {s === "filled" ? (
          <X size={14} className="text-[#a09990]" />
        ) : (
          <ChevronDown size={16} className="text-[#a09990]" />
        )}
      </span>
      {s === "open" && (
        <Pop>
          <Opt active>
            <span>
              <b>شیر</b>
              <span className="font-normal text-[#a09990]">از</span>
            </span>
          </Opt>
          <Opt>
            <span>
              <b className="text-[#1a1714]">شیر</b>
              <span className="text-[#a09990]">وان</span>
            </span>
          </Opt>
        </Pop>
      )}
      {s === "loading" && (
        <Pop>
          <span className="flex items-center gap-2 h-8 px-2 text-[12px] text-[#a09990]">
            <Spinner className="text-[#7c5cfc]" />
            در حال جست‌وجو
          </span>
        </Pop>
      )}
      {s === "empty" && (
        <Pop>
          <span className="block px-2 py-1.5 text-[12px] text-[#4a4540] leading-relaxed">شهری با این اسم پیدا نشد.</span>
        </Pop>
      )}
    </Box>
  ),

  checkbox: (s) => {
    const on = s === "checked" || s === "focus";
    return (
      <span className="inline-flex flex-col font-body">
        <span className="inline-flex items-center gap-2.5 text-sm">
          <span
            className={cx(
              "inline-flex items-center justify-center w-[18px] h-[18px] rounded-[5px] border-[1.6px]",
              s === "disabled"
                ? "border-[#e8e2d9] bg-[#f3ede5]"
                : s === "error"
                  ? "border-[#d64545] bg-white"
                  : on || s === "indeterminate"
                    ? "border-[#1a1714] bg-[#1a1714] text-white"
                    : "border-[#a09990] bg-white",
              s === "focus" && RING,
            )}
          >
            {on && <Check size={13} strokeWidth={3} />}
            {s === "indeterminate" && <Minus size={13} strokeWidth={3} />}
          </span>
          <span className={s === "disabled" ? "text-[#a09990]" : "text-[#1a1714]"}>
            {s === "indeterminate" ? "همهٔ مهارت‌ها" : "قوانین رو خوندم"}
          </span>
        </span>
        {s === "error" && <ErrorMsg>برای ادامه لازمه</ErrorMsg>}
      </span>
    );
  },

  radio: (s) => (
    <span className="inline-flex flex-col gap-2 font-body text-sm">
      {["پست پیشتاز", "پیک فوری"].map((label, i) => {
        const sel = i === 0 && (s === "selected" || s === "focus");
        const target = i === 0;
        return (
          <span key={label} className="relative inline-flex items-center gap-2.5">
            <span
              className={cx(
                "inline-flex items-center justify-center w-[18px] h-[18px] rounded-full border-[1.6px] bg-white",
                target && s === "disabled"
                  ? "border-[#e8e2d9] bg-[#f3ede5]"
                  : s === "error"
                    ? "border-[#d64545]"
                    : sel
                      ? "border-[#1a1714]"
                      : target && s === "hover"
                        ? "border-[#1a1714] bg-[#f3ede5]"
                        : "border-[#a09990]",
                target && s === "focus" && RING,
              )}
            >
              {sel && <span className="w-2 h-2 rounded-full bg-[#1a1714]" />}
            </span>
            <span className={target && s === "disabled" ? "text-[#a09990]" : "text-[#1a1714]"}>{label}</span>
            {target && s === "hover" && <Cursor className="top-2 right-2" />}
          </span>
        );
      })}
      {s === "error" && <ErrorMsg>یک روش انتخاب کن</ErrorMsg>}
    </span>
  ),

  switch: (s) => {
    const on = s === "checked" || s === "focus" || s === "loading";
    return (
      <span className="relative inline-flex items-center gap-3 font-body text-sm">
        <span className={s === "disabled" ? "text-[#a09990]" : "text-[#1a1714]"}>اعلان‌ها</span>
        <span
          className={cx(
            "relative inline-flex w-12 h-7 rounded-full",
            s === "disabled" ? "bg-[#ece7e0]" : on ? "bg-[#1a1714]" : s === "hover" ? "bg-[#bdb4a8]" : "bg-[#cfc7bc]",
            s === "focus" && RING,
          )}
        >
          {/* RTL: خاموش = دستگیره راست، روشن = دستگیره چپ */}
          <span
            className={cx(
              "absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm inline-flex items-center justify-center",
              on ? "left-1" : "right-1",
            )}
          >
            {s === "loading" ? (
              <Spinner className="!w-3 !h-3 text-[#1a1714]" />
            ) : on ? (
              <Check size={12} strokeWidth={3} className="text-[#1a1714]" />
            ) : null}
          </span>
        </span>
        {s === "hover" && <Cursor className="-bottom-2 left-3" />}
      </span>
    );
  },

  slider: (s) => (
    <span className="relative block w-40 h-12 font-body">
      <span
        className={cx(
          "absolute top-6 inset-x-0 h-1.5 rounded-full",
          s === "disabled" ? "bg-[#f0ebe3]" : "bg-[#e8e2d9]",
        )}
      />
      {/* RTL: پر شدن از راست */}
      <span
        className={cx(
          "absolute top-[23px] right-0 w-[40%] h-2 rounded-full",
          s === "disabled" ? "bg-[#cfc7bc]" : "bg-[#1a1714]",
        )}
      />
      <span
        className={cx(
          "absolute top-[17px] right-[40%] translate-x-1/2 w-5 h-5 rounded-full bg-white border-2",
          s === "disabled" ? "border-[#cfc7bc]" : "border-[#1a1714]",
          s === "hover" && "shadow-[0_0_0_6px_rgba(26,23,20,0.08)]",
          s === "dragging" && "scale-110 shadow-[0_0_0_7px_rgba(124,92,252,0.18)]",
          s === "focus" && RING,
        )}
      />
      {s === "dragging" && (
        <span className="absolute -top-3 right-[40%] translate-x-1/2 rounded-md bg-[#1a1714] text-white text-[11px] font-bold px-1.5 py-0.5">
          ۴۰٪
        </span>
      )}
      {s === "hover" && <Cursor className="top-8 right-[34%]" />}
    </span>
  ),

  "date-picker": (s) => {
    if (s === "default" || s === "error") {
      return (
        <Box s={s}>
          <span className={LABEL}>تاریخ تحویل</span>
          <span className={fieldBox(s)}>
            <span className="flex-1 text-[#1a1714]">{s === "error" ? "۱۴۰۵/۱۳/۰۱" : "۱۴۰۵/۰۴/۱۵"}</span>
            <Calendar size={15} className="text-[#a09990]" />
          </span>
          {s === "error" && <ErrorMsg>ماه ۱۳ نداریم</ErrorMsg>}
        </Box>
      );
    }
    const week = ["ش", "ی", "د", "س", "چ", "پ", "ج"];
    const days = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
    return (
      <span className="inline-block w-48 rounded-2xl border border-[#e8e2d9] bg-white p-2.5 font-body shadow-[0_6px_16px_rgba(26,23,20,0.06)]">
        <span className="block text-center text-[12px] font-bold mb-1.5">تیر ۱۴۰۵</span>
        <span className="grid grid-cols-7 gap-y-1 text-center text-[11px]">
          {week.map((w, i) => (
            <span key={w} className={i === 6 ? "text-[#d64545]" : "text-[#a09990]"}>
              {w}
            </span>
          ))}
          {days.map((d, i) => {
            const fri = i % 7 === 6;
            const off = s === "disabled" && d <= 11;
            const sel = (s === "selected" && d === 15) || false;
            return (
              <span
                key={d}
                className={cx(
                  "mx-auto w-6 h-6 inline-flex items-center justify-center rounded-full",
                  sel && "bg-[#1a1714] text-white font-bold",
                  !sel && d === 9 && "ring-1 ring-[#7c5cfc]",
                  off && "text-[#cfc7bc] line-through",
                  !sel && !off && (fri ? "text-[#d64545]" : "text-[#1a1714]"),
                )}
              >
                {toFa(d)}
              </span>
            );
          })}
        </span>
      </span>
    );
  },

  "file-upload": (s) => {
    if (s === "default" || s === "dragging") {
      return (
        <span
          className={cx(
            "flex flex-col items-center gap-1.5 w-48 rounded-2xl border-[1.5px] border-dashed px-3 py-4 font-body text-center",
            s === "dragging" ? "border-[#7c5cfc] bg-[#efeaff]" : "border-[#cfc7bc] bg-[#FAF6F1]",
          )}
        >
          <Upload size={18} className={s === "dragging" ? "text-[#7c5cfc]" : "text-[#1a1714]"} />
          <span className="text-[12px] text-[#4a4540]">
            {s === "dragging" ? "رها کن تا اضافه بشه" : "فایل رو اینجا رها کن یا"}
          </span>
          {s === "default" && (
            <span className="rounded-lg bg-[#1a1714] text-white text-[11px] font-bold px-3 py-1.5">انتخاب فایل</span>
          )}
        </span>
      );
    }
    return (
      <span
        className={cx(
          "flex items-center gap-2.5 w-52 rounded-xl border bg-white px-3 py-2.5 font-body",
          s === "error" ? "border-[#d64545]" : "border-[#e8e2d9]",
        )}
      >
        <span className="w-7 h-8 rounded-md bg-[#efeaff] inline-flex items-center justify-center shrink-0">
          <FileText size={14} className="text-[#7c5cfc]" />
        </span>
        <span className="flex-1 min-w-0">
          <bdi dir="ltr" className="block text-[12px] text-[#1a1714] truncate text-right">
            resume.pdf
          </bdi>
          {s === "loading" && (
            <span className="block mt-1.5 h-1 rounded-full bg-[#e8e2d9] overflow-hidden">
              <span className="block h-full w-[60%] mr-0 ml-auto bg-[#7c5cfc] rounded-full" />
            </span>
          )}
          {s === "success" && <span className="block text-[10.5px] text-[#a09990] mt-0.5">۲٫۴ مگابایت</span>}
          {s === "error" && <span className="block text-[10.5px] text-[#d64545] mt-0.5">بیشتر از ۵ مگابایته</span>}
        </span>
        {s === "success" ? (
          <CircleCheck size={16} className="text-[#2f9e6a] shrink-0" />
        ) : s === "error" ? (
          <CircleAlert size={16} className="text-[#d64545] shrink-0" />
        ) : (
          <X size={14} className="text-[#a09990] shrink-0" />
        )}
      </span>
    );
  },

  search: (s) => (
    <span className="block w-48 font-body">
      <span
        className={cx(
          "flex items-center gap-2 h-10 px-3.5 rounded-full border bg-white text-sm",
          s === "focus" || s === "filled" || s === "loading" || s === "empty"
            ? "border-[#7c5cfc] border-[1.5px] shadow-[0_0_0_3px_rgba(124,92,252,0.15)]"
            : "border-[#cfc7bc]",
        )}
      >
        <Search size={15} className="text-[#4a4540] shrink-0" />
        <span className="flex-1 flex items-center gap-0.5">
          {s === "default" ? (
            <span className="text-[#a09990]">جست‌وجو در دوره‌ها</span>
          ) : s === "focus" ? (
            <CaretMark />
          ) : (
            <span className="text-[#1a1714]">{s === "empty" ? "مدال" : "مودال"}</span>
          )}
        </span>
        {s === "loading" ? (
          <Spinner className="text-[#7c5cfc] shrink-0" />
        ) : s === "filled" || s === "empty" ? (
          <span className="w-5 h-5 rounded-full bg-[#f3ede5] inline-flex items-center justify-center shrink-0">
            <X size={11} className="text-[#4a4540]" />
          </span>
        ) : null}
      </span>
      {s === "empty" && (
        <span className="block mt-2 text-[11.5px] text-[#4a4540] leading-relaxed text-right">
          برای «مدال» چیزی پیدا نشد. منظورت «مودال» بود؟
        </span>
      )}
    </span>
  ),
};
