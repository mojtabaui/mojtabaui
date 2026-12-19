"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { toPersianDigits } from "@/lib/persian-months";
import { INFINITY_COURSES, parseStudentLines } from "@/lib/infinity-progress";
import { Button, field, hint, label } from "@/components/admin/ui";
import { Modal } from "@/components/admin/ui/Modal";

export default function AddInfinityStudentsForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [raw, setRaw] = useState("");
  const [course, setCourse] = useState<string>(INFINITY_COURSES[0].slug);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ added: number; skipped: string[] } | null>(null);

  const parsed = parseStudentLines(raw);
  const withPhone = parsed.filter((s) => s.phone).length;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (parsed.length === 0) {
      setError("فهرست خالیه");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/admin/infinity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines: raw, course }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "خطایی رخ داد");
      } else {
        setResult({ added: data.added ?? 0, skipped: data.skipped ?? [] });
        setRaw("");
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

      <Modal
        open={open}
        onClose={close}
        title="افزودن دانشجوی بی‌نهایت"
        description="هر نفر یک خط: نام و موبایل."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {result && (
            <div
              role="status"
              className="bg-[var(--ok)]/10 border border-[var(--ok)]/25 rounded-lg px-4 py-3"
            >
              <p className="font-body text-[var(--ok)] text-sm">
                {toPersianDigits(result.added)} نفر اضافه شد
                {result.skipped.length > 0 && (
                  <span className="text-[var(--ink-3)]">
                    {" "}
                    · {toPersianDigits(result.skipped.length)} نفر از قبل توی همین دوره بودن
                  </span>
                )}
              </p>
            </div>
          )}

          <div>
            <label htmlFor="inf-lines" className={label}>
              دانشجوها{" "}
              <span className="text-[var(--ink-4)] font-normal">(هر نفر یک خط: نام و موبایل)</span>
            </label>
            <textarea
              id="inf-lines"
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              rows={7}
              placeholder={"زهرا اویسی\t09121234567\nعلی رضایی\t09351234567\nمریم کریمی"}
              className={`${field} resize-y leading-7`}
            />
            <p className={hint}>
              فایل اکسل یا CSV رو باز کن، ستون نام و موبایل رو کپی کن و همین‌جا بچسبون. موبایل
              اختیاریه ولی کمک می‌کنه دو نفر هم‌اسم قاطی نشن.
            </p>
          </div>

          <div className="max-w-xs">
            <label htmlFor="inf-course" className={label}>
              دوره
            </label>
            <select
              id="inf-course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className={field}
            >
              {INFINITY_COURSES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label} بی‌نهایت
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p role="alert" className="text-[var(--danger)] text-xs font-body">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between gap-4 flex-wrap pt-2 border-t border-[var(--line)]">
            <span className="font-body text-xs text-[var(--ink-4)] pt-2">
              {parsed.length > 0
                ? `${toPersianDigits(parsed.length)} نفر · ${toPersianDigits(withPhone)} موبایل`
                : "فهرست خالیه"}
            </span>
            <div className="flex items-center gap-2 pt-2">
              <Button variant="ghost" onClick={close}>
                بستن
              </Button>
              <Button type="submit" variant="primary" disabled={loading || parsed.length === 0}>
                {loading ? "در حال افزودن..." : "افزودن به فهرست"}
              </Button>
            </div>
          </div>
        </form>
      </Modal>
    </>
  );
}
