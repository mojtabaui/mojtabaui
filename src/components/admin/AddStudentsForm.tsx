"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { PERSIAN_MONTHS, buildIntake, toPersianDigits } from "@/lib/persian-months";
import { Button, field, hint, label } from "@/components/admin/ui";
import { Modal } from "@/components/admin/ui/Modal";

/** همون منطق سمت سرور — فقط برای شمردن زندهٔ تعداد اسم‌ها */
function parseNames(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.split("\t")[0])
    .map((line) => line.replace(/^\s*[\d۰-۹]+\s*[.)-]\s*/, ""))
    .map((line) => line.trim())
    .filter(Boolean);
}

export default function AddStudentsForm({
  defaultYear,
  defaultMonth,
}: {
  defaultYear: string;
  defaultMonth: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [namesRaw, setNamesRaw] = useState("");
  const [track, setTrack] = useState<"UI" | "UX">("UI");
  const [year, setYear] = useState(defaultYear);
  const [month, setMonth] = useState(defaultMonth);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ added: number; skipped: string[] } | null>(null);

  const parsed = parseNames(namesRaw);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (parsed.length === 0) {
      setError("فهرست اسم‌ها خالیه");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/admin/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          names: namesRaw,
          track,
          intakeMonth: buildIntake(year, month),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "خطایی رخ داد");
      } else {
        setResult({ added: data.added ?? 0, skipped: data.skipped ?? [] });
        setNamesRaw("");
        router.refresh();
      }
    } catch {
      setError("خطا در ارتباط با سرور");
    }
    setLoading(false);
  }

  function close() {
    setOpen(false);
    setResult(null);
    setError("");
  }

  return (
    <>
      <Button variant="primary" icon={UserPlus} onClick={() => setOpen(true)}>
        افزودن دانشجو
      </Button>

      <Modal open={open} onClose={close} title="افزودن دانشجو" description="هر نفر یک خط؛ دوره و ماه روی همه اعمال می‌شه.">
        <form onSubmit={handleSubmit} className="space-y-4">
          {result && (
            <div role="status" className="bg-[var(--ok)]/10 border border-[var(--ok)]/25 rounded-lg px-4 py-3">
              <p className="font-body text-[var(--ok)] text-sm">
                {toPersianDigits(result.added)} نفر اضافه شد
                {result.skipped.length > 0 && (
                  <span className="text-[var(--ink-3)]">
                    {" "}
                    · {toPersianDigits(result.skipped.length)} نفر از قبل توی همین ماه و دوره بودن
                  </span>
                )}
              </p>
            </div>
          )}

          <div>
            <label htmlFor="stu-names" className={label}>
              اسم‌ها <span className="text-[var(--ink-4)] font-normal">(هر نفر یک خط)</span>
            </label>
            <textarea
              id="stu-names"
              value={namesRaw}
              onChange={(e) => setNamesRaw(e.target.value)}
              rows={7}
              placeholder={"زهرا اویسی\nعلی رضایی\nمریم کریمی"}
              className={`${field} resize-y leading-7`}
            />
            <p className={hint}>از اکسل هم می‌تونی مستقیم کپی کنی — ستون اول برداشته می‌شه.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="stu-track" className={label}>
                دوره
              </label>
              <select
                id="stu-track"
                value={track}
                onChange={(e) => setTrack(e.target.value as "UI" | "UX")}
                className={field}
              >
                <option value="UI">رابط کاربری (UI)</option>
                <option value="UX">تجربه کاربری (UX)</option>
              </select>
            </div>
            <div>
              <label htmlFor="stu-month" className={label}>
                ماه ثبت‌نام
              </label>
              <select id="stu-month" value={month} onChange={(e) => setMonth(e.target.value)} className={field}>
                {PERSIAN_MONTHS.map((m, i) => (
                  <option key={m} value={String(i + 1).padStart(2, "0")}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="stu-year" className={label}>
                سال
              </label>
              <input
                id="stu-year"
                type="text"
                inputMode="numeric"
                dir="ltr"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="1405"
                className={`${field} text-center`}
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-[var(--danger)] text-xs font-body">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between gap-4 flex-wrap pt-4 border-t border-[var(--line)]">
            <span className="font-body text-xs text-[var(--ink-4)]">
              {parsed.length > 0 ? `${toPersianDigits(parsed.length)} نفر` : "فهرست خالیه"}
            </span>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={close}>
                بستن
              </Button>
              <Button type="submit" variant="primary" disabled={loading || parsed.length === 0}>
                {loading
                  ? "در حال افزودن..."
                  : `افزودن ${parsed.length ? toPersianDigits(parsed.length) : ""}`}
              </Button>
            </div>
          </div>
        </form>
      </Modal>
    </>
  );
}
